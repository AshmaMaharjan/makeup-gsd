import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import db from "@/lib/db";
import CartPageClient from "./CartPageClient";

export const metadata = {
  title: "Your Cart | GlamCart",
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

export default async function CartPage() {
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

  return <CartPageClient items={items} />;
}
