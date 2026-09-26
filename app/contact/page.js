"use client";

import { useState } from "react";
import SimpleHeader from "@/components/SimpleHeader";

const CONTACT_EMAIL = "craftlinehaven@gmail.com";

export default function ContactPage() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = {
      name: form.get("name") || "",
      email: form.get("email") || "",
      topic: form.get("topic") || "",
      message: form.get("message") || "",
    };

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setError(data.error || "Something went wrong sending your message.");
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Couldn't reach the server. Check your connection and try again.");
    }
  }

  return (
    <div className="page-frame">
      <SimpleHeader rightLabel="We usually reply within 1 business day" />

      <div style={{ padding: "30px 22px", maxWidth: 640, margin: "0 auto" }}>
        <div className="label">Contact</div>
        <h1 style={{ fontSize: 22, margin: "6px 0 6px", color: "var(--indigo-dark)" }}>Get in touch</h1>
        <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.6, marginBottom: 24 }}>
          Questions about an order, a product, or becoming an artisan on Craftline? Send us a note and we&apos;ll get
          back to you.
        </p>

        {status === "sent" ? (
          <div className="box" style={{ padding: 18, borderColor: "var(--sage)", background: "var(--tint-green)" }}>
            <b style={{ color: "var(--sage)" }}>Thanks — your message has been sent.</b>
            <div className="label" style={{ marginTop: 6 }}>
              We&apos;ll reply to the email address you provided.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input className="f" name="name" placeholder="Your name" required />
              <input className="f" name="email" type="email" placeholder="Email address" required />
              <select className="f full" name="topic" defaultValue="">
                <option value="" disabled>
                  What&apos;s this about?
                </option>
                <option>An order</option>
                <option>A product question</option>
                <option>Becoming an artisan</option>
                <option>Something else</option>
              </select>
              <textarea
                className="f full"
                name="message"
                rows={5}
                placeholder="How can we help?"
                style={{ resize: "vertical", fontFamily: "inherit" }}
                required
              />
            </div>

            {status === "error" && (
              <div
                style={{
                  fontSize: 11.5,
                  color: "#B3261E",
                  background: "#FDECEA",
                  border: "1px solid #F1B4AE",
                  borderRadius: 8,
                  padding: "9px 12px",
                  marginBottom: 14,
                }}
              >
                {error}
              </div>
            )}

            <button type="submit" className="btn primary" disabled={status === "sending"} style={{ opacity: status === "sending" ? 0.7 : 1 }}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}

        <div className="two-col-grid" style={{ marginTop: 32 }}>
          <div className="box" style={{ padding: 14 }}>
            <div className="label">Email</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>{CONTACT_EMAIL}</div>
          </div>
          <div className="box" style={{ padding: 14 }}>
            <div className="label">Support hours</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>
              Mon–Sat, 10am–6pm IST
              <br />
              +91 98765 43210
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
