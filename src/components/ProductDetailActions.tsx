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
    <div className="flex items-center gap-4">
      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          className={`w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg ${
            quantity <= 1 ? "opacity-30 cursor-not-allowed" : ""
          }`}
        >
          -
        </button>
        <span className="w-12 text-center font-medium text-gray-900 text-sm">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity((q) => q + 1)}
          className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg"
        >
          +
        </button>
      </div>
      <AddToCartButton
        productId={productId}
        quantity={quantity}
        className="flex-1 py-3 text-base"
      />
    </div>
  );
}
