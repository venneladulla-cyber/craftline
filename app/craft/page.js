import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { categories, categoryContent, categorySlug } from "@/lib/data";

export const metadata = { title: "Understand the Craft — Craftline" };

export default function CraftHubPage() {
  return (
    <div className="page-frame">
      <PageHeader active="/craft" crumbs={[{ label: "Home", href: "/" }, { label: "Understand the Craft" }]} />

      <div style={{ padding: "26px 22px 6px" }}>
        <div className="label">Understand the Craft</div>
        <h1 style={{ fontSize: 22, margin: "6px 0 6px", color: "var(--indigo-dark)" }}>
          Every piece has a process behind it
        </h1>
        <p style={{ fontSize: 12.5, color: "var(--muted)", maxWidth: "60ch", lineHeight: 1.6 }}>
          Pick a craft to see the materials, steps, and time that go into it — so you know exactly what you&apos;re
          buying before you shop.
        </p>
      </div>

      <div className="card-grid cols-3">
        {categories.map((name) => {
          const cat = categoryContent[name];
          return (
            <Link key={name} href={`/craft/${categorySlug(name)}`} className="p-card">
              <div className="ph-img" style={{ height: 110, background: cat.gradient }} />
              <div className="meta">
                <div className="t">{name}</div>
                <div className="s" style={{ marginTop: 4, lineHeight: 1.6 }}>
                  {cat.desc}
                </div>
                <div style={{ marginTop: 8, fontSize: 11, color: "var(--clay)", fontWeight: 600 }}>
                  Learn the craft →
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
