import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { SEED_PRODUCTS } from "@/lib/products-data";
import type { ProductSummary } from "@/lib/products";
import { GET as listProducts } from "./route";

/**
 * Integration tests for GET /api/products (list/search/filter).
 *
 * These exercise the real handler against the configured Postgres, so they
 * skip when no DATABASE_URL is available. Expected values are derived from
 * SEED_PRODUCTS — the same source the seed uses — so the assertions stay in
 * sync with the demo catalog.
 */
const hasDb = Boolean(process.env.DATABASE_URL);

function listUrl(params: Record<string, string> = {}): string {
  const qs = new URLSearchParams(params).toString();
  return `http://localhost/api/products${qs ? `?${qs}` : ""}`;
}

async function listJson(params: Record<string, string> = {}): Promise<ProductSummary[]> {
  const res = await listProducts(new NextRequest(listUrl(params)));
  expect(res.status).toBe(200);
  return (await res.json()) as ProductSummary[];
}

/** Names of seed products matching the predicate, sorted like the API. */
function expectedNames(
  predicate: (p: (typeof SEED_PRODUCTS)[number]) => boolean,
): string[] {
  return SEED_PRODUCTS.filter(predicate)
    .map((p) => p.name)
    .sort((a, b) => a.localeCompare(b));
}

describe.skipIf(!hasDb)("GET /api/products", () => {
  it("returns every seeded product with stable summary fields when no filters are given", async () => {
    const products = await listJson();
    expect(products).toHaveLength(SEED_PRODUCTS.length);

    for (const p of products) {
      expect(typeof p.id).toBe("string");
      expect(p.id.length).toBeGreaterThan(0);
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
      expect(p.imageUrl).toMatch(/^https:\/\//);
      expect(Number.isInteger(p.stockCount)).toBe(true);
      expect(typeof p.price).toBe("number"); // Decimal serialized as number, not string
      expect(p.price).toBeGreaterThan(0);
    }
  });

  it("returns all products for empty query params (treated as no filter)", async () => {
    const emptySearch = await listJson({ search: "" });
    expect(emptySearch).toHaveLength(SEED_PRODUCTS.length);

    const emptyCategory = await listJson({ category: "" });
    expect(emptyCategory).toHaveLength(SEED_PRODUCTS.length);
  });

  it("filters by exact category", async () => {
    const products = await listJson({ category: "Electronics" });
    expect(products.map((p) => p.name)).toEqual(
      expectedNames((p) => p.category === "Electronics"),
    );
    expect(products.length).toBeGreaterThan(0);
  });

  it("returns an empty array for an unknown category", async () => {
    const products = await listJson({ category: "No Such Category" });
    expect(products).toEqual([]);
  });

  it("matches search case-insensitively on name", async () => {
    const upper = await listJson({ search: "HEADPHONES" });
    const lower = await listJson({ search: "headphones" });
    expect(upper.map((p) => p.name)).toEqual(
      expectedNames((p) => p.name.toLowerCase().includes("headphones")),
    );
    expect(upper).toEqual(lower);
    expect(upper.length).toBeGreaterThan(0);
  });

  it("matches search on description text", async () => {
    const products = await listJson({ search: "noise-cancelling" });
    expect(products.map((p) => p.name)).toEqual(
      expectedNames((p) => p.description.toLowerCase().includes("noise-cancelling")),
    );
    expect(products.length).toBeGreaterThan(0);
  });

  it("combines category and search filters", async () => {
    const products = await listJson({ category: "Electronics", search: "headphones" });
    expect(products.map((p) => p.name)).toEqual(
      expectedNames(
        (p) => p.category === "Electronics" && p.name.toLowerCase().includes("headphones"),
      ),
    );
    expect(products.map((p) => p.name)).toContain("Nova X1 Wireless Headphones");
  });

  it("returns an empty array when nothing matches", async () => {
    const products = await listJson({ search: "zzzz-no-such-product" });
    expect(products).toEqual([]);
  });
});
