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
3. Vercel auto-detects Next.js — before clicking Deploy, expand
   **Environment Variables** and add all three values from your
   `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `RESEND_API_KEY`). Without the first two, login/signup shows "Supabase
   isn't configured"; without the third, the contact form shows a sending
   error. Then click **Deploy**.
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

**Login and account creation use real Supabase Auth** — not localStorage,
not a mock. Accounts are stored in an actual database (Postgres, managed by
Supabase), and passwords are hashed server-side by Supabase, never stored or
compared in plain text by this app.

### Set up your free Supabase project (~5 minutes)

1. Go to [supabase.com](https://supabase.com), sign up free, and create a
   new project (pick any name/region; the free tier is plenty for this).
2. In your project, go to **Settings → API**. Copy the **Project URL** and
   the **anon public** key.
3. In this folder, copy the example env file and fill in those two values:
   ```bash
   cp .env.local.example .env.local
   ```
   Then edit `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```
4. Restart `npm run dev` if it was already running — Next.js only reads env
   files on startup.
5. By default, Supabase requires email confirmation before a new account can
   sign in (it emails a confirmation link). For faster local testing, you can
   turn this off: go to **Authentication → Sign In / Providers**, scroll to
   **User Signups**, and toggle off "Confirm email". Leave it **on** for
   anything resembling production.
6. **Run the table setup SQL**: open your project's **SQL Editor** (left
   sidebar) → **New query**, paste in the entire contents of
   `supabase/schema.sql` from this project, and click **Run**. This creates
   the `orders`, `addresses`, `products`, and `artisans` tables (with Row
   Level Security so users can only ever see their own orders/addresses),
   and seeds the product catalog so the shop isn't empty on first run.

That's it. Supabase's built-in `auth.users` table handles accounts
automatically (first/last name, phone, and role live in each user's
metadata); the SQL above adds the rest of the schema this app needs.

### How it works

- `lib/supabase-client.js` creates the Supabase client from your env vars.
  If they're missing, the app doesn't crash — every Supabase-backed action
  shows a clear "Supabase isn't configured yet" message instead.
- `lib/auth-context.js` wraps `supabase.auth.signUp`, `signInWithPassword`,
  and `signOut`, and listens for session changes so `currentUser` stays in
  sync everywhere (including across browser tabs).
- **Create account** asks for first name, last name, phone number, email,
  and password — all required, validated client-side (password 6+
  characters, phone format checked) — and lets Supabase handle email
  uniqueness, returning a clear error on an already-registered email.
- **Sign in** only succeeds on a real email + password match; anything else
  shows "Invalid email or password."
- The header's account icon reflects real session state (`/account` when
  signed in, `/login` otherwise), `/account` redirects unauthenticated
  visitors to `/login`, and `/logout` calls `supabase.auth.signOut()`.
- Signing up or in as "I'm an artisan" routes to `/dashboard`; "I'm a
  customer" routes to `/`.
- **Checkout requires an account** (orders are tied to a `user_id`), and all
  shipping fields are required — trying to continue with any left blank
  shows an inline error under that field instead of silently proceeding.
- **Orders and addresses are real, per-user database rows**, not mock data.
  `lib/orders.js` wraps them:
  - Placing an order inserts a row into `orders` (items, totals, payment
    method, shipping address, tied to `user_id`) and a row into `addresses`
    (so it shows up under Saved Addresses next time), then clears the cart
    and takes you to `/confirmation?order=<id>`, which fetches that exact
    order back from Supabase.
  - `/account`'s **Order History** tab fetches only the signed-in user's
    orders — Row Level Security enforces this server-side too, so even a
    tampered client-side request can't return another user's orders.
  - **Saved Addresses** likewise fetches only that user's saved addresses.
- **The product catalog is real data too** — `lib/catalog.js` fetches
  products and artisan profiles from the `products`/`artisans` tables
  (public read access, no login needed) instead of a hardcoded array. Home,
  Shop, Search, the AI match chat, the Artisan page, and the PDP all pull
  from here now. Categories, craft-page process descriptions, and other
  page copy remain plain static content in `lib/data.js` — genuinely static
  text doesn't need a database table.
- Free-tier limits: Supabase's free plan allows up to 50,000 monthly active
  users and pauses the project after a week of no API requests (it wakes
  back up automatically on the next request, just a few seconds slower) —
  both are non-issues for a capstone project.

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

### Product images, prices and descriptions

Everything about a product lives in one row of the `products` table (see
`supabase/schema.sql`): name, price, category, `description`, `image_url`,
`gallery_urls` (extra thumbnails), `stock_count`, `materials`,
`production_time`, and `sort_order` (controls the order on Home/Shop). The
site reads it all from there via `lib/catalog.js`, and `components/ProductImage.js`
draws the image (falling back to a gradient if a product has none yet).

**First-time setup** runs `supabase/schema.sql` once (it creates every table and the starting products). **Later updates to the
products** use the small `supabase/update-products.sql` instead (see below), so you don't have to re-run the whole schema.

**What's in the shop right now.** There are 50 products, one photo file each in `public/products/` (`{id}-1.jpg`), and
every craft has real products:
- **Crochet** (18), **Pottery** (7: jug, pots, cup, jar) and **Woodwork** (7: mugs, cups, tankards).
- **Grass Weaving** (6): coiled grass baskets, bowls and a tray. This craft used to be called "Weaving".
- **Warli Art** (6): Warli-style paintings. This craft used to be called "Jewelry".
- **Home Decor** (6): framed Madhubani-style paintings.
- **Prices and stock are placeholders on every product.** `materials` and `production_time` are blank, so those lines
  just don't show on a product page until you fill them in.

**Renaming a craft** touches a few places, all in code: the `categories` list and the text for each craft in
`lib/data.js`, the related-crafts list in `lib/related.js`, and the craft words in `lib/matcher.js`. The product rows
in Supabase carry the craft name in their `category` column, so change those too (the SQL script does it for the
current names). Craft page addresses follow the name (`/craft/grass-weaving`, `/craft/warli-art`).

**To swap in a different picture later:** save the new photo over the file with the same name, e.g. replace
`public/products/4-1.jpg`, then hard-refresh. No database change needed. Landscape 4:3 (around 1200x900) looks best; any
other shape is fitted onto a soft background. Send photos to Claude to have them converted the same way as these.

**To bring an existing database up to date:** paste `supabase/update-products.sql` into the Supabase SQL Editor and Run. It
replaces the earlier placeholder products with the list above, is safe to run again, and never touches products you added
yourself, orders, addresses or wishlists.

Adding a **new product** is the same idea: add a row in the Table Editor with
its price, description and image link, and it shows up everywhere (Home, Shop,
Search, AI match, its own product page).

### How the AI chat and search find products

Open **Ask AI** (the button at the bottom right of every page, or `/ai-match`) and type what you want. The same search
powers the search box in the header (`/search?q=...`). It lives in `lib/matcher.js`.

It is **rule-based search over your real products, not a language model**. That means it needs no API key, costs
nothing, is instant, and can never invent a product: everything it shows exists in your `products` table. It reads each
product's name, craft, description and price, and understands:
- **product names** in any word order ("pink ruffle coaster" finds exactly that one first)
- **everyday words** (toy/plushie -> the plush animals, purse/wallet -> pouch, rabbit -> bunny, "key ring" -> keychain)
- **colours as families** (blue also finds navy, teal and mint)
- **small typos** ("keychian", "octupus"): it tells the shopper what it searched for instead
- **budgets** ("under 300", "between 400 and 600", "2k"), **crafts**, **occasions** (birthday...), "cheap"
- **small talk** ("hi", "thanks", "help") and "show all"

Because the words come from the catalogue itself, **a new product is searchable the moment you add it**: its name and
description are the search words. To teach it new everyday words (say "tote" should also find "bag"), add a line to the
`ALIASES` list at the top of `lib/matcher.js`. When nothing matches it says so honestly and shows the cheapest pieces.
If you later want true free-form understanding ("something cozy for a toddler's room"), that needs a real language
model behind it; the answer would still be limited to products in your table.

### "My products aren't showing" — check this first

Open **http://localhost:3000/api/diagnose** while `npm run dev` is running. It reads your real database and
tells you in plain English whether it is up to date, e.g. *"Your database is OUT OF DATE: it has 12 products
(2 Crochet...), but the latest schema.sql creates 27..."*. The quickest fix is to paste `supabase/update-products.sql` into the Supabase SQL Editor and click Run: it only updates the
17 Crochet products, never deletes anything, and is safe to run again. (The full `supabase/schema.sql` also works, but because it
contains `drop policy` lines Supabase may show a "destructive operation" warning: click **Run this query**; if you cancel it,
nothing runs.) Then hard-refresh the shop (Ctrl+Shift+R). If it reports a
different problem (missing table, missing keys) it says so. While running locally, the Shop page also shows a yellow "Developer note" when your database has fewer products than this
version expects (it never appears in a production build). Delete `app/api/diagnose/route.js` before launch.
If a product's photo file is missing, the shop shows its gradient instead of a broken image.

### What "You may also like" shows

`lib/related.js` picks the four products under "You may also like" on each product page: first other pieces from
the **same craft**, nearest in price first, so a crochet piece suggests other crochet pieces. Only when a craft has
fewer than four others (e.g. pottery has two) does it fill the rest from closely related crafts (pottery falls back to
home decor and woodwork). It never suggests the product you are already viewing. To change which crafts count as
related, edit the `RELATED_CRAFTS` list at the top of that file.

### Contact form

"Send message" on `/contact` now sends a real email server-side via
[Resend](https://resend.com), landing in `craftlinehaven@gmail.com` — no
mail app needs to open, nothing for the visitor to do but submit the form.

**Set it up (~3 minutes):**

1. Go to [resend.com](https://resend.com) and sign up **using
   `craftlinehaven@gmail.com`** as the account email. This matters: without
   a verified custom domain, Resend's free tier only lets you send to the
   address you signed up with. Signing up with the same address the form
   sends to sidesteps needing a domain entirely.
2. In Resend, go to **API Keys** → **Create API Key** (default permissions
   are fine). Copy it.
3. In `.env.local`, set:
   ```
   RESEND_API_KEY=your-resend-api-key
   ```
   (No `NEXT_PUBLIC_` prefix — this one must stay server-only.)
4. Restart `npm run dev`.
5. Test it: submit the contact form, then check the `craftlinehaven@gmail.com`
   inbox (and spam folder — Resend's shared test sender can land there
   until you verify your own domain later).

**How it works:** `app/api/contact/route.js` is a Next.js Route Handler —
server-only code the browser never sees, which is exactly where an API key
like this belongs. It receives the form fields, calls Resend's API, and
returns success/failure to the page, which shows a real error message if
sending fails (e.g. `RESEND_API_KEY` missing) instead of silently pretending
it worked.

**Free tier limits:** 3,000 emails/month, 100/day — more than enough here.
Emails send from Resend's shared address (`onboarding@resend.dev`) until you
verify your own domain in Resend, which also improves deliverability (less
likely to land in spam) — optional, not required for this to work.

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

