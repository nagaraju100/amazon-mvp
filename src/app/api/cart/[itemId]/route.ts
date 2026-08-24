import { NextRequest, NextResponse } from "next/server";
import { removeCartItem } from "@/lib/cart";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * DELETE /api/cart/[itemId] — removes a CartItem from the user's cart.
 * Removing an item that isn't in the cart is a no-op (200).
 */
export async function DELETE(_req: NextRequest, { params }: { params: { itemId: string } }) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const cart = await removeCartItem(userId, params.itemId);
  return NextResponse.json(cart);
}
