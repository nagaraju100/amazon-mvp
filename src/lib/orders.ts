import { prisma } from "@/lib/prisma";
import { getCart } from "@/lib/cart";

export interface ShippingAddress {
  name: string;
  line1: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface CheckoutResult {
  orderId: string;
  total: number;
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

/**
 * Validates a shipping address object. Every field is required for the MVP
 * (demo-friendly, clearly-labeled form fields). Returns a trimmed address
 * on success or an error message.
 */
export function validateShippingAddress(raw: unknown): { ok: true; address: ShippingAddress } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Shipping address is required." };
  }
  const a = raw as Record<string, unknown>;
  const fields: (keyof ShippingAddress)[] = ["name", "line1", "city", "postalCode", "country"];
  for (const f of fields) {
    if (!isNonEmptyString(a[f])) {
      return { ok: false, error: `Shipping address is missing a valid ${f}.` };
    }
  }
  return {
    ok: true,
    address: {
      name: (a.name as string).trim(),
      line1: (a.line1 as string).trim(),
      city: (a.city as string).trim(),
      postalCode: (a.postalCode as string).trim(),
      country: (a.country as string).trim(),
    },
  };
}

/**
 * Converts the user's cart into an Order + OrderItems.
 *
 * - Requires a non-empty cart.
 * - Basic stock check: any requested quantity above the product's current
 *   stockCount rejects the whole checkout (full concurrency handling is out
 *   of scope per the design doc).
 * - Snapshots priceAtPurchase and totalAmount; decrements stock; clears the
 *   cart.
 * - The mock payment token is validated for presence only and is never
 *   stored or logged — no real card data touches this code path.
 */
export async function checkout(
  userId: string,
  shippingAddress: ShippingAddress,
  mockPaymentToken: string,
): Promise<CheckoutResult> {
  if (!isNonEmptyString(mockPaymentToken)) {
    throw new Error("mock payment token is required");
  }

  const cart = await getCart(userId);
  if (cart.items.length === 0) {
    throw new Error("cart is empty");
  }

  // Snapshot current product rows for the stock check + priceAtPurchase.
  const productIds = cart.items.map((i) => i.productId);
  const products = await prisma.product.findMany({ where: { id: { in: productIds } } });
  const productById = new Map(products.map((p) => [p.id, p]));

  for (const item of cart.items) {
    const product = productById.get(item.productId);
    if (!product) {
      throw new Error(`product ${item.productId} no longer exists`);
    }
    if (item.quantity > product.stockCount) {
      throw new Error(
        `Insufficient stock for "${item.name}" (requested ${item.quantity}, ${product.stockCount} available).`,
      );
    }
  }

  const cartRow = await prisma.cart.findFirst({ where: { userId }, orderBy: { createdAt: "desc" } });
  if (!cartRow) {
    throw new Error("cart is empty");
  }

  // Create the order with its items inside a transaction so a failure
  // (e.g. stock changed) rolls back cleanly.
  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        userId,
        totalAmount: cart.total,
        shippingAddress: shippingAddress as unknown as object,
        status: "COMPLETED",
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            priceAtPurchase: item.price,
          })),
        },
      },
    });

    for (const item of cart.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stockCount: { decrement: item.quantity } },
      });
    }

    await tx.cartItem.deleteMany({ where: { cartId: cartRow.id } });

    return created;
  });

  return { orderId: order.id, total: Number(order.totalAmount) };
}

/** Fetch an order only when it belongs to the given user. */
export async function getOrderForUser(orderId: string, userId: string) {
  return prisma.order.findFirst({
    where: { id: orderId, userId },
    include: {
      items: { include: { product: { select: { name: true, imageUrl: true } } } },
    },
  });
}
