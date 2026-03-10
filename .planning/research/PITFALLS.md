# Domain Pitfalls

**Domain:** Makeup product e-commerce (Next.js App Router + SQLite + local auth)
**Researched:** 2026-03-10

## Critical Pitfalls

Mistakes that cause rewrites or major issues.

### Pitfall 1: Sprinkling "use client" Everywhere

**What goes wrong:** Beginners add `"use client"` to nearly every component because they hit errors when using hooks or event handlers. This turns the entire app into a client-rendered SPA, defeating the App Router's server-first architecture. Product listing pages, product detail pages, and search results all become client-rendered unnecessarily, shipping large JavaScript bundles and losing SEO benefits critical for an e-commerce site.

**Why it happens:** The mental model shift from Pages Router (or React SPA) to App Router is significant. When a component needs one `onClick` handler, developers mark the entire file as client instead of extracting only the interactive piece into a small client component.

**Consequences:** Bloated JavaScript bundle, slow initial page loads, poor SEO for product pages, and fighting the framework rather than leveraging it. Refactoring later means restructuring the entire component tree.

**Prevention:**
- Default everything to Server Components. Only add `"use client"` when a component genuinely needs browser APIs (`useState`, `useEffect`, `onClick`, `useRef`).
- Push `"use client"` boundaries down to the smallest possible leaf components. A product card can be a Server Component with a tiny `<AddToCartButton />` Client Component inside it.
- Keep page-level components (`page.tsx`, `layout.tsx`) as Server Components. Fetch data there and pass it as props.

**Detection:** If more than 30% of components have `"use client"`, something is wrong. If `page.tsx` files have `"use client"`, that is almost always a mistake.

**Phase relevance:** Must be established in the very first phase when the project structure and core pages are created. Retrofitting server/client boundaries later is painful.

---

### Pitfall 2: SQLite Database Locking and Connection Mismanagement

**What goes wrong:** Multiple API route invocations open separate database connections, leading to "database is locked" errors. In development, Next.js hot module replacement creates new connections on every code change, eventually exhausting file handles or causing write conflicts.

**Why it happens:** Next.js API routes are stateless handlers. Without a singleton pattern, each request creates a fresh database connection. Additionally, `better-sqlite3` is synchronous and single-writer -- concurrent writes from multiple API calls will queue up or fail if not managed properly.

**Consequences:** Random "database is locked" errors during development and under load. Cart operations fail intermittently. The `next build` command can hang or error because the database connection is held open during static generation.

**Prevention:**
- Use a singleton pattern for the database connection. Create a `lib/db.ts` module that exports a single `better-sqlite3` instance, cached via `globalThis` in development to survive hot reloads:
  ```typescript
  import Database from 'better-sqlite3';

  const globalForDb = globalThis as unknown as { db: Database.Database };

  export const db = globalForDb.db || new Database('glamcart.db');

  if (process.env.NODE_ENV !== 'production') globalForDb.db = db;

  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  ```
- Enable WAL (Write-Ahead Logging) mode immediately after opening the connection. WAL allows concurrent reads while a write is happening.
- Enable foreign keys explicitly (`PRAGMA foreign_keys = ON`) -- SQLite has them OFF by default, which is a silent data integrity disaster.
- Use `db.transaction()` for multi-step operations (e.g., checkout that updates multiple tables).

**Detection:** Intermittent "database is locked" errors in server logs. Cart items disappearing or duplicating. Build failures referencing SQLite.

**Phase relevance:** Must be set up correctly in the database/infrastructure phase before any features are built on top. Every subsequent feature depends on reliable database access.

---

### Pitfall 3: Insecure Authentication Implementation

**What goes wrong:** Rolling custom auth without understanding security fundamentals leads to plaintext passwords, JWT in localStorage, missing CSRF protection, predictable session tokens, or no rate limiting on login endpoints. Any one of these makes the entire auth system compromised.

**Why it happens:** The project explicitly uses local auth (no NextAuth/Auth.js), which means every security concern must be handled manually. Beginners focus on "does login work?" rather than "is login secure?"

**Consequences:** Password leaks if the database is exposed. Session hijacking via XSS if tokens are in localStorage. Brute force attacks on login endpoints. Even for a learning project, building with bad security habits creates muscle memory for real projects.

**Prevention:**
- Hash passwords with `bcrypt` (cost factor 10+). Never store plaintext.
- Store session tokens in `httpOnly`, `secure`, `sameSite=strict` cookies -- never in localStorage or sessionStorage.
- Generate session tokens with `crypto.randomUUID()` or `crypto.randomBytes(32)` -- never predictable values.
- Validate the session token against the database on every protected API route (middleware is good for this, but verify the middleware is not bypassable -- see CVE-2025-29927).
- Add basic rate limiting on `/api/auth/login` (even a simple in-memory counter per IP is better than nothing).

**Detection:** Check if passwords in the database are readable strings. Check if session tokens appear in client-side JavaScript. Test login with wrong passwords 100 times rapidly -- does it still work?

