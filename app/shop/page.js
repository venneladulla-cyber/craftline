"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import DevCatalogNotice from "@/components/DevCatalogNotice";
import { categories, categorySlug } from "@/lib/data";
import { fetchProducts } from "@/lib/catalog";

// Products per page. 28 products / 12 = 3 pages. Lower or raise it as you like; the page numbers adjust themselves.
const PAGE_SIZE = 12;

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

function sortProducts(list, sort) {
  const copy = [...list]; // Array.sort is stable, so equal items keep their "Recommended" order
  if (sort === "price-asc") copy.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") copy.sort((a, b) => b.price - a.price);
  else if (sort === "name-asc") copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy; // "recommended" = the order from the database (sort_order)
}

// 1 2 3 … for small lists; 1 … 4 5 6 … 20 once there are many pages
function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

export default function ShopPage() {
  const [selected, setSelected] = useState([]); // empty = "All"
  const [sort, setSort] = useState("recommended");
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const toolbarRef = useRef(null);

  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
      else setLoadError(result.error);
      setLoading(false);
    });
  }, []);

  // arriving from Home's "See all" for a craft: /shop?category=Pottery pre-selects that chip
  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("category");
    if (cat && categories.includes(cat)) setSelected([cat]);
  }, []);

  function toggleCategory(cat) {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
    setPage(1);
  }

  function showAll() {
    setSelected([]);
    setPage(1);
  }

  function changeSort(value) {
    setSort(value);
    setPage(1);
  }

  function goToPage(n) {
    setPage(n);
    toolbarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const sorted = useMemo(() => {
    const filtered = selected.length === 0 ? products : products.filter((p) => selected.includes(p.category));
    return sortProducts(filtered, sort);
  }, [selected, products, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const current = Math.min(page, totalPages); // if filters shrink the list while on a later page
  const start = (current - 1) * PAGE_SIZE;
  const visible = sorted.slice(start, start + PAGE_SIZE);

  let resultLabel = selected.length === 0 ? `${sorted.length} results` : `${sorted.length} results in ${selected.join(", ")}`;
  if (totalPages > 1) resultLabel += ` · showing ${start + 1}–${start + visible.length}`;

  return (
    <div className="page-frame">
      <PageHeader active="/shop" crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]} />

      <div className="strip">
        <button className={`chip${selected.length === 0 ? " active" : ""}`} onClick={showAll}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip craft-chip chip-${categorySlug(cat)}${selected.includes(cat) ? " active" : ""}`}
            onClick={() => toggleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="plp-main full">
        <div className="plp-toolbar" ref={toolbarRef}>
          <div>{resultLabel}</div>
          <label className="sort-wrap">
            <span>Sort by:</span>
            <select className="sort-select" value={sort} onChange={(e) => changeSort(e.target.value)} aria-label="Sort products">
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <DevCatalogNotice products={products} loading={loading} />

        <div className="plp-grid">
          {visible.map((p) => (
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
        {!loading && !loadError && sorted.length === 0 && (
          <p className="label">No products match that combination yet.</p>
        )}

        {totalPages > 1 && (
          <nav className="pager" aria-label="Pagination">
            {current > 1 && (
              <button type="button" onClick={() => goToPage(current - 1)}>
                ← Previous
              </button>
            )}
            {pageList(current, totalPages).map((n, i) =>
              n === "…" ? (
                <span key={`gap-${i}`} className="gap" aria-hidden="true">
                  …
                </span>
              ) : (
                <button
                  key={n}
                  type="button"
                  className={n === current ? "active" : ""}
                  aria-current={n === current ? "page" : undefined}
                  aria-label={`Page ${n}`}
                  onClick={() => goToPage(n)}
                >
                  {n}
                </button>
              )
            )}
            {current < totalPages && (
              <button type="button" onClick={() => goToPage(current + 1)}>
                Next →
              </button>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
