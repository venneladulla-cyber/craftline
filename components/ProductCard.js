import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="p-card">
      <div className="ph-img" style={{ background: product.gradient }} />
      <div className="meta">
        <div className="t">{product.name}</div>
        <div className="s">by {product.artisan}</div>
        <div className="pr">₹{product.price.toLocaleString("en-IN")}</div>
      </div>
    </Link>
  );
}
