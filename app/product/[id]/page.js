import { fetchProduct, fetchProducts } from "@/lib/catalog";
import { relatedProducts } from "@/lib/related";
import ProductPageClient from "./ProductPageClient";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const result = await fetchProduct(id);
  return { title: result.success ? `${result.product.name} — Craftline` : "Craftline" };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const [productResult, productsResult] = await Promise.all([fetchProduct(id), fetchProducts()]);

  if (!productResult.success) {
    return (
      <div className="page-frame" style={{ padding: 40, textAlign: "center" }}>
        <p className="label">{productResult.error}</p>
      </div>
    );
  }

  const product = productResult.product;
  const allProducts = productsResult.success ? productsResult.products : [];
  const related = relatedProducts(product, allProducts, 4);

  return <ProductPageClient product={product} related={related} />;
}
