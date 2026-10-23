"use client";

import ProductImage from "@/components/ProductImage";

/**
 * Picks up to `max` products spread evenly across the list, so a craft's cover shows variety
 * (e.g. a coaster, a toy, a basket, a keychain) instead of the first four, near-identical pieces.
 */
export function pickCover(products, max = 4) {
  if (!products || products.length <= max) return products || [];
  return Array.from({ length: max }, (_, i) => products[Math.floor((i * products.length) / max)]);
}

/**
 * A cover made of a craft's own product photos, used instead of a plain colour box.
 *   layout="grid"  a 2x2 block (the cards on the "Understand the Craft" page)
 *   layout="strip" a single row (the banner at the top of each craft's page)
 * With no products yet (still loading, or the shop can't be reached) it shows the craft's colour instead.
 */
export default function CraftMosaic({ products = [], gradient, layout = "grid" }) {
  const shown = pickCover(products);
  if (shown.length === 0) {
    return <div className={`craft-mosaic empty ${layout}`} style={{ background: gradient }} aria-hidden="true" />;
  }
  return (
    <div className={`craft-mosaic ${layout} n${shown.length}`} aria-hidden="true">
      {shown.map((p) => (
        <ProductImage key={p.id} className="mosaic-cell" src={p.imageUrl} gradient={p.gradient} alt="" />
      ))}
    </div>
  );
}
