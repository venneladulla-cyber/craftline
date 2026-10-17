-- Updates ONLY the Crochet products (ids 6 and 12-27) so they use your real photos.
-- Use this if your database is already set up and you just want the Crochet products updated.
-- Safe to run more than once. It does not delete anything or touch other products.
-- (If Supabase shows a warning dialog, that is expected: click "Run this query".)
--
-- Prices and stock below are PLACEHOLDERS: change them in the Table Editor (or here) as you like.

-- make sure the columns this needs exist (no-ops if they already do)
alter table public.products add column if not exists description text not null default '';
alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists gallery_urls text[] not null default '{}';
alter table public.products add column if not exists stock_count int not null default 0;
alter table public.products add column if not exists materials text not null default '';
alter table public.products add column if not exists production_time text not null default '';
alter table public.products add column if not exists sort_order int not null default 0;

-- the artisan these products belong to
insert into public.artisans (slug, name, bio, products_count, sold_count, rating, member_since)
values ('knot-and-thread', 'Knot & Thread', 'Independent crochet and weaving studio based in Hyderabad, working with natural fibres.', 42, 1150, 4.8, 2024)
on conflict (slug) do nothing;

insert into public.products
  (id, name, artisan_name, artisan_slug, price, category, gradient, description, image_url, gallery_urls, stock_count, materials, production_time, sort_order)
values
  ('6', 'Pink Ruffle Coaster', 'Knot & Thread', 'knot-and-thread', 450, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round hand-crocheted coaster in bubblegum pink, finished with a ruffled black popcorn-stitch edge. It sits flat, and also works as a base for a small plant pot or candle.',
   '/products/6-1.jpg', '{}', 5, '', '', 6),
  ('12', 'Plush Pink Octopus', 'Knot & Thread', 'knot-and-thread', 650, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A soft, squishy octopus crocheted in chunky pale-pink chenille-style yarn, with glossy black eyes and rounded little tentacles. A friendly companion for a desk, shelf or bed.',
   '/products/12-1.jpg', '{}', 5, '', '', 12),
  ('13', 'Rosebud Basket', 'Knot & Thread', 'knot-and-thread', 850, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little beige crochet basket overflowing with pink rosebuds on green stems. It''s a bouquet that never wilts, lovely as a gift or a desk decoration. Shown from the side and from above.',
   '/products/13-1.jpg', array['/products/13-2.jpg'], 5, '', '', 13),
  ('14', 'Petal Mandala Mat – Crimson', 'Knot & Thread', 'knot-and-thread', 550, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round crochet mat with eight raised cream petals on a crimson-and-pink variegated base, edged in cream. A pretty accent for a table, shelf or tray.',
   '/products/14-1.jpg', '{}', 5, '', '', 14),
  ('15', 'Petal Mandala Mat – Violet & Teal', 'Knot & Thread', 'knot-and-thread', 550, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A round crochet mat worked in rings of cream, teal and deep purple, with a raised lilac-and-teal flower at its centre.',
   '/products/15-1.jpg', '{}', 5, '', '', 15),
  ('16', 'Crochet Heart Keychain', 'Knot & Thread', 'knot-and-thread', 250, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A plump little heart crocheted in bright red and attached to a metal key ring. A small gift for someone special, or just a treat for yourself.',
   '/products/16-1.jpg', '{}', 5, '', '', 16),
  ('17', 'Puff Flower Charm – Navy & Lime', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A five-petal puff flower in navy with lime-green centres, hanging from a braided crochet loop. Hang it on a bag, a zip or a bunch of keys.',
   '/products/17-1.jpg', '{}', 5, '', '', 17),
  ('18', 'Mini Octopus Keychain – Mint', 'Knot & Thread', 'knot-and-thread', 350, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A tiny plush octopus in soft mint-green yarn, with glossy black eyes and a metal key ring on top. Small enough to clip anywhere.',
   '/products/18-1.jpg', '{}', 5, '', '', 18),
  ('19', 'Tulip Bud Coasters with Basket', 'Knot & Thread', 'knot-and-thread', 650, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Two white crochet coasters edged with pink tulip buds and green leaves, with a small beige basket to keep them in.',
   '/products/19-1.jpg', '{}', 5, '', '', 19),
  ('20', 'Crochet Bow Keychain – Pink', 'Knot & Thread', 'knot-and-thread', 250, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little bubblegum-pink crochet bow with trailing ribbon tails, on a silver-tone key ring.',
   '/products/20-1.jpg', '{}', 5, '', '', 20),
  ('21', 'Puff Flower Bag Charm – Purple & White', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A purple-and-white puff flower on a braided purple loop, shown clipped to a handbag. A quick way to dress up any bag.',
   '/products/21-1.jpg', '{}', 5, '', '', 21),
  ('22', 'Drawstring Pouch – Navy', 'Knot & Thread', 'knot-and-thread', 450, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small navy crochet pouch with a contrasting white drawstring cord, handy for earbuds, jewellery or little treasures.',
   '/products/22-1.jpg', '{}', 5, '', '', 22),
  ('23', 'Puff Flower Charm – Raspberry & White', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A white five-petal puff flower with raspberry-and-cream variegated centres, on a long braided loop.',
   '/products/23-1.jpg', '{}', 5, '', '', 23),
  ('24', 'Drawstring Pouch – Green', 'Knot & Thread', 'knot-and-thread', 450, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A small apple-green crochet pouch with a navy drawstring cord, perfect for keeping small things together.',
   '/products/24-1.jpg', '{}', 5, '', '', 24),
  ('25', 'Sunflower Keychain', 'Knot & Thread', 'knot-and-thread', 300, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A cheerful golden-yellow sunflower with a deep burgundy centre and a green leaf, on a metal key ring.',
   '/products/25-1.jpg', '{}', 5, '', '', 25),
  ('26', 'Bunny with Strawberry', 'Knot & Thread', 'knot-and-thread', 550, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A little white crocheted bunny with floppy ears, hugging a pink strawberry.',
   '/products/26-1.jpg', '{}', 5, '', '', 26),
  ('27', 'Crochet Bow Keychain – Red', 'Knot & Thread', 'knot-and-thread', 250, 'Crochet', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'A bold red crochet bow with trailing ribbon tails, on a silver-tone key ring.',
   '/products/27-1.jpg', '{}', 5, '', '', 27)
on conflict (id) do update set
  name = excluded.name, artisan_name = excluded.artisan_name, artisan_slug = excluded.artisan_slug,
  price = excluded.price, category = excluded.category, gradient = excluded.gradient,
  description = excluded.description, image_url = excluded.image_url, gallery_urls = excluded.gallery_urls,
  stock_count = excluded.stock_count, materials = excluded.materials,
  production_time = excluded.production_time, sort_order = excluded.sort_order;

-- proof it ran: Supabase shows the result of this last query under the editor.
-- You should see  crochet_products = 17  and  total_products = 27  (or more, if you added your own).
select
  count(*) filter (where category = 'Crochet')                                  as crochet_products,
  count(*) filter (where category = 'Crochet' and image_url like '%.jpg')       as crochet_with_photos,
  count(*)                                                                      as total_products
from public.products;
