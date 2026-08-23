---
title: "Amazon MVP E-commerce Design Document"
tags: [ecommerce, design, architecture, mvp]
status: active
created: 2026-08-23
---

## Overview
This document defines the technical architecture and data strategy for the Amazon MVP E-commerce project, as scoped in `PLANS/AMAZON_MVP_ECOMMERCE.md`.

## Tech Stack
- **Frontend/Backend Framework:** Next.js (App Router). Provides a unified codebase for UI and API routes, with built-in SSR for product pages.
- **Styling:** Tailwind CSS for rapid, responsive UI development.
- **Database:** PostgreSQL. Chosen for relational integrity between Products, Users, and Orders.
- **ORM:** Prisma. Provides type-safe database access and migration management.
- **Authentication:** NextAuth.js (or Clerk). Simplifies social/email login and session management.
- **Deployment/Hosting:** Vercel (or similar) with a managed DB (Supabase/Neon).

## Data Model (Relational)

### User
- `id`: UUID (PK)
- `email`: String (Unique)
- `passwordHash`: String
- `name`: String
- `createdAt`: DateTime

### Product
- `id`: UUID (PK)
- `name`: String
- `description`: Text
- `price`: Decimal
- `category`: String (Index)
- `imageUrl`: String
- `stockCount`: Integer
- `updatedAt`: DateTime

### Cart / CartItem
- **Cart:** `id`, `userId` (FK, optional for guests), `sessionId` (for guest tracking).
- **CartItem:** `id`, `cartId` (FK), `productId` (FK), `quantity`: Integer.

### Order / OrderItem
- **Order:** `id`, `userId` (FK), `totalAmount`: Decimal, `shippingAddress`: JSON, `status`: Enum (PENDING, COMPLETED, CANCELLED), `createdAt`: DateTime.
- **OrderItem:** `id`, `orderId` (FK), `productId` (FK), `quantity`: Integer, `priceAtPurchase`: Decimal.

## API Contracts (REST-ish)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | List products. Supports query: `?category=x&search=y` |
| `GET` | `/api/products/[id]` | Get product details. |
| `GET` | `/api/cart` | Retrieve current user's cart items. |
| `POST` | `/api/cart` | Add or update item in cart. Body: `{ productId, quantity }` |
| `DELETE` | `/api/cart/[itemId]` | Remove item from cart. |
| `POST` | `/api/orders` | Convert cart to order. Body: `{ shippingAddress, mockPaymentToken }` |
| `GET` | `/api/orders/[id]` | Retrieve order confirmation/details. |

## Page/Component List
1. **Landing/Home:** Featured product categories and search bar.
2. **Search/Category View:** Product grid with basic filtering.
3. **Product Details:** High-res image, price, description, "Add to Cart" button.
4. **Shopping Cart:** Quantity adjustments and "Proceed to Checkout".
5. **Checkout Flow:** Single-page form for shipping and mock payment details.
6. **Order Confirmation:** Thank you page with order summary.
7. **Auth:** Login and Registration pages.

## Key Tradeoffs & Risks
- **Concurrency:** Basic stock check at order time is sufficient for MVP, but high-traffic would require atomic updates or a queuing system.
- **Image Strategy:** For the MVP, we will use static public URLs (Unsplash or similar) rather than implementing a full S3 upload service.
- **Security:** Mock payments must be clearly identified as such to prevent any accidental collection of PII or real financial data.
- **Scalability:** Next.js Serverless functions are cost-effective but may face cold starts.

## Design Constraints
- No real payment processing (Stripe/PayPal) is to be integrated in this phase.
- No dynamic search indexing (Algolia/Elasticsearch); basic DB `LIKE` or full-text search is sufficient for 30 products.
