import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CraftlineLogo from "@/components/CraftlineLogo";

export const metadata = { title: "Craftline Haven — Handmade goods, and the hands that made them" };

export default function HomePage() {
  return (
    <div className="page-frame">
      <PageHeader active="/" />

      <section className="logo-hero">
        <CraftlineLogo />
      </section>

      <div className="section-h">
        <h2>What we believe</h2>
      </div>
      <div className="card-grid cols-3">
        {[
          { bg: "#F3DDF0", bd: "#B98BB5", t: "Visibility for artisans", s: "A shared digital space so independent makers don't need their own storefront to be found." },
          { bg: "#FBE8CF", bd: "#D9A25F", t: "Craft, not just price", s: "Every product links back to the materials, time, and process behind it." },
          { bg: "#E3EDD6", bd: "#8DAA6A", t: "Purchases with purpose", s: "A share of every sale goes to a selected charitable cause, tracked openly." },
        ].map((item) => (
          <div key={item.t} className="p-card" style={{ cursor: "default", background: item.bg, borderColor: item.bd, borderTop: `4px solid ${item.bd}` }}>
            <div className="meta" style={{ padding: 16 }}>
              <div className="t">{item.t}</div>
              <div className="s" style={{ marginTop: 6, lineHeight: 1.6 }}>
                {item.s}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="about-cta">
        <Link href="/shop" className="btn primary">
          Shop the marketplace
        </Link>
      </div>

      <div className="box" style={{ margin: 22, border: "1px solid var(--indigo)", borderRadius: 10, padding: 20, display: "flex", gap: 16, alignItems: "center", justifyContent: "space-between", background: "linear-gradient(120deg, var(--tint-blue), var(--panel-tint))" }}>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--indigo-dark)" }}>Are you an artisan?</div>
          <div className="label">Join Craftline and reach customers who care where their purchase comes from.</div>
        </div>
        <Link href="/login" className="btn primary">
          Apply to sell
        </Link>
      </div>
    </div>
  );
}
