# Roadmap: GlamCart

## Overview

GlamCart is built in four phases following a strict dependency chain: foundation infrastructure first, then product browsing (the core read-only experience), then authentication (required for persistent cart), then cart and checkout (the complete shopping flow). Each phase delivers a working increment that can be verified independently.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Project scaffold, database, schema, and seed data
- [x] **Phase 2: Product Browsing** - Product listing, detail pages, and search (completed 2026-03-10)
- [x] **Phase 3: Authentication** - User registration, login, and session management (completed 2026-03-10)
- [x] **Phase 4: Cart and Checkout** - Shopping cart, mock checkout, and order confirmation (completed 2026-03-10)

## Phase Details

### Phase 1: Foundation
**Goal**: A working Next.js project with a populated SQLite database that any subsequent phase can build on
**Depends on**: Nothing (first phase)
**Requirements**: None (infrastructure — enables all requirements)
**Success Criteria** (what must be TRUE):
  1. Running `npm run dev` starts the application and displays a home page
  2. SQLite database exists with products, users, cart_items, orders, and order_items tables
  3. Seed script populates 20+ realistic makeup products with images, names, descriptions, and prices
  4. Database queries work from Server Components (direct import, no API hop)
**Plans:** 2 plans

Plans:
- [x] 01-01-PLAN.md — Project scaffold, database schema, types, and seed data
- [x] 01-02-PLAN.md — Home page with hero banner, featured products, and category cards

### Phase 2: Product Browsing
**Goal**: Users can discover and explore the full makeup product catalog
**Depends on**: Phase 1
**Requirements**: PROD-01, PROD-02, PROD-03
**Success Criteria** (what must be TRUE):
  1. User sees a grid of all makeup products with image, name, and price on the products page
  2. User can click a product card to view a detail page with full info (image, name, description, price)
  3. User can type a product name in a search bar and see matching results filtered in real time
**Plans:** 2/2 plans complete

Plans:
- [ ] 02-01-PLAN.md — Product listing grid page and product detail page with slug-based routing
- [ ] 02-02-PLAN.md — Search bar in navigation with server-side product filtering

### Phase 3: Authentication
**Goal**: Users can securely create accounts and maintain sessions across the application
**Depends on**: Phase 2
**Requirements**: AUTH-01, AUTH-02, AUTH-03
**Success Criteria** (what must be TRUE):
  1. User can create a new account with email and password from a registration page
  2. User can log in and remain logged in across page navigations and browser refreshes
  3. User can log out from any page and is redirected appropriately
  4. Protected routes (cart, checkout) redirect unauthenticated users to the login page
**Plans:** 2/2 plans complete

Plans:
- [ ] 03-01-PLAN.md — Auth backend: JWT helpers, register/login/logout API routes, middleware
- [ ] 03-02-PLAN.md — Auth UI: login/register pages, avatar dropdown, nav auth state

### Phase 4: Cart and Checkout
**Goal**: Users can build a shopping cart and complete a simulated purchase
**Depends on**: Phase 3
**Requirements**: CART-01, CART-02, CART-03, CART-04, CART-05, CART-06
**Success Criteria** (what must be TRUE):
  1. User can click "Add to Cart" on any product and see it appear in their cart
  2. User can view the cart page showing all items with quantities, line totals, and a grand total
  3. User can change item quantities and remove items from the cart
  4. User can proceed to checkout, fill in a shipping form, and submit the order
  5. User sees an order confirmation page with order details after completing checkout
**Plans:** 3/3 plans complete

Plans:
- [ ] 04-01-PLAN.md — Cart API routes and Add to Cart button activation
- [ ] 04-02-PLAN.md — Cart page with quantity controls and item management
- [ ] 04-03-PLAN.md — Checkout page with shipping form and order confirmation

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 2/2 | Complete | 2026-03-10 |
| 2. Product Browsing | 2/2 | Complete   | 2026-03-10 |
| 3. Authentication | 2/2 | Complete   | 2026-03-10 |
| 4. Cart and Checkout | 3/3 | Complete   | 2026-03-10 |
