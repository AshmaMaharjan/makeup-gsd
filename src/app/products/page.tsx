import { Suspense } from "react";
import db from "@/lib/db";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import Link from "next/link";

export const metadata = {
  title: "Shop All Products | GlamCart",
  description: "Browse our full collection of makeup products.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() || "";
  const category = params.category || "";
  const brand = params.brand || "";
  const minPrice = params.minPrice ? Number(params.minPrice) : 0;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : 999;
  const sort = params.sort || "";

  // Build dynamic query
  const conditions: string[] = [];
  const values: (string | number)[] = [];

  if (query) {
    conditions.push("(name LIKE ? OR brand LIKE ? OR description LIKE ?)");
    const pattern = "%" + query + "%";
    values.push(pattern, pattern, pattern);
  }
  if (category) {
    conditions.push("category = ?");
    values.push(category);
  }
  if (brand) {
    conditions.push("brand = ?");
    values.push(brand);
  }
  if (minPrice > 0) {
    conditions.push("price >= ?");
    values.push(minPrice);
  }
  if (maxPrice < 999) {
    conditions.push("price <= ?");
    values.push(maxPrice);
  }

  const whereClause = conditions.length > 0 ? "WHERE " + conditions.join(" AND ") : "";

  let orderClause = "ORDER BY name ASC";
  switch (sort) {
    case "price-asc": orderClause = "ORDER BY price ASC"; break;
    case "price-desc": orderClause = "ORDER BY price DESC"; break;
    case "name-asc": orderClause = "ORDER BY name ASC"; break;
    case "name-desc": orderClause = "ORDER BY name DESC"; break;
    case "newest": orderClause = "ORDER BY createdAt DESC"; break;
  }

  const products = db
    .prepare(`SELECT * FROM products ${whereClause} ${orderClause}`)
    .all(...values) as Product[];

  // Get filter options
  const allBrands = db
    .prepare("SELECT DISTINCT brand FROM products ORDER BY brand")
    .all() as { brand: string }[];
  const allCategories = db
    .prepare("SELECT DISTINCT category FROM products ORDER BY category")
    .all() as { category: string }[];
  const priceStats = db
    .prepare("SELECT MIN(price) as min, MAX(price) as max FROM products")
    .get() as { min: number; max: number };

  const hasFilters = query || category || brand || minPrice > 0 || maxPrice < 999;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        {query ? (
          <>
            <h1 className="text-2xl font-bold text-gray-900">
              Results for &ldquo;{query}&rdquo;
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {products.length} product{products.length !== 1 ? "s" : ""} found
              <span className="mx-2 text-gray-300">|</span>
              <Link
                href="/products"
                className="text-rose-500 hover:text-rose-600 font-medium transition-colors"
              >
                Clear search
              </Link>
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-900">
              {category ? (
                <span className="capitalize">{category}</span>
              ) : (
                "All Products"
              )}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {products.length} product{products.length !== 1 ? "s" : ""}
            </p>
          </>
        )}
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <Suspense fallback={<div className="h-96 animate-pulse bg-gray-50 rounded-xl" />}>
              <ProductFilters
                brands={allBrands.map((b) => b.brand)}
                categories={allCategories.map((c) => c.category)}
                minPrice={Math.floor(priceStats.min)}
                maxPrice={Math.ceil(priceStats.max)}
              />
            </Suspense>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Active filter pills */}
          {hasFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {category && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-600 text-xs font-medium rounded-full">
                  <span className="capitalize">{category}</span>
                  <Link href={removeParam("category", params)} className="hover:text-rose-800">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </span>
              )}
              {brand && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-600 text-xs font-medium rounded-full">
                  {brand}
                  <Link href={removeParam("brand", params)} className="hover:text-rose-800">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </span>
              )}
            </div>
          )}

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-gray-900 font-medium mb-1">No products found</p>
              <p className="text-sm text-gray-500 mb-6">
                Try adjusting your filters or search terms
              </p>
              <Link
                href="/products"
                className="inline-block bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Browse all products
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function removeParam(
  key: string,
  params: Record<string, string | undefined>
): string {
  const p = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (k !== key && v) p.set(k, v);
  });
  const qs = p.toString();
  return "/products" + (qs ? "?" + qs : "");
}
