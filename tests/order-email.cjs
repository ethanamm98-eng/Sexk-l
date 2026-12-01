const { test } = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
function fixture({ sent = false, invoiceReady = true, paid = true } = {}) {
  const emails = [], updates = [];
  const admin = { from: () => ({ select: () => ({ eq: () => ({ single: async () => ({ data: { confirmation_sent_at: sent ? "2026-10-23" : null }, error: null }) }) }), update: payload => ({ eq: async () => { updates.push(payload); return { error: null }; } }) }) };
  const module = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync("lib/order-confirmation.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  new Function("require", "module", "exports", source)(name => {
    if (name === "server-only") return {};
    if (name === "./supabase/admin") return { createAdminClient: () => admin };
    if (name === "./order-fulfillment") return { isPaidSession: () => paid };
    if (name === "./email") return { escapeHtml: s => s.replace(/</g, "&lt;"), emailLayout: (_, html) => html, sendEmail: async payload => emails.push(payload) };
    throw new Error(name);
  }, module, module.exports);
  const stripe = { checkout: { sessions: {
    retrieve: async () => ({ id: "cs_1", currency: "usd", created: 1700000000, amount_subtotal: 3200, amount_total: 4000, total_details: { amount_shipping: 500, amount_tax: 300 }, customer_details: { email: "buyer@example.com" }, invoice: invoiceReady ? { number: "INV-1", hosted_invoice_url: "https://invoice.stripe.com/example", invoice_pdf: "https://pay.stripe.com/example.pdf" } : null }),
    listLineItems: async function* () { yield { description: "<script>product", quantity: 1, amount_subtotal: 3200 }; },
  } } };
  return { emails, updates, send: () => module.exports.sendOrderConfirmation(stripe, "cs_1", "order-1") };
}
test("confirmation uses paid totals, escaped items and invoice links", async () => {
  const f = fixture(); await f.send();
  assert.equal(f.emails[0].to, "buyer@example.com");
  assert.match(f.emails[0].html, /&lt;script>/);
  assert.match(f.emails[0].html, /example.pdf/);
  assert.match(f.emails[0].text, /40.00/);
  assert.equal(f.emails[0].idempotencyKey, "order-confirmation-cs_1");
  assert.equal(f.updates.length, 1);
});
test("already-sent confirmation is skipped", async () => {
  const f = fixture({ sent: true }); await f.send(); assert.equal(f.emails.length, 0);
});
test("invoice still being prepared remains retryable", async () => {
  const f = fixture({ invoiceReady: false }); await assert.rejects(f.send); assert.equal(f.emails.length, 0); assert.equal(f.updates.length, 0);
});
test("unpaid sessions never trigger confirmation", async () => {
  const f = fixture({ paid: false }); await f.send(); assert.equal(f.emails.length, 0);
});
