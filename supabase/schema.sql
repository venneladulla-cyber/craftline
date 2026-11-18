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

drop policy if exists "Users can view their own orders" on public.orders;
create policy "Users can view their own orders"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own orders" on public.orders;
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

drop policy if exists "Users can view their own addresses" on public.addresses;
create policy "Users can view their own addresses"
  on public.addresses for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own addresses" on public.addresses;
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

drop policy if exists "Anyone can view artisans" on public.artisans;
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
  gradient text not null,
  description text not null default '',
  image_url text,                                -- main image: a path under /public, or any https URL (e.g. Supabase Storage)
  gallery_urls text[] not null default '{}',     -- extra images shown as thumbnails on the product page
  stock_count int not null default 0,
  materials text not null default '',
  production_time text not null default '',
  sort_order int not null default 0
);

-- safe to run even if "products" already existed from an earlier version of this schema
alter table public.products add column if not exists description text not null default '';
alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists gallery_urls text[] not null default '{}';
alter table public.products add column if not exists stock_count int not null default 0;
alter table public.products add column if not exists materials text not null default '';
alter table public.products add column if not exists production_time text not null default '';
alter table public.products add column if not exists sort_order int not null default 0;

alter table public.products enable row level security;

drop policy if exists "Anyone can view products" on public.products;
create policy "Anyone can view products"
  on public.products for select
  using (true);

create index if not exists products_category_idx on public.products(category);
create index if not exists products_artisan_slug_idx on public.products(artisan_slug);


