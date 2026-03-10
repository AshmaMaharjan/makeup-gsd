# GlamCart — Makeup Product Website

## What This Is

A simple, clean makeup product website where users can browse products, search by name, manage a shopping cart, and go through a mock checkout. Built with Next.js as a beginner-friendly full-stack project using a local SQLite database.

## Core Value

Users can browse and discover makeup products easily, add them to a cart, and experience a complete (simulated) shopping flow.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] User can register with email and password
- [ ] User can log in and maintain a session
- [ ] User can log out
- [ ] Product listing page shows all available makeup products
- [ ] Product detail page shows full info for a single product
- [ ] User can search products by name
- [ ] User can add products to a cart
- [ ] User can view cart with items and totals
- [ ] User can remove items from cart
- [ ] User can proceed through a mock checkout with confirmation

### Out of Scope

- Real payment processing — mock checkout only
- OAuth / social login — simple local auth only
- Admin panel / product management — dummy data seeded into DB
- Email notifications — no email service needed
- Mobile app — web only
- Real inventory management — static product catalog

## Context

- Greenfield project, no existing code
- Dummy makeup product data will be seeded into SQLite
- Authentication uses email + password with proper hashing (bcrypt or similar)
- Next.js API routes serve as the backend
- SQLite provides lightweight persistence for users and cart state

## Constraints

- **Tech stack**: Next.js (App Router), SQLite, API routes — no external backend
- **Design**: Simple, clean, beginner-friendly UI — no complex component libraries
- **Data**: Dummy product catalog seeded at setup, not user-editable

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| SQLite for data storage | Lightweight, no server setup, good for local dev | — Pending |
| Simple local auth (email/password) | Keeps it beginner-friendly, no OAuth complexity | — Pending |
| Mock checkout (no real payments) | Avoids payment provider complexity for v1 | — Pending |
| Next.js App Router | Modern Next.js conventions, good learning path | — Pending |

---
*Last updated: 2026-03-10 after initialization*
