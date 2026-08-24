import { NextRequest, NextResponse } from "next/server";
import { getOrderForUser } from "@/lib/orders";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/orders/[id] — order confirmation details.
 * Owner-only: returns 404 for unknown ids or orders that belong to a
 * different user (no existence leak).
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const { id } = await params;
  const order = await getOrderForUser(id, userId);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  return NextResponse.json(order);
}
