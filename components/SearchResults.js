"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/catalog";
import { matchProducts } from "@/lib/matcher";

export default function SearchResults() {
  const params = useSearchParams();
  const q = (params.get("q") || "").trim();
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

  // same matching the AI chat uses, so a search here and a question there agree.
  // (the matcher's "nothing found" fallback suggests cheap pieces — right for a chat reply,
  // wrong for a results page, so an unmatched search shows no products)
  const { results, summary } = useMemo(() => {
    if (!q) return { results: products, summary: "Showing all products" };
    const m = matchProducts(q, products, products.length);
    return m.matched ? { results: m.products, summary: m.summary } : { results: [], summary: "" };
  }, [q, products]);

  return (
    <div className="page-frame">
      <PageHeader active="/shop" />
      <div style={{ padding: "20px 22px 0" }}>
        <h1 style={{ fontSize: 18, marginBottom: 4, color: "var(--indigo-dark)" }}>
          {q ? `Search results for "${q}"` : "Search results"}
        </h1>
        <div className="label" style={{ marginBottom: 14 }}>
          {loading ? "Searching…" : summary || `0 results for "${q}"`}
        </div>
      </div>

      <div className="card-grid">
        {results.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {loadError && (
        <p className="label" style={{ color: "#B3261E", padding: "0 22px 22px" }}>
          Couldn&apos;t load products: {loadError}
        </p>
      )}
      {!loading && !loadError && q && results.length === 0 && (
        <p className="label" style={{ padding: "0 22px 22px", lineHeight: 1.7 }}>
          Nothing matched that. Try a craft (crochet, pottery, grass weaving, woodwork, Warli art, home decor), an item
          like &ldquo;mug&rdquo; or &ldquo;necklace&rdquo;, or a budget like &ldquo;under ₹1500&rdquo;. Or{" "}
          <Link href="/shop">browse the whole shop</Link>.
        </p>
      )}
    </div>
  );
}
