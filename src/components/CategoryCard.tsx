import Link from "next/link";

interface CategoryCardProps {
  name: string;
  slug: string;
  color: string;
  productCount: number;
}

const colorStyles: Record<string, string> = {
  pink: "bg-pink-100 text-pink-800 hover:bg-pink-200",
  purple: "bg-purple-100 text-purple-800 hover:bg-purple-200",
  orange: "bg-orange-100 text-orange-800 hover:bg-orange-200",
};

export default function CategoryCard({ name, slug, color, productCount }: CategoryCardProps) {
  const style = colorStyles[color] || colorStyles.pink;

  return (
    <Link
      href={`/products?category=${slug}`}
      className={`block rounded-xl p-8 text-center transition-all duration-200 hover:scale-105 hover:shadow-lg ${style}`}
    >
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <p className="text-sm opacity-75">{productCount} products</p>
    </Link>
  );
}
