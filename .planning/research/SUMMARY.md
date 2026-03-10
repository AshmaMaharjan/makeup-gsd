# Project Research Summary

**Project:** GlamCart -- Makeup Product E-commerce Website
**Domain:** Makeup product e-commerce (beginner project, mock checkout)
**Researched:** 2026-03-10
**Confidence:** HIGH

## Executive Summary

GlamCart is a beginner-friendly makeup e-commerce site built as a monolithic Next.js 16 App Router application with SQLite persistence. The research consensus is clear: this is a well-trodden path with established patterns. Next.js App Router with Server Components handles product display (zero client JS), API Route Handlers manage mutations (cart, auth, checkout), and SQLite via better-sqlite3 + Drizzle ORM provides zero-config local persistence. The stack is modern, lightweight, and avoids over-engineering -- no separate backend, no heavy ORMs, no external auth services.

The recommended approach leverages the server-first architecture aggressively: product pages are Server Components with direct DB reads (no API hop), while cart operations and authentication flow through API routes. Custom auth with bcrypt + JWT in HttpOnly cookies teaches security fundamentals without the abstraction of auth libraries. Zustand manages client-side cart state as a mirror of server truth. shadcn/ui + Tailwind CSS v4 provide polished, accessible UI components without framework lock-in.

The primary risks are architectural mistakes that are hard to fix later: overusing `"use client"` directives (turning the app into a client-rendered SPA), SQLite connection mismanagement (database locking), insecure auth patterns (localStorage tokens, plaintext passwords), and SQL injection through string concatenation. All four are preventable by establishing correct patterns in the foundation phase. The dependency chain is strict -- database before products, products before auth, auth before cart, cart before checkout -- and the build order should follow this chain exactly.

## Key Findings

### Recommended Stack

The stack is fully resolved with high confidence. Every choice has a clear rationale and no contentious trade-offs remain.

**Core technologies:**
- **Next.js 16 (App Router)**: Full-stack framework -- SSR, API routes, Turbopack bundler, eliminates need for separate backend
- **React 19**: Ships with Next.js 16 -- Server Components reduce client JS, `useActionState` simplifies forms
- **TypeScript 5.x**: Non-negotiable for type safety -- Drizzle relies on it for schema inference
- **SQLite (better-sqlite3)**: Zero-config, file-based, synchronous API -- perfect for local dev with no database server
- **Drizzle ORM**: Lightweight, SQL-centric, TypeScript-first -- teaches real SQL patterns unlike Prisma
- **Custom auth (bcryptjs + jose)**: Hand-rolled email/password auth -- bcrypt for hashing, jose for JWT, HttpOnly cookies for sessions
- **Tailwind CSS v4 + shadcn/ui**: Utility-first CSS with copy-paste component library -- polished UI without dependency lock-in
- **Zustand**: 1.16KB client-side state for cart -- mirrors server truth, no Provider wrapper needed
- **Zod**: Schema validation shared between client and server -- single source of truth for form validation

### Expected Features

**Must have (table stakes):**
- Product listing page with grid layout (card grid with image, name, price)
- Product detail page (image, description, price, "Add to Cart")
- Product search by name (debounced text search)
- Shopping cart (add, view, remove, update quantity) with persistent state
- User registration, login, logout (email + password)
- Mock checkout with confirmation page
- Responsive/mobile-friendly layout (70%+ of beauty traffic is mobile)
- Category navigation (lips, eyes, face, etc.)
- Loading and error states for all interactions

**Should have (differentiators -- post-MVP polish):**
- Cart item count badge on nav icon
- Toast notifications for cart actions (Sonner)
- Filter by category, price range, brand
- Sort options (price, name, newest)
- Product badges (New, Bestseller, Sale)
- Color/shade swatches on product cards

**Defer (v2+):**
- Wishlist / save for later
- Order history page
- Shade finder / skin tone grouping
- Animated page transitions
- Image hover/zoom

### Architecture Approach

Monolithic Next.js App Router architecture. Server Components handle all read-only pages (products, categories) with direct DB access -- no API routes needed for reads. Client Components are limited to interactive elements (cart buttons, search bar, auth forms) and communicate with API Route Handlers for mutations. Middleware guards protected routes by checking cookie presence only (no DB access in Edge Runtime). SQLite stores all persistent state in a single file (`data/glamcart.db`).

**Major components:**
1. **Product Pages (Server Components)** -- Direct DB reads via Drizzle, zero client JS, SEO-friendly SSR
2. **API Route Handlers (`/api/*`)** -- All write operations (auth, cart mutations, checkout), session validation, Zod input validation
3. **Database Layer (`lib/db.ts`)** -- Singleton better-sqlite3 connection cached via `globalThis`, WAL mode, foreign keys enabled
4. **Auth Utilities (`lib/auth.ts`)** -- bcrypt hashing, JWT creation/verification with jose, cookie management
5. **Cart UI (Client Components)** -- Zustand store mirrors server cart state, fetches from `/api/cart`, updates on mutations
6. **Middleware (`middleware.ts`)** -- Thin route guard, cookie presence check only, redirects unauthenticated users

