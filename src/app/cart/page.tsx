import Link from "next/link";
import { redirect } from "next/navigation";
import CartView from "@/components/CartView";
import { getCart } from "@/lib/cart";
import { getUserId } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your Cart | Amazon MVP" };

export default async function CartPage() {
  const userId = await getUserId();
  if (!userId) {
    redirect("/login?callbackUrl=/cart");
  }
  const cart = await getCart(userId);

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">Your Cart</h1>
      {cart.items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-gray-800">Your cart is empty</h2>
          <p className="mt-2 text-gray-500">Browse the catalog and add something you like.</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-lg bg-amber-500 px-5 py-2 font-medium text-white hover:bg-amber-600"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <CartView initialCart={cart} />
      )}
    </main>
  );
}
