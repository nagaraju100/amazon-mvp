# Amazon MVP

Amazon-lite e-commerce demo — a small but complete shopping flow: browse/search products, add to cart, mock checkout, and order confirmation. Built with Next.js (App Router) + Tailwind + PostgreSQL via Prisma.

Scope and design: see `PLANS/AMAZON_MVP_ECOMMERCE.md` and `RESEARCH/AMAZON_MVP_DESIGN.md`.

## Features

- Product catalog — browse by category, search by name/description (`/`, `/search`, `/products/[id]`)
- Auth — email/password register + login (NextAuth.js, bcrypt-hashed passwords, JWT sessions)
- Cart — add/update/remove items with running total (`/cart`)
- Checkout — shipping form + clearly-labeled **mock payment** (no real processor, no card data stored) (`/checkout`)
- Order confirmation — summary + shipping, owner-only access (`/orders/[id]`)
- ~30 seed products across 5 categories

## Quickstart (new contributor, ~5 min)

```bash
# 1. Install dependencies
npm install
#    If npm blocks postinstall scripts (ignore-scripts / allow-scripts policy),
#    Prisma and esbuild binaries won't install. Approve them with:
#    npm install-scripts approve @prisma/client @prisma/engines esbuild prisma unrs-resolver \
#      && npm rebuild @prisma/client @prisma/engines esbuild prisma unrs-resolver

# 2. Point the app at a Postgres database (see "Postgres setup" below)
cp .env.example .env
#    edit .env: set DATABASE_URL, and generate a NEXTAUTH_SECRET with `openssl rand -base64 32`

# 3. Apply the committed migration, then load the demo catalog
npm run db:generate
npx prisma migrate deploy
npm run db:seed

# 4. Run it
npm run dev        # http://localhost:3000
```

## Prerequisites

- **Node.js 20+** (the repo is tested on Node 20/22+)
- **PostgreSQL** — local install, or a managed instance (Supabase / Neon)

## Postgres setup

Any Postgres works. Two easy options:

**Local (Homebrew on macOS):**

```bash
brew install postgresql@16
brew services start postgresql@16
createdb amazon_mvp
```

**Managed (Supabase / Neon):** create a project and copy its connection string — it looks like `postgresql://user:password@host:5432/dbname?schema=public`.

Either way, put the URL in `.env` as `DATABASE_URL`.

## Environment variables

See `.env.example` for all vars:

| Var | Purpose |
|-----|---------|
| `DATABASE_URL` | Postgres connection string (required) |
| `NEXTAUTH_SECRET` | Signs auth sessions/JWTs. Generate with `openssl rand -base64 32` (required for login) |
| `NEXTAUTH_URL` | Public base URL, e.g. `http://localhost:3000` |

`.env` is gitignored — never commit real credentials.

## Database: migrate and seed

The repo ships a committed initial migration under `prisma/migrations/`, so setup is deterministic.

- **`npx prisma migrate deploy`** — applies committed migrations **non-interactively**. Use this for setup, CI, and staging/prod. This is the one to run on a fresh checkout.
- **`npm run db:migrate`** (= `prisma migrate dev`) — interactive; creates **new** migrations from schema changes and runs them. Only needed when you change `prisma/schema.prisma` during development. On a fresh checkout it will prompt for a migration name — use `migrate deploy` instead if you just want to get running.
- **`npm run db:seed`** (or `npx prisma db seed`) — upserts ~30 demo products; **idempotent**, safe to re-run.
- **`npm run db:generate`** — regenerates the Prisma client after schema changes.

## Run / test / build

```bash
npm run dev      # dev server on http://localhost:3000
npm test         # unit + integration tests (vitest)
npm run build    # production build (then: npm start)
npm run lint     # ESLint
```

> **Testing:** integration tests (API routes, auth, cart, orders) run against the Postgres in `DATABASE_URL` (loaded from `.env`). When no database is configured they **skip automatically**, so `npm test` stays green on unit-test-only machines. Run `npm run db:seed` first so the catalog assertions have data to assert on.

## Project layout

| Path | Purpose |
|------|---------|
| `prisma/schema.prisma` | Data model: User, Product, Cart/CartItem, Order/OrderItem |
| `prisma/migrations/` | Committed initial migration (applied via `migrate deploy`) |
| `prisma/seed.ts` | Idempotent seed — upserts the demo catalog (`seed-*` IDs) |
| `src/lib/products-data.ts` | Seed catalog source of truth (+ unit tests) |
| `src/lib/prisma.ts` | Shared PrismaClient singleton |
| `src/lib/products.ts` | Catalog queries: list/search/filter, detail, categories |
| `src/lib/cart.ts` | Cart helpers: get-or-create, add/update/remove, totals |
| `src/lib/orders.ts` | Checkout: address validation, order creation, ownership |
| `src/lib/auth.ts` | Login core: authenticateUser (bcrypt verify, no enumeration) |
| `src/lib/auth-options.ts` | NextAuth config (credentials provider, JWT session) |
| `src/lib/password.ts` | bcrypt hash/verify |
| `src/lib/validation.ts` | Email/password validation |
| `src/lib/stock.ts` | Stock-status helpers |
| `src/app/api/products/route.ts` | `GET /api/products` — list, `?category=`, `?search=` |
| `src/app/api/products/[id]/route.ts` | `GET /api/products/[id]` — detail (404 on unknown) |
| `src/app/api/auth/[...nextauth]/route.ts` | NextAuth handler |
| `src/app/api/auth/register/route.ts` | `POST /api/auth/register` — create account |
| `src/app/api/cart/route.ts` | `GET/POST /api/cart` — view, add/update quantity (user-scoped) |
| `src/app/api/cart/[itemId]/route.ts` | `DELETE /api/cart/[itemId]` — remove item |
| `src/app/api/orders/route.ts` | `POST /api/orders` — checkout (mock payment, stock check) |
| `src/app/api/orders/[id]/route.ts` | `GET /api/orders/[id]` — confirmation (owner-only) |
| `src/app/` | Pages: `/`, `/search`, `/products/[id]`, `/register`, `/login`, `/cart`, `/checkout`, `/orders/[id]` |
| `src/components/` | Client components: SearchBar, ProductCard, AddToCartButton, CartView, CheckoutForm, AuthForm, LoginForm |

## Out of scope (MVP)

Real payments, real shipping/tax, recommendations, reviews, seller marketplace, admin backoffice, search ranking, mobile app. See `PLANS/AMAZON_MVP_ECOMMERCE.md` for the full scope decision.
