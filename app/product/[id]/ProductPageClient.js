"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { addToWishlist, removeFromWishlist, fetchWishlistProductIds } from "@/lib/wishlist";

export default function ProductPageClient({ product, related }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [savingWishlist, setSavingWishlist] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      setSaved(false);
      return;
    }
    fetchWishlistProductIds(currentUser.id).then((ids) => setSaved(ids.has(product.id)));
  }, [currentUser, product.id]);

  async function handleToggleWishlist() {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    setSavingWishlist(true);
    if (saved) {
      await removeFromWishlist(currentUser.id, product.id);
      setSaved(false);
    } else {
      await addToWishlist(currentUser.id, product.id);
      setSaved(true);
    }
    setSavingWishlist(false);
  }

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
            <button
              className="btn"
              style={{
                flex: "none",
                width: 44,
                padding: 0,
                opacity: savingWishlist ? 0.6 : 1,
                borderColor: saved ? "var(--clay)" : undefined,
                color: saved ? "var(--clay)" : undefined,
              }}
              disabled={savingWishlist}
              onClick={handleToggleWishlist}
              title={saved ? "Remove from wishlist" : "Save to wishlist"}
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            >
              {saved ? "♥" : "♡"}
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
