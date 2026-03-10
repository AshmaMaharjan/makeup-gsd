import { NextResponse } from "next/server";
import db from "@/lib/db";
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
    const cartItems = db
      .prepare(
        `SELECT ci.id, ci.productId, ci.quantity, p.price
         FROM cart_items ci
         JOIN products p ON ci.productId = p.id
         WHERE ci.userId = ?`
      )
      .all(session.userId) as {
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
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Use transaction to atomically create order, items, and clear cart
    const createOrder = db.transaction(() => {
      const orderResult = db
        .prepare(
          `INSERT INTO orders (userId, status, totalAmount, shippingName, shippingAddress, shippingCity, shippingZip)
           VALUES (?, 'confirmed', ?, ?, ?, ?, ?)`
        )
        .run(
          session.userId,
          totalAmount,
          shippingName.trim(),
          shippingAddress.trim(),
          shippingCity.trim(),
          shippingZip.trim()
        );

      const orderId = orderResult.lastInsertRowid;

      const insertItem = db.prepare(
        `INSERT INTO order_items (orderId, productId, quantity, priceAtPurchase)
         VALUES (?, ?, ?, ?)`
      );

      for (const item of cartItems) {
        insertItem.run(orderId, item.productId, item.quantity, item.price);
      }

      db.prepare("DELETE FROM cart_items WHERE userId = ?").run(
        session.userId
      );

      return orderId;
    });

    const orderId = createOrder();

    return NextResponse.json({ orderId: Number(orderId) }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
