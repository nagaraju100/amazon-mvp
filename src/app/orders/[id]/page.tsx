import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getOrderForUser } from "@/lib/orders";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order Confirmation | Amazon MVP" };

export default async function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = await getUserId();
  if (!userId) {
    redirect("/login?callbackUrl=/orders/" + id);
  }
  const order = await getOrderForUser(id, userId);
  if (!order) {
    notFound();
  }

  const shipping = order.shippingAddress as { name?: string; line1?: string; city?: string; postalCode?: string; country?: string };
  const items = order.items.map((item) => ({
    name: item.product.name,
    imageUrl: item.product.imageUrl,
    quantity: item.quantity,
    priceAtPurchase: Number(item.priceAtPurchase),
    subtotal: Number(item.priceAtPurchase) * item.quantity,
  }));
  const total = items.reduce((sum, i) => sum + i.subtotal, 0);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <h1 className="text-2xl font-bold text-green-800">Thank you — order placed!</h1>
        <p className="mt-2 text-green-700">
          Order <span className="font-mono">{order.id}</span>
        </p>
        <p className="mt-1 text-sm text-green-600">This was a mock checkout — no payment was processed.</p>
      </div>

      <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="mb-3 text-lg font-semibold">Order summary</h2>
        <ul className="divide-y divide-gray-100">
          {items.map((item) => (
            <li key={item.name} className="flex items-center gap-4 py-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.imageUrl} alt={item.name} className="h-12 w-12 rounded object-cover" />
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">Qty {item.quantity} × ${item.priceAtPurchase.toFixed(2)}</p>
              </div>
              <p className="font-semibold">${item.subtotal.toFixed(2)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-gray-200 pt-4 text-lg font-semibold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="mb-2 text-lg font-semibold">Shipping to</h2>
        <p className="text-gray-700">{shipping.name}</p>
        <p className="text-gray-700">{shipping.line1}</p>
        <p className="text-gray-700">{shipping.city}, {shipping.postalCode}</p>
        <p className="text-gray-700">{shipping.country}</p>
      </div>

      <div className="mt-8 text-center">
        <Link href="/" className="rounded-lg bg-amber-500 px-6 py-3 font-medium text-white hover:bg-amber-600">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
