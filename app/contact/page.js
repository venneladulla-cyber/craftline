"use client";

import { useState } from "react";
import SimpleHeader from "@/components/SimpleHeader";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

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

        {sent ? (
          <div className="box" style={{ padding: 18, borderColor: "var(--sage)", background: "var(--tint-green)" }}>
            <b style={{ color: "var(--sage)" }}>Thanks — your message has been sent.</b>
            <div className="label" style={{ marginTop: 6 }}>
              We&apos;ll reply to the email address you provided.
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="form-grid">
              <input className="f" placeholder="Your name" required />
              <input className="f" type="email" placeholder="Email address" required />
              <select className="f full" defaultValue="">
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
                rows={5}
                placeholder="How can we help?"
                style={{ resize: "vertical", fontFamily: "inherit" }}
                required
              />
            </div>
            <button type="submit" className="btn primary">
              Send message
            </button>
          </form>
        )}

        <div className="two-col-grid" style={{ marginTop: 32 }}>
          <div className="box" style={{ padding: 14 }}>
            <div className="label">Email</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>hello@craftline.example</div>
          </div>
          <div className="box" style={{ padding: 14 }}>
            <div className="label">Support hours</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>Mon–Sat, 10am–6pm IST</div>
          </div>
        </div>
      </div>
    </div>
  );
}
