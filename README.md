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
   **Environment Variables** and add the same two values from your
   `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
   Without these, login/signup will show the "Supabase isn't configured"
   message on the live site. Then click **Deploy**.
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
   turn this off: in your Supabase project, go to **Authentication →
   Providers → Email** and toggle off "Confirm email". Leave it **on** for
   anything resembling production.

That's it — no table setup needed. Supabase's built-in `auth.users` table
handles accounts automatically; first/last name and role ("customer" or
"artisan") are stored in each user's metadata.

### How it works

- `lib/supabase-client.js` creates the Supabase client from your env vars.
  If they're missing, the app doesn't crash — every sign-in/sign-up attempt
  shows a clear "Supabase isn't configured yet" message instead.
- `lib/auth-context.js` wraps `supabase.auth.signUp`, `signInWithPassword`,
  and `signOut`, and listens for session changes so `currentUser` stays in
  sync everywhere (including across browser tabs).
- **Create account** asks for first name, last name, email, and password,
  validates them client-side (password 6+ characters), and lets Supabase
  handle uniqueness — signing up with an already-registered email returns a
  clear error.
- **Sign in** only succeeds on a real email + password match; anything else
  shows "Invalid email or password."
- The header's account icon reflects real session state (`/account` when
  signed in, `/login` otherwise), `/account` redirects unauthenticated
  visitors to `/login`, and `/logout` calls `supabase.auth.signOut()`.
- Signing up or in as "I'm an artisan" routes to `/dashboard`; "I'm a
  customer" routes to `/`.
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

