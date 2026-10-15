/**
 * Renders a product's image, filling its box (object-fit: cover).
 * If the product has no image yet, falls back to its gradient so the layout never breaks.
 *
 * Uses a plain <img> rather than next/image on purpose: image_url can be a local
 * /public path or any https URL (e.g. Supabase Storage), and next/image would
 * need every remote host whitelisted in next.config.js first.
 *
 * Drop-in for the old `<div className="ph-img" style={{ background: gradient }} />`:
 * pass the same className, plus either `src` or a `product`/cart-item with imageUrl.
 */
export default function ProductImage({ src, gradient, alt = "", className = "ph-img", style }) {
  return (
    <div className={className} style={{ background: gradient, overflow: "hidden", ...style }}>
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
    </div>
  );
}
