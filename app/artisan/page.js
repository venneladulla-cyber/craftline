"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { fetchArtisan, fetchProducts } from "@/lib/catalog";

const tabs = ["Products", "About", "Process & materials", "Reviews"];
const ARTISAN_SLUG = "knot-and-thread";

export default function ArtisanPage() {
  const [tab, setTab] = useState("Products");
  const [artisan, setArtisan] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchArtisan(ARTISAN_SLUG).then((result) => {
      if (result.success) setArtisan(result.artisan);
    });
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products.filter((p) => p.artisanSlug === ARTISAN_SLUG));
    });
  }, []);

  if (!artisan) return null;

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
