import { NextRequest, NextResponse } from "next/server";
import { checkout, validateShippingAddress } from "@/lib/orders";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * POST /api/orders — checkout: converts the user's cart into an order.
 *
 * Body: { shippingAddress: {name,line1,city,postalCode,country}, mockPaymentToken }
 *
 * The payment step is explicitly MOCK: mockPaymentToken is validated for
 * presence only and is never stored or logged. No real card data is
 * collected. Returns { orderId, total } (201); 401 unauthenticated, 400
 * bad input, 409 for empty cart or insufficient stock.
 */
export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { shippingAddress, mockPaymentToken } = (body ?? {}) as {
    shippingAddress?: unknown;
    mockPaymentToken?: unknown;
  };

  const address = validateShippingAddress(shippingAddress);
  if (!address.ok) {
    return NextResponse.json({ error: address.error }, { status: 400 });
  }

  if (typeof mockPaymentToken !== "string" || mockPaymentToken.trim() === "") {
    return NextResponse.json(
      { error: "mockPaymentToken is required (mock payment step — no real card data)." },
      { status: 400 },
    );
  }

  try {
    const result = await checkout(userId, address.address, mockPaymentToken);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not place order.";
    const status = message.includes("cart is empty") || message.includes("Insufficient stock")
      ? 409
      : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
