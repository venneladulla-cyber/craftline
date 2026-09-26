import { supabase, isSupabaseConfigured } from "@/lib/supabase-client";

// Inserts one order row for the given user. shippingAddress is the plain
// object collected at checkout ({firstName, lastName, address, city, pinCode, phone}).
export async function insertOrder({ userId, items, subtotal, shipping, impact, total, paymentMethod, shippingAddress }) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { data, error } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      items,
      subtotal,
      shipping,
      impact,
      total,
      payment_method: paymentMethod,
      shipping_address: shippingAddress,
      status: "Placed",
    })
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, order: data };
}

// Returns every order belonging to userId, most recent first.
// RLS also enforces this server-side — a user can never fetch another user's rows,
// even if this filter were removed or tampered with client-side.
export async function fetchOrders(userId) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet.", orders: [] };

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message, orders: [] };
  return { success: true, orders: data };
}

// Fetches a single order by id — used on the confirmation/order-detail view.
// Still scoped to userId so one user can't view another's order by guessing an id.
export async function fetchOrder(userId, orderId) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .eq("id", orderId)
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, order: data };
}

export async function insertAddress({ userId, firstName, lastName, address, city, state, pinCode, phone }) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet." };

  const { data, error } = await supabase
    .from("addresses")
    .insert({
      user_id: userId,
      first_name: firstName,
      last_name: lastName,
      address,
      city,
      state,
      pin_code: pinCode,
      phone,
    })
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, address: data };
}

export async function fetchAddresses(userId) {
  if (!isSupabaseConfigured) return { success: false, error: "Supabase isn't configured yet.", addresses: [] };

  const { data, error } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message, addresses: [] };
  return { success: true, addresses: data };
}
