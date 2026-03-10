import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { getSession } from "@/lib/auth";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const cartItemId = parseInt(id, 10);

    if (isNaN(cartItemId)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    const body = await request.json();
    const { quantity } = body;

    if (typeof quantity !== "number") {
      return NextResponse.json(
        { error: "quantity is required" },
        { status: 400 }
      );
    }

    if (quantity < 1) {
      await sql`DELETE FROM cart_items WHERE id = ${cartItemId} AND "userId" = ${session.userId}`;
    } else {
      await sql`UPDATE cart_items SET quantity = ${quantity} WHERE id = ${cartItemId} AND "userId" = ${session.userId}`;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart PUT error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const cartItemId = parseInt(id, 10);

    if (isNaN(cartItemId)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    await sql`DELETE FROM cart_items WHERE id = ${cartItemId} AND "userId" = ${session.userId}`;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart DELETE error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
