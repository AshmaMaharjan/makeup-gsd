export const dynamic = "force-dynamic";

import { Suspense } from "react";
import sql from "@/lib/db";
import { query } from "@/lib/db";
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
  const q = params.q?.trim() || "";
  const category = params.category || "";
  const brand = params.brand || "";
  const minPrice = params.minPrice ? Number(params.minPrice) : 0;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : 999;
  const sort = params.sort || "";

  // Build dynamic query with numbered params
  const conditions: string[] = [];
  const values: (string | number)[] = [];
  let paramIndex = 1;

  if (q) {
    conditions.push(`(name ILIKE $${paramIndex} OR brand ILIKE $${paramIndex + 1} OR description ILIKE $${paramIndex + 2})`);
    const pattern = "%" + q + "%";
    values.push(pattern, pattern, pattern);
    paramIndex += 3;
  }
  if (category) {
    conditions.push(`category = $${paramIndex++}`);
    values.push(category);
  }
  if (brand) {
    conditions.push(`brand = $${paramIndex++}`);
    values.push(brand);
  }
  if (minPrice > 0) {
    conditions.push(`price >= $${paramIndex++}`);
    values.push(minPrice);
  }
  if (maxPrice < 999) {
    conditions.push(`price <= $${paramIndex++}`);
    values.push(maxPrice);
  }

  const whereClause = conditions.length > 0 ? "WHERE " + conditions.join(" AND ") : "";

  let orderClause = "ORDER BY name ASC";
  switch (sort) {
    case "price-asc": orderClause = "ORDER BY price ASC"; break;
    case "price-desc": orderClause = "ORDER BY price DESC"; break;
    case "name-asc": orderClause = "ORDER BY name ASC"; break;
    case "name-desc": orderClause = "ORDER BY name DESC"; break;
    case "newest": orderClause = 'ORDER BY "createdAt" DESC'; break;
  }

  const products = await query<Product>(
    `SELECT * FROM products ${whereClause} ${orderClause}`,
    values
  );

  // Get filter options
  const allBrands = await sql`SELECT DISTINCT brand FROM products ORDER BY brand` as { brand: string }[];
  const allCategories = await sql`SELECT DISTINCT category FROM products ORDER BY category` as { category: string }[];
  const priceStatsRows = await sql`SELECT MIN(price) as min, MAX(price) as max FROM products` as { min: number; max: number }[];
  const priceStats = priceStatsRows[0];

  const hasFilters = q || category || brand || minPrice > 0 || maxPrice < 999;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        {q ? (
          <>
            <h1 className="text-2xl font-bold text-gray-900">
              Results for &ldquo;{q}&rdquo;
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
                minPrice={Math.floor(Number(priceStats.min))}
                maxPrice={Math.ceil(Number(priceStats.max))}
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