### Critical Pitfalls

1. **Overusing "use client"** -- Push client boundaries to the smallest leaf components. Product pages must be Server Components. If more than 30% of components have "use client", the architecture is wrong. Establish this pattern in Phase 1.
2. **SQLite connection mismanagement** -- Use singleton pattern with `globalThis` caching. Enable WAL mode and foreign keys immediately. Use `db.transaction()` for multi-step operations. Must be correct before any feature is built.
3. **Insecure auth implementation** -- Hash with bcrypt (cost 12), store tokens in HttpOnly/Secure/SameSite cookies only, never localStorage. Validate sessions server-side in API routes (middleware is supplementary, not sufficient due to CVE-2025-29927).
4. **SQL injection** -- Always use parameterized queries with better-sqlite3. Never use template literals inside `db.prepare()`. Create a data access layer in `lib/queries/` to encapsulate all SQL.
5. **Client-side price calculation** -- Always calculate totals server-side. Checkout endpoint must recalculate from DB, never trust client-submitted prices.

## Implications for Roadmap

Based on research, the dependency chain dictates a strict 6-phase build order. Each phase produces a working increment.

### Phase 1: Foundation and Database

**Rationale:** Every feature depends on the database. The singleton pattern, WAL mode, foreign keys, and Drizzle schema must be correct from the start. Quality seed data makes every subsequent phase testable.
**Delivers:** Project scaffold, database connection, schema (products, users, cart_items, orders, order_items), seed script with 20-30 realistic makeup products across categories.
**Addresses:** Project structure (FEATURES: navigation/category structure), seed data quality (PITFALLS #9, #10)
**Avoids:** Database locking (PITFALL #2), unstructured project layout (PITFALL #10)

### Phase 2: Product Display

**Rationale:** Product browsing is the core experience and has zero dependencies on auth or cart. Building it first validates Server Component patterns and establishes the "use client" boundary discipline that prevents the most critical pitfall.
**Delivers:** Product listing page (Server Component), product detail page (Server Component), category navigation, responsive grid layout, `next/image` usage.
**Addresses:** Product listing, product detail, category navigation, responsive layout, product images (all table stakes from FEATURES)
**Avoids:** Overusing "use client" (PITFALL #1), raw `<img>` tags (PITFALL #6)

### Phase 3: Authentication

**Rationale:** Cart requires a user_id. Auth must work before cart persistence. This phase is security-sensitive and must establish correct patterns (bcrypt, HttpOnly cookies, parameterized queries) before any user data is stored.
**Delivers:** Registration, login, logout, session management (JWT in HttpOnly cookies), middleware route protection, Zod validation on auth forms.
**Addresses:** User registration, login, logout (table stakes from FEATURES)
**Avoids:** Insecure auth (PITFALL #3), SQL injection in user queries (PITFALL #4)

### Phase 4: Shopping Cart

**Rationale:** Depends on both products (Phase 2) and auth (Phase 3). Cart is the core e-commerce mechanic and the most interaction-heavy feature. Server-side cart state with client mirroring must be established here.
**Delivers:** Add to cart, view cart, remove items, update quantity, cart badge in header, loading states, toast notifications.
**Addresses:** Shopping cart CRUD, cart badge, toast notifications (table stakes + differentiators from FEATURES)
**Avoids:** Client-only cart state (PITFALL #5), missing loading states (PITFALL #7), stale data after mutations (PITFALL #8)

### Phase 5: Search and Filtering

**Rationale:** Independent of auth/cart but depends on products. Can be built in parallel with Phase 4 if desired, but sequencing it after cart avoids context-switching. Search is the most likely SQL injection target.
**Delivers:** Search bar (Client Component), search API route, category filtering, sort options (price, name).
**Addresses:** Product search, filtering, sorting (table stakes + differentiators from FEATURES)
**Avoids:** SQL injection in search queries (PITFALL #4)

### Phase 6: Checkout and Polish

**Rationale:** Checkout is the capstone feature that depends on a working cart. This phase completes the shopping flow and adds final polish.
**Delivers:** Mock checkout form, order confirmation page, order persistence (orders + order_items tables), server-side price recalculation, final UI polish.
**Addresses:** Mock checkout with confirmation (table stakes from FEATURES)
**Avoids:** Client-side price calculation (PITFALL #11), missing data revalidation (PITFALL #8)

### Phase Ordering Rationale

- **Strict dependency chain:** Database -> Products -> Auth -> Cart -> Checkout. This is not negotiable -- each phase requires the previous one.
- **Search is flexible:** Phase 5 could run alongside Phase 4, but keeping it sequential reduces cognitive load for a beginner project.
- **Server Component discipline first:** Building product pages (Phase 2) before interactive features (Phases 3-4) establishes the correct mental model for App Router before the temptation to add "use client" everywhere arises.
- **Security patterns early:** Auth (Phase 3) before cart (Phase 4) ensures parameterized queries and secure cookie patterns are established before handling sensitive operations.

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 3 (Authentication):** Custom auth is the highest-risk phase. JWT cookie handling, middleware security (CVE-2025-29927 awareness), and bcrypt integration with Next.js API routes need careful implementation research.
- **Phase 4 (Shopping Cart):** Cart state synchronization between Zustand and server, data revalidation after mutations, and optimistic updates need pattern research.

Phases with standard patterns (skip research-phase):
- **Phase 1 (Foundation):** Drizzle + better-sqlite3 setup is well-documented with official examples.
- **Phase 2 (Product Display):** Server Components with direct DB reads is the canonical App Router pattern. Next.js Commerce is a reference implementation.
- **Phase 5 (Search):** Simple LIKE queries with parameterized inputs. Well-documented pattern.
- **Phase 6 (Checkout):** Mock checkout is a simple form submission. No payment integration complexity.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All technologies verified against official docs and current releases. Next.js 16, Tailwind v4, Drizzle ORM all stable. |
| Features | HIGH | Feature landscape well-understood from multiple e-commerce UX sources. Clear MVP vs post-MVP separation. |
| Architecture | HIGH | Monolithic Next.js App Router is the canonical pattern. Server/client component boundaries well-documented. |
| Pitfalls | HIGH | Pitfalls sourced from official Vercel blog, known CVEs, and better-sqlite3 issue tracker. All actionable. |

**Overall confidence:** HIGH

### Gaps to Address

- **better-sqlite3 on Windows:** Native build may require Visual Studio Build Tools. If compilation fails, bcryptjs (pure JS) is already recommended, but better-sqlite3 needs a fallback plan (potential Turbopack incompatibility -- fall back to `next dev --webpack`).
- **Zustand hydration with Server Components:** The exact pattern for hydrating Zustand from server-fetched cart data in App Router needs validation during Phase 4 implementation. Initial render mismatch (server vs client) could cause hydration warnings.
- **Next.js middleware security:** CVE-2025-29927 demonstrated middleware can be bypassed. API routes must independently verify sessions as defense-in-depth. This needs explicit implementation guidance in Phase 3.
- **Product image sourcing:** Seed data needs realistic product images. Free stock photo availability for makeup products at consistent aspect ratios needs validation during Phase 1.

## Sources

### Primary (HIGH confidence)
- [Next.js 16 release and docs](https://nextjs.org/blog) -- framework version, App Router patterns
- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication) -- auth patterns, cookie security
- [Next.js Security - Server Components and Actions](https://nextjs.org/blog/security-nextjs-server-components-actions) -- security model
- [Drizzle ORM SQLite docs](https://orm.drizzle.team/docs/get-started-sqlite) -- ORM setup, schema patterns
- [Tailwind CSS v4 release](https://tailwindcss.com/blog/tailwindcss-v4) -- styling approach
- [shadcn/ui docs](https://ui.shadcn.com/docs/installation/next) -- component library setup
- [better-sqlite3 documentation](https://www.npmjs.com/package/better-sqlite3) -- database driver
- [jose JWT library](https://github.com/panva/jose) -- JWT implementation
- [CVE-2025-29927](https://projectdiscovery.io/blog/nextjs-middleware-authorization-bypass) -- middleware bypass vulnerability
- [Vercel - Common App Router mistakes](https://vercel.com/blog/common-mistakes-with-the-next-js-app-router-and-how-to-fix-them) -- pitfall patterns

### Secondary (MEDIUM confidence)
- [Baymard Institute - Health & Beauty UX](https://baymard.com/research/health-and-beauty) -- feature expectations
- [Zustand vs Jotai comparison 2025](https://dev.to/hijazi313/state-management-in-2025-when-to-use-context-redux-zustand-or-jotai-2d2k) -- state management choice
- [bcrypt vs Argon2 2025](https://guptadeepak.com/the-complete-guide-to-password-hashing-argon2-vs-bcrypt-vs-scrypt-vs-pbkdf2-2026/) -- password hashing choice
- [Cookie-Based Auth in App Router](https://dev.to/itsrakesh/cookie-based-authentication-in-nextjs-app-router-application-4mp8) -- auth implementation
- [Next.js Commerce 2.0](https://vercel.com/blog/introducing-next-js-commerce-2-0) -- reference architecture

---
*Research completed: 2026-03-10*
*Ready for roadmap: yes*
