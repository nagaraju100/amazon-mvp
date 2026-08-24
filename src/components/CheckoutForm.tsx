"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

interface CheckoutResult {
  ok: boolean;
  error?: string;
  orderId?: string;
}

/**
 * Checkout form: shipping address + a clearly-labeled MOCK payment step.
 * No real payment processor and no real card data — the mock token is a
 * placeholder that is validated for presence only and never stored.
 */
export default function CheckoutForm({ total }: { total: number }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const shippingAddress = {
      name: String(formData.get("name") ?? "").trim(),
      line1: String(formData.get("line1") ?? "").trim(),
      city: String(formData.get("city") ?? "").trim(),
      postalCode: String(formData.get("postalCode") ?? "").trim(),
      country: String(formData.get("country") ?? "").trim(),
    };
    const mockPaymentToken = String(formData.get("mockPaymentToken") ?? "").trim();

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shippingAddress, mockPaymentToken }),
      });
      const body = (await res.json().catch(() => ({}))) as CheckoutResult;
      if (res.ok && body.orderId) {
        router.push(`/orders/${body.orderId}`);
        router.refresh();
      } else {
        setError(body.error ?? "Could not place order.");
        setSubmitting(false);
      }
    } catch {
      setError("Could not place order.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-xl flex-col gap-4">
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <fieldset className="rounded-lg border border-gray-200 bg-white p-4">
        <legend className="px-2 font-semibold">Shipping Address</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className="mb-1 block text-sm font-medium">Full name</label>
            <input id="name" name="name" required className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="line1" className="mb-1 block text-sm font-medium">Address</label>
            <input id="line1" name="line1" required className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="city" className="mb-1 block text-sm font-medium">City</label>
            <input id="city" name="city" required className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="postalCode" className="mb-1 block text-sm font-medium">Postal code</label>
            <input id="postalCode" name="postalCode" required className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="country" className="mb-1 block text-sm font-medium">Country</label>
            <input id="country" name="country" required className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          </div>
        </div>
      </fieldset>

      <fieldset className="rounded-lg border border-dashed border-amber-400 bg-amber-50 p-4">
        <legend className="px-2 font-semibold">Payment — MOCK STEP (no real payment)</legend>
        <label htmlFor="mockPaymentToken" className="mb-1 block text-sm font-medium">
          Mock payment token
        </label>
        <input
          id="mockPaymentToken"
          name="mockPaymentToken"
          placeholder="demo-token-123"
          required
          className="w-full rounded-lg border border-amber-300 bg-white px-3 py-2"
        />
        <p className="mt-2 text-xs text-amber-700">
          This is a demonstration only — no real card data is collected or stored.
        </p>
      </fieldset>

      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold">
          Total: <span className="text-2xl">${total.toFixed(2)}</span>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-amber-500 px-6 py-3 font-medium text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Placing order…" : "Place order"}
        </button>
      </div>
    </form>
  );
}
