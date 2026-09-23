"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SimpleHeader from "@/components/SimpleHeader";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("signin"); // signin | signup
  const [role, setRole] = useState("customer"); // customer | artisan

  return (
    <div className="page-frame">
      <SimpleHeader rightLabel="Need help? Contact support" />

      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-brand">
            <div style={{ fontFamily: "var(--font-fraunces)", fontWeight: 600, fontSize: 18, color: "var(--indigo-dark)" }}>
              CRAFTLINE
            </div>
            <div className="s">Handmade goods, with purpose</div>
          </div>

          <div className="auth-tabs">
            <button className={mode === "signin" ? "active" : ""} onClick={() => setMode("signin")}>
              Sign in
            </button>
            <button className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>
              Create account
            </button>
          </div>

          <div className="role-toggle">
            <button className={`role-opt${role === "customer" ? " active" : ""}`} onClick={() => setRole("customer")}>
              I&apos;m a customer
            </button>
            <button className={`role-opt${role === "artisan" ? " active" : ""}`} onClick={() => setRole("artisan")}>
              I&apos;m an artisan
            </button>
          </div>

          <div className="auth-field">
            <span className="form-label">Email address</span>
            <input className="f" placeholder="you@example.com" />
          </div>
          <div className="auth-field">
            <span className="form-label">Password</span>
            <input className="f" type="password" placeholder="••••••••" />
          </div>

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

          <button className="btn primary block" onClick={() => router.push("/")}>
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>

          <div className="auth-divider">or continue with</div>
          <div className="social-row">
            <div className="social-btn">Google</div>
            <div className="social-btn">Apple</div>
          </div>

          <div className="auth-switch">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <span className="link" onClick={() => setMode("signup")}>
                  Create one
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span className="link" onClick={() => setMode("signin")}>
                  Sign in
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
