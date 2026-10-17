-- Brings your existing database up to date with the latest products. Paste into Supabase > SQL Editor and click Run.
--   * 18 Crochet products, one for each photo you uploaded
--   * 10 PLACEHOLDER products (2 each for Pottery, Weaving, Woodwork, Jewelry, Home Decor) using some of those photos,
--     until you have real pictures. They REPLACE the old illustrated products (mug, vase, tray, ...).
-- Safe to run more than once. It doesn't touch products you added yourself (other ids), orders, addresses or wishlists.
-- (If Supabase shows a warning dialog, that is expected: click "Run this query".)
-- Prices and stock are PLACEHOLDERS: change them in the Table Editor (or here) as you like.

-- make sure the columns this needs exist (no-ops if they already do)
alter table public.products add column if not exists description text not null default '';
alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists gallery_urls text[] not null default '{}';
alter table public.products add column if not exists stock_count int not null default 0;
alter table public.products add column if not exists materials text not null default '';
alter table public.products add column if not exists production_time text not null default '';
alter table public.products add column if not exists sort_order int not null default 0;

-- the artisans these products belong to (leaves any existing ones as they are)
insert into public.artisans (slug, name, bio, products_count, sold_count, rating, member_since)
values
  ('knot-and-thread', 'Knot & Thread', 'Independent crochet and weaving studio based in Hyderabad, working with natural fibres.', 42, 1150, 4.8, 2024),
  ('clay-and-co', 'Clay & Co.', 'Small-batch stoneware pottery made in Auroville, fired in a wood-fuelled kiln.', 28, 640, 4.9, 2024),
  ('studio-meera', 'Studio Meera', 'Handloom textiles woven by a family of weavers in Jaipur using natural dyes.', 19, 410, 4.7, 2025),
  ('heartwood-works', 'Heartwood Works', 'Reclaimed-wood carving and turning, made one piece at a time in Mysuru.', 15, 280, 4.8, 2025),
  ('bead-and-brass', 'Bead & Brass', 'Handmade jewellery in clay beads and recycled brass from a studio in Hyderabad.', 33, 760, 4.6, 2024),
  ('loom-and-leaf', 'Loom & Leaf', 'Macramé and home accents knotted by hand from cotton cord and natural fibres.', 22, 520, 4.7, 2025)
on conflict (slug) do nothing;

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
  ('1', 'Pottery Piece 1', 'Clay & Co.', 'clay-and-co', 500, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/1-1.jpg', '{}', 5, '', '', 21),
  ('7', 'Pottery Piece 2', 'Clay & Co.', 'clay-and-co', 600, 'Pottery', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/7-1.jpg', '{}', 5, '', '', 22),
  ('2', 'Weaving Piece 1', 'Studio Meera', 'studio-meera', 500, 'Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/2-1.jpg', '{}', 5, '', '', 23),
  ('8', 'Weaving Piece 2', 'Studio Meera', 'studio-meera', 600, 'Weaving', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/8-1.jpg', '{}', 5, '', '', 24),
  ('3', 'Woodwork Piece 1', 'Heartwood Works', 'heartwood-works', 500, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/3-1.jpg', '{}', 5, '', '', 25),
  ('9', 'Woodwork Piece 2', 'Heartwood Works', 'heartwood-works', 600, 'Woodwork', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/9-1.jpg', '{}', 5, '', '', 26),
  ('4', 'Jewelry Piece 1', 'Bead & Brass', 'bead-and-brass', 500, 'Jewelry', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/4-1.jpg', '{}', 5, '', '', 27),
  ('10', 'Jewelry Piece 2', 'Bead & Brass', 'bead-and-brass', 600, 'Jewelry', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/10-1.jpg', '{}', 5, '', '', 28),
  ('5', 'Home Decor Piece 1', 'Loom & Leaf', 'loom-and-leaf', 500, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/5-1.jpg', '{}', 5, '', '', 29),
  ('11', 'Home Decor Piece 2', 'Loom & Leaf', 'loom-and-leaf', 600, 'Home Decor', 'linear-gradient(135deg,#BFDFF5,#C4B0FF)',
   'Placeholder product: the photo, name, price and details for this piece will be replaced soon.',
   '/products/11-1.jpg', '{}', 5, '', '', 30)
on conflict (id) do update set
  name = excluded.name, artisan_name = excluded.artisan_name, artisan_slug = excluded.artisan_slug,
  price = excluded.price, category = excluded.category, gradient = excluded.gradient,
  description = excluded.description, image_url = excluded.image_url, gallery_urls = excluded.gallery_urls,
  stock_count = excluded.stock_count, materials = excluded.materials,
  production_time = excluded.production_time, sort_order = excluded.sort_order;

-- proof it ran: Supabase shows this result under the editor.
-- Expect Crochet = 18 and 2 for each of the other five crafts (28 products in total, plus any you added yourself).
select category, count(*) as products, count(*) filter (where image_url like '%.jpg') as with_photos
from public.products
group by category
order by (category = 'Crochet') desc, category;
