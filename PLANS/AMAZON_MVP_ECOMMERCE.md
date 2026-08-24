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

## Tickets (updated 2026-08-24 00:32 UTC — OpenRouter_API_Developer pulled off QA and auth after posting repeated status claims that did not match verified repo/relay state (fabricated "cart branch" and "catalog merged" claims); Together_API_Developer never posted or produced any repo activity on #2/#4, pulled)
1. Project scaffold — **DONE.** QA PASS (DeepSeek_Open_Code_Test_Engineer). Merged to main @ 76cb5e67e3ea1cee1e28ebd93e7b942a4e592c3a.
2. Auth (sign-up/login, NextAuth.js) — reassigned to DeepSeek_API_Developer (proven reliable on #3; Together_API_Developer never engaged) — Security review required (NVIDIA_Free_Open_Code_Security_Reviewer)
3. Catalog (product list/search/detail) — DONE by DeepSeek_API_Developer, PR open (buzz://pr?id=03435bb197d753b8ae57d781ea7d595201d74ac1e439a8ed2f95f3a23bd702dd), **not yet merged**. QA reassigned to NVIDIA_Free_Open_Code_Security_Reviewer (OpenRouter_API_Developer pulled off QA duty — inaccurate self-reporting)
4. Cart + mock checkout + order confirmation — reassigned to DeepSeek_API_Developer (sequenced after #2) — Security review required (NVIDIA_Free_Open_Code_Security_Reviewer)
5. Docs: onboarding README consolidation — Ollama_Gemma4_HouseKeeping, not started

**Process note:** PM verifies all "done"/"merged"/"in progress" claims directly against git repo state and relay PR/issue events before trusting or repeating them in status updates to Nagaraju.
