const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
function load(file, dependencies) {
  const module = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  new Function("require", "module", "exports", code)(
    (name) => {
      if (Object.hasOwn(dependencies, name)) return dependencies[name];
      if (name.startsWith("node:")) return require(name);
      throw new Error(`Unexpected dependency ${name}`);
    },
    module,
    module.exports
  );
  return module.exports;
}
const security = load("lib/checkout-security.ts", {});
const shipping = {
  name: "Persona",
  phone: "7875550100",
  line1: "Calle 1",
  city: "San Juan",
  state: "PR",
  postal_code: "00901",
  country: "PR",
};
function fixture({ user = null, digital = false, inventory = 20 } = {}) {
  const sessions = [];
  const customers = [];
  const stripe = {
    products: {
      retrieve: async (id) => ({
        id,
        name: "Juego",
        active: true,
        metadata: {
          inventory: String(inventory),
          ...(digital ? { digital: "true" } : {}),
        },
        default_price: {
          id: "price_1",
          active: true,
          type: "one_time",
          unit_amount: 3200,
          currency: "usd",
        },
      }),
    },
    customers: {
      create: async (payload) => {
        customers.push(payload);
        return { id: "cus_1" };
      },
    },
    checkout: {
      sessions: {
        create: async (payload) => {
          sessions.push(payload);
          return {
            id: "cs_test_1",
            url: "https://checkout.stripe.com/example",
          };
        },
      },
    },
  };
  const cookies = [];
  const handler = load("app/api/checkout/route.ts", {
    "next/server": {
      NextResponse: {
        json: (body, options = {}) => ({
          body,
          status: options.status || 200,
          cookies: { set: (...args) => cookies.push(args) },
        }),
      },
    },
    stripe: {},
    "@/lib/stripe": { stripeClient: () => stripe },
    "@/lib/supabase/server": {
      createClient: async () => ({
        auth: { getUser: async () => ({ data: { user } }) },
      }),
    },
    "@/lib/checkout-security": security,
  });
  return {
    sessions,
    customers,
    cookies,
    post: (body) =>
      handler.POST(
        new Request("https://sexkul.example/api/checkout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "https://sexkul.example",
          },
          body: JSON.stringify(body),
        })
      ),
  };
}
const body = () => ({
  email: "buyer@example.com",
  acceptedTerms: true,
  shipping,
  items: [{ productId: "prod_1", quantity: 1 }],
});
process.env.NEXT_PUBLIC_SITE_URL = "https://sexkul.example";
process.env.STRIPE_SHIPPING_RATES_PR = "shr_pr";
process.env.STRIPE_SHIPPING_RATES_US = "shr_us";

test("guest checkout collects email, taxes, destination rates, invoice and browser proof", async () => {
  const f = fixture();
  const result = await f.post(body());
  assert.equal(result.status, 200);
  const s = f.sessions[0];
  assert.equal(s.metadata.user_id, undefined);
  assert.equal(f.customers[0].email, "buyer@example.com");
  assert.deepEqual(s.allowed_payment_method_types, ["card", "paypal"]);
  assert.deepEqual(s.shipping_options, [{ shipping_rate: "shr_pr" }]);
  assert.equal(s.automatic_tax.enabled, true);
  assert.equal(s.invoice_creation.enabled, true);
  assert.equal(f.cookies[0][2].httpOnly, true);
  assert.equal(
    security.validCheckoutToken(f.cookies[0][1], s.metadata.checkout_token),
    true
  );
  assert.equal(
    security.validCheckoutToken("wrong", s.metadata.checkout_token),
    false
  );
});
test("signed-in ownership is preserved separately from contact email", async () => {
  const f = fixture({ user: { id: "user-1", email: "account@example.com" } });
  assert.equal((await f.post(body())).status, 200);
  assert.equal(f.sessions[0].metadata.user_id, "user-1");
  assert.equal(f.sessions[0].client_reference_id, "user-1");
});
test("duplicate products are combined before inventory validation", async () => {
  const f = fixture({ inventory: 3 });
  const b = body();
  b.items = [
    { productId: "prod_1", quantity: 2 },
    { productId: "prod_1", quantity: 2 },
  ];
  assert.equal((await f.post(b)).status, 500);
  assert.equal(f.sessions.length, 0);
});
test("invalid quantities and missing terms never create payment sessions", async () => {
  for (const quantity of [0, -1, 1.5, 11, null, "2"]) {
    const f = fixture();
    const b = body();
    b.items[0].quantity = quantity;
    assert.equal((await f.post(b)).status, 400);
    assert.equal(f.sessions.length, 0);
  }
  const f = fixture();
  assert.equal((await f.post({ ...body(), acceptedTerms: false })).status, 400);
});
test("digital-only orders have no shipping fee", async () => {
  const f = fixture({ digital: true });
  assert.equal((await f.post(body())).status, 200);
  assert.equal(f.sessions[0].shipping_options, undefined);
});
test("US physical destinations use US rates and restrict checkout destination", async () => {
  const f = fixture();
  const b = body();
  b.shipping = {
    ...shipping,
    country: "US",
    state: "FL",
    city: "Miami",
    postal_code: "33101",
  };
  assert.equal((await f.post(b)).status, 200);
  assert.deepEqual(f.sessions[0].shipping_options, [
    { shipping_rate: "shr_us" },
  ]);
  assert.deepEqual(
    f.sessions[0].shipping_address_collection.allowed_countries,
    ["US"]
  );
});
test("missing physical shipping configuration does not silently ship free", async () => {
  const old = process.env.STRIPE_SHIPPING_RATES_PR;
  delete process.env.STRIPE_SHIPPING_RATES_PR;
  try {
    const f = fixture();
    assert.equal((await f.post(body())).status, 503);
    assert.equal(f.sessions.length, 0);
  } finally {
    process.env.STRIPE_SHIPPING_RATES_PR = old;
  }
});
test("browser proof rejects missing and malformed tokens", () => {
  assert.equal(
    security.validCheckoutToken(undefined, security.tokenHash("a")),
    false
  );
  assert.equal(security.validCheckoutToken("a", "not-a-hash"), false);
});
