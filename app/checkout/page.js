"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cartItems } from "@/lib/data";

const paymentOptions = ["UPI", "Cash on Delivery"];

export default function CheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState("UPI");

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 100;
  const impact = 175;
  const total = subtotal + shipping + impact;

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
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      flex: "none",
                      border: "2px dashed var(--line-strong)",
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#fff",
                      fontSize: 10,
                      color: "var(--muted)",
                      textAlign: "center",
                      padding: 6,
                    }}
                  >
                    QR code goes here
                  </div>
                  <div style={{ flex: "1 1 180px", minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--indigo-dark)" }}>
                      Scan to pay with any UPI app
                    </div>
                    <div className="label" style={{ marginTop: 4, lineHeight: 1.6 }}>
                      Open Google Pay, PhonePe, or Paytm and scan the code to complete payment, then enter the
                      reference ID below.
                    </div>
                  </div>
                </div>
              )}

              {payment === "UPI" && (
                <div className="form-grid" style={{ marginTop: 14 }}>
                  <input className="f full" placeholder="UPI transaction / reference ID" />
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
                {cartItems.map((item) => (
                  <div key={item.id} className="mini-line">
                    <div>
                      {item.name} × {item.qty}
                    </div>
                    <div>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
                  </div>
                ))}
              </div>

              <button className="btn primary" style={{ width: 200 }} onClick={() => router.push("/confirmation")}>
                Place order
              </button>
            </div>
          )}
        </div>

        <div className="summary-box">
          <div className="label" style={{ marginBottom: 10 }}>
            In your order
          </div>
          {cartItems.map((item) => (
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
