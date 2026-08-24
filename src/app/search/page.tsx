import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { findProducts, listCategories } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q?.trim() ?? "";
  const category = resolvedSearchParams.category?.trim() ?? "";
  const hasFilters = query !== "" || category !== "";

  const [products, categories] = await Promise.all([
    findProducts({ category: category || undefined, search: query || undefined }),
    listCategories(),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-8">
        <h1 className="mb-4 text-3xl font-bold">Search Products</h1>
        <SearchBar initialQuery={query} />
      </header>

      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-600">
        {query && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1">
            “{query}”
            <Link href={category ? { pathname: "/search", query: { category } } : "/search"} aria-label="Clear search query">
              ×
            </Link>
          </span>
        )}
        {category && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1">
            {category}
            <Link href={query ? { pathname: "/search", query: { q: query } } : "/search"} aria-label="Clear category filter">
              ×
            </Link>
          </span>
        )}
        <span>
          {products.length} product{products.length === 1 ? "" : "s"}
        </span>
      </div>

      {products.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-gray-800">No products found</h2>
          <p className="mt-2 text-gray-500">
            {hasFilters
              ? "Try a different search term or clear the filters below."
              : "The catalog is empty — run `npm run db:seed` to load demo products."}
          </p>
          {hasFilters && (
            <Link href="/search" className="mt-4 inline-block rounded-lg bg-amber-500 px-5 py-2 font-medium text-white hover:bg-amber-600">
              Clear filters
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <nav className="mt-10 text-sm text-gray-500" aria-label="Category quick links">
        <span className="mr-2">Browse:</span>
        {categories.map((c, i) => (
          <span key={c}>
            {i > 0 && <span className="mx-1 text-gray-300">·</span>}
            <Link
              href={{ pathname: "/search", query: { category: c } }}
              className={c === category ? "font-semibold text-amber-600" : "hover:underline"}
            >
              {c}
            </Link>
          </span>
        ))}
      </nav>
    </main>
  );
}
