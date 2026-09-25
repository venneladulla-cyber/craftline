"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import SimpleHeader from "@/components/SimpleHeader";
import { useAuth } from "@/lib/auth-context";

export default function LogoutClient() {
  const { signOut } = useAuth();
  const signedOut = useRef(false);

  useEffect(() => {
    if (!signedOut.current) {
      signOut();
      signedOut.current = true;
    }
  }, [signOut]);

  return (
    <div className="page-frame">
      <SimpleHeader />
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "70px 20px" }}>
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            textAlign: "center",
            background: "var(--paper)",
            border: "1px solid var(--line-strong)",
            borderRadius: 12,
            padding: "40px 32px",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              margin: "0 auto 18px",
              borderRadius: "50%",
              background: "var(--panel-tint)",
              border: "1px solid var(--gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "var(--gold)",
            }}
          >
            ⎋
          </div>
          <h1 style={{ fontSize: 19, marginBottom: 8, color: "var(--indigo-dark)" }}>You&apos;ve been signed out</h1>
          <div className="s" style={{ fontSize: 12, color: "var(--muted)", marginBottom: 26, lineHeight: 1.6 }}>
            Thanks for stopping by Craftline. Your cart and saved items will be waiting for you next time you sign
            in.
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Link href="/login" className="btn primary block">
              Sign back in
            </Link>
            <Link href="/" className="btn block">
              Continue browsing as guest
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
