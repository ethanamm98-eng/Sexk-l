# Checkout, emails and support setup

## What is implemented

Guest and signed-in checkout share the same server-validated Stripe catalog. Guest orders have a null user ID, remain unavailable to other customers under RLS, and receive email invoices. A guest purchase is not automatically attached to a future account by matching email alone. Signed-in history continues using verified ownership metadata. A per-session HTTP-only cookie verifies the guest success page; the basket only clears after a verified successful payment. Opening a copied guest success URL in another browser will not verify the purchase.

Stripe performs automatic tax calculation for Puerto Rico and other configured registrations. Books, games and digital goods must have the correct tax codes; no blanket 11.5% rate is imposed. Automatic Tax only collects where the account has an active registration. An incorrect or missing registration can produce zero tax. Configure before taking live orders.

Card and PayPal are the only allowed payment method types. Link is hidden. Stripe can still offer card-backed wallets unless you disable Apple Pay / Google Pay in the Dashboard. PayPal is dynamically shown only where enabled and eligible. Standard Stripe PayPal processing supports specified European merchant locations, not a standard Puerto Rico/US merchant account. For a Puerto Rico/US account, ask Stripe about its merchant-hosted PayPal adapter preview (access, adapter deployment and account configuration required); this ZIP does not implement or activate that adapter. Do not assume setting an environment variable enables it.

## Database

Run `supabase/orders_stripe_migration.sql` after the existing schema. This updates the fulfillment function, permits guest orders and adds `confirmation_sent_at`. Existing RLS continues to restrict customer access to their own orders. Service-role credentials remain server-only. Also run the existing image storage and blog migrations if not already installed.

## Stripe Dashboard

1. Complete your business address, Stripe Tax settings and Puerto Rico tax registration. Set product tax codes and price tax behavior accurately. Confirm exemptions and collection obligations for your catalog with your tax adviser.
2. Create USD shipping rates for physical orders. Place their IDs in `STRIPE_SHIPPING_RATES_PR` and `STRIPE_SHIPPING_RATES_US` (comma-separated for multiple choices). No shipping prices are invented. Missing rates block physical checkout with an explanatory message. Rates are selected by destination and checkout restricts the country to the selected destination. Mark digital products with Stripe product metadata `digital=true`; a wholly digital order has no shipping rate. Mixed orders use physical shipping rates.
3. Enable debit/credit cards and eligible PayPal. Disable Apple Pay and Google Pay if you want literal card entry and PayPal only. All other payment method types are filtered out in the application. Check PayPal eligibility above.
4. Configure the webhook endpoint `/api/stripe/webhook` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`. Set the signing secret. Preserve the raw signed request body.
5. Order confirmation sends from the webhook, after the paid order is recorded and the Stripe invoice has been generated. It includes item quantities, subtotal, shipping, taxes, total, address and hosted/PDF invoice links. If the invoice is not ready, the endpoint returns an error so Stripe retries. A database sent timestamp plus Resend's 24-hour idempotency key suppress ordinary duplicate delivery. Check failed webhook deliveries and Resend delivery status; successful API acceptance does not guarantee inbox delivery. Invoice links are provided rather than binary PDF attachments.

## Resend and Supabase Auth

Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL` and optionally `SUPPORT_TO_EMAIL`. Verify your sender domain in Resend. Do not expose keys with `NEXT_PUBLIC_`.

Copy `emails/signup.html` into Supabase Authentication → Email Templates → Confirm signup; subject: **Confirma tu correo · Sexkúl MR**. Copy `emails/reset-password.html` into Reset password; subject: **Restablece tu contraseña · Sexkúl MR**. These are real Supabase Go templates with `SiteURL` and `TokenHash` variables, not plain placeholders. Configure the Supabase Site URL to your production HTTPS origin, and allow the callback and recovery redirect URLs. The callback supports signup and recovery token verification. Both links are single-use.

For Resend SMTP in Supabase Auth, set host `smtp.resend.com`, port 465, username `resend`, password your Resend API key, and your verified sender. Keep signup confirmation enabled. Supabase sends authentication emails; the app does not send a second duplicate email. Verify SMTP settings in your provider dashboard.

The application uses `lib/email.ts` for contact/support HTML and `lib/order-confirmation.ts` for live order emails. `emails/contact-preview.html` and `emails/order-confirmation-preview.html` are visual samples with fictional data, not additional sending paths. There is no newsletter enrollment.

## Pages and policy copy

`/privacy`, `/terms` and `/support` are linked in the footer. Policies describe the implemented data flow and offer contact-based order assistance; they do not invent a fixed return window. Before launch, the business owner should review the copy, legal business identity, retention practices and refund/shipping commitments with counsel. Update the policy version in checkout if you change the accepted terms.

## Validation before live use

Run `npm run build`, `npm run test:orders` and `node --test tests/checkout.cjs tests/order-email.cjs`. With test credentials, exercise a guest card purchase, signed-in card purchase, cancel, declined card, pending payment, replayed webhook, and delayed invoice creation. Check PR versus US shipping, digital-only shipping, product exemptions and tax totals. Check guest access in a different browser and signed-in order history. Test signup and reset links, then contact/support delivery. PayPal requires an eligible configured merchant setup; it cannot be verified locally without one.

## Primary references checked October 23, 2026

- https://docs.stripe.com/tax/supported-countries/united-states/collect-tax?tax-jurisdiction-united-states=puerto-rico
- https://docs.stripe.com/tax/checkout
- https://docs.stripe.com/payments/paypal
- https://docs.stripe.com/payments/payment-methods/custom-payment-methods/paypal
- https://support.stripe.com/questions/fix-the-payment-method-types-error
- https://supabase.com/docs/guides/auth/auth-email-templates
- https://resend.com/changelog/idempotency-keys
