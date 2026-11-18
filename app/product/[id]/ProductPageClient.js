"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { craftTheme, craftIcon } from "@/lib/craft-theme";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import { categorySlug } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { addToWishlist, removeFromWishlist, fetchWishlistProductIds } from "@/lib/wishlist";

export default function ProductPageClient({ product, related }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  // main image first, then the extra gallery images
  const images = [product.imageUrl, ...product.gallery].filter(Boolean);
  const inStock = product.stockCount > 0;
  const maxQty = Math.max(1, product.stockCount);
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
          { label: product.category, href: "/shop" },
          { label: product.name },
        ]}
      />

      <div className="pdp-wrap">
        <div className="pdp-gallery">
          <ProductImage
            className="ph-img main"
            src={images[activeImage]}
            gradient={product.gradient}
            alt={product.name}
          />
          {images.length > 1 && (
            <div className="pdp-thumbs">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1} of ${images.length}`}
                  className={`pdp-thumb${i === activeImage ? " active" : ""}`}
                >
                  <ProductImage className="ph-img" src={src} gradient={product.gradient} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <div className="breadcrumb">Shop / {product.category} / {product.name}</div>
          <h1>{product.name}</h1>
          <Link href="/artisan" className="artisan-link">
            by <b>{product.artisan}</b> — view artisan profile →
          </Link>
          <div className="pdp-price">₹{product.price.toLocaleString("en-IN")}</div>
          <div className="desc">{product.description}</div>

          {(product.materials || product.productionTime) && (
            <dl className="pdp-details">
              {product.materials && (
                <>
                  <dt>Materials</dt>
                  <dd>{product.materials}</dd>
                </>
              )}
              {product.productionTime && (
                <>
                  <dt>Made in</dt>
                  <dd>{product.productionTime}</dd>
                </>
              )}
            </dl>
          )}

          <div className="qty-row">
            <div className="qty-box">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(maxQty, q + 1))}>+</button>
            </div>
            <span className="label" style={{ color: inStock ? undefined : "#B3261E" }}>
              {!inStock
                ? "Currently out of stock"
                : product.stockCount <= 5
                ? `Only ${product.stockCount} left — ready to ship`
                : `${product.stockCount} in stock — ready to ship`}
            </span>
          </div>

          <div className="cta-row">
            <button
              className="btn primary"
              style={{ flex: 1, opacity: inStock ? 1 : 0.5 }}
              disabled={!inStock}
              onClick={() => {
                addToCart(product, qty);
                router.push("/cart");
              }}
            >
              Add to cart
            </button>
            <button
              className="btn"
              style={{ flex: 1, opacity: inStock ? 1 : 0.5 }}
              disabled={!inStock}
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

          <Link
            href={`/craft/${categorySlug(product.category)}`}
            className="craft-panel"
            style={craftTheme[categorySlug(product.category)] && {
              background: craftTheme[categorySlug(product.category)].bg,
              borderColor: craftTheme[categorySlug(product.category)].bd,
            }}
          >
            <div
              className="craft-panel-img"
              style={{ backgroundImage: `url(${craftIcon(categorySlug(product.category))})` }}
              aria-hidden="true"
            />
            <div>
              <div className="t" style={craftTheme[categorySlug(product.category)] && { color: craftTheme[categorySlug(product.category)].fg }}>Understand the Craft: {product.category}</div>
              <div className="s">
                Learn about the materials, technique, and time that go into pieces like this one. Includes process steps and what to look for.</div>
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
