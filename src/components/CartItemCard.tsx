"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface CartItemCardProps {
  item: {
    id: number;
    productId: number;
    name: string;
    price: number;
    imageUrl: string;
    quantity: number;
    slug: string;
  };
  onUpdate: () => void;
}

export default function CartItemCard({ item, onUpdate }: CartItemCardProps) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [updating, setUpdating] = useState(false);

  const lineTotal = (Number(item.price) * quantity).toFixed(2);

  async function handleQuantityChange(newQty: number) {
    if (updating || newQty < 1) return;
    setUpdating(true);
    setQuantity(newQty);

    try {
      const res = await fetch(`/api/cart/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      });

      if (res.ok) {
        onUpdate();
      } else {
        setQuantity(item.quantity);
      }
    } catch {
      setQuantity(item.quantity);
    } finally {
      setUpdating(false);
    }
  }

  async function handleRemove() {
    if (updating) return;
    setUpdating(true);

    try {
      const res = await fetch(`/api/cart/${item.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        onUpdate();
      }
    } catch {
      // silently fail
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="bg-white rounded-xl border border-pink-100 shadow-sm p-4 flex items-center gap-4">
      {/* Product Image */}
      <Link href={`/products/${item.slug}`} className="shrink-0">
        <Image
          src={item.imageUrl}
          alt={item.name}
          width={80}
          height={80}
          className="rounded-lg object-cover w-20 h-20"
        />
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/products/${item.slug}`}
          className="font-medium text-gray-700 hover:text-rose-400 transition-colors line-clamp-1"
        >
          {item.name}
        </Link>
        <p className="text-rose-400 text-sm mt-1">
          ${Number(item.price).toFixed(2)}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">
          {quantity} x ${Number(item.price).toFixed(2)} = ${lineTotal}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={updating || quantity <= 1}
            className={`w-8 h-8 border border-pink-200 rounded text-rose-400 hover:bg-pink-50 transition-colors flex items-center justify-center text-lg leading-none ${
              updating || quantity <= 1
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-10 text-center text-gray-700 font-medium text-sm">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={updating}
            className={`w-8 h-8 border border-pink-200 rounded text-rose-400 hover:bg-pink-50 transition-colors flex items-center justify-center text-lg leading-none ${
              updating ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          disabled={updating}
          className={`ml-2 text-gray-400 hover:text-rose-400 transition-colors ${
            updating ? "opacity-50 cursor-not-allowed" : ""
          }`}
          aria-label="Remove item"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
