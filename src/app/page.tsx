import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { listCategories } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const categories = await listCategories();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold">Amazon MVP</h1>
        <p className="mt-2 text-lg text-gray-600">
          Browse the demo catalog — search products or shop by category.
        </p>
      </header>

      <div className="mb-12 flex justify-center">
        <SearchBar />
      </div>

      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="mb-4 text-2xl font-semibold">
          Featured Categories
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category}
              href={{ pathname: "/search", query: { category } }}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h3 className="text-xl font-medium">{category}</h3>
              <p className="mt-1 text-sm text-gray-500">Shop {category}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
