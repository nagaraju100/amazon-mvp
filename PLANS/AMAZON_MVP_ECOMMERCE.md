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
Awaiting Architect design doc.
