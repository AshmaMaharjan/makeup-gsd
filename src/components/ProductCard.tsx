import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl border border-pink-100 shadow-sm hover:shadow-md hover:border-pink-200 transition-all duration-200 overflow-hidden flex flex-col">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-square bg-pink-50 relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-700 text-base">{product.name}</h3>
          <p className="text-sm text-rose-300 mt-0.5">{product.brand}</p>
          <p className="text-lg font-semibold text-rose-400 mt-2">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>
      <div className="px-4 pb-4 mt-auto">
        <button
          disabled
          title="Coming soon"
          className="w-full bg-rose-400 hover:bg-rose-500 text-white text-sm px-4 py-2 rounded-lg font-medium cursor-not-allowed opacity-60"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
