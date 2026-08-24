import Link from "next/link";
import { redirect } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { getCart } from "@/lib/cart";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout | Amazon MVP" };

export default async function CheckoutPage() {
  const userId = await getUserId();
  if (!userId) {
    redirect("/login?callbackUrl=/checkout");
  }
  const cart = await getCart(userId);
  if (cart.items.length === 0) {
    redirect("/cart");
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col items-center px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold">Checkout</h1>
      <p className="mb-8 text-gray-600">Enter your shipping details and complete the mock payment.</p>
      <CheckoutForm total={cart.total} />
      <p className="mt-6 text-sm text-gray-500">
        <Link href="/cart" className="hover:underline">← Back to cart</Link>
      </p>
    </main>
  );
}
