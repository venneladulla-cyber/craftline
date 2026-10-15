"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const CART_KEY = "craftline-cart";
const LAST_ORDER_KEY = "craftline-last-order";

function loadFromStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  // load persisted cart/last order once on mount (client only)
  useEffect(() => {
    setCart(loadFromStorage(CART_KEY, []));
    setLastOrder(loadFromStorage(LAST_ORDER_KEY, null));
    setHydrated(true);
  }, []);

  // persist cart whenever it changes, after initial hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // storage unavailable — cart still works for this session
    }
  }, [cart, hydrated]);

  const addToCart = useCallback((product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + qty } : item));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          vendor: product.artisan,
          variant: product.category || "",
          price: product.price,
          gradient: product.gradient,
          imageUrl: product.imageUrl || null,
          qty,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item)));
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // snapshots the current cart + totals as the last completed order,
  // then empties the live cart — call this when "Place order" is pressed
  const placeOrder = useCallback(
    (totals) => {
      const snapshot = {
        id: `#CL-${Math.floor(10000 + Math.random() * 89999)}`,
        date: new Date().toISOString(),
        items: cart,
        ...totals,
      };
      setLastOrder(snapshot);
      try {
        window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(snapshot));
      } catch {
        // ignore
      }
      setCart([]);
      return snapshot;
    },
    [cart]
  );

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, count, hydrated, addToCart, updateQty, removeFromCart, clearCart, placeOrder, lastOrder }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