**Phase relevance:** Authentication phase. Must be done correctly from the start. Retrofitting security onto a working-but-insecure auth system means changing cookie handling, token storage, and every route that checks auth.

---

### Pitfall 4: SQL Injection via String Concatenation

**What goes wrong:** Building SQL queries by concatenating user input directly into query strings instead of using parameterized queries. The product search feature is the most likely target -- `WHERE name LIKE '%${searchTerm}%'` is textbook SQL injection.

**Why it happens:** String interpolation looks cleaner and works in demos. With `better-sqlite3`'s synchronous API, it is tempting to write quick queries without the parameterized syntax.

**Consequences:** An attacker can read arbitrary data, modify data, or delete the entire database through crafted search terms or form inputs.

**Prevention:**
- Always use parameterized queries with `better-sqlite3`:
  ```typescript
  // WRONG
  db.prepare(`SELECT * FROM products WHERE name LIKE '%${query}%'`).all();

  // RIGHT
  db.prepare('SELECT * FROM products WHERE name LIKE ?').all(`%${query}%`);
  ```
- Validate and sanitize all inputs in API route handlers before they reach the database layer.
- Create a data access layer (`lib/queries/`) that encapsulates all SQL -- never write raw SQL in route handlers directly.

**Detection:** Search the codebase for template literals inside `db.prepare()` calls. Any `${variable}` inside a SQL string is a red flag.

**Phase relevance:** Must be enforced from the first database query written. Establish the pattern in the data access layer and never deviate.

---

## Moderate Pitfalls

### Pitfall 5: Cart State Split Between Client and Server

**What goes wrong:** Cart state is managed only in client-side state (React Context/Zustand) for logged-out users, and only in the database for logged-in users, but the two are never reconciled. Users add items while browsing, then log in, and their cart is empty. Or they log out and back in and find a stale cart from a previous session.

**Prevention:**
- For this project (auth required for cart), keep the cart entirely server-side in SQLite. Every cart operation goes through an API route. Client state only mirrors what the server returns.
- If allowing guest carts later, store them in cookies and merge on login.
- After every cart mutation (add/remove), re-fetch the cart from the server to ensure the UI reflects truth.

**Detection:** Add items to cart, refresh the page. Are they still there? Add items, log out, log back in. Are they there?

**Phase relevance:** Cart implementation phase. Decide server-side vs client-side from the start and stick with it.

---

### Pitfall 6: Not Using Next.js Image Component for Product Photos

**What goes wrong:** Using raw `<img>` tags for product images instead of `next/image`. Product listing pages with 20+ makeup product images load slowly, cause layout shift (CLS), and serve full-resolution images to mobile devices.

**Prevention:**
- Always use the `<Image>` component from `next/image` for product photos.
- Set explicit `width` and `height` props to prevent layout shift.
- Use the `sizes` prop to serve appropriately sized images at different breakpoints.
- Set `priority` on above-the-fold hero/banner images (first product in the grid, category banners).
- For local product images, store them in `public/products/` and reference with leading `/`.

**Detection:** Run Lighthouse on the product listing page. Check CLS score and LCP timing. Look for "properly size images" warnings.

**Phase relevance:** Product display phase. Must be used from the first product component.

---

### Pitfall 7: Missing Loading and Error States

**What goes wrong:** API calls to cart operations, search, and page navigation have no loading indicators or error handling. Users click "Add to Cart" and nothing visibly happens for 200ms. They click again. Now they have two items. Or an API error silently fails and the user thinks their action succeeded.

**Prevention:**
- Use React `useTransition` or `useFormStatus` for mutation feedback (button disabled states, spinners).
- Wrap async page segments in `<Suspense>` with meaningful fallbacks (skeleton screens, not just "Loading...").
- Create `error.tsx` and `loading.tsx` files in route segments for automatic error/loading boundaries.
- Disable the "Add to Cart" button while the request is in flight to prevent double-submissions.
- Show toast notifications for success/failure of cart operations.

**Detection:** Throttle network to "Slow 3G" in DevTools and use the app. Every action should show immediate visual feedback.

**Phase relevance:** Should be addressed alongside each feature, not retrofitted. Add loading/error handling as part of the definition of done for every feature.

---

### Pitfall 8: Forgetting Data Revalidation After Mutations

**What goes wrong:** After adding an item to the cart or completing checkout, the page still shows stale data because Next.js cached the previous server response. The cart count in the header does not update. The product page still shows the old cart state.

**Prevention:**
- Call `revalidatePath()` or `revalidateTag()` after any mutation in API routes or Server Actions.
- For the cart count in the layout/header, use a pattern where the cart data is fetched in the layout Server Component and passed down, then revalidated after cart mutations.
- Consider using Server Actions instead of raw API routes for mutations -- they integrate better with Next.js caching and revalidation.

