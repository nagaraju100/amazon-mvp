import { NextRequest, NextResponse } from "next/server";
import { addToCart, getCart } from "@/lib/cart";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/cart — the current user's cart items + totals.
 * POST /api/cart — add or update an item. Body: { productId, quantity }.
 *
 * Both require an authenticated user (401 otherwise) — the MVP ties carts
 * to the logged-in account per the design doc.
 */
export async function GET() {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const cart = await getCart(userId);
  return NextResponse.json(cart);
}

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { productId, quantity } = (body ?? {}) as { productId?: string; quantity?: number };

  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "productId is required." }, { status: 400 });
  }

  try {
    const cart = await addToCart(userId, productId, quantity ?? 0);
    return NextResponse.json(cart, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update cart.";
    const status = message.includes("not found") || message.includes("quantity") ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
