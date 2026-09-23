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

This is a front-end prototype: cart, checkout, and the AI matching chat run on
local component state, not a real backend, database, or payment/AI API. Swap
`lib/data.js` for real API calls (e.g. to a Supabase/Next.js API route) when
wiring up the backend described in the product brief.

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

Checkout supports **UPI** and **Cash on Delivery**. The UPI option currently
shows a dashed placeholder box where your real UPI QR code image goes. To
wire in the real code:

1. Save your UPI QR code image as `public/upi-qr.png` (or `.jpg`/`.svg`).
2. In `app/checkout/page.js`, replace the dashed placeholder `<div>` (search
   for `QR code goes here`) with:
   ```jsx
   <img src="/upi-qr.png" alt="UPI QR code" style={{ width: 96, height: 96, borderRadius: 8 }} />
   ```
3. The "UPI transaction / reference ID" field is a plain text input for now —
   for real payment confirmation you'd verify this against your UPI provider's
   webhook/API rather than trusting user input directly.

Cash on Delivery has no extra fields — it just shows a short note to the
customer at checkout.

