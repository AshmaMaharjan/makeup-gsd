"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300 overflow-hidden flex flex-col">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-square bg-gray-50 relative overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[11px] font-medium text-gray-500 rounded-full capitalize">
            {product.category}
          </span>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-rose-400 tracking-wide uppercase mb-1">
            {product.brand}
          </p>
          <h3 className="font-medium text-gray-900 text-sm leading-snug line-clamp-2">
            {product.name}
          </h3>
          <p className="text-base font-semibold text-gray-900 mt-2">
            ${Number(product.price).toFixed(2)}
          </p>
        </div>
      </Link>
      <div className="px-4 pb-4 mt-auto">
        <AddToCartButton
          productId={product.id}
          className="w-full text-sm px-4 py-2.5"
        />
      </div>
    </div>
  );
}
