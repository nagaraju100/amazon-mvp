import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { addToCart, getCart } from "@/lib/cart";
import { checkout, getOrderForUser, validateShippingAddress } from "./orders";

/**
 * Checkout tests against the real DB: valid checkout snapshots prices and
 * clears the cart; empty cart and insufficient stock are rejected; order
 * ownership is enforced.
 */
const hasDb = Boolean(process.env.DATABASE_URL);
const TEST_EMAIL = `orders-test-${Date.now()}@example.com`;
let userId = "";

const ADDRESS = { name: "Test User", line1: "1 Main St", city: "Springfield", postalCode: "12345", country: "US" };

describe.skipIf(!hasDb)("orders (checkout)", () => {
  beforeAll(async () => {
    const user = await prisma.user.create({
      data: { email: TEST_EMAIL, passwordHash: await hashPassword("password123"), name: "orders-test" },
    });
    userId = user.id;
  });

  afterAll(async () => {
    // Orders reference users with RESTRICT, so remove orders first.
    await prisma.order.deleteMany({ where: { user: { email: { startsWith: "orders-test-" } } } });
    await prisma.user.deleteMany({ where: { email: { startsWith: "orders-test-" } } });
    await prisma.$disconnect();
  });

  it("validates shipping addresses", () => {
    expect(validateShippingAddress(ADDRESS).ok).toBe(true);
    expect(validateShippingAddress({ ...ADDRESS, name: "" }).ok).toBe(false);
    expect(validateShippingAddress(null).ok).toBe(false);
    expect(validateShippingAddress(undefined).ok).toBe(false);
  });

  it("rejects checkout with an empty cart", async () => {
    await expect(checkout(userId, ADDRESS, "demo-token")).rejects.toThrow("cart is empty");
  });

  it("places an order, snapshots prices, decrements stock, clears the cart", async () => {
    await addToCart(userId, "seed-0", 2);
    const before = await getCart(userId);
    const expectedTotal = before.total;
    const stockBefore = (await prisma.product.findUnique({ where: { id: "seed-0" } }))!.stockCount;

    const result = await checkout(userId, ADDRESS, "demo-token");
    expect(result.orderId).toBeTruthy();
    expect(result.total).toBeCloseTo(expectedTotal, 2);

    const order = await getOrderForUser(result.orderId, userId);
    expect(order).not.toBeNull();
    expect(order!.status).toBe("COMPLETED");
    expect(order!.items).toHaveLength(1);
    expect(order!.items[0].productId).toBe("seed-0");
    expect(order!.items[0].quantity).toBe(2);
    expect(Number(order!.items[0].priceAtPurchase)).toBeCloseTo(before.items[0].price, 2);

    // Cart cleared
    const after = await getCart(userId);
    expect(after.items).toHaveLength(0);

    // Stock decremented by the ordered quantity
    const product = await prisma.product.findUnique({ where: { id: "seed-0" } });
    expect(product!.stockCount).toBe(stockBefore - 2);
  });

  it("rejects checkout with insufficient stock", async () => {
    await addToCart(userId, "seed-0", 9999);
    await expect(checkout(userId, ADDRESS, "demo-token")).rejects.toThrow("Insufficient stock");
    // Cart still intact after rejection
    const cart = await getCart(userId);
    expect(cart.items).toHaveLength(1);
  });

  it("rejects a missing mock payment token", async () => {
    await expect(checkout(userId, ADDRESS, "  ")).rejects.toThrow("mock payment token");
  });

  it("does not expose another user's order", async () => {
    const other = await prisma.user.create({
      data: { email: `orders-other-${Date.now()}@example.com`, passwordHash: await hashPassword("password123"), name: "other" },
    });
    await addToCart(other.id, "seed-1", 1);
    const result = await checkout(other.id, ADDRESS, "demo-token");
    expect(await getOrderForUser(result.orderId, userId)).toBeNull();
    await prisma.order.deleteMany({ where: { userId: other.id } });
    await prisma.user.delete({ where: { id: other.id } });
  });
});
