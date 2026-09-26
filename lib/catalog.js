import { supabase, isSupabaseConfigured } from "@/lib/supabase-client";

// maps a Supabase products row into the shape the UI already expects
function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    artisan: row.artisan_name,
    artisanSlug: row.artisan_slug,
    price: Number(row.price),
    category: row.category,
    gradient: row.gradient,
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

  const { data, error } = await supabase.from("products").select("*").order("id");
  if (error) return { success: false, error: error.message, products: [] };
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
