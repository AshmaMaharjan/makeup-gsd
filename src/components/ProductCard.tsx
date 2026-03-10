import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="block bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-200 overflow-hidden"
    >
      <div className="aspect-square bg-gray-100 relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-900 text-base">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-0.5">{product.brand}</p>
        <p className="text-lg font-semibold text-pink-600 mt-2">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
