import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import type { ProductSummary } from "@/lib/products";
import { GET as listProducts } from "../route";
import { GET as getProduct } from "./route";

/**
 * Integration tests for GET /api/products/[id].
 * (Test file lives inside the [id] directory so imports avoid bracket
 * specifiers, which Vite cannot resolve.)
 */
const hasDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDb)("GET /api/products/[id]", () => {
  it("returns the full product for a seeded id", async () => {
    const listRes = await listProducts(new NextRequest("http://localhost/api/products"));
    expect(listRes.status).toBe(200);
    const first = ((await listRes.json()) as ProductSummary[])[0];

    const res = await getProduct(new NextRequest(`http://localhost/api/products/${first.id}`), {
      params: Promise.resolve({ id: first.id }),
    });
    expect(res.status).toBe(200);
    expect((await res.json()) as ProductSummary).toEqual(first);
  });

  it("returns 404 for an unknown id", async () => {
    const res = await getProduct(
      new NextRequest("http://localhost/api/products/does-not-exist"),
      { params: Promise.resolve({ id: "does-not-exist" }) },
    );
    expect(res.status).toBe(404);
    expect(await res.json()).toHaveProperty("error");
  });

  it("returns 404 for a UUID-shaped id that is not in the catalog", async () => {
    const res = await getProduct(
      new NextRequest("http://localhost/api/products/11111111-2222-4333-8444-555555555555"),
      { params: Promise.resolve({ id: "11111111-2222-4333-8444-555555555555" }) },
    );
    expect(res.status).toBe(404);
  });
});
