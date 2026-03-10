# Architecture Patterns

**Domain:** Makeup product e-commerce website (simple, beginner-friendly)
**Researched:** 2026-03-10

## Recommended Architecture

GlamCart follows a **monolithic Next.js App Router architecture** where a single Next.js application handles both the UI (React Server Components + Client Components) and the backend (API Route Handlers). SQLite provides local file-based persistence. There is no external backend service.

```
Browser (Client)
    |
    v
Next.js App Router
    |
    +-- Server Components (product pages, layouts)
    |       |
    |       +-- Direct DB reads (via lib/db)
    |
    +-- Client Components (cart UI, search bar, auth forms)
    |       |
    |       +-- fetch() to API routes
    |
    +-- API Route Handlers (/api/*)
    |       |
    |       +-- Session validation
    |       +-- Business logic
    |       +-- DB reads/writes (via lib/db)
    |
    +-- Middleware (session cookie check, route protection)
    |
    v
SQLite Database (local file: data/glamcart.db)
```

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **App Layout** (`app/layout.tsx`) | Root HTML shell, shared header/footer, cart provider | All page components |
| **Product Pages** (Server Components) | Render product listing and detail pages via SSR | `lib/db` directly for reads |
| **Auth Pages** (Client Components) | Login/register forms, form validation | `/api/auth/*` route handlers |
| **Cart UI** (Client Components) | Display cart contents, add/remove items, totals | `/api/cart/*` route handlers |
| **Search Bar** (Client Component) | Real-time product search | `/api/products/search` or URL query params |
| **Checkout Flow** (Client Component) | Multi-step mock checkout with confirmation | `/api/checkout` route handler |
| **API Route Handlers** (`app/api/`) | All write operations, auth, session management | `lib/db`, `lib/auth` |
| **Database Layer** (`lib/db.ts`) | Singleton better-sqlite3 connection, query functions | SQLite file on disk |
| **Auth Utilities** (`lib/auth.ts`) | Password hashing (bcrypt), JWT/session token creation, cookie management | `lib/db` for user lookups |
| **Middleware** (`middleware.ts`) | Check session cookie on protected routes, redirect unauthenticated users | Reads cookies only (no DB access) |

### Data Flow

**Product Browsing (read-heavy, Server Components):**
```
1. User navigates to /products
2. Server Component renders on server
3. Server Component calls lib/db.getProducts() directly (no API route needed)
4. SQLite returns product rows
5. HTML streamed to browser -- zero client-side JS for this path
```

**Add to Cart (write operation, Client Component + API):**
```
1. User clicks "Add to Cart" button (Client Component)
2. Client Component calls fetch('/api/cart', { method: 'POST', body: { productId, qty } })
3. API route handler validates session cookie
4. Handler calls lib/db.addToCart(userId, productId, qty)
5. SQLite inserts/updates cart_items row
6. API returns updated cart summary
7. Client Component updates cart state/badge
```

**Authentication Flow:**
```
1. User submits login form (Client Component)
2. fetch('/api/auth/login', { method: 'POST', body: { email, password } })
3. API route: lib/db.getUserByEmail(email) -> user row
4. API route: bcrypt.compare(password, user.passwordHash)
5. On success: generate session token, set HttpOnly cookie
6. Return user info (no password hash)
7. Client redirects to /products
```

**Session Validation (every protected request):**
```
1. Request hits Next.js Middleware
2. Middleware reads session cookie
3. If missing/expired -> redirect to /login
4. If present -> request continues to page/API
5. API routes independently verify session for write operations (defense in depth)
```

## Project File Structure