**Detection:** Add item to cart, navigate to cart page without a full page refresh. Is the item there? Update cart, go back to product page -- does the cart icon/count reflect the change?

**Phase relevance:** Cart and checkout phases. Understanding the caching model before building mutations prevents "why is my data stale?" debugging sessions.

---

## Minor Pitfalls

### Pitfall 9: Seed Data Quality for Makeup Products

**What goes wrong:** Seed data is an afterthought -- five products with names like "Product 1" and placeholder images. The app looks unconvincing, making it hard to evaluate the UI, test search, and demo the project.

**Prevention:**
- Create a realistic seed script with 20-30 makeup products across categories (lipstick, foundation, eyeshadow, mascara, etc.).
- Include realistic fields: name, brand, price (varied range), description, category, image URL, shade/color.
- Use real product image URLs from free stock photo sites or generate placeholder product images at proper aspect ratios.
- Include price variation ($5-$65 range) to test formatting and sorting.

**Detection:** Does search return meaningful results for "red lipstick"? Does the product page look like a real product?

**Phase relevance:** Database setup phase. Good seed data makes every subsequent phase easier to develop and test.

---

### Pitfall 10: Not Structuring the Project for Growth

**What goes wrong:** All database queries live in API route files. All types are scattered. No shared validation. As features are added, every file imports from everywhere and circular dependencies emerge.

**Prevention:**
- Establish a clean project structure from day one:
  ```
  /app              -- Routes and pages only
  /components       -- Reusable UI components
  /lib/db.ts        -- Database singleton
  /lib/queries/     -- Data access functions (products.ts, cart.ts, users.ts)
  /lib/auth.ts      -- Auth utilities
  /types/           -- TypeScript interfaces
  ```
- Keep API route handlers thin -- they validate input, call a query function, return the response. Business logic lives in `lib/`.

**Detection:** If an API route file is longer than 50 lines, logic needs to be extracted. If a component file imports from an API route, the architecture is wrong.

**Phase relevance:** Project scaffolding phase. The folder structure must be right before features are built.

---

### Pitfall 11: Price Calculation on the Client

**What goes wrong:** Cart totals, subtotals, and tax calculations are done in client-side JavaScript. A savvy user can modify prices in the browser and submit a checkout with manipulated totals.

**Prevention:**
- Always calculate prices on the server. The cart API should return items with their server-side prices and computed totals.
- Never trust price values sent from the client. Look up the product price from the database when adding to cart or calculating totals.
- The checkout endpoint should recalculate the total from the database, not accept a total from the client.

**Detection:** Open browser DevTools, modify a price in the DOM, submit checkout. Does the server accept the modified price?

**Phase relevance:** Cart and checkout phases.

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Project setup / scaffolding | Flat structure, no separation of concerns | Establish `lib/`, `components/`, `types/` from day one |
| Database setup | No WAL mode, no foreign keys, no singleton | Configure pragmas immediately in `lib/db.ts` singleton |
| Authentication | Plaintext passwords, localStorage tokens, no rate limiting | Use bcrypt, httpOnly cookies, crypto-random tokens |
| Product pages | Raw `<img>` tags, `"use client"` on every page | Server Components with `next/image`, minimal client boundaries |
| Search | SQL injection via string concatenation | Parameterized queries, data access layer |
| Cart | Client-only state, no loading states, double-submit | Server-side cart state, disable buttons during requests |
| Checkout | Client-side price calculation, no data revalidation | Server-side totals, `revalidatePath()` after mutations |

## Sources

- [Common mistakes with the Next.js App Router and how to fix them - Vercel](https://vercel.com/blog/common-mistakes-with-the-next-js-app-router-and-how-to-fix-them) (HIGH confidence)
- [App Router pitfalls: common Next.js mistakes - imidef](https://imidef.com/en/2026-02-11-app-router-pitfalls) (MEDIUM confidence)
- [Next.js App Router patterns 2026 - DEV Community](https://dev.to/teguh_coding/nextjs-app-router-the-patterns-that-actually-matter-in-2026-146) (MEDIUM confidence)
- [SqliteError: database is locked in Next.js - better-sqlite3 issue #1155](https://github.com/WiseLibs/better-sqlite3/issues/1155) (HIGH confidence)
- [better-sqlite3 documentation](https://www.npmjs.com/package/better-sqlite3) (HIGH confidence)
- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication) (HIGH confidence)
- [Next.js Security - Server Components and Actions](https://nextjs.org/blog/security-nextjs-server-components-actions) (HIGH confidence)
- [CVE-2025-29927: Next.js Middleware Authorization Bypass](https://projectdiscovery.io/blog/nextjs-middleware-authorization-bypass) (HIGH confidence)
- [Next.js Image Optimization Guide](https://nextjs.org/docs/app/api-reference/components/image) (HIGH confidence)
- [Vercel Commerce cart data inconsistency issue #1504](https://github.com/vercel/commerce/issues/1504) (MEDIUM confidence)
