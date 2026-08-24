import { NextRequest, NextResponse } from "next/server";
import { findProducts } from "@/lib/products";

// Always read the live database — this is a demo catalog with no static generation.
export const dynamic = "force-dynamic";

/**
 * GET /api/products
 *
 * Query params:
 *   category  Exact category filter (e.g. ?category=Electronics)
 *   search    Case-insensitive substring match on name or description (e.g. ?search=headphones)
 *
 * Returns a JSON array of product summaries, sorted by name.
 * An empty array is returned when no products match (never a 4xx for valid filters).
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category")?.trim() || undefined;
  const search = searchParams.get("search")?.trim() || undefined;

  const products = await findProducts({ category, search });
  return NextResponse.json(products);
}