```
glamcart/
+-- src/
|   +-- app/
|   |   +-- layout.tsx              # Root layout: HTML shell, header, footer, providers
|   |   +-- page.tsx                # Home / landing page
|   |   +-- globals.css             # Global styles
|   |   +-- (auth)/
|   |   |   +-- login/
|   |   |   |   +-- page.tsx        # Login form
|   |   |   +-- register/
|   |   |       +-- page.tsx        # Register form
|   |   +-- products/
|   |   |   +-- page.tsx            # Product listing (Server Component)
|   |   |   +-- [id]/
|   |   |       +-- page.tsx        # Product detail (Server Component)
|   |   +-- cart/
|   |   |   +-- page.tsx            # Cart view
|   |   +-- checkout/
|   |   |   +-- page.tsx            # Mock checkout form
|   |   |   +-- confirmation/
|   |   |       +-- page.tsx        # Order confirmation
|   |   +-- api/
|   |       +-- auth/
|   |       |   +-- login/
|   |       |   |   +-- route.ts    # POST: authenticate user
|   |       |   +-- register/
|   |       |   |   +-- route.ts    # POST: create user
|   |       |   +-- logout/
|   |       |       +-- route.ts    # POST: clear session
|   |       +-- products/
|   |       |   +-- route.ts        # GET: list products (for client search)
|   |       |   +-- [id]/
|   |       |       +-- route.ts    # GET: single product
|   |       +-- cart/
|   |           +-- route.ts        # GET: cart items, POST: add item, DELETE: remove item
|   +-- components/
|   |   +-- layout/
|   |   |   +-- Header.tsx          # Site header with nav + cart badge
|   |   |   +-- Footer.tsx          # Site footer
|   |   +-- products/
|   |   |   +-- ProductCard.tsx     # Product card for listings
|   |   |   +-- ProductGrid.tsx     # Grid layout for product cards
|   |   |   +-- SearchBar.tsx       # Search input (Client Component)
|   |   +-- cart/
|   |   |   +-- CartItem.tsx        # Single cart item row
|   |   |   +-- CartSummary.tsx     # Cart totals
|   |   |   +-- AddToCartButton.tsx # Add to cart button (Client Component)
|   |   +-- auth/
|   |   |   +-- LoginForm.tsx       # Login form (Client Component)
|   |   |   +-- RegisterForm.tsx    # Register form (Client Component)
|   |   +-- ui/
|   |       +-- Button.tsx          # Reusable button
|   |       +-- Input.tsx           # Reusable input
|   +-- lib/
|   |   +-- db.ts                   # SQLite singleton connection + query helpers
|   |   +-- auth.ts                 # Password hashing, session token utils
|   |   +-- seed.ts                 # Database seeding script (dummy products)
|   |   +-- types.ts                # Shared TypeScript types (Product, User, CartItem)
|   +-- middleware.ts               # Route protection via session cookie check
+-- data/
|   +-- glamcart.db                 # SQLite database file (gitignored)
+-- public/
|   +-- images/
|       +-- products/               # Product images
+-- scripts/
|   +-- seed.ts                     # CLI entry to run database seeding
+-- package.json
+-- next.config.js
+-- tsconfig.json
```

## Patterns to Follow

### Pattern 1: Database Singleton via globalThis

**What:** Use `globalThis` to cache the better-sqlite3 instance across hot reloads in development. better-sqlite3 is synchronous (unlike node-sqlite3), which simplifies the code significantly.

**When:** Always -- this is the only way to initialize the DB connection.

**Why:** Next.js dev server hot-reloads modules, creating new DB connections each time. The globalThis cache prevents connection leaks.

**Confidence:** HIGH -- this is the standard Prisma/database pattern recommended by Next.js docs and Prisma documentation.

```typescript
// src/lib/db.ts
import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'glamcart.db');

function getDatabase(): Database.Database {
  if (!globalThis.__db) {
    globalThis.__db = new Database(DB_PATH);
    globalThis.__db.pragma('journal_mode = WAL');
    globalThis.__db.pragma('foreign_keys = ON');
  }
  return globalThis.__db;
}

export const db = getDatabase();
```

### Pattern 2: Server Components for Read-Only Pages

**What:** Product listing and detail pages are React Server Components that query the database directly -- no API route needed for reads.

**When:** Any page that only displays data and does not need client interactivity for its core content.

**Why:** Eliminates a network hop (browser -> API -> DB becomes just server -> DB). Sends zero JavaScript for the product display. Faster page loads.

**Confidence:** HIGH -- this is the primary architectural advantage of App Router and is the pattern used by Next.js Commerce.

