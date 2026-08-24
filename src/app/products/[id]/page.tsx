import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { findProductById } from "@/lib/products";
import { isOutOfStock } from "@/lib/stock";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await findProductById(id);
  if (!product) {
    notFound();
  }

  const outOfStock = isOutOfStock(product.stockCount);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <nav className="mb-6 text-sm text-gray-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <Link href={{ pathname: "/search", query: { category: product.category } }} className="hover:underline">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Plain <img> on purpose: demo uses remote placeholder images, no optimizer dependency. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-80 w-full rounded-lg border border-gray-200 bg-white object-cover md:h-full"
        />

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-gray-500">{product.category}</p>
            <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>
          </div>

          <p className="text-3xl font-semibold">${product.price.toFixed(2)}</p>

          <p className="text-gray-700">{product.description}</p>

          <p className="text-sm text-gray-500">
            {outOfStock ? (
              <span className="font-medium text-red-600">Out of stock</span>
            ) : (
              <>In stock — {product.stockCount} available</>
            )}
          </p>

          <AddToCartButton productId={product.id} disabled={outOfStock} />

          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-500">
            <li>Demo catalog item (seed data)</li>
            <li>Mock checkout only — no real payments</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
