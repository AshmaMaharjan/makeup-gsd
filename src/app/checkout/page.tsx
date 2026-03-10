import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import db from "@/lib/db";
// CheckoutClient handles: shippingName, shippingAddress, shippingCity, shippingZip form fields
// and redirects to /order-confirmation/[id] on success
import CheckoutClient from "./CheckoutClient";

export const metadata = {
  title: "Checkout | GlamCart",
};

interface CartItemRow {
  id: number;
  productId: number;
  quantity: number;
  name: string;
  price: number;
  imageUrl: string;
  slug: string;
}

export default async function CheckoutPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const items = db
    .prepare(
      `SELECT ci.id, ci.productId, ci.quantity, p.name, p.price, p.imageUrl, p.slug
       FROM cart_items ci
       JOIN products p ON ci.productId = p.id
       WHERE ci.userId = ?`
    )
    .all(session.userId) as CartItemRow[];

  if (items.length === 0) {
    redirect("/cart");
  }

  return (
    <div className="min-h-screen bg-pink-50/30">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">Checkout</h1>
        <CheckoutClient items={items} />
      </div>
    </div>
  );
}
