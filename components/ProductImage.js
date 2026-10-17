"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders a product's image, filling its box (object-fit: cover).
 * If the product has no image yet, OR the image file can't be loaded (e.g. a database row points at a
 * photo that isn't in /public yet), it falls back to the gradient instead of a broken-image icon.
 *
 * Uses a plain <img> rather than next/image on purpose: image_url can be a local /public path or any
 * https URL (e.g. Supabase Storage), and next/image would need every remote host whitelisted first.
 */
export default function ProductImage({ src, gradient, alt = "", className = "ph-img", style }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const imgRef = useRef(null);
  const showImage = src && src !== failedSrc;

  // server-rendered <img> tags can fail before React attaches onError, so also check once on mount
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailedSrc(src);
  }, [src]);

  return (
    <div className={className} style={{ background: gradient, overflow: "hidden", ...style }}>
      {showImage && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
    </div>
  );
}
