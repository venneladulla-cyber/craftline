import Link from "next/link";
import SimpleHeader from "@/components/SimpleHeader";
import { cartItems } from "@/lib/data";

export const metadata = { title: "Order Confirmed — Craftline" };

export default function ConfirmationPage() {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0) + 100 + 175;

  return (
    <div className="page-frame">
      <SimpleHeader />
      <div className="confirm-wrap">
        <div className="check-circle">✓</div>
        <h1>Thank you — your order is confirmed</h1>
        <div className="s">Order #CL-10492 · A confirmation email has been sent</div>

        <div className="order-box">
          {cartItems.map((item) => (
            <div key={item.id} className="row">
              <div>
                {item.name} × {item.qty}
              </div>
              <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
            </div>
          ))}
          <div className="row" style={{ fontWeight: 700, borderTop: "1px solid var(--line)", paddingTop: 8 }}>
            <div>Total paid</div>
            <div>₹{total.toLocaleString("en-IN")}</div>
          </div>
        </div>

        <div className="impact-strip">
          Your order contributed ₹175 toward our selected charitable cause — track total impact in your account.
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
