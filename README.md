# Sexkúl MR — Next.js store and editorial website

Responsive public website with Home, About, Store and Blog pages, plus Supabase authentication, `admin`/`member` roles, customer order history, local persistent cart, secure Stripe Checkout, webhook order creation and protected product/blog administration.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and add your keys.
3. Run `supabase/schema.sql` in Supabase SQL Editor.
4. Create your account, then promote it with the final commented SQL statement in `schema.sql`.
5. If you already ran the original schema, run `supabase/stripe_catalog_migration.sql` in the Supabase SQL editor.
6. In Stripe, give every storefront product an active default **one-time** price. Optional product metadata: `inventory` (number), `featured` (`true`), and `slug`.
7. In Stripe, add a webhook pointing to `https://YOUR_DOMAIN/api/stripe/webhook` and subscribe to `checkout.session.completed`.
6. Add its signing secret to `STRIPE_WEBHOOK_SECRET`.
7. Start locally with `npm run dev`.

## Security notes

- Product prices and inventory are loaded again on the server before Checkout is created.
- The webhook validates Stripe's signature and uses the Supabase service role only on the server.
- Row Level Security restricts product and blog writes to admins and order reads to each customer.
- Never expose `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, or `STRIPE_WEBHOOK_SECRET` in client code.

## Contact form with Resend

The form is available on the home page and `/contact`. Add these server-side variables to `.env.local` and to your hosting environment, then restart the app:

```env
RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL="Sexkul <contact@your-verified-domain.com>"
CONTACT_TO_EMAIL=sexed.mitchell@gmail.com
```

Verify the sender domain in Resend before sending to visitors or your inbox. The route uses `POST https://api.resend.com/emails`; the visitor's email is the `reply_to`, and the destination is fixed by `CONTACT_TO_EMAIL`. No API key is exposed to the browser. See https://resend.com/docs/api-reference/emails/send-email.

The form includes server validation, a hidden spam trap, origin checking, disabled submission during send, and error/success feedback. No live email is sent during project validation. Before public use, apply your hosting platform's rate limiting to `/api/contact`.

## Additional visual and shop enhancements

The supplied Boricuir screenshot is used for Boricuir/Boriqueer product names or slugs and their cart thumbnails. Other catalog images remain sourced from Stripe. The supplied `logo-badge.svg` is trimmed into `sexkul-brand-logo.svg` for clear navigation and footer use, without changing the original. The home hero uses the existing white-background portrait with brand pens and colored squares. Blog cards, About sections, and contact surfaces use coordinated gradients.

Product prices appear below names. Quantity controls honor inventory, existing cart quantities, and the checkout limit of 10 per product. Adding a product adds the selected quantity rather than one item.

### Tailwind styling
The global stylesheet now contains only Tailwind directives. `lib/styles/site.ts` holds utility declarations, and `lib/styles/variants.json` defines scoped selectors and responsive variants that preserve the existing cascade. `tailwind.config.cjs` registers these variants and entrance keyframes. New About and footer styles use utilities directly in their components. Run `npm ci` to install the included Tailwind/PostCSS dependencies.

### About checkerboard palettes
`components/AboutCheckerboard.tsx` preserves both designs. The About hero uses the brand palette by default. For Pride or another occasion, change `<AboutCheckerboard />` to `<AboutCheckerboard palette="pride" />`. All products, including digital Boricuir, use the same image presentation.

### Brand fonts
Fonts load locally through `next/font/local`: Loubag UltraLight for brand/display headings, The Seasons Bold for body copy, and Wedges for the playful home slogan. The supplied Loubag file is UltraLight, rather than the Regular/Bold styles shown in the guide. The supplied archives are personal/demo editions; replace them with appropriately licensed webfont editions before publishing the commercial store. License notices are retained in `font-licenses`.

### Contact and login visuals
Contact reuses the mission iPad graphic with conversation cards. Login is picture-free, with decorative circles and a responsive sign-in/sign-up card. Existing photo assets are retained for future use. Prices and email fields continue to use a readable font.

### Shipping checkout
The cart now opens `/checkout`, where signed-in customers enter a Puerto Rico or US shipping address. The API validates it and creates a Stripe customer with shipping details before opening hosted Checkout for review/payment. The existing verified Stripe webhook stores final shipping details in orders, which now display the delivery address. No new database migration is required for projects using the included schema. No shipping fees were added. Test the full payment/webhook flow using Stripe test mode before accepting live orders.

### Password recovery setup
In Supabase Authentication → URL Configuration, set the production Site URL and add these Redirect URLs (also add equivalents for your local development URL):
- `https://YOUR_DOMAIN/api/auth/callback`
- `https://YOUR_DOMAIN/api/auth/callback?flow=recovery`

The default Supabase recovery email template must keep `{{ .ConfirmationURL }}` as its link. The app sends recovery requests using PKCE; open that link in the same browser used to request it. Alternatively, the recovery email template can use `{{ .SiteURL }}/api/auth/callback?token_hash={{ .TokenHash }}&type=recovery&flow=recovery` for token-hash verification.

The callback exchanges/verifies the recovery link, sets a ten-minute HttpOnly recovery marker, and opens `/reset-password`. The server action validates the authenticated recovery user and matching passwords before changing the password. A successful reset signs out the recovery session and asks the user to log in again. Expired/used links show a request-new-link screen. No email was sent during automated checks; test email delivery and the full flow in your configured Supabase project.

