import Link from "next/link";
import type { ProductSummary } from "@/lib/products";
import { isOutOfStock } from "@/lib/stock";

export default function ProductCard({ product }: { product: ProductSummary }) {
  const outOfStock = isOutOfStock(product.stockCount);

  return (
    <Link
      href={`/products/${product.id}`}
      className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
    >
      {/* Plain <img> on purpose: demo uses remote placeholder images, no optimizer dependency. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.imageUrl} alt={product.name} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-medium line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-semibold">${product.price.toFixed(2)}</span>
          {outOfStock ? (
            <span className="text-sm font-medium text-red-600">Out of stock</span>
          ) : (
            <span className="text-xs text-gray-400">{product.stockCount} in stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
