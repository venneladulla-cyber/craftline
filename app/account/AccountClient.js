"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { useAuth } from "@/lib/auth-context";
import { fetchOrders, fetchAddresses } from "@/lib/orders";
import { fetchWishlist, removeFromWishlist } from "@/lib/wishlist";

const navSections = ["Order history", "Saved addresses", "Saved / wishlist"];

export default function AccountClient() {
  const router = useRouter();
  const { currentUser, hydrated, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("Order history");

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  const [addresses, setAddresses] = useState([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressesError, setAddressesError] = useState("");

  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);
  const [wishlistError, setWishlistError] = useState("");

  useEffect(() => {
    if (hydrated && !currentUser) {
      router.replace("/login");
    }
  }, [hydrated, currentUser, router]);

  useEffect(() => {
    if (!currentUser) return;
    fetchOrders(currentUser.id).then((result) => {
      if (result.success) setOrders(result.orders);
      else setOrdersError(result.error);
      setOrdersLoading(false);
    });
    fetchAddresses(currentUser.id).then((result) => {
      if (result.success) setAddresses(result.addresses);
      else setAddressesError(result.error);
      setAddressesLoading(false);
    });
    fetchWishlist(currentUser.id).then((result) => {
      if (result.success) setWishlist(result.items);
      else setWishlistError(result.error);
      setWishlistLoading(false);
    });
  }, [currentUser]);

  async function handleRemoveFromWishlist(productId) {
    if (!currentUser) return;
    setWishlist((prev) => prev.filter((item) => item.product.id !== productId));
    await removeFromWishlist(currentUser.id, productId);
  }

  function handleSignOut() {
    signOut();
    router.push("/logout");
  }

  if (!hydrated || !currentUser) return null;

  return (
    <div className="page-frame">
      <PageHeader
        active="/account"
        crumbs={[{ label: "Home", href: "/" }, { label: "My Account", href: "/account" }, { label: activeTab }]}
      />

      <div className="dash-wrap">
        <div className="dash-nav">
          <div className="label" style={{ marginBottom: 10, color: "var(--ink)" }}>
            Signed in as <b>{currentUser.firstName} {currentUser.lastName}</b>
            <br />
            {currentUser.email}
            {currentUser.phone && (
              <>
                <br />
                {currentUser.phone}
              </>
            )}
          </div>
          {navSections.map((s) => (
            <div
              key={s}
              className={activeTab === s ? "active" : ""}
              style={{ cursor: "pointer" }}
              onClick={() => setActiveTab(s)}
            >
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
          {activeTab === "Order history" && (
            <>
              <h1 style={{ fontSize: 16 }}>Order history</h1>
              {ordersLoading && <p className="label">Loading your orders…</p>}
              {ordersError && <p className="label">{ordersError}</p>}
              {!ordersLoading && !ordersError && orders.length === 0 && (
                <p className="label">
                  No orders yet — <Link href="/shop">start shopping</Link>.
                </p>
              )}
              {orders.map((order) => (
                <div key={order.id} className="order-row">
                  <div>
                    <b>#{order.id.slice(0, 8).toUpperCase()}</b>
                    <br />
                    <span className="label">
                      {order.items.length} item{order.items.length === 1 ? "" : "s"} · ₹
                      {Number(order.total).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="label">Placed {new Date(order.created_at).toLocaleDateString("en-IN")}</div>
                  <div className="status-pill">{order.status}</div>
                  <Link href={`/confirmation?order=${order.id}`} className="btn">
                    View order
                  </Link>
                </div>
              ))}
            </>
          )}

          {activeTab === "Saved addresses" && (
            <>
              <h1 style={{ fontSize: 16, marginBottom: 14 }}>Saved addresses</h1>
              {addressesLoading && <p className="label">Loading your addresses…</p>}
              {addressesError && <p className="label">{addressesError}</p>}
              {!addressesLoading && !addressesError && addresses.length === 0 && (
                <p className="label">Addresses you use at checkout will be saved here automatically.</p>
              )}
              {addresses.map((addr) => (
                <div key={addr.id} className="box" style={{ padding: 14, marginBottom: 10 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600 }}>
                    {addr.first_name} {addr.last_name}
                  </div>
                  <div className="label" style={{ marginTop: 4, lineHeight: 1.6 }}>
                    {addr.address}, {addr.city}, {addr.state} {addr.pin_code}
                    <br />
                    {addr.phone}
                  </div>
                </div>
              ))}
            </>
          )}

          {activeTab === "Saved / wishlist" && (
            <>
              <h1 style={{ fontSize: 16, marginBottom: 14 }}>Saved / wishlist</h1>
              {wishlistLoading && <p className="label">Loading your saved items…</p>}
              {wishlistError && <p className="label">{wishlistError}</p>}
              {!wishlistLoading && !wishlistError && wishlist.length === 0 && (
                <p className="label">
                  Nothing saved yet — tap the ♡ on any product to save it here.{" "}
                  <Link href="/shop">Browse the shop</Link>.
                </p>
              )}
              <div className="card-grid" style={{ padding: 0, gridTemplateColumns: "repeat(3, 1fr)" }}>
                {wishlist.map(({ wishlistItemId, product }) => (
                  <div key={wishlistItemId} style={{ position: "relative" }}>
                    <ProductCard product={product} />
                    <button
                      onClick={() => handleRemoveFromWishlist(product.id)}
                      title="Remove from wishlist"
                      aria-label="Remove from wishlist"
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        border: "1px solid var(--line-strong)",
                        background: "#fff",
                        color: "var(--clay)",
                        cursor: "pointer",
                        fontSize: 13,
                        lineHeight: 1,
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab !== "Order history" && activeTab !== "Saved addresses" && activeTab !== "Saved / wishlist" && (
            <>
              <h1 style={{ fontSize: 16 }}>{activeTab}</h1>
              <p className="label">This section is coming soon.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