-- Seed data. Uses "upsert", so re-running this file also UPDATES existing rows
-- (that's how products from the earlier version pick up their new names, images, etc.).
-- Images live in this project's public/products/ folder, one file per product ({id}-1.jpg).
-- 50 products with real photos: 18 Crochet, 7 Pottery, 7 Woodwork, 6 Grass Weaving, 6 Warli Art and
-- 6 Home Decor (framed Madhubani-style paintings). Prices and stock are placeholders everywhere.
insert into public.artisans (slug, name, bio, products_count, sold_count, rating, member_since)
values
  ('knot-and-thread', 'Knot & Thread', 'Independent crochet and weaving studio based in Hyderabad, working with natural fibres.', 42, 1150, 4.8, 2024),
  ('clay-and-co', 'Clay & Co.', 'Small-batch stoneware pottery made in Auroville, fired in a wood-fuelled kiln.', 28, 640, 4.9, 2024),
  ('studio-meera', 'Studio Meera', 'Handloom textiles woven by a family of weavers in Jaipur using natural dyes.', 19, 410, 4.7, 2025),
  ('heartwood-works', 'Heartwood Works', 'Reclaimed-wood carving and turning, made one piece at a time in Mysuru.', 15, 280, 4.8, 2025),
  ('bead-and-brass', 'Bead & Brass', 'Handmade jewellery in clay beads and recycled brass from a studio in Hyderabad.', 33, 760, 4.6, 2024),
  ('loom-and-leaf', 'Loom & Leaf', 'Macramé and home accents knotted by hand from cotton cord and natural fibres.', 22, 520, 4.7, 2025),
  ('warli-art-studio', 'Warli Art Studio', 'Hand-painted Warli-style art on cloth and canvas.', 6, 0, 4.8, 2025)
on conflict (slug) do update set
  name = excluded.name, bio = excluded.bio, products_count = excluded.products_count,
  sold_count = excluded.sold_count, rating = excluded.rating, member_since = excluded.member_since;

insert into public.products
  (id, name, artisan_name, artisan_slug, price, category, gradient, description, image_url, gallery_urls, stock_count, materials, production_time, sort_order)
values
  ('6', 'Pink Ruffle Coaster', 'Knot & Thread', 'knot-and-thread', 450, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round hand-crocheted coaster in bubblegum pink, finished with a ruffled black popcorn-stitch edge. It sits flat, and also works as a base for a small plant pot or candle.',
   '/products/6-1.jpg', '{}', 5, '', '', 1),
  ('12', 'Plush Pink Octopus', 'Knot & Thread', 'knot-and-thread', 650, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A soft, squishy octopus crocheted in chunky pale-pink chenille-style yarn, with glossy black eyes and rounded little tentacles. A friendly companion for a desk, shelf or bed.',
   '/products/12-1.jpg', '{}', 5, '', '', 2),
  ('13', 'Rosebud Basket', 'Knot & Thread', 'knot-and-thread', 850, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little beige crochet basket overflowing with pink rosebuds on green stems. It''s a bouquet that never wilts, lovely as a gift or a desk decoration.',
   '/products/13-1.jpg', '{}', 5, '', '', 3),
  ('14', 'Petal Mandala Mat – Crimson', 'Knot & Thread', 'knot-and-thread', 550, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round crochet mat with eight raised cream petals on a crimson-and-pink variegated base, edged in cream. A pretty accent for a table, shelf or tray.',
   '/products/14-1.jpg', '{}', 5, '', '', 4),
  ('15', 'Petal Mandala Mat – Violet & Teal', 'Knot & Thread', 'knot-and-thread', 550, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round crochet mat worked in rings of cream, teal and deep purple, with a raised lilac-and-teal flower at its centre.',
   '/products/15-1.jpg', '{}', 5, '', '', 5),
  ('16', 'Crochet Heart Keychain', 'Knot & Thread', 'knot-and-thread', 250, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A plump little heart crocheted in bright red and attached to a metal key ring. A small gift for someone special, or just a treat for yourself.',
   '/products/16-1.jpg', '{}', 5, '', '', 6),
  ('17', 'Puff Flower Charm – Navy & Lime', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A five-petal puff flower in navy with lime-green centres, hanging from a braided crochet loop. Hang it on a bag, a zip or a bunch of keys.',
   '/products/17-1.jpg', '{}', 5, '', '', 7),
  ('18', 'Mini Octopus Keychain – Mint', 'Knot & Thread', 'knot-and-thread', 350, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A tiny plush octopus in soft mint-green yarn, with glossy black eyes and a metal key ring on top. Small enough to clip anywhere.',
   '/products/18-1.jpg', '{}', 5, '', '', 8),
  ('19', 'Tulip Bud Coasters with Basket', 'Knot & Thread', 'knot-and-thread', 650, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Two white crochet coasters edged with pink tulip buds and green leaves, with a small beige basket to keep them in.',
   '/products/19-1.jpg', '{}', 5, '', '', 9),
  ('20', 'Crochet Bow Keychain – Pink', 'Knot & Thread', 'knot-and-thread', 250, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little bubblegum-pink crochet bow with trailing ribbon tails, on a silver-tone key ring.',
   '/products/20-1.jpg', '{}', 5, '', '', 10),
  ('21', 'Puff Flower Bag Charm – Purple & White', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A purple-and-white puff flower on a braided purple loop, shown clipped to a handbag. A quick way to dress up any bag.',
   '/products/21-1.jpg', '{}', 5, '', '', 11),
  ('22', 'Drawstring Pouch – Navy', 'Knot & Thread', 'knot-and-thread', 450, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small navy crochet pouch with a contrasting white drawstring cord, handy for earbuds, jewellery or little treasures.',
   '/products/22-1.jpg', '{}', 5, '', '', 12),
  ('23', 'Puff Flower Charm – Raspberry & White', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A white five-petal puff flower with raspberry-and-cream variegated centres, on a long braided loop.',
   '/products/23-1.jpg', '{}', 5, '', '', 13),
  ('24', 'Drawstring Pouch – Green', 'Knot & Thread', 'knot-and-thread', 450, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small apple-green crochet pouch with a navy drawstring cord, perfect for keeping small things together.',
   '/products/24-1.jpg', '{}', 5, '', '', 14),
  ('25', 'Sunflower Keychain', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A cheerful golden-yellow sunflower with a deep burgundy centre and a green leaf, on a metal key ring.',
   '/products/25-1.jpg', '{}', 5, '', '', 15),
  ('26', 'Bunny with Strawberry', 'Knot & Thread', 'knot-and-thread', 550, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little white crocheted bunny with floppy ears, hugging a pink strawberry.',
   '/products/26-1.jpg', '{}', 5, '', '', 16),
  ('27', 'Crochet Bow Keychain – Red', 'Knot & Thread', 'knot-and-thread', 250, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A bold red crochet bow with trailing ribbon tails, on a silver-tone key ring.',
   '/products/27-1.jpg', '{}', 5, '', '', 17),
  ('28', 'Rosebud Bouquet Basket', 'Knot & Thread', 'knot-and-thread', 900, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round beige crochet base filled with pink rosebuds on green stems, shown from above. A bouquet that never wilts.',
   '/products/28-1.jpg', '{}', 5, '', '', 18),
  ('1', 'Terracotta Jug with Lid', 'Clay & Co.', 'clay-and-co', 900, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A hand-shaped terracotta jug with a looped handle, a flared pouring lip and a band of incised pattern around the shoulder. It comes with its own matching lid.',
   '/products/1-1.jpg', '{}', 5, '', '', 21),
  ('7', 'Mini Clay Pot', 'Clay & Co.', 'clay-and-co', 250, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small, plain round clay pot with a wide rolled rim and a soft, matte surface. Sweet as a mini planter, a pen holder or just a shelf piece.',
   '/products/7-1.jpg', '{}', 5, '', '', 22),
  ('29', 'Round Clay Pot with Spout', 'Clay & Co.', 'clay-and-co', 450, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round terracotta pot with a pinched pouring spout, a flared rim and fine incised rings around the shoulder.',
   '/products/29-1.jpg', '{}', 5, '', '', 23),
  ('30', 'Terracotta Cup with Handle', 'Clay & Co.', 'clay-and-co', 400, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small footed terracotta cup with a looped handle and a scalloped, notched rim, shaped by hand.',
   '/products/30-1.jpg', '{}', 5, '', '', 24),
  ('31', 'Painted Mini Pot with Lid', 'Clay & Co.', 'clay-and-co', 350, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A miniature pot painted in a shimmering orange-and-gold finish, with a small lid that has little air holes in it.',
   '/products/31-1.jpg', '{}', 5, '', '', 25),
  ('32', 'Terracotta Pot with Lid Plate', 'Clay & Co.', 'clay-and-co', 750, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round-bellied terracotta pot with a band of incised pattern near the rim, shown with a shallow plate that sits on top as a lid.',
   '/products/32-1.jpg', '{}', 5, '', '', 26),
  ('33', 'Terracotta Lidded Jar', 'Clay & Co.', 'clay-and-co', 650, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round terracotta jar with a knobbed lid, decorated all over with bands of fine incised lines.',
   '/products/33-1.jpg', '{}', 5, '', '', 27),
  ('3', 'Carved Flower Wooden Mug', 'Heartwood Works', 'heartwood-works', 600, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small barrel-shaped wooden mug with a smooth handle and a carved flower of pointed petals on the side.',
   '/products/3-1.jpg', '{}', 5, '', '', 31),
  ('9', 'Good Morning Sunrise Wooden Cup', 'Heartwood Works', 'heartwood-works', 700, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A dark, polished wooden cup with a gently flared rim, engraved with "Good Morning", a rising sun and a steaming coffee cup.',
   '/products/9-1.jpg', '{}', 5, '', '', 32),
  ('34', 'Coffee Break Wooden Tankard', 'Heartwood Works', 'heartwood-works', 1100, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A tall, tapered wooden tankard with a metal lining and brass-coloured bands, engraved with a steaming cup and "Coffee Break".',
   '/products/34-1.jpg', '{}', 5, '', '', 33),
  ('35', 'Good Morning Barrel Mug – Style 1', 'Heartwood Works', 'heartwood-works', 950, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A rounded barrel mug in warm wood with a metal lining, brass-coloured bands and "Good Morning" engraved around it.',
   '/products/35-1.jpg', '{}', 5, '', '', 34),
  ('36', 'Good Morning Ridged Wooden Cup', 'Heartwood Works', 'heartwood-works', 650, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A dark wooden cup with three turned ridges around the middle and "Good Morning" engraved above and below.',
   '/products/36-1.jpg', '{}', 5, '', '', 35),
  ('37', 'Good Morning Barrel Mug – Style 2', 'Heartwood Works', 'heartwood-works', 950, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A rounded barrel mug in warm wood with a metal lining, brass-coloured bands and "Good Morning" engraved around it.',
   '/products/37-1.jpg', '{}', 5, '', '', 36),
  ('38', 'Star Coffee Wooden Tankard', 'Heartwood Works', 'heartwood-works', 1100, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A tall wooden tankard with a dark carved handle, brass-coloured bands and a "Star Coffee" emblem engraved on the front.',
   '/products/38-1.jpg', '{}', 5, '', '', 37),
  ('2', 'Red Coiled Grass Basket', 'Studio Meera', 'studio-meera', 450, 'Grass Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small coiled grass basket wrapped in red and natural strips, with a firm red-bound rim and a zig-zag pattern running around the sides.',
   '/products/2-1.jpg', '{}', 5, '', '', 41),
  ('8', 'Coiled Grass Bowl – Natural & Green', 'Studio Meera', 'studio-meera', 500, 'Grass Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A shallow coiled grass bowl in natural tones, with four small green accents spaced around the spiral.',
   '/products/8-1.jpg', '{}', 5, '', '', 42),
  ('43', 'Square Grass Tray – Navy', 'Studio Meera', 'studio-meera', 650, 'Grass Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A square coiled grass tray wrapped in navy and natural stripes, spiralling out in squares from the centre.',
   '/products/43-1.jpg', '{}', 5, '', '', 43),
  ('44', 'Coiled Grass Bowl – Teal & Gold', 'Studio Meera', 'studio-meera', 450, 'Grass Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round coiled bowl in deep teal grass wrapped with golden strips, spiralling out from the centre to a golden rim.',
   '/products/44-1.jpg', '{}', 5, '', '', 44),
  ('45', 'Coiled Grass Bowl – Green Stripe', 'Studio Meera', 'studio-meera', 400, 'Grass Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A natural-toned coiled grass bowl with a rim wrapped in bold green and cream stripes.',
   '/products/45-1.jpg', '{}', 5, '', '', 45),
  ('46', 'Navy-Rim Coiled Grass Basket', 'Studio Meera', 'studio-meera', 400, 'Grass Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little coiled grass basket with a navy-wrapped rim and a band of navy stitching near the base.',
   '/products/46-1.jpg', '{}', 5, '', '', 46),
  ('4', 'Warli Village Life Painting – Red & White', 'Warli Art Studio', 'warli-art-studio', 900, 'Warli Art', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A Warli-style painting in white on a brick-red ground: villagers carrying pots and baskets, a circle of dancers and musicians, and a tree, framed by a zig-zag triangle border.',
   '/products/4-1.jpg', '{}', 5, '', '', 51),
  ('10', 'Warli Tree of Life Painting – Ochre & Black', 'Warli Art Studio', 'warli-art-studio', 900, 'Warli Art', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A Warli-style painting in black and white on an ochre ground, with a tree full of birds and animals at the centre of a diamond, and villagers in the corners.',
   '/products/10-1.jpg', '{}', 5, '', '', 52),
  ('47', 'Warli Festival Painting – Black & Red', 'Warli Art Studio', 'warli-art-studio', 1100, 'Warli Art', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A large Warli-style painting in white on a split black and red ground, with a sun, a circle of cattle and people, a tree, and rows of villagers.',
   '/products/47-1.jpg', '{}', 5, '', '', 53),
  ('48', 'Warli Hut Scene Painting – Green', 'Warli Art Studio', 'warli-art-studio', 600, 'Warli Art', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A Warli-style painting in white on a deep green ground: a thatched hut, a cooking fire, birds and a sun, and a ring of dancers below.',
   '/products/48-1.jpg', '{}', 5, '', '', 54),
  ('49', 'Warli Dance Painting – Mustard & Black', 'Warli Art Studio', 'warli-art-studio', 800, 'Warli Art', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A Warli-style painting in black and white on a mustard ground: a circle of dancers around a tree, a farmer, huts, goats and a bright sun.',
   '/products/49-1.jpg', '{}', 5, '', '', 55),
  ('50', 'Warli Farming Scene Painting – Brick Red', 'Warli Art Studio', 'warli-art-studio', 900, 'Warli Art', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A busy Warli-style painting in white on a brick-red ground: dancers and musicians, a well, huts and trees, and a farmer ploughing with two oxen.',
   '/products/50-1.jpg', '{}', 5, '', '', 56),
  ('5', 'Madhubani Little Krishna Painting – Framed', 'Loom & Leaf', 'loom-and-leaf', 1200, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A framed Madhubani-style painting of a child figure holding a pot, drawn in fine black ink with touches of red on cream cloth, in a black frame with a dark mount.',
   '/products/5-1.jpg', '{}', 5, '', '', 61),
  ('11', 'Madhubani Twin Fish Painting – Framed', 'Loom & Leaf', 'loom-and-leaf', 950, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A framed Madhubani-style painting of two fish in dense black ink work, with scales, cross-hatching and bold borders, on cream cloth in a black frame.',
   '/products/11-1.jpg', '{}', 5, '', '', 62),
  ('39', 'Madhubani Peacock Painting – Framed', 'Loom & Leaf', 'loom-and-leaf', 1100, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A framed Madhubani-style painting of two peacocks in blue, green, orange and red, surrounded by flowers and fine line work, in a black frame.',
   '/products/39-1.jpg', '{}', 5, '', '', 63),
  ('40', 'Madhubani Lady with Plant Painting – Framed', 'Loom & Leaf', 'loom-and-leaf', 1100, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A framed Madhubani-style painting of a woman holding a leafy plant, in yellow, orange and pink, set in a bright red mount with a black frame.',
   '/products/40-1.jpg', '{}', 5, '', '', 64),
  ('41', 'Madhubani Krishna with Flute Painting – Framed', 'Loom & Leaf', 'loom-and-leaf', 1200, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A framed Madhubani-style painting of a blue figure playing a flute beside a tree and a cow, in a black frame with a dark mount.',
   '/products/41-1.jpg', '{}', 5, '', '', 65),
  ('42', 'Madhubani Fruit Tree Painting – Framed', 'Loom & Leaf', 'loom-and-leaf', 950, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A framed Madhubani-style painting of a tree with maroon branches, green leaves and red fruit, in a black frame with a dark mount.',
   '/products/42-1.jpg', '{}', 5, '', '', 66)
on conflict (id) do update set
  name = excluded.name, artisan_name = excluded.artisan_name, artisan_slug = excluded.artisan_slug,
  price = excluded.price, category = excluded.category, gradient = excluded.gradient,
  description = excluded.description, image_url = excluded.image_url, gallery_urls = excluded.gallery_urls,
  stock_count = excluded.stock_count, materials = excluded.materials,
  production_time = excluded.production_time, sort_order = excluded.sort_order;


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

drop policy if exists "Users can view their own wishlist" on public.wishlist_items;
create policy "Users can view their own wishlist"
  on public.wishlist_items for select
  using (auth.uid() = user_id);

drop policy if exists "Users can add to their own wishlist" on public.wishlist_items;
create policy "Users can add to their own wishlist"
  on public.wishlist_items for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove from their own wishlist" on public.wishlist_items;
create policy "Users can remove from their own wishlist"
  on public.wishlist_items for delete
  using (auth.uid() = user_id);

create index if not exists wishlist_items_user_id_idx on public.wishlist_items(user_id);
-- Real impact numbers for the "Our impact so far" band. Safe to re-run.
-- security definer lets the public site read only these totals (not anyone's orders).
create or replace function public.impact_stats()
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object(
    'products_sold', coalesce((select sum((i->>'qty')::int) from public.orders o, jsonb_array_elements(o.items) i), 0),
    'orders',        (select count(*) from public.orders),
    'contributed',   coalesce((select sum(impact) from public.orders), 0),
    'artisans',      (select count(*) from public.artisans)
  );
$$;
grant execute on function public.impact_stats() to anon, authenticated;
