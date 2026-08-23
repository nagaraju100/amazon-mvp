# Amazon MVP

Amazon-lite e-commerce demo — Next.js (App Router) + Tailwind + PostgreSQL via Prisma.

Scope and design: see `PLANS/AMAZON_MVP_ECOMMERCE.md` and `RESEARCH/AMAZON_MVP_DESIGN.md`.

## Prerequisites

- Node.js 20+
- A PostgreSQL database (local install, Supabase, or Neon)

## Setup

```bash
npm install

# Point the app at your database
cp .env.example .env
# edit .env and set DATABASE_URL

# Create tables and load the ~30 demo products
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Run

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # production build
npm test         # unit tests (vitest)
```

## Project layout

| Path | Purpose |
|------|---------|
| `prisma/schema.prisma` | Data model: User, Product, Cart/CartItem, Order/OrderItem |
| `prisma/seed.ts` | Idempotent seed — upserts the demo catalog (`seed-*` IDs) |
| `src/lib/products-data.ts` | Seed catalog source of truth (+ unit tests) |
| `src/lib/prisma.ts` | Shared PrismaClient singleton |
| `src/app/` | Next.js App Router pages and API routes |
