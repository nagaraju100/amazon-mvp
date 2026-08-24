"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CartView as CartViewType } from "@/lib/cart";

/**
 * Client cart view: quantity updates and item removal call the cart API and
 * refresh the server component data (which re-reads the cart from the DB).
 */
export default function CartView({ initialCart }: { initialCart: CartViewType }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null); // item id being updated

  async function setQuantity(itemId: string, productId: string, quantity: number) {
    setBusy(itemId);
    setError(null);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "Could not update cart.");
      } else {
        router.refresh();
      }
    } catch {
      setError("Could not update cart.");
    } finally {
      setBusy(null);
    }
  }

  async function remove(itemId: string) {
    setBusy(itemId);
    setError(null);
    try {
      const res = await fetch(`/api/cart/${itemId}`, { method: "DELETE" });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "Could not remove item.");
      } else {
        router.refresh();
      }
    } catch {
      setError("Could not remove item.");
    } finally {
      setBusy(null);
    }
  }

  if (initialCart.items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
        <h2 className="text-xl font-semibold text-gray-800">Your cart is empty</h2>
        <p className="mt-2 text-gray-500">Browse the catalog and add something you like.</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-amber-500 px-5 py-2 font-medium text-white hover:bg-amber-600">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
        {initialCart.items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.imageUrl} alt={item.name} className="h-16 w-16 rounded object-cover" />
            <div className="flex-1">
              <Link href={`/products/${item.productId}`} className="font-medium hover:underline">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
              <p className="text-sm text-gray-400">{item.stockCount} in stock</p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor={`qty-${item.id}`} className="sr-only">
                Quantity
              </label>
              <input
                id={`qty-${item.id}`}
                type="number"
                min={1}
                max={item.stockCount}
                value={item.quantity}
                disabled={busy === item.id}
                onChange={(e) => setQuantity(item.id, item.productId, Number(e.target.value))}
                className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center"
              />
            </div>
            <p className="w-24 text-right font-semibold">${item.subtotal.toFixed(2)}</p>
            <button
              type="button"
              onClick={() => remove(item.id)}
              disabled={busy === item.id}
              className="rounded-lg px-3 py-1 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
        <p className="text-lg font-semibold">
          Total: <span className="text-2xl">${initialCart.total.toFixed(2)}</span>
        </p>
        <Link
          href="/checkout"
          className="rounded-lg bg-amber-500 px-6 py-3 font-medium text-white transition hover:bg-amber-600"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
