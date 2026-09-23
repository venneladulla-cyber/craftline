"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { artisan, products } from "@/lib/data";

const tabs = ["Products", "About", "Process & materials", "Reviews"];

export default function ArtisanPage() {
  const [tab, setTab] = useState("Products");

  return (
    <div className="page-frame">
      <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "Artisans", href: "/artisan" }, { label: artisan.name }]} />

      <div className="a-hero">
        <div className="ph-img avatar" />
        <div>
          <h1>{artisan.name}</h1>
          <div className="s">{artisan.bio}</div>
        </div>
      </div>
      <div className="a-stats">
        <div>{artisan.stats.products} products</div>
        <div>{artisan.stats.sold.toLocaleString("en-IN")} sold</div>
        <div>{artisan.stats.rating} ★ rating</div>
        <div>On platform since {artisan.stats.since}</div>
      </div>
      <div className="a-tabs">
        {tabs.map((t) => (
          <div key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)} style={{ cursor: "pointer" }}>
            {t}
          </div>
        ))}
      </div>

      {tab === "Products" && (
        <div className="card-grid" style={{ paddingTop: 16 }}>
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
      {tab !== "Products" && (
        <div style={{ padding: 22 }}>
          <p className="label">Placeholder content for the &quot;{tab}&quot; tab.</p>
        </div>
      )}
    </div>
  );
}
