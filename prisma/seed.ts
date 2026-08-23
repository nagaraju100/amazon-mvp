import { PrismaClient } from "@prisma/client";
import { SEED_PRODUCTS } from "../src/lib/products-data";

const prisma = new PrismaClient();

function imageUrlFor(index: number): string {
  // Deterministic placeholder images so the demo looks populated.
  return `https://picsum.photos/seed/amazon-mvp-${index}/600/600`;
}

async function main() {
  console.log(`Seeding ${SEED_PRODUCTS.length} products...`);

  let created = 0;
  for (const [index, product] of SEED_PRODUCTS.entries()) {
    await prisma.product.upsert({
      where: { id: `seed-${index}` },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        stockCount: product.stockCount,
        imageUrl: imageUrlFor(index),
      },
      create: {
        id: `seed-${index}`,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        stockCount: product.stockCount,
        imageUrl: imageUrlFor(index),
      },
    });
    created += 1;
  }

  console.log(`Done — upserted ${created} products.`);
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
