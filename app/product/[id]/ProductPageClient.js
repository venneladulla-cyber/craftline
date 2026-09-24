"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/lib/cart-context";

export default function ProductPageClient({ product, related }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="page-frame">
      <PageHeader
        active="/shop"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: "Crochet", href: "/shop" },
          { label: product.name },
        ]}
      />

      <div className="pdp-wrap">
        <div className="pdp-gallery">
          <div className="ph-img main" style={{ background: product.gradient }} />
          <div className="pdp-thumbs">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="ph-img" style={{ background: product.gradient }} />
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <div className="breadcrumb">Shop / Crochet / {product.name}</div>
          <h1>{product.name}</h1>
          <Link href="/artisan" className="artisan-link">
            by <b>{product.artisan}</b> — view artisan profile →
          </Link>
          <div className="pdp-price">₹{product.price.toLocaleString("en-IN")}</div>
          <div className="desc">
            Placeholder product description: materials used, dimensions, care instructions, and estimated
            production time. Real copy will describe the story behind this specific piece.
          </div>

          <div className="qty-row">
            <div className="qty-box">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <span className="label">3 in stock — ready to ship</span>
          </div>

          <div className="cta-row">
            <button
              className="btn primary"
              style={{ flex: 1 }}
              onClick={() => {
                addToCart(product, qty);
                router.push("/cart");
              }}
            >
              Add to cart
            </button>
            <button
              className="btn"
              style={{ flex: 1 }}
              onClick={() => {
                addToCart(product, qty);
                router.push("/checkout");
              }}
            >
              Buy now
            </button>
          </div>

          <div className="impact-note">
            A portion of this purchase supports our selected charitable cause. Impact contribution shown at
            checkout.
          </div>

          <Link href="/craft/crochet" className="craft-panel">
            <div className="ph-img" />
            <div>
              <div className="t">Understand the Craft: Crochet</div>
              <div className="s">
                Learn about the materials, technique, and ~14 hours of work behind this piece. Includes process
                photos and a short video.
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="section-h">
        <h2>You may also like</h2>
      </div>
      <div className="card-grid">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
