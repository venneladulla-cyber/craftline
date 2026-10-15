"use client";

import { useMemo } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { cart, hydrated, updateQty, removeFromCart } = useCart();

  const byVendor = useMemo(() => {
    const groups = {};
    cart.forEach((item) => {
      groups[item.vendor] = groups[item.vendor] || [];
      groups[item.vendor].push(item);
    });
    return groups;
  }, [cart]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = cart.length ? 100 : 0;
  const impact = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + impact;

  return (
    <div className="page-frame">
      <PageHeader active="/shop" crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <div style={{ padding: "16px 22px 0" }}>
        <h1 style={{ fontSize: 18 }}>Your cart ({cart.reduce((n, i) => n + i.qty, 0)} items)</h1>
      </div>

      <div className="cart-wrap">
        <div>
          {Object.entries(byVendor).map(([vendor, items]) => (
            <div key={vendor}>
              <div className="cart-vendor">Sold by {vendor}</div>
              {items.map((item) => (
                <div key={item.id} className="cart-line">
                  <ProductImage className="ph-img" src={item.imageUrl} gradient={item.gradient} alt={item.name} />
                  <div>
                    <div className="t">{item.name}</div>
                    <div className="s">{item.variant}</div>
                  </div>
                  <div className="qty-box">
                    <button onClick={() => updateQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
                  <button className="remove-link" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ))}
          {hydrated && cart.length === 0 && (
            <p className="label">
              Your cart is empty. <Link href="/shop">Browse the shop</Link> to add something.
            </p>
          )}
        </div>

        <div className="summary-box">
          <div className="label" style={{ marginBottom: 10 }}>
            Order Summary
          </div>
          <div className="summary-row">
            <div>Subtotal</div>
            <div>₹{subtotal.toLocaleString("en-IN")}</div>
          </div>
          <div className="summary-row">
            <div>Shipping</div>
            <div>{shipping ? `₹${shipping}` : "—"}</div>
          </div>
          <div className="summary-row">
            <div>Impact contribution</div>
            <div>₹{impact.toLocaleString("en-IN")}</div>
          </div>
          <div className="promo">
            <input className="f" placeholder="Promo code" />
            <button className="btn">Apply</button>
          </div>
          <div className="summary-row total">
            <div>Estimated total</div>
            <div>₹{total.toLocaleString("en-IN")}</div>
          </div>
          <Link
            href={cart.length ? "/checkout" : "#"}
            className="btn primary block"
            style={{ marginTop: 10, opacity: cart.length ? 1 : 0.5, pointerEvents: cart.length ? "auto" : "none" }}
          >
            Proceed to checkout
          </Link>
          <Link href="/" className="btn block" style={{ marginTop: 8 }}>
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