```typescript
// src/app/products/page.tsx (Server Component -- no "use client")
import { db } from '@/lib/db';

export default function ProductsPage() {
  const products = db.prepare('SELECT * FROM products').all();
  return <ProductGrid products={products} />;
}
```

### Pattern 3: API Routes for Mutations Only

**What:** Reserve API route handlers for operations that modify data (add to cart, login, register, checkout) or require client-side triggering.

**When:** Any action triggered by user interaction that changes server state.

**Why:** Keeps the architecture simple. Reads go direct (Server Components), writes go through API routes with proper validation and session checks.

**Confidence:** HIGH -- standard App Router convention.

### Pattern 4: HttpOnly Cookie Sessions

**What:** Store a signed session token in an HttpOnly, Secure, SameSite=Strict cookie. No localStorage, no client-accessible tokens.

**When:** All authenticated operations.

**Why:** HttpOnly prevents XSS from stealing tokens. For a simple project, a signed cookie with a user ID and expiry is sufficient -- no need for full JWT libraries. Use the `jose` library for lightweight JWT or a simple HMAC-signed token.

**Confidence:** HIGH -- recommended by Next.js official authentication guide and security best practices.

```typescript
// Simplified session approach
import { SignJWT, jwtVerify } from 'jose';

const secret = new TextEncoder().encode(process.env.SESSION_SECRET);

export async function createSession(userId: number) {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(secret);
  return token;
}
```

### Pattern 5: Middleware for Route Guards (Thin Layer)

**What:** Use Next.js middleware to check for session cookie presence on protected routes (`/cart`, `/checkout`). Redirect to `/login` if absent.

**When:** Protecting pages that require authentication.

**Why:** Middleware runs at the edge before the page renders, preventing flash of protected content. But keep it thin -- only check cookie existence, not full DB validation (middleware cannot access better-sqlite3).

**Confidence:** HIGH -- standard Next.js pattern. Important caveat: middleware runs in Edge Runtime and cannot use Node.js-only modules like better-sqlite3.

## Anti-Patterns to Avoid

### Anti-Pattern 1: API Routes for Everything

**What:** Creating API endpoints for product listing reads that Server Components consume via fetch().

**Why bad:** Adds an unnecessary network hop. Server Components can query the DB directly on the server. Using fetch to your own API routes from Server Components is a code smell in App Router.

**Instead:** Use direct DB queries in Server Components for reads. Reserve API routes for client-initiated mutations.

### Anti-Pattern 2: Client-Side State for Cart Persistence

**What:** Storing the cart only in React context/localStorage.

**Why bad:** Cart disappears on logout, device switch, or browser clear. Cart state should live in the database, tied to the user's account.

**Instead:** Cart lives in SQLite (`cart_items` table). Client Component fetches cart state from `/api/cart` on mount. Local React state is only a cache of the server truth.

### Anti-Pattern 3: Using node-sqlite3 (Async Callback API)

**What:** Using the `sqlite3` npm package instead of `better-sqlite3`.

**Why bad:** `sqlite3` uses callbacks and requires manual promisification. It is slower for single-threaded use cases. `better-sqlite3` is synchronous, simpler, and 2-5x faster for typical web app queries.

**Instead:** Use `better-sqlite3` which has a clean synchronous API that works naturally in Server Components and API route handlers.

### Anti-Pattern 4: Storing Passwords in Plain Text

**What:** Saving user passwords directly to the database.

**Why bad:** Any database leak exposes all credentials.

**Instead:** Hash with bcrypt (cost factor 10-12). Never store raw passwords. Never log passwords.

### Anti-Pattern 5: Fat Middleware

**What:** Performing database queries or complex business logic in `middleware.ts`.

**Why bad:** Next.js middleware runs in Edge Runtime, which does not support Node.js native modules like better-sqlite3. Even if it did, middleware runs on every matching request and should be fast.

**Instead:** Middleware only checks cookie presence/signature. Full session validation happens in API route handlers.

## Database Schema

