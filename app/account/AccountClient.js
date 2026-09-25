"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { useAuth } from "@/lib/auth-context";
import { orderHistory } from "@/lib/data";

const navSections = ["Order history", "Saved addresses", "Impact contributed", "Saved / wishlist", "Account settings"];

export default function AccountClient() {
  const router = useRouter();
  const { currentUser, hydrated, signOut } = useAuth();

  useEffect(() => {
    if (hydrated && !currentUser) {
      router.replace("/login");
    }
  }, [hydrated, currentUser, router]);

  function handleSignOut() {
    signOut();
    router.push("/logout");
  }

  if (!hydrated || !currentUser) return null;

  return (
    <div className="page-frame">
      <PageHeader
        active="/account"
        crumbs={[{ label: "Home", href: "/" }, { label: "My Account", href: "/account" }, { label: "Order History" }]}
      />

      <div className="dash-wrap">
        <div className="dash-nav">
          <div className="label" style={{ marginBottom: 10, color: "var(--ink)" }}>
            Signed in as <b>{currentUser.firstName} {currentUser.lastName}</b>
            <br />
            {currentUser.email}
          </div>
          {navSections.map((s, i) => (
            <div key={s} className={i === 0 ? "active" : ""}>
              {s}
            </div>
          ))}
          <button
            onClick={handleSignOut}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              background: "none",
              border: "none",
              cursor: "pointer",
              font: "inherit",
              marginTop: 10,
              borderTop: "1px solid var(--line)",
              paddingTop: 10,
              color: "var(--clay)",
            }}
          >
            Sign out
          </button>
        </div>
        <div className="dash-main">
          <h1 style={{ fontSize: 16 }}>Order history</h1>
          {orderHistory.map((order) => (
            <div key={order.id} className="order-row">
              <div>
                <b>{order.id}</b>
                <br />
                <span className="label">
                  {order.items} · ₹{order.total.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="label">Placed {order.date}</div>
              <div className="status-pill">{order.status}</div>
              <Link href="/confirmation" className="btn">
                View order
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
