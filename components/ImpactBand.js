import Link from "next/link";
import { impactStats } from "@/lib/data";

// Hard-coded realistic values for now (see lib/data.js).
export default function ImpactBand({ asLink = true, style }) {
  const cells = [
    { num: impactStats.productsSold.toLocaleString("en-IN"), lbl: "Products sold" },
    { num: impactStats.contributed, lbl: "Contributed to cause" },
  ];
  const inner = cells.map((c) => (
    <div key={c.lbl} className="cell">
      <div className="num">{c.num}</div>
      <div className="lbl">{c.lbl}</div>
    </div>
  ));
  return asLink ? (
    <Link href="/impact" className="impact-band">{inner}</Link>
  ) : (
    <div className="impact-band" style={{ cursor: "default", ...style }}>{inner}</div>
  );
}
