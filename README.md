# Craftline — Next.js prototype

A working Next.js (App Router) build of the Craftline wireframes: an AI-assisted,
socially driven marketplace for handmade goods.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploying to the cloud

Once you've tested locally, the easiest path for a Next.js app is **Vercel**
(made by the Next.js team, free tier is enough for a capstone project):

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click
   **Add New → Project**, and select your repo.
3. Vercel auto-detects Next.js — leave all build settings on default and
   click **Deploy**.
4. You'll get a live `https://your-project.vercel.app` URL a minute or two
   later. Every future push to your main branch auto-redeploys it.

Alternatives that also work out of the box: **Netlify** (similar flow to
Vercel) or **Render**. Any host that runs `npm run build` then `npm run
start` will work, since this project uses no special server config.

## Pages

| Route              | Purpose                                   |
|---------------------|--------------------------------------------|
| `/`                 | Home — hero, category picker, featured products, impact band |
| `/about`             | About Us                                   |
| `/impact`            | Impact report                              |
| `/shop`              | Product listing (PLP) — multi-select craft chips, no sidebar |
| `/product/[id]`      | Product detail (PDP)                       |
| `/search`            | Search results                             |
| `/cart`              | Cart                                       |
| `/checkout`          | 3-step checkout wizard (Shipping → Payment → Review), UPI + Cash on Delivery |
| `/confirmation`      | Order confirmation                         |
| `/artisan`           | Artisan profile                            |
| `/craft`             | "Understand the Craft" hub — links to each craft's sub-page |
| `/craft/[slug]`      | Per-craft detail page (crochet, pottery, weaving, woodwork, jewelry, home-decor) |
| `/login`             | Sign in / create account                   |
| `/logout`            | Signed-out confirmation                    |
| `/account`           | Customer account / order history           |
| `/dashboard`         | Artisan seller dashboard                   |
| `/ai-match`          | AI craft-matching chatbot                  |
| `/contact`           | Contact Us                                 |
| `/faq`               | Frequently asked questions                 |
| `/feedback`          | Leave feedback                             |

## Structure

- `app/` — one folder per route (App Router), each with its own `page.js`
- `components/` — shared `Header`, `Footer`, `ProductCard`, `AIFab`
- `lib/data.js` — mock product/category/order data standing in for the database
- `app/globals.css` — design tokens (color, type) and shared component styles

## Notes

This is a front-end prototype: the AI matching chat runs on local component
state, not a real backend or AI API. `lib/data.js` holds mock product/
artisan/order data standing in for a database — swap it for real API calls
(e.g. to a Supabase/Next.js API route) when wiring up the backend described
in the product brief.

**The cart is real, not mock data.** It lives in `lib/cart-context.js` (React
Context) and persists to the browser's `localStorage`, so it survives page
reloads and navigation within a session:
- Adding a product on the PDP ("Add to cart" / "Buy now") calls `addToCart`
  and updates the shared cart everywhere — the header badge, the Cart page,
  and Checkout all read from the same state.
- Placing an order (`placeOrder` in checkout) snapshots the cart into
  `lastOrder`, empties the live cart, and the Confirmation page reads that
  snapshot — so the receipt still shows the right order even though the cart
  itself is now empty.
- Visiting `/checkout` or `/confirmation` with nothing in the cart / no
  recent order shows a friendly empty state instead of breaking.
- This is still client-only storage, not a real order system: it resets if
  the user clears their browser data, and isn't shared across devices. Swap
  `placeOrder` for a real API call (e.g. POST to `/api/orders`) when you add
  a backend, and keep the same Context shape so the UI doesn't need to change.

## Keeping dependencies patched

This project pins `next` to a specific version rather than a loose range, so
security patches don't apply themselves. Before you deploy (and periodically
after), run:

```bash
npm audit
```

If it reports vulnerabilities, check whether a patched version exists for
your Next.js major version first (`npm install next@<patched-version>`)
before reaching for `npm audit fix --force`, since that can jump major
versions and introduce breaking changes. As of this project's last update,
it runs Next.js 16.3.5 with 0 known vulnerabilities.

### Payment methods

Checkout supports **UPI** and **Cash on Delivery**. The UPI option shows a
QR code at `public/upi-qr.png` — right now this is a **sample placeholder**
encoding a fake UPI ID (`craftline@upi`), just so something real and
scannable renders instead of a gray box. Swap in your actual merchant QR
before going live:

1. Get your real UPI QR code image from your bank or payment provider.
2. Replace `public/upi-qr.png` with it (same filename, or update the `src`
   in `app/checkout/page.js` if you rename it).

There's no reference-ID field — the customer just scans and pays. If you
later need to confirm payment server-side, that's done by verifying against
your UPI provider's webhook/API, not by trusting a user-entered ID.

Cash on Delivery has no extra fields — it just shows a short note to the
customer at checkout.

