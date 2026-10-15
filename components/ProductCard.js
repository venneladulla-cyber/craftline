import Link from "next/link";
import ProductImage from "@/components/ProductImage";

export default function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="p-card">
      <ProductImage className="ph-img" src={product.imageUrl} gradient={product.gradient} alt={product.name} />
      <div className="meta">
        <div className="t">{product.name}</div>
        <div className="s">by {product.artisan}</div>
        <div className="pr">₹{product.price.toLocaleString("en-IN")}</div>
      </div>
    </Link>
  );
}
