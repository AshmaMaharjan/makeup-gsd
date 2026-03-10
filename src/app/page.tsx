export const dynamic = "force-dynamic";

import Link from "next/link";
import sql from "@/lib/db";
import type { Product } from "@/types/product";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";

const categoryMeta: Record<string, { name: string; color: string }> = {
  lips: { name: "Lips", color: "pink" },
  eyes: { name: "Eyes", color: "purple" },
  face: { name: "Face", color: "orange" },
};

export default async function Home() {
  const featuredProducts = await sql`SELECT * FROM products ORDER BY RANDOM() LIMIT 8` as Product[];

  const categoryCounts = await sql`SELECT category, COUNT(*) as count FROM products GROUP BY category` as { category: string; count: number }[];

  return (
    <div>
      <HeroBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Shop by Category */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Shop by Category
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Find exactly what you&apos;re looking for
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {categoryCounts.map(({ category, count }) => {
              const meta = categoryMeta[category] || {
                name: category,
                color: "pink",
              };
              return (
                <CategoryCard
                  key={category}
                  name={meta.name}
                  slug={category}
                  color={meta.color}
                  productCount={Number(count)}
                />
              );
            })}
          </div>
        </section>

        {/* Trending Products */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Trending Now
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Our most popular picks this season
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors hidden sm:flex items-center gap-1"
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
