import db from "@/lib/db";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export const metadata = {
  title: "All Products | GlamCart",
  description: "Browse our full collection of makeup products.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() || "";

  let products: Product[];
  if (query) {
    const pattern = "%" + query + "%";
    products = db
      .prepare(
        "SELECT * FROM products WHERE name LIKE ? OR brand LIKE ? OR description LIKE ? ORDER BY name ASC"
      )
      .all(pattern, pattern, pattern) as Product[];
  } else {
    products = db
      .prepare("SELECT * FROM products ORDER BY name ASC")
      .all() as Product[];
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {query ? (
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-rose-400">
            Results for &ldquo;{query}&rdquo;
          </h1>
          <p className="text-sm text-rose-300 mt-1">
            {products.length} product{products.length !== 1 ? "s" : ""} found
            {" "}
            <Link
              href="/products"
              className="underline hover:text-rose-400 transition-colors"
            >
              Clear search
            </Link>
          </p>
        </div>
      ) : (
        <h1 className="text-3xl font-bold text-rose-400 mb-8">All Products</h1>
      )}

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-rose-400 mb-4">
            No products found for &ldquo;{query}&rdquo;
          </p>
          <Link
            href="/products"
            className="inline-block bg-rose-400 text-white px-6 py-2 rounded-lg hover:bg-rose-500 transition-colors font-medium"
          >
            Browse all products
          </Link>
        </div>
      )}
    </div>
  );
}