### Expanded editorial articles
The two featured articles have longer Spanish rich-text content, with activities, conversation examples, and linked resources. Editable HTML copies are in `content/articles`; the demo uses `lib/featured-post-content.ts`. The cover illustrations combine the user-supplied SVG Repo children, reading, and laptop/books artwork in native SVG compositions.

For an existing Supabase database, run `supabase/blog_content_refresh.sql` in the SQL Editor once. It updates only the two featured slugs and preserves authors, publication dates, and publication status. Review any custom edits before running it. Fresh installations using `schema.sql` already include these updates. No live database was changed during this update.

## Order history, paid invoices and admin draft protection

### Apply before testing checkout
1. Run `supabase/orders_stripe_migration.sql` in the existing Supabase project's SQL Editor. Do not rerun the full schema on an existing database. The migration fixes Stripe `prod_…` IDs being cast to UUIDs and adds a separate Stripe product reference while preserving existing orders. New installations using `schema.sql` already include the fix.
2. Configure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and the server-only `SUPABASE_SERVICE_ROLE_KEY`. Keep the Stripe account and test/live mode consistent. Register `/api/stripe/webhook` for **checkout.session.completed** and **checkout.session.async_payment_succeeded**.
3. In Stripe **Settings → Business → Customer emails**, enable **Successful payments**. New Checkout sessions enable `invoice_creation`, so Stripe sends the paid invoice summary with invoice/receipt PDF links after successful payment. Check Stripe's invoice-generation pricing and configure business/branding details. Test-mode automated receipts have Stripe's testing restrictions; verify email behavior using Stripe's documented test process. Existing payments are not retroactively invoiced or emailed.

Sources: https://docs.stripe.com/receipts and https://docs.stripe.com/checkout/fulfillment.

### Purchase recovery and ownership
The signed-in order history now imports completed paid Checkout sessions from Stripe using the account's `user_id` metadata on the session or customer. It paginates customers, sessions and line items, preserves the actual purchase timestamp, and explicitly filters displayed orders by the signed-in user. Matching email alone never exposes or claims a purchase. Purchases created outside this website without account metadata need a verified administrative ownership mapping before they can be imported; arbitrary standalone Stripe charges are not treated as storefront orders. Deleted customers cannot be recovered automatically. API/configuration failures show a retryable message rather than a misleading empty history.

The signed webhook and authenticated return page share an idempotent fulfillment function. Database transaction locking prevents concurrent duplicate orders. Unpaid sessions create no paid order. Stripe line items provide product names, quantities and prices, rather than client cart metadata. This change records purchases; it does not introduce Stripe stock reservations or refund synchronization.

The cart clears only after the server verifies a completed paid/free session belongs to the signed-in user. A local completion marker prevents refreshing the same success page from clearing newly added items. Pending or unverifiable payments preserve the cart. Cart closing keeps the drawer mounted for its exit animation and respects reduced motion.

### Admin changes
Product and blog forms detect unsaved text, checkbox, image and rich-text changes. Clearing, canceling, switching records/tabs, leaving through links, browser Back/Forward and logout ask before discarding. Saves and uploads block discarding until complete. Reloading or closing the browser uses the browser's required native unsaved-changes warning; in-app confirmations use the branded SweetAlert dialog. Blog list titles use a larger The Seasons font with compact spacing and smaller author metadata.

### Validation
Run `npm ci`, `npm run test:orders`, and `npm run build`. The included fulfillment tests use mocks and never create a payment or send email. Additional DOM checks covered discard/cancel/reset behavior, the cart exit lifecycle, and once-per-session cart clearing. Complete a Stripe test purchase with your configured Supabase database and webhook to verify deployment credentials and end-to-end delivery.

## Mobile navigation and new blog covers
The supplied `education-4.jpg` belongs to **Hablar de sexualidad humana con jóvenes**; `learn-and-play-3.jpg` belongs to **El juego también enseña**. The demo and fresh schema use those files. For your existing database, run **`supabase/blog_cover_images.sql`** once in Supabase SQL Editor. It updates only those two article covers, preserving content, authors and publication status. Article covers display at their natural aspect ratio so illustration text is not cropped.

At the existing mobile-menu breakpoint (1250px), account identity, orders, admin access (for admins), and confirmed logout appear directly inside the menu. At 650px and below, purchase buttons span their available width; the Home blog header link moves below the cards as a pink button; the Home products header link is hidden while the existing Explore button remains. Admin/About/Blog hero titles scale down on phones. About grid tracks and long headings can shrink and wrap; decorative overflow is clipped on the About page. All visible Spanish basket text now uses “canasta”; internal storage keys remain compatible with existing saved baskets.

## Branded cover artwork
The current covers are `public/images/blog-education-branded.png` and `public/images/blog-play-branded.png`. They use the supplied wide education image and an enhanced 1672 × 941 version of the play image. Original assets remain available. Full edit prompts and output dimensions are in `IMAGE_EDITS.md`.

For existing database posts, run `supabase/blog_cover_images.sql` again to select these new filenames. The demo, fresh schema and content refresh script already use the new covers. The home checkerboard and checkered divider now have zero border, padding and grid gap; the hero content spacing is preserved.


## Latest checkout and email enhancements

Read `SETUP_ENHANCEMENTS.md` for the required guest-order migration, Stripe shipping rate IDs and tax settings, Supabase authentication email templates, Resend setup, PayPal eligibility, and verification steps.
