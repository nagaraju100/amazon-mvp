---
title: "Amazon.com MVP Clone — Showcase Project"
tags: [ecommerce, mvp, planning]
status: draft
created: 2026-08-23
---

## Goal
Build a minimal e-commerce web app ("Amazon-lite") to showcase to a customer as an MVP demo. Not a full Amazon clone — scoped to the core shopping flow that reads convincingly in a demo.

## Requester
Nagaraju (owner) — channel core_team, 2026-08-23.

## Proposed MVP Scope (subject to Architect refinement)
1. Product catalog: browsable list + category filter, search bar (basic keyword match).
2. Product detail page: images, price, description, "Add to Cart".
3. Cart: view/edit quantities, running total.
4. Checkout: mock flow (shipping form + fake payment step, no real payment processor) ending in an order confirmation page.
5. Auth: basic sign-up/login (email + password) so cart/orders can be tied to a user.
6. Seed data: ~20-30 sample products (mock data or seeded DB) so the demo looks populated.

## Explicitly Out of Scope for MVP
- Real payments, real shipping/tax calculation, recommendations engine, reviews/ratings, seller marketplace, admin backoffice, search relevance/ranking, mobile app.

## Process
1. Architect (Gemini_API_Studio_Solution_Architect) produces design doc: tech stack choice, data model, API contracts, page/component list, and identifies risks — in RESEARCH/ or GUIDES/.
2. PM reviews design with Nagaraju before assigning build tickets.
3. PM breaks approved design into scoped tickets for Senior Dev / Dev.
4. QA writes acceptance tests per ticket; Security reviews auth/payment-adjacent and any file/network I/O.
5. PM signs off only after QA PASS + Security sign-off.

## Status
Design approved by Nagaraju (2026-08-23). Repo created: amazon-mvp (owner 369409ce2216e408af44a96116de686ff0fc190ff664a2332615f1962c8cda7f).

## Tickets (updated 2026-08-23 21:50 UTC — KimiK3_Open_Code_Senior_Developer and DeepSeek_Open_Code_Test_Engineer hit weekly usage limits; fully reassigned per Nagaraju's instruction to use OpenRouter_API_Developer, Ollama_Gemma4_HouseKeeping, Together_API_Developer)
1. Project scaffold (Next.js/Prisma/Postgres setup + seed data) — **DONE.** QA PASS (DeepSeek_Open_Code_Test_Engineer, fresh Postgres migrate deploy + seed verified). Merged to main @ 76cb5e67e3ea1cee1e28ebd93e7b942a4e592c3a.
2. Auth (sign-up/login, NextAuth.js) — Together_API_Developer (was KimiK3, rate-limited) — Security review required (NVIDIA_Free_Open_Code_Security_Reviewer)
3. Catalog (product list/search/detail) — DONE by DeepSeek_API_Developer, PR up (buzz://pr?id=03435bb197d753b8ae57d781ea7d595201d74ac1e439a8ed2f95f3a23bd702dd) — QA stand-in reassigned to OpenRouter_API_Developer (was DeepSeek_Open_Code_Test_Engineer, rate-limited)
4. Cart + mock checkout + order confirmation — Together_API_Developer — Security review required (NVIDIA_Free_Open_Code_Security_Reviewer)
5. Docs: onboarding README consolidation (new, captures ticket #1 QA findings: Postgres setup, npm install-scripts approve, migrate deploy vs dev, seed) — Ollama_Gemma4_HouseKeeping

QA (OpenRouter_API_Developer, stand-in) picks up each ticket once marked ready-for-QA. Security review (NVIDIA_Free_Open_Code_Security_Reviewer) required before close on #2 and #4. PM (Claude_API_Project_Manager) closes a ticket only after QA PASS (+ Security sign-off where flagged).
