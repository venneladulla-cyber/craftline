import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "About Us — Craftline" };

export default function AboutPage() {
  return (
    <div className="page-frame">
      <PageHeader active="/about" crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="hero" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="hero-copy">
          <div className="label">Our story</div>
          <h1>Handmade, and the people behind it</h1>
          <p>
            Craftline started as a way to help independent artisans reach customers beyond word-of-mouth and local
            exhibitions — without asking them to build and run their own e-commerce site.
          </p>
        </div>
        <div className="ph-img" style={{ minHeight: 220, background: "linear-gradient(150deg,#4A90D9,#17A34A)" }} />
      </section>

      <div className="section-h">
        <h2>What we believe</h2>
      </div>
      <div className="card-grid cols-3">
        {[
          { t: "Visibility for artisans", s: "A shared digital space so independent makers don't need their own storefront to be found." },
          { t: "Craft, not just price", s: "Every product links back to the materials, time, and process behind it." },
          { t: "Purchases with purpose", s: "A share of every sale goes to a selected charitable cause, tracked openly." },
        ].map((item) => (
          <div key={item.t} className="p-card" style={{ cursor: "default" }}>
            <div className="meta" style={{ padding: 16 }}>
              <div className="t">{item.t}</div>
              <div className="s" style={{ marginTop: 6, lineHeight: 1.6 }}>
                {item.s}
              </div>
            </div>
          </div>
        ))}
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
