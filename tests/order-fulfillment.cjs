const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

function fixture({ existing = null, rpcError = null } = {}) {
  const writes = [];
  const admin = {
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: existing, error: null }) }) }),
      update: value => ({ eq: () => ({ eq: async () => { writes.push(value); return { error: null }; }, is: async () => { writes.push(value); return { error: null }; } }) }),
    }),
    rpc: async (name, payload) => {
      writes.push({ name, payload });
      return { data: "order-1", error: rpcError };
    },
  };
  const stripe = {
    customers: { retrieve: async () => ({ id: "cus_1", metadata: { user_id: "user-1" } }) },
    checkout: { sessions: { listLineItems: async function* () {
      yield { description: "Juego", quantity: 2, amount_subtotal: 5000, price: { product: "prod_1" } };
      yield { description: "Libro", quantity: 1, amount_subtotal: 1000, price: { product: { id: "prod_2" } } };
    } } },
  };
  const source = ts.transpileModule(fs.readFileSync("lib/order-fulfillment.ts", "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const module = { exports: {} };
  new Function("require", "module", "exports", source)(name => {
    if (name === "server-only") return {};
    if (name === "./supabase/admin") return { createAdminClient: () => admin };
    if (name === "./stripe") return { stripeClient: () => stripe };
    throw new Error(name);
  }, module, module.exports);
  return { ...module.exports, stripe, writes };
}
const paid = { id: "cs_test_1", status: "complete", payment_status: "paid", created: 1700000000, amount_total: 6000, currency: "usd", payment_intent: "pi_1", metadata: { user_id: "user-1" } };

test("only complete paid or free sessions qualify", () => {
  const f = fixture();
  assert.equal(f.isPaidSession(paid), true);
  assert.equal(f.isPaidSession({ ...paid, payment_status: "unpaid" }), false);
  assert.equal(f.isPaidSession({ ...paid, status: "open" }), false);
  assert.equal(f.isPaidSession({ ...paid, payment_status: "no_payment_required" }), true);
});
test("ownership rejects a different account, even if customer belongs to current user", async () => {
  const f = fixture();
  assert.equal(await f.sessionBelongsToUser(f.stripe, { ...paid, metadata: { user_id: "other" }, customer: "cus_1" }, { id: "user-1" }), false);
  assert.equal(await f.sessionBelongsToUser(f.stripe, paid, { id: "user-1" }), true);
});
test("legacy ownership needs customer metadata, never just an email", async () => {
  const f = fixture();
  assert.equal(await f.sessionBelongsToUser(f.stripe, { ...paid, metadata: {}, customer: "cus_1" }, { id: "user-1" }), true);
  assert.equal(await f.sessionBelongsToUser(f.stripe, { ...paid, metadata: {}, customer: null, customer_details: { email: "same@example.com" } }, { id: "user-1" }), false);
});
test("unpaid checkout never writes an order", async () => {
  const f = fixture();
  assert.equal(await f.fulfillSession(f.stripe, { ...paid, payment_status: "unpaid" }, "user-1"), null);
  assert.equal(f.writes.length, 0);
});
test("fulfillment uses actual paginated Stripe lines and purchase timestamp", async () => {
  const f = fixture();
  assert.equal(await f.fulfillSession(f.stripe, paid, "user-1"), "order-1");
  assert.equal(f.writes[0].payload.p_items.length, 2);
  assert.equal(f.writes[0].payload.p_items[0].product_id, "prod_1");
  assert.equal(f.writes[0].payload.p_items[0].unit_price_cents, 2500);
  assert.equal(f.writes[0].payload.p_total_cents, 6000);
  assert.equal(f.writes[1].created_at, new Date(paid.created * 1000).toISOString());
});
test("existing orders are not fulfilled twice", async () => {
  const f = fixture({ existing: { id: "order-1", user_id: "user-1" } });
  assert.equal(await f.fulfillSession(f.stripe, paid, "user-1"), "order-1");
  assert.equal(f.writes.length, 0);
});
test("existing order owned by another account is rejected", async () => {
  const f = fixture({ existing: { id: "order-1", user_id: "other" } });
  await assert.rejects(f.fulfillSession(f.stripe, paid, "user-1"), /otra cuenta/);
});
test("database failure remains retryable", async () => {
  const f = fixture({ rpcError: new Error("migration missing") });
  await assert.rejects(f.fulfillSession(f.stripe, paid, "user-1"), /orders_stripe_migration/);
});
test("history recovery deduplicates customers and excludes foreign/unpaid sessions", async () => {
  const f = fixture();
  const visited = [];
  f.stripe.customers.search = async function* () {
    yield { id: "cus_own", metadata: { user_id: "user-1" }, email: "old@example.com" };
  };
  f.stripe.customers.list = async function* () {
    yield { id: "cus_own", metadata: { user_id: "user-1" } };
    yield { id: "cus_foreign", metadata: { user_id: "other" } };
    yield { id: "cus_unlinked", metadata: {} };
  };
  f.stripe.customers.retrieve = async id => ({ id, metadata: {} });
  f.stripe.checkout.sessions.list = async function* ({ customer }) {
    visited.push(customer);
    if (customer === "cus_own") {
      yield paid;
      yield { ...paid, id: "cs_unpaid", payment_status: "unpaid" };
      yield { ...paid, id: "cs_foreign", metadata: { user_id: "other" } };
    } else {
      yield { ...paid, id: "cs_unlinked", customer, metadata: {} };
    }
  };
  await f.syncUserOrders({ id: "user-1", email: "new@example.com" });
  assert.deepEqual(visited, ["cus_own", "cus_unlinked"]);
  assert.equal(f.writes.filter(value => value.name === "fulfill_stripe_order").length, 1);
});

test("guest fulfillment stores null ownership and retains idempotent identity", async () => {
  const f = fixture();
  await f.fulfillSession(f.stripe, { ...paid, metadata: { store: "sexkul" } }, null);
  assert.equal(f.writes[0].payload.p_user_id, null);
  assert.equal(f.writes[0].payload.p_checkout_session_id, paid.id);
  const existing = fixture({ existing: { id: "guest-order", user_id: null } });
  assert.equal(await existing.fulfillSession(existing.stripe, paid, null), "guest-order");
  await assert.rejects(() => existing.fulfillSession(existing.stripe, paid, "user-1"));
});
