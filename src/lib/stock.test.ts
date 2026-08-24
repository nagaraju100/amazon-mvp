import { describe, expect, it } from "vitest";
import { isOutOfStock } from "./stock";

describe("isOutOfStock", () => {
  it("returns true when stock is zero", () => {
    expect(isOutOfStock(0)).toBe(true);
  });

  it("returns true for negative stock (data anomaly guard)", () => {
    expect(isOutOfStock(-3)).toBe(true);
  });

  it("returns false for any positive stock", () => {
    expect(isOutOfStock(1)).toBe(false);
    expect(isOutOfStock(45)).toBe(false);
  });
});
