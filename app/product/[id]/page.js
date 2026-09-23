import { getProduct, products } from "@/lib/data";
import ProductPageClient from "./ProductPageClient";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  return { title: `${product.name} — Craftline` };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return <ProductPageClient product={product} related={related} />;
}
