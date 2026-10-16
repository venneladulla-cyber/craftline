"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { categories, categoryContent, impactStats } from "@/lib/data";
import { fetchProducts } from "@/lib/catalog";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loadError, setLoadError] = useState("");
  const content = activeCategory ? categoryContent[activeCategory] : null;

  // no craft chosen -> the first 4 products; a craft chosen -> that craft's own products
  const featured = activeCategory
    ? products.filter((p) => p.category === activeCategory).slice(0, 4)
    : products.slice(0, 4);

  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
      else setLoadError(result.error);
    });
  }, []);

  return (
    <div className="page-frame">
      <PageHeader active="/shop" />
      <section className="hero">
        <div className="hero-copy">
          <div className="label">{activeCategory || "Browse by craft"}</div>
          <h1>{activeCategory ? `The craft of ${activeCategory}` : "Discover handmade goods, and the hands that made them"}</h1>
          <p>
            {content
              ? content.desc
              : "Shop crochet, pottery and woven crafts from independent artisans — every purchase supports a chosen cause."}
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn primary">
              Shop the marketplace
            </Link>
            <Link href="/artisan" className="btn">
              Meet the artisans
            </Link>
          </div>
        </div>
        <div
          className="ph-img hero-img"
          style={{
            background: content ? content.gradient : "linear-gradient(150deg, var(--clay) 0%, var(--gold) 45%, var(--sage) 100%)",
          }}
        />
      </section>

      <div className="strip">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip${activeCategory === cat ? " active" : ""}`}
            onClick={() => setActiveCategory((cur) => (cur === cat ? null : cat))}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="section-h">
        <h2>{activeCategory ? `Featured in ${activeCategory}` : "Featured products"}</h2>
        <Link
          href={activeCategory ? `/shop?category=${encodeURIComponent(activeCategory)}` : "/shop"}
          className="see-all"
        >
          See all →
        </Link>
      </div>
      <div className="card-grid">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {activeCategory && featured.length === 0 && products.length > 0 && (
        <p className="label" style={{ padding: "0 22px 22px" }}>
          No {activeCategory} products yet — check back soon.
        </p>
      )}
      {loadError && (
        <p className="label" style={{ color: "#B3261E", padding: "0 22px 22px" }}>
          Couldn&apos;t load products: {loadError}
        </p>
      )}

      <div className="section-h">
        <h2>Our impact so far</h2>
        <Link href="/impact" className="see-all">
          Full report →
        </Link>
      </div>
      <Link href="/impact" className="impact-band">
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
      </Link>
    </div>
  );
}
