import { supabase, isSupabaseConfigured } from "@/lib/supabase-client";

// maps a Supabase products row into the shape the UI uses.
// Exported so wishlist.js (which fetches products via a join) maps them identically.
export function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    artisan: row.artisan_name,
    artisanSlug: row.artisan_slug,
    price: Number(row.price),
    category: row.category,
    gradient: row.gradient, // fallback shown if a product has no image_url
    description: row.description || "",
    imageUrl: row.image_url || null,
    gallery: row.gallery_urls || [],
    stockCount: row.stock_count ?? 0,
    materials: row.materials || "",
    productionTime: row.production_time || "",
  };
}

function mapArtisan(row) {
  return {
    slug: row.slug,
    name: row.name,
    bio: row.bio,
    stats: {
      products: row.products_count,
      sold: row.sold_count,
      rating: Number(row.rating),
      since: row.member_since,
    },
  };
}

export async function fetchProducts() {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet.", products: [] };

  let { data, error } = await supabase.from("products").select("*").order("sort_order");

  if (error) {
    // Most likely the newer schema.sql hasn't been run yet, so "sort_order" doesn't exist.
    // Retry without it so the shop still works, and order by numeric id instead.
    console.warn(`[catalog] ordered query failed (${error.message}) — retrying without sort_order. Re-run supabase/schema.sql.`);
    const retry = await supabase.from("products").select("*");
    if (retry.error) return { success: false, error: retry.error.message, products: [] };
    data = [...retry.data].sort((a, b) => Number(a.id) - Number(b.id));
  }

  return { success: true, products: data.map(mapProduct) };
}

export async function fetchProduct(id) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
  if (error) return { success: false, error: error.message };
  return { success: true, product: mapProduct(data) };
}

export async function fetchArtisan(slug) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { data, error } = await supabase.from("artisans").select("*").eq("slug", slug).single();
  if (error) return { success: false, error: error.message };
  return { success: true, artisan: mapArtisan(data) };
}
