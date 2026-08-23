import { NextRequest, NextResponse } from "next/server";
import { findProductById } from "@/lib/products";

export const dynamic = "force-dynamic";

/**
 * GET /api/products/[id]
 *
 * Returns a single product summary, or 404 { error } when the id is unknown.
 */
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const product = await findProductById(params.id);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}
