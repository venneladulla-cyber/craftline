import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { impactStats } from "@/lib/data";

export const metadata = { title: "Impact — Craftline" };

const contributionBars = [55, 80, 35, 65, 45, 70];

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

      <div className="impact-band" style={{ margin: "18px 22px", cursor: "default" }}>
        <div className="cell">
          <div className="num">{impactStats.productsSold.toLocaleString("en-IN")}</div>
          <div className="lbl">Products sold</div>
        </div>
        <div className="cell">
          <div className="num">{impactStats.artisans}</div>
          <div className="lbl">Artisans represented</div>
        </div>
        <div className="cell">
          <div className="num">{impactStats.contributed}</div>
          <div className="lbl">Contributed to cause</div>
        </div>
      </div>

      <div className="section-h">
        <h2>Contribution by craft</h2>
      </div>
      <div className="chart-box" style={{ margin: "0 22px 22px" }}>
        {contributionBars.map((h, i) => (
          <div key={i} className="bar" style={{ height: `${h}%` }} />
        ))}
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
            <b>This quarter:</b> ₹42,000 contributed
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
