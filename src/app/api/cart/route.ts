import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const items = db
      .prepare(
        `SELECT ci.id, ci.productId, ci.quantity, p.name, p.price, p.imageUrl, p.slug
         FROM cart_items ci
         JOIN products p ON ci.productId = p.id
         WHERE ci.userId = ?`
      )
      .all(session.userId);

    return NextResponse.json(items);
  } catch (error) {
    console.error("Cart GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { productId, quantity = 1 } = body;

    if (!productId) {
      return NextResponse.json(
        { error: "productId is required" },
        { status: 400 }
      );
    }

    // Validate product exists
    const product = db
      .prepare("SELECT id FROM products WHERE id = ?")
      .get(productId);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 400 }
      );
    }

    // Check if already in cart
    const existing = db
      .prepare(
        "SELECT id FROM cart_items WHERE userId = ? AND productId = ?"
      )
      .get(session.userId, productId) as { id: number } | undefined;

    if (existing) {
      db.prepare(
        "UPDATE cart_items SET quantity = quantity + ? WHERE userId = ? AND productId = ?"
      ).run(quantity, session.userId, productId);
    } else {
      db.prepare(
        "INSERT INTO cart_items (userId, productId, quantity) VALUES (?, ?, ?)"
      ).run(session.userId, productId, quantity);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
