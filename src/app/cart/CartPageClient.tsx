"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import CartItemCard from "@/components/CartItemCard";

interface CartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  slug: string;
}

interface CartPageClientProps {
  items: CartItem[];
}

export default function CartPageClient({ items }: CartPageClientProps) {
  const router = useRouter();

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-12">
          <h1 className="text-2xl font-bold text-gray-800 mb-3">
            Your cart is empty
          </h1>
          <p className="text-gray-500 mb-6">
            Looks like you haven&apos;t added anything yet.
          </p>
          <Link
            href="/products"
            className="inline-block bg-rose-400 hover:bg-rose-500 text-white font-medium rounded-lg px-6 py-3 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h1>

      {/* Cart Items */}
      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onUpdate={() => router.refresh()}
          />
        ))}
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-xl border border-pink-100 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Order Summary
        </h2>

        <div className="flex justify-between text-gray-600 mb-3">
          <span>Subtotal ({items.length} {items.length === 1 ? "item" : "items"})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="border-t border-pink-100 my-3" />

        <div className="flex justify-between text-gray-800 font-bold text-lg mb-6">
          <span>Total</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <Link
          href="/checkout"
          className="block w-full bg-rose-400 hover:bg-rose-500 text-white rounded-lg py-3 font-medium text-center transition-colors"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
