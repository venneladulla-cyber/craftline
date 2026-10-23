"use client";

import { useEffect, useState } from "react";
import CraftMosaic from "@/components/CraftMosaic";
import { fetchProducts } from "@/lib/catalog";

/** The photo banner at the top of a craft's page: loads the shop's products and shows this craft's. */
export default function CraftCover({ category, gradient }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products.filter((p) => p.category === category));
    });
  }, [category]);
  return <CraftMosaic products={products} gradient={gradient} layout="strip" />;
}
