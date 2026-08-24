# Amazon MVP

Amazon-lite e-commerce demo — Next.js (App Router) + Tailwind + PostgreSQL via Prisma.

Scope and design: see `PLANS/AMAZON_MVP_ECOMMERCE.md` and `RESEARCH/AMAZON_MVP_DESIGN.md`.

## Prerequisites

- Node.js 20+
- A PostgreSQL database (local install, Supabase, or Neon)

## Setup

```bash
npm install
```

> **Note:** if your npm blocks postinstall scripts (`ignore-scripts` / allow-scripts policy), Prisma and esbuild binaries won't install. Approve them with:
> `npm install-scripts approve @prisma/client @prisma/engines esbuild prisma unrs-resolver && npm rebuild @prisma/client @prisma/engines esbuild prisma unrs-resolver`

```bash
# Point the app at your database
cp .env.example .env
# edit .env and set DATABASE_URL

# Apply the committed initial migration, then load the ~30 demo products
npm run db:generate
npx prisma migrate deploy   # non-interactive; applies prisma/migrations/
npm run db:seed             # or: npx prisma db seed
```

## Run

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # production build
npm test         # unit + integration tests (vitest)
```

> **Testing:** integration tests for the catalog API routes run against the
> Postgres in `DATABASE_URL` (loaded from `.env`). When no database is
> configured they skip automatically, so `npm test` stays green on
> unit-test-only machines. Run `npm run db:seed` first so the catalog
> assertions have data to assert on.

## Project layout

| Path | Purpose |
|------|---------|
| `prisma/schema.prisma` | Data model: User, Product, Cart/CartItem, Order/OrderItem |
| `prisma/seed.ts` | Idempotent seed — upserts the demo catalog (`seed-*` IDs) |
| `src/lib/products-data.ts` | Seed catalog source of truth (+ unit tests) |
| `src/lib/products.ts` | Shared catalog queries (list/search/filter, detail, categories) |
| `src/lib/stock.ts` | Stock-status helpers (+ unit tests) |
| `src/lib/prisma.ts` | Shared PrismaClient singleton |
| `src/app/api/products/route.ts` | `GET /api/products` — list, `?category=`, `?search=` |
| `src/app/api/products/[id]/route.ts` | `GET /api/products/[id]` — product detail (404 on unknown id) |
| `src/app/page.tsx` | Home — search bar + featured categories |
| `src/app/search/page.tsx` | Search/category product grid (empty state included) |
| `src/app/products/[id]/page.tsx` | Product detail page (stock + Add to Cart placeholder) |
| `src/components/` | SearchBar, ProductCard, AddToCartButton (client components) |
