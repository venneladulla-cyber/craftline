import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CraftCover from "@/components/CraftCover";
import { categoryContent, craftDetailData, categoryFromSlug, categorySlug, categories } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: categorySlug(c) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const name = categoryFromSlug(slug);
  return { title: name ? `Understand the Craft — ${name} — Craftline` : "Understand the Craft — Craftline" };
}

export default async function CraftDetailPage({ params }) {
  const { slug } = await params;
  const name = categoryFromSlug(slug);
  if (!name) notFound();

  const cat = categoryContent[name];
  const detail = craftDetailData[name];

  return (
    <div className="page-frame">
      <PageHeader
        active="/craft"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Understand the Craft", href: "/craft" },
          { label: name },
        ]}
      />
      <div className="craft-hero">
        <CraftCover category={name} gradient={cat.gradient} />
        <div className="cap">
          <div className="label">Understand the Craft</div>
          <h1>{name}</h1>
        </div>
      </div>
      <div className="craft-body">
        <div>
          <p className="craft-intro">{detail.intro}</p>
          {detail.steps.map((step, i) => (
            <div key={step.t} className="craft-step">
              <div className="num">{i + 1}</div>
              <div>
                <div className="t">{step.t}</div>
                <div className="s">{step.s}</div>
              </div>
            </div>
          ))}
          {detail.note && <div className="craft-note">Note: {detail.note}</div>}
          <div className="box" style={{ padding: 14, marginTop: 10 }}>
            <span className="label">Embedded short video placeholder</span>
          </div>
        </div>
        <div className="craft-side">
          <div className="box">
            <b>Typical time:</b> {detail.time}
          </div>
          <div className="box">
            <b>Common materials:</b> {detail.materials}
          </div>
          <Link href={`/shop?category=${encodeURIComponent(name)}`} className="btn primary block">
            Shop {name.toLowerCase()} products
          </Link>
        </div>
      </div>
    </div>
  );
}
