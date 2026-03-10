import db from "@/lib/db";
import type { Product } from "@/types/product";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";

const categoryMeta: Record<string, { name: string; color: string }> = {
  lips: { name: "Lips", color: "pink" },
  eyes: { name: "Eyes", color: "purple" },
  face: { name: "Face", color: "orange" },
};

export default function Home() {
  const featuredProducts = db
    .prepare("SELECT * FROM products ORDER BY RANDOM() LIMIT 6")
    .all() as Product[];

  const categoryCounts = db
    .prepare("SELECT category, COUNT(*) as count FROM products GROUP BY category")
    .all() as { category: string; count: number }[];

  return (
    <main>
      <HeroBanner />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Featured Products */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Shop by Category */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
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
                  productCount={count}
                />
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
