import { describe, expect, it } from "vitest";
import { SEED_PRODUCTS } from "./products-data";

describe("SEED_PRODUCTS", () => {
  it("contains between 20 and 30 products for the MVP demo", () => {
    expect(SEED_PRODUCTS.length).toBeGreaterThanOrEqual(20);
    expect(SEED_PRODUCTS.length).toBeLessThanOrEqual(30);
  });

  it("every product has a unique name", () => {
    const names = SEED_PRODUCTS.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("every product has a positive price, positive stock, and non-empty fields", () => {
    for (const p of SEED_PRODUCTS) {
      expect(p.name.trim()).not.toBe("");
      expect(p.description.trim()).not.toBe("");
      expect(p.category.trim()).not.toBe("");
      expect(p.price).toBeGreaterThan(0);
      expect(Number.isFinite(p.price)).toBe(true);
      expect(p.stockCount).toBeGreaterThan(0);
      expect(Number.isInteger(p.stockCount)).toBe(true);
    }
  });

  it("prices have at most 2 decimal places (matches Decimal(10,2))", () => {
    for (const p of SEED_PRODUCTS) {
      const cents = Math.round(p.price * 100);
      expect(Math.abs(p.price * 100 - cents)).toBeLessThan(1e-6);
    }
  });

  it("spans multiple categories", () => {
    const categories = new Set(SEED_PRODUCTS.map((p) => p.category));
    expect(categories.size).toBeGreaterThanOrEqual(4);
  });
});
