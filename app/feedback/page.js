"use client";

import { useState } from "react";
import SimpleHeader from "@/components/SimpleHeader";

const ratingLabels = ["Not great", "Okay", "Good", "Great", "Excellent"];

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="page-frame">
      <SimpleHeader rightLabel="Help us improve Craftline" />

      <div style={{ padding: "30px 22px", maxWidth: 640, margin: "0 auto" }}>
        <div className="label">Feedback</div>
        <h1 style={{ fontSize: 22, margin: "6px 0 6px", color: "var(--indigo-dark)" }}>Leave feedback</h1>
        <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.6, marginBottom: 24 }}>
          Tell us what&apos;s working, what isn&apos;t, or what you&apos;d like to see next on Craftline.
        </p>

        {submitted ? (
          <div className="box" style={{ padding: 18, borderColor: "var(--sage)", background: "var(--tint-green)" }}>
            <b style={{ color: "var(--sage)" }}>Thanks for the feedback!</b>
            <div className="label" style={{ marginTop: 6 }}>
              It goes straight to the team shaping what we build next.
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="label" style={{ marginBottom: 8 }}>
              How would you rate your experience?
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              {ratingLabels.map((label, i) => {
                const value = i + 1;
                return (
                  <button
                    type="button"
                    key={label}
                    onClick={() => setRating(value)}
                    className="btn"
                    style={
                      rating === value
                        ? { background: "var(--indigo)", color: "#fff", borderColor: "var(--indigo)" }
                        : {}
                    }
                    title={label}
                  >
                    {value}
                  </button>
                );
              })}
              {rating > 0 && (
                <span className="label" style={{ alignSelf: "center", marginLeft: 6 }}>
                  {ratingLabels[rating - 1]}
                </span>
              )}
            </div>

            <div className="form-grid">
              <select className="f full" defaultValue="">
                <option value="" disabled>
                  What&apos;s this feedback about?
                </option>
                <option>Browsing &amp; discovery</option>
                <option>Checkout experience</option>
                <option>AI craft matching</option>
                <option>Artisan profiles</option>
                <option>Something else</option>
              </select>
              <textarea
                className="f full"
                rows={5}
                placeholder="What's on your mind?"
                style={{ resize: "vertical", fontFamily: "inherit" }}
                required
              />
              <input className="f full" type="email" placeholder="Email (optional — if you'd like a reply)" />
            </div>

            <button type="submit" className="btn primary">
              Submit feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
