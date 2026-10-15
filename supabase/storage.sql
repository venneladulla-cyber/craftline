-- OPTIONAL. Only needed once you want to host real product photos in Supabase
-- instead of using the sample images in this project's public/products/ folder.
-- Run separately from schema.sql (SQL Editor -> New query -> paste -> Run).

-- A public bucket: anyone can VIEW images (needed so the shop can show them),
-- but only signed-in dashboard users / the service role can upload.
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;
