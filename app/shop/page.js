"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/data";
import { fetchProducts } from "@/lib/catalog";

export default function ShopPage() {
  const [selected, setSelected] = useState([]); // empty = "All"
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
      else setLoadError(result.error);
      setLoading(false);
    });
  }, []);

  function toggleCategory(cat) {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  }

  const filtered = useMemo(
    () => (selected.length === 0 ? products : products.filter((p) => selected.includes(p.category))),
    [selected, products]
  );

  const resultLabel =
    selected.length === 0 ? `${filtered.length} results` : `${filtered.length} results in ${selected.join(", ")}`;

  return (
    <div className="page-frame">
      <PageHeader active="/shop" crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]} />

      <div className="strip">
        <button className={`chip${selected.length === 0 ? " active" : ""}`} onClick={() => setSelected([])}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip${selected.includes(cat) ? " active" : ""}`}
            onClick={() => toggleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="plp-main full">
        <div className="plp-toolbar">
          <div>{resultLabel}</div>
          <div className="box" style={{ padding: "6px 10px" }}>
            Sort by: Recommended ▾
          </div>
        </div>
        <div className="plp-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {loading && <p className="label">Loading products…</p>}
        {loadError && (
          <p className="label" style={{ color: "#B3261E" }}>
            Couldn&apos;t load products: {loadError}. Check that you&apos;ve run supabase/schema.sql and that
            .env.local points at the right project.
          </p>
        )}
        {!loading && !loadError && filtered.length === 0 && (
          <p className="label">No products match that combination yet.</p>
        )}
        <div className="pager">
          <span className="active">1</span>
          <span>2</span>
          <span>3</span>
          <span>Next →</span>
        </div>
      </div>
    </div>
  );
}
