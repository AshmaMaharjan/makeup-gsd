import db from "@/lib/db";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "All Products | GlamCart",
  description: "Browse our full collection of makeup products.",
};

export default function ProductsPage() {
  const products = db
    .prepare("SELECT * FROM products ORDER BY name ASC")
    .all() as Product[];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-rose-400 mb-8">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
