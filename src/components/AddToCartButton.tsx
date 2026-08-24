"use client";

import { useState } from "react";

/**
 * MVP placeholder: the cart API lands in ticket #4, so this button is a
 * no-op that explains the state instead of silently doing nothing.
 */
export default function AddToCartButton({
  productId,
  disabled = false,
}: {
  productId: string;
  disabled?: boolean;
}) {
  const [note, setNote] = useState<string | null>(null);

  function onClick() {
    setNote("Cart is coming soon — checkout lands in a follow-up ticket.");
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-disabled={disabled}
        className={
          disabled
            ? "w-full cursor-not-allowed rounded-lg bg-gray-300 px-6 py-3 font-medium text-gray-600"
            : "w-full rounded-lg bg-amber-500 px-6 py-3 font-medium text-white transition hover:bg-amber-600"
        }
      >
        Add to Cart
      </button>
      {note && <p className="mt-2 text-sm text-gray-500">{note}</p>}
    </div>
  );
}
