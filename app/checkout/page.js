"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const paymentOptions = ["UPI", "Cash on Delivery"];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, hydrated, placeOrder } = useCart();
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState("UPI");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = cart.length ? 100 : 0;
  const impact = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + impact;

  function handlePlaceOrder() {
    placeOrder({ subtotal, shipping, impact, total, payment });
    router.push("/confirmation");
  }

  if (hydrated && cart.length === 0) {
    return (
      <div className="page-frame">
        <div style={{ padding: 40, textAlign: "center" }}>
          <p className="label" style={{ marginBottom: 14 }}>
            Your cart is empty — there&apos;s nothing to check out yet.
          </p>
          <Link href="/shop" className="btn primary">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-frame">
      <div className="checkout-steps">
        {["Shipping", "Payment", "Review"].map((label, i) => (
          <button
            key={label}
            className={`step${step === i + 1 ? " active" : ""}`}
            onClick={() => setStep(i + 1)}
          >
            {i + 1}. {label}
          </button>
        ))}
      </div>

      <div className="checkout-wrap">
        <div>
          {step === 1 && (
            <div>
              <div className="label" style={{ marginBottom: 8 }}>
                Contact information
              </div>
              <div className="form-grid">
                <input className="f full" placeholder="Email address" />
              </div>

              <div className="label" style={{ marginBottom: 8 }}>
                Shipping address
              </div>
              <div className="form-grid">
                <input className="f" placeholder="First name" />
                <input className="f" placeholder="Last name" />
                <input className="f full" placeholder="Address" />
                <input className="f" placeholder="City" />
                <input className="f" placeholder="PIN code" />
                <input className="f full" placeholder="Phone number" />
              </div>

              <button className="btn primary" style={{ width: 220 }} onClick={() => setStep(2)}>
                Continue to payment
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="label" style={{ marginBottom: 8 }}>
                Payment method
              </div>
              {paymentOptions.map((opt) => (
                <div
                  key={opt}
                  className={`pay-opt${payment === opt ? " selected" : ""}`}
                  onClick={() => setPayment(opt)}
                >
                  <div className="circ" />
                  {opt}
                </div>
              ))}

              {payment === "UPI" && (
                <div
                  className="box"
                  style={{
                    marginTop: 14,
                    padding: 18,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 18,
                    alignItems: "center",
                    background: "var(--tint-blue)",
                    borderColor: "var(--indigo)",
                  }}
                >
                  <img
                    src="/upi-qr.png"
                    alt="UPI QR code"
                    style={{
                      width: 96,
                      height: 96,
                      flex: "none",
                      borderRadius: 8,
                      background: "#fff",
                      padding: 4,
                      border: "1px solid var(--line)",
                    }}
                  />
                  <div style={{ flex: "1 1 180px", minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--indigo-dark)" }}>
                      Scan to pay with any UPI app
                    </div>
                    <div className="label" style={{ marginTop: 4, lineHeight: 1.6 }}>
                      Open Google Pay, PhonePe, or Paytm and scan the code to complete payment.
                    </div>
                  </div>
                </div>
              )}

              {payment === "Cash on Delivery" && (
                <div
                  className="box"
                  style={{
                    marginTop: 14,
                    padding: 14,
                    background: "var(--tint-yellow)",
                    borderColor: "var(--gold)",
                    fontSize: 11.5,
                    color: "var(--ink)",
                    lineHeight: 1.6,
                  }}
                >
                  Pay in cash when your order arrives. Please have the exact amount ready for the delivery partner.
                </div>
              )}

              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button className="btn" style={{ width: 120 }} onClick={() => setStep(1)}>
                  Back
                </button>
                <button className="btn primary" style={{ width: 220 }} onClick={() => setStep(3)}>
                  Continue to review
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="review-block">
                <div className="review-block-h">
                  <div className="label">Shipping to</div>
                  <button className="link" onClick={() => setStep(1)}>
                    Edit
                  </button>
                </div>
                <div className="review-block-body">
                  Vennela Dulla · 12 Banjara Hills Road, Hyderabad, 500034 · +91 98765 43210
                </div>
              </div>
              <div className="review-block">
                <div className="review-block-h">
                  <div className="label">Payment method</div>
                  <button className="link" onClick={() => setStep(2)}>
                    Edit
                  </button>
                </div>
                <div className="review-block-body">{payment}</div>
              </div>
              <div className="review-block">
                <div className="label" style={{ marginBottom: 8 }}>
                  Items
                </div>
                {cart.map((item) => (
                  <div key={item.id} className="mini-line">
                    <div>
                      {item.name} × {item.qty}
                    </div>
                    <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
                  </div>
                ))}
              </div>

              <button className="btn primary" style={{ width: 200 }} onClick={handlePlaceOrder}>
                Place order
              </button>
            </div>
          )}
        </div>

        <div className="summary-box">
          <div className="label" style={{ marginBottom: 10 }}>
            In your order
          </div>
          {cart.map((item) => (
            <div key={item.id} className="mini-line">
              <div>
                {item.name} × {item.qty}
              </div>
              <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
            </div>
          ))}
          <div className="summary-row">
            <div>Subtotal</div>
            <div>₹{subtotal.toLocaleString("en-IN")}</div>
          </div>
          <div className="summary-row">
            <div>Shipping</div>
            <div>₹{shipping}</div>
          </div>
          <div className="summary-row">
            <div>Impact contribution</div>
            <div>₹{impact}</div>
          </div>
          <div className="summary-row total">
            <div>Total</div>
            <div>₹{total.toLocaleString("en-IN")}</div>
          </div>
          <div className="impact-note">₹{impact} of this order goes directly to our selected cause.</div>
        </div>
      </div>
    </div>
  );
}
