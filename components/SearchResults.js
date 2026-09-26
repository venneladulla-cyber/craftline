"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/catalog";

export default function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
    });
  }, []);

  return (
    <div className="page-frame">
      <PageHeader active="/shop" />
      <div style={{ padding: "20px 22px 0" }}>
        <h1 style={{ fontSize: 18, marginBottom: 4, color: "var(--indigo-dark)" }}>
          {q ? `Search results for "${q}"` : "Search results"}
        </h1>
        <div className="label" style={{ marginBottom: 14 }}>
          {q ? `${products.length} results for "${q}"` : "Showing all products"}
        </div>
      </div>
      <div className="card-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="pager" style={{ paddingBottom: 22 }}>
        <span className="active">1</span>
        <span>2</span>
        <span>3</span>
        <span>Next →</span>
      </div>
    </div>
  );
}
