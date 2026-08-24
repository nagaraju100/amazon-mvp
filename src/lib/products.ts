import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface ProductSummary {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stockCount: number;
}

export interface ProductFilters {
  /** Exact category match (as stored in the Product.category column). */
  category?: string;
  /** Case-insensitive substring match on name OR description. */
  search?: string;
}

function buildWhere(filters: ProductFilters): Prisma.ProductWhereInput {
  const { category, search } = filters;
  const where: Prisma.ProductWhereInput = {};
  if (category) {
    where.category = category;
  }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }
  return where;
}

function toSummary<T extends { price: Prisma.Decimal | number }>(
  row: T,
): Omit<T, "price"> & { price: number } {
  return { ...row, price: typeof row.price === "number" ? row.price : Number(row.price) };
}

/** List products, optionally filtered by category and/or case-insensitive search. */
export async function findProducts(filters: ProductFilters = {}): Promise<ProductSummary[]> {
  const products = await prisma.product.findMany({
    where: buildWhere(filters),
    orderBy: { name: "asc" },
  });
  return products.map(toSummary);
}

/** Fetch a single product by id, or null when it does not exist. */
export async function findProductById(id: string): Promise<ProductSummary | null> {
  const product = await prisma.product.findUnique({ where: { id } });
  return product ? toSummary(product) : null;
}

/** Distinct product categories, sorted alphabetically. */
export async function listCategories(): Promise<string[]> {
  const rows = await prisma.product.groupBy({
    by: ["category"],
    orderBy: { category: "asc" },
  });
  return rows.map((row) => row.category);
}
