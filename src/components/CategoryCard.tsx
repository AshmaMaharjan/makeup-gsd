import Link from "next/link";

interface CategoryCardProps {
  name: string;
  slug: string;
  color: string;
  productCount: number;
}

const colorStyles: Record<string, string> = {
  pink: "bg-pink-50 text-rose-400 border-pink-100 hover:bg-pink-100",
  purple: "bg-rose-50 text-rose-400 border-rose-100 hover:bg-rose-100",
  orange: "bg-pink-50 text-rose-300 border-pink-100 hover:bg-pink-100",
};

export default function CategoryCard({ name, slug, color, productCount }: CategoryCardProps) {
  const style = colorStyles[color] || colorStyles.pink;

  return (
    <Link
      href={`/products?category=${slug}`}
      className={`block rounded-xl border p-8 text-center transition-all duration-200 hover:scale-105 hover:shadow-md ${style}`}
    >
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <p className="text-sm opacity-70">{productCount} products</p>
    </Link>
  );
}
