"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SimpleHeader from "@/components/SimpleHeader";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("signin"); // signin | signup
  const [role, setRole] = useState("customer"); // customer | artisan
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setSubmitting(true);

    const result =
      mode === "signin"
        ? await signIn({ email, password })
        : await signUp({ firstName, lastName, phone, email, password, role });

    setSubmitting(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    if (result.needsEmailConfirmation) {
      setInfo("Almost there — check your email to confirm your account, then sign in.");
      setMode("signin");
      return;
    }

    router.push(result.user.role === "artisan" ? "/dashboard" : "/");
  }

  return (
    <div className="page-frame">
      <SimpleHeader rightLabel="Need help? Contact support" />

      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-brand">
            <div style={{ fontFamily: "var(--font-fraunces)", fontWeight: 600, fontSize: 18, color: "var(--indigo-dark)" }}>
              CRAFTLINE HAVEN
            </div>
            <div className="s">Handmade goods, with purpose</div>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={mode === "signin" ? "active" : ""}
              onClick={() => {
                setMode("signin");
                setError("");
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              className={mode === "signup" ? "active" : ""}
              onClick={() => {
                setMode("signup");
                setError("");
              }}
            >
              Create account
            </button>
          </div>

          <div className="role-toggle">
            <button type="button" className={`role-opt${role === "customer" ? " active" : ""}`} onClick={() => setRole("customer")}>
              I&apos;m a customer
            </button>
            <button type="button" className={`role-opt${role === "artisan" ? " active" : ""}`} onClick={() => setRole("artisan")}>
              I&apos;m an artisan
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div className="form-grid" style={{ marginBottom: 0 }}>
                <div className="auth-field" style={{ marginBottom: 13 }}>
                  <span className="form-label">First name</span>
                  <input className="f" required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Vennela" />
                </div>
                <div className="auth-field" style={{ marginBottom: 13 }}>
                  <span className="form-label">Last name</span>
                  <input className="f" required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Dulla" />
                </div>
                <div className="auth-field full" style={{ marginBottom: 13, gridColumn: "1 / -1" }}>
                  <span className="form-label">Phone number</span>
                  <input
                    className="f"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            )}

            <div className="auth-field">
              <span className="form-label">Email address</span>
              <input
                className="f"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="auth-field">
              <span className="form-label">Password</span>
              <input
                className="f"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {mode === "signin" && (
              <div className="auth-row-between">
                <label style={{ display: "flex", gap: 5, alignItems: "center" }}>
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      border: "1.5px solid var(--indigo)",
                      borderRadius: 3,
                      display: "inline-block",
                    }}
                  />
                  Remember me
                </label>
                <span className="link">Forgot password?</span>
              </div>
            )}

            {error && (
              <div
                style={{
                  fontSize: 11.5,
                  color: "#B3261E",
                  background: "#FDECEA",
                  border: "1px solid #F1B4AE",
                  borderRadius: 8,
                  padding: "9px 12px",
                  marginTop: mode === "signup" ? 4 : 0,
                  marginBottom: 14,
                }}
              >
                {error}
              </div>
            )}

            {info && (
              <div
                style={{
                  fontSize: 11.5,
                  color: "var(--indigo-dark)",
                  background: "var(--tint-blue)",
                  border: "1px solid var(--indigo)",
                  borderRadius: 8,
                  padding: "9px 12px",
                  marginTop: mode === "signup" ? 4 : 0,
                  marginBottom: 14,
                }}
              >
                {info}
              </div>
            )}

            <button
              type="submit"
              className="btn primary block"
              disabled={submitting}
              style={{ marginTop: mode === "signup" && !error && !info ? 14 : 0, opacity: submitting ? 0.7 : 1 }}
            >
              {submitting ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
