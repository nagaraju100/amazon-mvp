import { prisma } from "@/lib/prisma";

export interface CartItemView {
  id: string; // CartItem id (used by DELETE /api/cart/[itemId])
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  stockCount: number;
  quantity: number;
  subtotal: number;
}

export interface CartView {
  items: CartItemView[];
  total: number;
  count: number;
}

/**
 * Returns the user's cart (creating one when none exists). The schema does
 * not enforce a single cart per user, so we use the most recently created
 * one and fall back to creating a fresh cart. MVP: one active cart per user.
 */
export async function getOrCreateCart(userId: string) {
  const existing = await prisma.cart.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  if (existing) return existing;
  return prisma.cart.create({ data: { userId } });
}

function toViewItem(item: {
  id: string;
  productId: string;
  quantity: number;
  product: { name: string; price: { toString(): string } | number; imageUrl: string; stockCount: number };
}): CartItemView {
  const price = typeof item.product.price === "number" ? item.product.price : Number(item.product.price);
  return {
    id: item.id,
    productId: item.productId,
    name: item.product.name,
    price,
    imageUrl: item.product.imageUrl,
    stockCount: item.product.stockCount,
    quantity: item.quantity,
    subtotal: price * item.quantity,
  };
}

/** Fetch the user's cart with product details and totals. */
export async function getCart(userId: string): Promise<CartView> {
  const cart = await getOrCreateCart(userId);
  const items = await prisma.cartItem.findMany({
    where: { cartId: cart.id },
    include: { product: true },
    orderBy: { id: "asc" },
  });
  const view = items.map(toViewItem);
  return {
    items: view,
    total: view.reduce((sum, i) => sum + i.subtotal, 0),
    count: view.reduce((sum, i) => sum + i.quantity, 0),
  };
}

/**
 * Add (or update the quantity of) a product in the user's cart.
 * Rejects unknown products and non-positive quantities.
 */
export async function addToCart(
  userId: string,
  productId: string,
  quantity: number,
): Promise<CartView> {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("quantity must be a positive integer");
  }
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) {
    throw new Error("product not found");
  }
  const cart = await getOrCreateCart(userId);
  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId } },
    update: { quantity },
    create: { cartId: cart.id, productId, quantity },
  });
  return getCart(userId);
}

/** Remove an item from the user's cart by CartItem id. */
export async function removeCartItem(userId: string, itemId: string): Promise<CartView> {
  const cart = await getOrCreateCart(userId);
  await prisma.cartItem.deleteMany({ where: { id: itemId, cartId: cart.id } });
  return getCart(userId);
}
