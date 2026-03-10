"use client";

import { useState } from "react";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductDetailActionsProps {
  productId: number;
}

export default function ProductDetailActions({
  productId,
}: ProductDetailActionsProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-8 flex items-center gap-4">
      <div className="flex items-center border border-pink-200 rounded-lg overflow-hidden">
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          className={`px-3 py-2 text-gray-600 hover:bg-pink-50 transition-colors ${
            quantity <= 1 ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          -
        </button>
        <span className="px-4 py-2 bg-pink-50 font-medium text-gray-700">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity((q) => q + 1)}
          className="px-3 py-2 text-gray-600 hover:bg-pink-50 transition-colors"
        >
          +
        </button>
      </div>
      <AddToCartButton
        productId={productId}
        quantity={quantity}
        className="px-8 py-3"
      />
    </div>
  );
}
