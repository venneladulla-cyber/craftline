import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ImpactBand from "@/components/ImpactBand";
import { impactByCraft, impactStats, categorySlug } from "@/lib/data";
import { craftTheme, craftIcon } from "@/lib/craft-theme";

export const metadata = { title: "Impact — Craftline" };


export default function ImpactPage() {
  return (
    <div className="page-frame">
      <PageHeader active="/impact" crumbs={[{ label: "Home", href: "/" }, { label: "Impact" }]} />

      <div style={{ padding: "26px 22px 6px" }}>
        <div className="label">Impact report</div>
        <h1 style={{ fontSize: 22, margin: "6px 0 6px", color: "var(--indigo-dark)" }}>
          Every purchase moves the needle
        </h1>
        <p style={{ fontSize: 12.5, color: "var(--muted)", maxWidth: "60ch", lineHeight: 1.6 }}>
          A defined share of profit from every order on Craftline goes to our selected charitable cause. Here&apos;s
          what that&apos;s added up to so far.
        </p>
      </div>

      <ImpactBand asLink={false} style={{ margin: "18px 22px" }} />

      <div className="section-h">
        <h2>Contribution by craft</h2>
      </div>
      <div className="craft-progress">
        {impactByCraft.map((c) => {
          const slug = categorySlug(c.craft);
          const t = craftTheme[slug];
          const pct = (c.contributed / impactStats.contributedAmount) * 100;
          return (
            <div key={c.craft} className="cp-row">
              <div className="cp-logo" style={{ backgroundImage: `url(${craftIcon(slug)})` }} aria-hidden="true" />
              <div className="cp-main">
                <div className="cp-top">
                  <span className="cp-name">{c.craft}</span>
                  <span className="cp-amt">
                    ₹{c.contributed.toLocaleString("en-IN")} <span className="cp-pct">· {pct.toFixed(1)}%</span>
                  </span>
                </div>
                <div className="cp-track" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={`${c.craft} share of contribution`}>
                  <div className="cp-fill" style={{ width: `${pct}%`, background: t.bd }} />
                </div>
                <div className="cp-sub">{c.units} sold · ₹{c.sales.toLocaleString("en-IN")} sales</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ margin: "0 22px 22px", fontSize: 12, color: "var(--muted)" }}>
        15% of sales goes to the cause: ₹{impactStats.totalSales.toLocaleString("en-IN")} in sales across{" "}
        {impactStats.productsSold} products → ₹{impactStats.contributedAmount.toLocaleString("en-IN")} contributed (the six crafts above add up to this total).
      </div>

      <div className="section-h">
        <h2>Where it goes</h2>
      </div>
      <div className="craft-body impact-steps" style={{ paddingTop: 0 }}>
        <div>
          {[
            { t: "Rural education support", s: "Funding school supplies and after-school programs in artisan communities." },
            { t: "Craft skill workshops", s: "Helping new artisans learn traditional techniques from established makers." },
            { t: "Fair-wage guarantees", s: "Topping up artisan earnings on months when sales are slow." },
          ].map((item, i) => (
            <div key={item.t} className="craft-step">
              <div className="num">{i + 1}</div>
              <div>
                <div className="t">{item.t}</div>
                <div className="s">{item.s}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="craft-side">
          <div className="box">
            <b>This quarter:</b> {impactStats.contributed} contributed
          </div>
          <div className="box">
            <b>Cause partner:</b> Selected charitable organization
          </div>
          <Link href="/shop" className="btn primary block">
            Shop and contribute
          </Link>
        </div>
      </div>
    </div>
  );
}
