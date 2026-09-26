import { supabase, isSupabaseConfigured } from "@/lib/supabase-client";

function mapProductRow(row) {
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

// Returns [{ wishlistItemId, product }] for this user, most recently added first.
export async function fetchWishlist(userId) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet.", items: [] };

  const { data, error } = await supabase
    .from("wishlist_items")
    .select("id, created_at, products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message, items: [] };

  const items = data
    .filter((row) => row.products) // guards against a product that's since been removed from the catalog
    .map((row) => ({ wishlistItemId: row.id, product: mapProductRow(row.products) }));

  return { success: true, items };
}

// Returns a Set of product ids this user has already saved — handy for
// showing a filled-in heart on the PDP without fetching full product rows.
export async function fetchWishlistProductIds(userId) {
  if (!isSupabaseConfigured) return new Set();
  const { data, error } = await supabase.from("wishlist_items").select("product_id").eq("user_id", userId);
  if (error) return new Set();
  return new Set(data.map((row) => row.product_id));
}

export async function addToWishlist(userId, productId) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { error } = await supabase
    .from("wishlist_items")
    .insert({ user_id: userId, product_id: productId });

  // a duplicate (already-saved) insert isn't a real error — treat it as success
  if (error && error.code !== "23505") return { success: false, error: error.message };
  return { success: true };
}

export async function removeFromWishlist(userId, productId) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { error } = await supabase
    .from("wishlist_items")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId);

  if (error) return { success: false, error: error.message };
  return { success: true };
}
