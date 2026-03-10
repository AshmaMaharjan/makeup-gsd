import Link from "next/link";

interface CategoryCardProps {
  name: string;
  slug: string;
  color: string;
  productCount: number;
}

const colorConfig: Record<string, { gradient: string; icon: string }> = {
  pink: {
    gradient: "from-rose-400 to-pink-500",
    icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  },
  purple: {
    gradient: "from-violet-400 to-purple-500",
    icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  },
  orange: {
    gradient: "from-amber-400 to-orange-500",
    icon: "M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
};

export default function CategoryCard({ name, slug, color, productCount }: CategoryCardProps) {
  const config = colorConfig[color] || colorConfig.pink;

  return (
    <Link
      href={`/products?category=${slug}`}
      className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-gray-100 hover:-translate-y-1"
    >
      <div className={`mx-auto w-14 h-14 bg-gradient-to-br ${config.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-rose-200/30`}>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={config.icon} />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{name}</h3>
      <p className="text-sm text-gray-400">{productCount} products</p>
    </Link>
  );
}
