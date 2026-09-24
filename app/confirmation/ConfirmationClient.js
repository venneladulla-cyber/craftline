"use client";

import Link from "next/link";
import SimpleHeader from "@/components/SimpleHeader";
import { useCart } from "@/lib/cart-context";

export default function ConfirmationClient() {
  const { lastOrder, hydrated } = useCart();

  if (!hydrated) return null;

  if (!lastOrder) {
    return (
      <div className="page-frame">
        <SimpleHeader />
        <div className="confirm-wrap">
          <h1>No recent order found</h1>
          <div className="s">Looks like you haven&apos;t placed an order yet this session.</div>
          <div className="confirm-actions">
            <Link href="/shop" className="btn primary">
              Browse the shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const impact = lastOrder.impact ?? 0;

  return (
    <div className="page-frame">
      <SimpleHeader />
      <div className="confirm-wrap">
        <div className="check-circle">✓</div>
        <h1>Thank you — your order is confirmed</h1>
        <div className="s">Order {lastOrder.id} · A confirmation email has been sent</div>

        <div className="order-box">
          {lastOrder.items.map((item) => (
            <div key={item.id} className="row">
              <div>
                {item.name} × {item.qty}
              </div>
              <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
            </div>
          ))}
          <div className="row" style={{ fontWeight: 700, borderTop: "1px solid var(--line)", paddingTop: 8 }}>
            <div>Total paid</div>
            <div>₹{lastOrder.total.toLocaleString("en-IN")}</div>
          </div>
        </div>

        <div className="impact-strip">
          Your order contributed ₹{impact.toLocaleString("en-IN")} toward our selected charitable cause — track
          total impact in your account.
        </div>

        <div className="confirm-actions">
          <Link href="/account" className="btn primary">
            View order
          </Link>
          <Link href="/" className="btn">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
