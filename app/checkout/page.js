"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { insertOrder, insertAddress, fetchAddresses } from "@/lib/orders";

const paymentOptions = ["UPI", "Cash on Delivery"];
const NEW_ADDRESS = "__new__";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, hydrated: cartHydrated, clearCart } = useCart();
  const { currentUser, hydrated: authHydrated } = useAuth();

  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState("UPI");

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [phone, setPhone] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [placeError, setPlaceError] = useState("");
  const [placing, setPlacing] = useState(false);

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(NEW_ADDRESS);

  // pre-fill from the signed-in account once it's known
  useEffect(() => {
    if (currentUser) {
      setEmail((v) => v || currentUser.email || "");
      setFirstName((v) => v || currentUser.firstName || "");
      setLastName((v) => v || currentUser.lastName || "");
      setPhone((v) => v || currentUser.phone || "");
    }
  }, [currentUser]);

  // load this user's saved addresses, and default to the most recent one if any exist
  useEffect(() => {
    if (!currentUser) return;
    fetchAddresses(currentUser.id).then((result) => {
      if (result.success && result.addresses.length > 0) {
        setSavedAddresses(result.addresses);
        applyAddress(result.addresses[0]);
        setSelectedAddressId(result.addresses[0].id);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  // checkout requires an account, since orders are tied to one
  useEffect(() => {
    if (authHydrated && !currentUser) {
      router.replace("/login");
    }
  }, [authHydrated, currentUser, router]);

  function applyAddress(addr) {
    setFirstName(addr.first_name);
    setLastName(addr.last_name);
    setAddress(addr.address);
    setCity(addr.city);
    setStateVal(addr.state || "");
    setPinCode(addr.pin_code);
    setPhone(addr.phone);
  }

  function handleAddressPick(e) {
    const id = e.target.value;
    setSelectedAddressId(id);
    if (id === NEW_ADDRESS) {
      setAddress("");
      setCity("");
      setStateVal("");
      setPinCode("");
      // keep name/phone as-is — they usually don't change per-address
    } else {
      const match = savedAddresses.find((a) => a.id === id);
      if (match) applyAddress(match);
    }
    setFieldErrors({});
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = cart.length ? 100 : 0;
  const impact = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + impact;

  function validateShipping() {
    const errors = {};
    if (!email.trim()) errors.email = "Email is required.";
    if (!firstName.trim()) errors.firstName = "Required.";
    if (!lastName.trim()) errors.lastName = "Required.";
    if (!address.trim()) errors.address = "Shipping address is required.";
    if (!city.trim()) errors.city = "Required.";
    if (!stateVal.trim()) errors.state = "Required.";
    if (!pinCode.trim()) errors.pinCode = "Required.";
    if (!phone.trim()) errors.phone = "Required.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleContinueToPayment() {
    if (validateShipping()) setStep(2);
  }

  async function handlePlaceOrder() {
    if (!validateShipping()) {
      setStep(1);
      return;
    }
    setPlaceError("");
    setPlacing(true);

    const shippingAddress = { firstName, lastName, address, city, state: stateVal, pinCode, phone };

    const result = await insertOrder({
      userId: currentUser.id,
      items: cart,
      subtotal,
      shipping,
      impact,
      total,
      paymentMethod: payment,
      shippingAddress,
    });

    if (!result.success) {
      setPlacing(false);
      setPlaceError(result.error || "Couldn't place your order. Please try again.");
      return;
    }

    // only save a genuinely new address — don't create a duplicate row for one already on file
    if (selectedAddressId === NEW_ADDRESS) {
      insertAddress({ userId: currentUser.id, ...shippingAddress });
    }

    clearCart();
    setPlacing(false);
    router.push(`/confirmation?order=${result.order.id}`);
  }

  if (!authHydrated || !currentUser) return null;

  if (cartHydrated && cart.length === 0) {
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
                <div className="full">
                  <input
                    className="f full"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {fieldErrors.email && <FieldError text={fieldErrors.email} />}
                </div>
              </div>

              <div className="label" style={{ marginBottom: 8 }}>
                Shipping address
              </div>

              {savedAddresses.length > 0 && (
                <div className="form-grid">
                  <div className="full">
                    <select className="f full" value={selectedAddressId} onChange={handleAddressPick}>
                      {savedAddresses.map((addr) => (
                        <option key={addr.id} value={addr.id}>
                          {addr.address}, {addr.city}, {addr.state} {addr.pin_code}
                        </option>
                      ))}
                      <option value={NEW_ADDRESS}>+ Enter a new address</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="form-grid">
                <div>
                  <input className="f" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                  {fieldErrors.firstName && <FieldError text={fieldErrors.firstName} />}
                </div>
                <div>
                  <input className="f" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                  {fieldErrors.lastName && <FieldError text={fieldErrors.lastName} />}
                </div>
                <div className="full">
                  <input className="f full" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
                  {fieldErrors.address && <FieldError text={fieldErrors.address} />}
                </div>
                <div>
                  <input className="f" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
                  {fieldErrors.city && <FieldError text={fieldErrors.city} />}
                </div>
                <div>
                  <input className="f" placeholder="State" value={stateVal} onChange={(e) => setStateVal(e.target.value)} />
                  {fieldErrors.state && <FieldError text={fieldErrors.state} />}
                </div>
                <div>
                  <input className="f" placeholder="PIN code" value={pinCode} onChange={(e) => setPinCode(e.target.value)} />
                  {fieldErrors.pinCode && <FieldError text={fieldErrors.pinCode} />}
                </div>
                <div className="full">
                  <input className="f full" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  {fieldErrors.phone && <FieldError text={fieldErrors.phone} />}
                </div>
              </div>

              <button className="btn primary" style={{ width: 220 }} onClick={handleContinueToPayment}>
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
                  {firstName} {lastName} · {address}, {city}, {stateVal} {pinCode} · {phone}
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

              {placeError && <FieldError text={placeError} />}

              <button
                className="btn primary"
                style={{ width: 200, marginTop: placeError ? 10 : 0, opacity: placing ? 0.7 : 1 }}
                disabled={placing}
                onClick={handlePlaceOrder}
              >
                {placing ? "Placing order…" : "Place order"}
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

function FieldError({ text }) {
  return (
    <div style={{ fontSize: 10.5, color: "#B3261E", marginTop: 4 }}>{text}</div>
  );
}