```sql
-- Products table (seeded, never written by the app)
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL,
  category TEXT NOT NULL,       -- e.g., "lipstick", "foundation", "mascara"
  image_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Users table
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Cart items (one row per product-in-cart, per user)
CREATE TABLE cart_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  added_at TEXT DEFAULT (datetime('now')),
  UNIQUE(user_id, product_id)  -- one row per product per user, update qty
);

-- Orders (mock, created at checkout)
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  total REAL NOT NULL,
  status TEXT DEFAULT 'confirmed',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price_at_purchase REAL NOT NULL  -- snapshot price at time of order
);
```

## Scalability Considerations

| Concern | At 1 user (dev) | At 100 users | At 10K users |
|---------|-----------------|--------------|--------------|
| Database | SQLite file, no issues | SQLite handles reads fine; WAL mode helps with concurrent reads | SQLite write contention becomes a problem; migrate to PostgreSQL |
| Auth | Cookie-based sessions work fine | Same | Same, but consider adding rate limiting on login |
| Product search | SQL LIKE queries work | Same | Add SQLite FTS5 full-text search extension |
| Images | Local `/public/images/` | Same | Move to cloud storage (S3/Cloudinary) |
| Deployment | `next dev` locally | Single VPS with `next start` | Not the right architecture for this scale; re-evaluate |

**Note:** This project is explicitly scoped for learning and local development. The architecture is intentionally simple. Scaling beyond a few hundred concurrent users would require fundamental changes (PostgreSQL, cloud hosting, CDN). That is out of scope and should not influence architecture decisions now.

## Suggested Build Order

Components have natural dependencies that dictate what must be built first.

```
Phase 1: Foundation
  lib/db.ts (singleton) + schema + seed script
  --> Everything depends on the database

Phase 2: Product Display (no auth needed)
  Products table + seed data
  Server Components: /products, /products/[id]
  ProductCard, ProductGrid components
  --> Users can browse immediately; validates core rendering

Phase 3: Authentication
  Users table
  lib/auth.ts (hash, session, cookies)
  API routes: /api/auth/login, register, logout
  Auth pages: /login, /register
  middleware.ts for route protection
  --> Required before cart (cart needs a user_id)

Phase 4: Cart
  cart_items table
  API routes: /api/cart (GET, POST, DELETE)
  Cart page + components
  AddToCartButton on product pages
  Header cart badge
  --> Depends on auth (Phase 3) and products (Phase 2)

Phase 5: Search
  SearchBar component (Client Component)
  API route or URL query param filtering
  --> Depends on products (Phase 2), but independent of auth/cart

Phase 6: Checkout
  orders + order_items tables
  /api/checkout route
  Checkout page + confirmation page
  --> Depends on cart (Phase 4); this is the capstone feature
```

**Dependency graph:**
```
Database (Phase 1)
    |
    v
Products (Phase 2)
    |         \
    v          v
Auth (Phase 3)  Search (Phase 5)
    |
    v
Cart (Phase 4)
    |
    v
Checkout (Phase 6)
```

## Sources

- [Next.js Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) -- Official docs (HIGH confidence)
- [Next.js Authentication Guide](https://nextjs.org/docs/pages/building-your-application/authentication) -- Official docs (HIGH confidence)
- [Next.js App Router Authentication Guide 2026 -- WorkOS](https://workos.com/blog/nextjs-app-router-authentication-guide-2026) (MEDIUM confidence)
- [Next.js Commerce 2.0 -- Vercel](https://vercel.com/blog/introducing-next-js-commerce-2-0) -- Official reference architecture (HIGH confidence)
- [Next.js App Router Singleton Issue #65350](https://github.com/vercel/next.js/issues/65350) -- Known globalThis behavior (MEDIUM confidence)
- [Using SQLite with Next.js 13](https://plainenglish.io/nextjs/using-sqlite-with-next-js-13) (MEDIUM confidence)
- [Next.js App Router Project Structure Guide -- MakerKit](https://makerkit.dev/blog/tutorials/nextjs-app-router-project-structure) (MEDIUM confidence)
- [Cookie-Based Auth in Next.js App Router -- DEV Community](https://dev.to/itsrakesh/cookie-based-authentication-in-nextjs-app-router-application-4mp8) (MEDIUM confidence)
