-- Run this once in Supabase: SQL Editor -> New query -> paste all of this -> Run.
-- Creates the two tables the app needs for real per-user order + address storage,
-- with Row Level Security so each user can only ever see their own rows.

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  items jsonb not null,
  subtotal numeric not null,
  shipping numeric not null,
  impact numeric not null,
  total numeric not null,
  payment_method text not null,
  shipping_address jsonb not null,
  status text not null default 'Placed',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users can view their own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can insert their own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);


create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  first_name text not null,
  last_name text not null,
  address text not null,
  city text not null,
  state text not null default '',
  pin_code text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

-- safe to run even if the table already existed from an earlier version of this schema
alter table public.addresses add column if not exists state text not null default '';

alter table public.addresses enable row level security;

create policy "Users can view their own addresses"
  on public.addresses for select
  using (auth.uid() = user_id);

create policy "Users can insert their own addresses"
  on public.addresses for insert
  with check (auth.uid() = user_id);

-- Speeds up "orders for this user" / "addresses for this user" lookups
create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists addresses_user_id_idx on public.addresses(user_id);


-- ===== Public catalog data: products & artisans =====
-- Unlike orders/addresses, these are public — anyone (including signed-out
-- visitors) can read the catalog, so RLS here allows SELECT to everyone.

create table if not exists public.artisans (
  slug text primary key,
  name text not null,
  bio text not null,
  products_count int not null default 0,
  sold_count int not null default 0,
  rating numeric not null default 0,
  member_since int not null
);

alter table public.artisans enable row level security;

create policy "Anyone can view artisans"
  on public.artisans for select
  using (true);


create table if not exists public.products (
  id text primary key,
  name text not null,
  artisan_name text not null,
  artisan_slug text not null references public.artisans(slug),
  price numeric not null,
  category text not null,
  gradient text not null
);

alter table public.products enable row level security;

create policy "Anyone can view products"
  on public.products for select
  using (true);

create index if not exists products_category_idx on public.products(category);
create index if not exists products_artisan_slug_idx on public.products(artisan_slug);


-- Seed data — matches what was previously hardcoded in lib/data.js,
-- so nothing changes visually, only where it's stored.
insert into public.artisans (slug, name, bio, products_count, sold_count, rating, member_since)
values (
  'knot-and-thread',
  'Knot & Thread',
  'Independent crochet studio based in Hyderabad, working with natural fibres.',
  42, 1150, 4.8, 2024
)
on conflict (slug) do nothing;

insert into public.products (id, name, artisan_name, artisan_slug, price, category, gradient)
values
  ('1',  'Handwoven Basket 1',  'Artisan Studio 1',  'knot-and-thread', 1350, 'Pottery',    'linear-gradient(135deg,#7EC1EC,#4ADE80)'),
  ('2',  'Handwoven Basket 2',  'Artisan Studio 2',  'knot-and-thread', 1500, 'Weaving',    'linear-gradient(135deg,#FFE58A,#7C5CFC)'),
  ('3',  'Handwoven Basket 3',  'Artisan Studio 3',  'knot-and-thread', 1650, 'Woodwork',   'linear-gradient(135deg,#4ADE80,#4A90D9)'),
  ('4',  'Handwoven Basket 4',  'Artisan Studio 4',  'knot-and-thread', 1800, 'Jewelry',    'linear-gradient(135deg,#BFDFF5,#C4B0FF)'),
  ('5',  'Handwoven Basket 5',  'Artisan Studio 5',  'knot-and-thread', 1950, 'Home Decor', 'linear-gradient(135deg,#7EC1EC,#4ADE80)'),
  ('6',  'Handwoven Basket 6',  'Artisan Studio 6',  'knot-and-thread', 2100, 'Crochet',    'linear-gradient(135deg,#FFE58A,#7C5CFC)'),
  ('7',  'Handwoven Basket 7',  'Artisan Studio 7',  'knot-and-thread', 2250, 'Pottery',    'linear-gradient(135deg,#4ADE80,#4A90D9)'),
  ('8',  'Handwoven Basket 8',  'Artisan Studio 8',  'knot-and-thread', 2400, 'Weaving',    'linear-gradient(135deg,#BFDFF5,#C4B0FF)'),
  ('9',  'Handwoven Basket 9',  'Artisan Studio 9',  'knot-and-thread', 2550, 'Woodwork',   'linear-gradient(135deg,#7EC1EC,#4ADE80)'),
  ('10', 'Handwoven Basket 10', 'Artisan Studio 10', 'knot-and-thread', 2700, 'Jewelry',    'linear-gradient(135deg,#FFE58A,#7C5CFC)'),
  ('11', 'Handwoven Basket 11', 'Artisan Studio 11', 'knot-and-thread', 2850, 'Home Decor', 'linear-gradient(135deg,#4ADE80,#4A90D9)'),
  ('12', 'Handwoven Basket 12', 'Artisan Studio 12', 'knot-and-thread', 3000, 'Crochet',    'linear-gradient(135deg,#BFDFF5,#C4B0FF)')
on conflict (id) do nothing;


-- ===== Wishlist =====
-- Per-user saved products, same private-per-user pattern as orders/addresses.

create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  product_id text references public.products(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.wishlist_items enable row level security;

create policy "Users can view their own wishlist"
  on public.wishlist_items for select
  using (auth.uid() = user_id);

create policy "Users can add to their own wishlist"
  on public.wishlist_items for insert
  with check (auth.uid() = user_id);

create policy "Users can remove from their own wishlist"
  on public.wishlist_items for delete
  using (auth.uid() = user_id);

create index if not exists wishlist_items_user_id_idx on public.wishlist_items(user_id);
