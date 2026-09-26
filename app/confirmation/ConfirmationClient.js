"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import SimpleHeader from "@/components/SimpleHeader";
import { useAuth } from "@/lib/auth-context";
import { fetchOrder } from "@/lib/orders";

export default function ConfirmationClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const { currentUser, hydrated } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hydrated) return;
    if (!currentUser) {
      router.replace("/login");
      return;
    }
    if (!orderId) {
      setLoading(false);
      return;
    }
    fetchOrder(currentUser.id, orderId).then((result) => {
      if (result.success) {
        setOrder(result.order);
      } else {
        setError(result.error || "Couldn't find that order.");
      }
      setLoading(false);
    });
  }, [hydrated, currentUser, orderId, router]);

  if (!hydrated || loading) return null;

  if (!orderId || error || !order) {
    return (
      <div className="page-frame">
        <SimpleHeader />
        <div className="confirm-wrap">
          <h1>No recent order found</h1>
          <div className="s">{error || "Looks like you haven't placed an order yet this session."}</div>
          <div className="confirm-actions">
            <Link href="/shop" className="btn primary">
              Browse the shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-frame">
      <SimpleHeader />
      <div className="confirm-wrap">
        <div className="check-circle">✓</div>
        <h1>Thank you — your order is confirmed</h1>
        <div className="s">
          Order #{order.id.slice(0, 8).toUpperCase()} · Placed {new Date(order.created_at).toLocaleDateString("en-IN")}
        </div>

        <div className="order-box">
          {order.items.map((item) => (
            <div key={item.id} className="row">
              <div>
                {item.name} × {item.qty}
              </div>
              <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
            </div>
          ))}
          <div className="row" style={{ fontWeight: 700, borderTop: "1px solid var(--line)", paddingTop: 8 }}>
            <div>Total paid</div>
            <div>₹{Number(order.total).toLocaleString("en-IN")}</div>
          </div>
        </div>

        <div className="impact-strip">
          Your order contributed ₹{Number(order.impact).toLocaleString("en-IN")} toward our selected charitable
          cause — track total impact in your account.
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
