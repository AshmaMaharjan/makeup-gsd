export const dynamic = "force-dynamic";

import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import sql from "@/lib/db";
import type { Order } from "@/types/product";

interface OrderItemRow {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  priceAtPurchase: number;
  name: string;
  imageUrl: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return {
    title: `Order #GC-${id} | GlamCart`,
  };
}

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const orderId = parseInt(id, 10);

  if (isNaN(orderId)) {
    notFound();
  }

  const orderRows = await sql`
    SELECT * FROM orders WHERE id = ${orderId} AND "userId" = ${session.userId}
  ` as Order[];
  const order = orderRows[0];

  if (!order) {
    notFound();
  }

  const orderItems = await sql`
    SELECT oi.*, p.name, p."imageUrl"
    FROM order_items oi
    JOIN products p ON oi."productId" = p.id
    WHERE oi."orderId" = ${orderId}
  ` as OrderItemRow[];

  return (
    <div className="min-h-screen bg-pink-50/30">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Success icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-emerald-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Order Confirmed!
        </h1>
        <p className="text-gray-500 text-center mt-1">
          Order #GC-{order.id}
        </p>

        {/* Items card */}
        <div className="bg-white rounded-xl border border-pink-100 p-6 mt-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Items Ordered
          </h2>

          <div className="space-y-3">
            {orderItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.name}{" "}
                  <span className="text-gray-400">x{item.quantity}</span>
                </span>
                <span className="text-gray-800 font-medium">
                  ${(Number(item.priceAtPurchase) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-pink-100 my-4" />

          <div className="flex justify-between">
            <span className="font-bold text-gray-800">Total</span>
            <span className="text-lg font-bold text-rose-400">
              ${Number(order.totalAmount).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Shipping card */}
        <div className="bg-white rounded-xl border border-pink-100 p-6 mt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Shipping To
          </h2>
          <div className="text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-800">{order.shippingName}</p>
            <p>{order.shippingAddress}</p>
            <p>
              {order.shippingCity}, {order.shippingZip}
            </p>
          </div>
        </div>

        {/* Continue shopping */}
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="bg-rose-400 hover:bg-rose-500 text-white px-6 py-3 rounded-lg font-medium inline-block transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
