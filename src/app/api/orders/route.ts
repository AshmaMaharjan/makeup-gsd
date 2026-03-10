import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { shippingName, shippingAddress, shippingCity, shippingZip } = body;

    // Validate all shipping fields
    if (
      !shippingName?.trim() ||
      !shippingAddress?.trim() ||
      !shippingCity?.trim() ||
      !shippingZip?.trim()
    ) {
      return NextResponse.json(
        { error: "All shipping fields are required" },
        { status: 400 }
      );
    }

    // Fetch cart items with prices
    const cartItems = await sql`
      SELECT ci.id, ci."productId", ci.quantity, p.price
      FROM cart_items ci
      JOIN products p ON ci."productId" = p.id
      WHERE ci."userId" = ${session.userId}
    ` as {
      id: number;
      productId: number;
      quantity: number;
      price: number;
    }[];

    if (cartItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Calculate total
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );

    const trimmedName = shippingName.trim();
    const trimmedAddress = shippingAddress.trim();
    const trimmedCity = shippingCity.trim();
    const trimmedZip = shippingZip.trim();

    // Create order
    const orderResult = await sql`
      INSERT INTO orders ("userId", status, "totalAmount", "shippingName", "shippingAddress", "shippingCity", "shippingZip")
      VALUES (${session.userId}, 'confirmed', ${totalAmount}, ${trimmedName}, ${trimmedAddress}, ${trimmedCity}, ${trimmedZip})
      RETURNING id
    `;

    const orderId = orderResult[0].id;

    // Insert order items
    for (const item of cartItems) {
      await sql`
        INSERT INTO order_items ("orderId", "productId", quantity, "priceAtPurchase")
        VALUES (${orderId}, ${item.productId}, ${item.quantity}, ${item.price})
      `;
    }

    // Clear cart
    await sql`DELETE FROM cart_items WHERE "userId" = ${session.userId}`;

    return NextResponse.json({ orderId: Number(orderId) }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
