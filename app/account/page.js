import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { orderHistory } from "@/lib/data";

export const metadata = { title: "My Account — Craftline" };

const navSections = ["Order history", "Saved addresses", "Impact contributed", "Saved / wishlist", "Account settings"];

export default function AccountPage() {
  return (
    <div className="page-frame">
      <PageHeader active="/account" crumbs={[{ label: "Home", href: "/" }, { label: "My Account", href: "/account" }, { label: "Order History" }]} />

      <div className="dash-wrap">
        <div className="dash-nav">
          {navSections.map((s, i) => (
            <div key={s} className={i === 0 ? "active" : ""}>
              {s}
            </div>
          ))}
          <Link
            href="/logout"
            style={{
              display: "block",
              marginTop: 10,
              borderTop: "1px solid var(--line)",
              paddingTop: 10,
              color: "var(--clay)",
            }}
          >
            Sign out
          </Link>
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
