"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CraftMosaic from "@/components/CraftMosaic";
import { categories, categoryContent, categorySlug } from "@/lib/data";
import { fetchProducts } from "@/lib/catalog";

/** The grid of craft cards. Each card's cover is made from that craft's own product photos. */
export default function CraftCards() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
    });
  }, []);

  return (
    <div className="card-grid cols-3">
      {categories.map((name) => {
        const cat = categoryContent[name];
        return (
          <Link key={name} href={`/craft/${categorySlug(name)}`} className="p-card">
            <CraftMosaic products={products.filter((p) => p.category === name)} gradient={cat.gradient} layout="grid" />
            <div className="meta">
              <div className="t">{name}</div>
              <div className="s" style={{ marginTop: 4, lineHeight: 1.6 }}>
                {cat.desc}
              </div>
              <div style={{ marginTop: 8, fontSize: 11, color: "var(--clay)", fontWeight: 600 }}>Learn the craft →</div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
