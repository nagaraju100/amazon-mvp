import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { addToCart, getCart, removeCartItem } from "./cart";

/**
 * Cart helper tests against the real DB: add/update/remove and totals.
 * Uses a dedicated test user + the seeded products (seed-0, seed-1).
 */
const hasDb = Boolean(process.env.DATABASE_URL);
const TEST_EMAIL = `cart-test-${Date.now()}@example.com`;
let userId = "";

describe.skipIf(!hasDb)("cart helpers", () => {
  beforeAll(async () => {
    const user = await prisma.user.create({
      data: { email: TEST_EMAIL, passwordHash: await hashPassword("password123"), name: "cart-test" },
    });
    userId = user.id;
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { startsWith: "cart-test-" } } });
    await prisma.$disconnect();
  });

  it("adds an item and reports totals", async () => {
    const cart = await addToCart(userId, "seed-0", 2);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].productId).toBe("seed-0");
    expect(cart.items[0].quantity).toBe(2);
    expect(cart.items[0].name).toBeTruthy();
    expect(cart.items[0].subtotal).toBeCloseTo(cart.items[0].price * 2, 2);
    expect(cart.total).toBeCloseTo(cart.items[0].subtotal, 2);
    expect(cart.count).toBe(2);
  });

  it("updates quantity of an existing item (upsert)", async () => {
    const cart = await addToCart(userId, "seed-0", 5);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(5);
  });

  it("adds a second product", async () => {
    const cart = await addToCart(userId, "seed-1", 1);
    expect(cart.items).toHaveLength(2);
    expect(cart.count).toBe(6);
  });

  it("removes an item", async () => {
    const before = await getCart(userId);
    const target = before.items.find((i) => i.productId === "seed-1")!;
    const after = await removeCartItem(userId, target.id);
    expect(after.items).toHaveLength(1);
    expect(after.items[0].productId).toBe("seed-0");
  });

  it("rejects unknown products", async () => {
    await expect(addToCart(userId, "no-such-product", 1)).rejects.toThrow("not found");
  });

  it("rejects non-positive quantities", async () => {
    await expect(addToCart(userId, "seed-0", 0)).rejects.toThrow("quantity");
    await expect(addToCart(userId, "seed-0", -1)).rejects.toThrow("quantity");
  });
});
