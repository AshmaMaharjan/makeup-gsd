# Technology Stack

**Project:** GlamCart -- Makeup Product E-commerce Website
**Researched:** 2026-03-10

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Next.js | 16.x (latest stable: 16.1.6) | Full-stack React framework | App Router is the modern standard. API routes eliminate the need for a separate backend. Turbopack is now the default bundler for fast dev builds. Beginner-friendly with excellent docs. | HIGH |
| React | 19.x (bundled with Next.js 16) | UI library | Ships with Next.js 16. Server Components reduce client JS. `useActionState` hook simplifies form handling. | HIGH |
| TypeScript | 5.x | Type safety | Next.js 16 scaffolds TypeScript by default. Catches bugs at compile time. Drizzle ORM relies on it for schema inference. Non-negotiable for any 2025+ project. | HIGH |

### Database

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| SQLite (via better-sqlite3) | better-sqlite3 ^11.x | Database engine | Synchronous, zero-config, file-based. Perfect for a local dev project with no deployment database to manage. No server process needed. | HIGH |
| Drizzle ORM | 0.44.x | Database ORM / query builder | Lightweight, TypeScript-first, SQL-centric (you learn real SQL patterns, not ORM magic). Uses better-sqlite3 as its driver. Schema-as-code with type-safe queries. Zero dependencies. Drizzle Kit handles migrations. | HIGH |
| drizzle-kit | 0.31.x | Schema migrations | Generates and runs SQL migrations from Drizzle schema files. `drizzle-kit push` for dev, `drizzle-kit generate` + `drizzle-kit migrate` for production-style workflows. | HIGH |

### Authentication

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Custom auth (hand-rolled) | N/A | Email/password login, registration, sessions | This is a beginner learning project. Rolling auth with bcrypt + HTTP-only cookies + JWT teaches how auth actually works. Better Auth and Auth.js add abstraction layers that hide the fundamentals. The project explicitly scopes out OAuth/social login, so a library's main value proposition is irrelevant here. | HIGH |
| bcrypt (via bcryptjs) | bcryptjs ^2.4.x | Password hashing | Pure JS implementation -- no native compilation issues on Windows. Cost factor 12 is secure for 2025+. Simpler than Argon2 for a beginner project (Argon2 requires native bindings). bcryptjs is the pure-JS fork that avoids build toolchain headaches. | HIGH |
| jose | ^5.x | JWT creation and verification | Lightweight, standards-compliant JWT library. No native dependencies. Works in Edge Runtime if needed later. Preferred over jsonwebtoken which is older and heavier. | MEDIUM |

**Auth architecture:** Register/login API routes hash passwords with bcrypt, issue a JWT stored in an HTTP-only secure cookie, and middleware validates the JWT on protected routes (cart, checkout). Session state lives in the JWT payload (userId). Simple, stateless, educational.

### Styling

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Tailwind CSS | 4.x | Utility-first CSS | v4 is stable and ships with Next.js 16 out of the box. CSS-first config (no tailwind.config.js needed). 5x faster builds. The dominant styling approach in the React ecosystem. | HIGH |
| shadcn/ui | CLI v4 (March 2026) | Component library | Not a dependency -- copies component source into your project. Uses Tailwind + Radix UI primitives. Gives you polished, accessible buttons, inputs, cards, dialogs without locking into a framework. Beginner-friendly because you own the code and can read/modify it. | HIGH |

### Form Handling and Validation

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Zod | ^3.x | Schema validation | Single source of truth for client + server validation. Integrates with Server Actions via `safeParse()`. TypeScript type inference from schemas. The standard choice for Next.js validation. | HIGH |
| React Hook Form | ^7.x | Client-side form state | Lightweight, performant form management. Pairs with Zod via `@hookform/resolvers`. Minimal re-renders. Only needed for complex forms (checkout); simple forms can use Server Actions directly with `useActionState`. | MEDIUM |

### State Management

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Zustand | ^5.x | Client-side cart state | 1.16KB, no Provider wrapper needed, simple store pattern. Perfect for cart state that needs to persist across page navigations. Selector pattern prevents unnecessary re-renders. Simpler mental model than Jotai for a single-store use case like a shopping cart. | HIGH |

**Note:** Cart state in Zustand is for the UI. Cart persistence lives in SQLite (tied to userId). Zustand hydrates from the DB on login and syncs back on mutations.

### Notifications

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Sonner | ^2.x | Toast notifications | Adopted by shadcn/ui as its official toast component. Works with Server Actions. Clean API, accessible, lightweight. "Added to cart" and "Checkout complete" feedback. | HIGH |

### Dev Tooling

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| ESLint | 9.x | Linting | Ships with Next.js. Flat config format is the new default. | HIGH |
| Prettier | ^3.x | Code formatting | Consistent code style. Use `prettier-plugin-tailwindcss` to auto-sort Tailwind classes. | HIGH |
| drizzle-kit studio | (included) | Database GUI | `npx drizzle-kit studio` gives a browser-based DB viewer. No need for a separate SQLite GUI. | HIGH |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| ORM | Drizzle ORM | Prisma | Prisma is heavier (binary engine), slower cold starts, and its query API abstracts away SQL. Drizzle is closer to SQL, lighter, and better for learning. Prisma's SQLite support also has edge-case limitations. |
| ORM | Drizzle ORM | Raw better-sqlite3 | No type safety, manual SQL string construction is error-prone, no migration tooling. Drizzle adds minimal overhead while providing huge DX benefits. |
| Auth | Custom (hand-rolled) | Better Auth 1.5.x | Overkill for email/password only. Adds abstraction that hides how auth works. Better Auth shines when you need OAuth, magic links, passkeys -- all out of scope here. |
| Auth | Custom (hand-rolled) | Auth.js (NextAuth) v5 | Still in beta after years. Recently handed to Better Auth team. Credentials provider is explicitly discouraged in their docs. Unstable API surface for a learning project. |
| Auth | bcryptjs | argon2 | Argon2 is technically superior but requires native C bindings (build issues on Windows). bcrypt with cost factor 12 is secure and battle-tested. For a learning project, simplicity wins. |
| CSS | Tailwind CSS | CSS Modules | CSS Modules are fine but verbose for rapid prototyping. Tailwind's utility classes are faster to write and the ecosystem (shadcn/ui) is built around it. |
| Components | shadcn/ui | Material UI / Chakra UI | MUI and Chakra are heavy runtime dependencies with opinionated design systems. shadcn/ui copies source code into your project -- you own it, understand it, modify it. Better for learning. |
| Components | shadcn/ui | Headless UI only | Headless UI requires you to style everything from scratch. shadcn/ui gives you a polished starting point while still being transparent. |
| State | Zustand | React Context | Context causes full-subtree re-renders on any state change. Terrible for cart state where only the cart icon badge and cart page should update. |
| State | Zustand | Jotai | Jotai's atomic model is more complex to reason about for a single-store use case. Zustand's centralized store is a better fit for a shopping cart. |
| State | Zustand | Redux Toolkit | Massive overkill. Too much boilerplate for a simple cart. |
| JWT | jose | jsonwebtoken | jsonwebtoken is older, doesn't work in Edge Runtime, and has a larger bundle. jose is the modern standard. |
| Toast | Sonner | react-hot-toast | Sonner has better Server Action integration and is shadcn/ui's official toast. react-hot-toast is fine but Sonner is the ecosystem default now. |
| Payments | Mock checkout | Stripe | Explicitly out of scope. Mock checkout only. |

## What NOT to Use

| Technology | Why Not |
|------------|---------|
| Prisma | Heavy binary engine, abstracts SQL too much, slower for SQLite |
| NextAuth / Auth.js v5 | Perpetual beta, credentials provider discouraged, recently changed maintainership |
| Redux | Massive overkill for this project size |
| Mongoose / MongoDB | Project specifies SQLite |
| tRPC | Adds complexity for no benefit when you have simple API routes |
| GraphQL | Over-engineered for a product catalog with simple queries |
| Styled Components / Emotion | CSS-in-JS is declining; Tailwind is the standard |
| Express.js | Next.js API routes replace the need for a separate server |

## Installation

```bash
# Scaffold Next.js 16 project
npx create-next-app@latest glamcart --typescript --tailwind --eslint --app --src-dir

# Database (Drizzle + SQLite)
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3

# Auth
npm install bcryptjs jose
npm install -D @types/bcryptjs

# Validation
npm install zod

# Form handling (optional, for complex forms)
npm install react-hook-form @hookform/resolvers

# State management
npm install zustand

# UI components (shadcn/ui -- CLI copies components, not a dependency)
npx shadcn@latest init
npx shadcn@latest add button card input label toast dialog badge separator

# Notifications
npm install sonner

# Dev tooling
npm install -D prettier prettier-plugin-tailwindcss
```

## Project Structure (Recommended)

```
src/
  app/
    (auth)/
      login/page.tsx
      register/page.tsx
    (shop)/
      page.tsx                  # Product listing (home)
      products/[id]/page.tsx    # Product detail
    cart/page.tsx               # Cart view
    checkout/page.tsx           # Mock checkout
    api/
      auth/
        register/route.ts      # POST: create user
        login/route.ts         # POST: authenticate, set cookie
        logout/route.ts        # POST: clear cookie
        me/route.ts            # GET: current user from JWT
      cart/
        route.ts               # GET/POST: cart operations
        [itemId]/route.ts      # DELETE: remove item
      products/
        route.ts               # GET: list/search products
        [id]/route.ts          # GET: single product
    layout.tsx
  components/
    ui/                        # shadcn/ui components
    product-card.tsx
    cart-icon.tsx
    search-bar.tsx
    navbar.tsx
  db/
    index.ts                   # Database connection (better-sqlite3 via Drizzle)
    schema.ts                  # Drizzle schema (users, products, cart_items)
    seed.ts                    # Dummy makeup product data
  lib/
    auth.ts                    # JWT helpers, password hashing
    validators.ts              # Zod schemas
  stores/
    cart-store.ts              # Zustand cart store
  middleware.ts                # JWT validation for protected routes
drizzle.config.ts              # Drizzle Kit configuration
```

## Key Configuration Notes

1. **better-sqlite3 on Windows**: Works out of the box with Node.js 20+. If native build fails, ensure you have the Visual Studio Build Tools installed, or use `--build-from-source` flag.

2. **Drizzle + SQLite schema**: Define tables in `src/db/schema.ts` using `sqliteTable()`. Run `npx drizzle-kit push` during development to sync schema changes directly (no migration files needed in dev).

3. **JWT cookies**: Set `httpOnly: true`, `secure: true` (in production), `sameSite: 'lax'`, and a reasonable expiry (7 days). Use `jose` to sign/verify with a secret from environment variables.

4. **Turbopack**: Next.js 16 uses Turbopack by default for `next dev`. No configuration needed. If you encounter issues with better-sqlite3 native bindings, fall back to Webpack with `next dev --webpack`.

5. **shadcn/ui init**: When running `npx shadcn@latest init`, select: New York style, Tailwind CSS, and your preferred base color. Components are copied to `src/components/ui/`.

## Sources

- [Next.js 16 release and docs](https://nextjs.org/blog) -- HIGH confidence
- [Next.js installation guide](https://nextjs.org/docs/app/getting-started/installation) -- HIGH confidence
- [Drizzle ORM SQLite docs](https://orm.drizzle.team/docs/get-started-sqlite) -- HIGH confidence
- [Drizzle ORM releases](https://orm.drizzle.team/docs/latest-releases) -- HIGH confidence
- [Better Auth docs](https://better-auth.com/docs/installation) -- reviewed but not recommended for this project
- [Auth.js v5 status](https://github.com/nextauthjs/next-auth/discussions/13382) -- reviewed, perpetual beta
- [Tailwind CSS v4 release](https://tailwindcss.com/blog/tailwindcss-v4) -- HIGH confidence
- [shadcn/ui CLI v4 changelog](https://ui.shadcn.com/docs/changelog/2026-03-cli-v4) -- HIGH confidence
- [shadcn/ui Next.js installation](https://ui.shadcn.com/docs/installation/next) -- HIGH confidence
- [Zod + Server Actions pattern](https://nextjs.org/docs/app/guides/forms) -- HIGH confidence
- [Zustand vs Jotai comparison 2025](https://dev.to/hijazi313/state-management-in-2025-when-to-use-context-redux-zustand-or-jotai-2d2k) -- MEDIUM confidence
- [bcrypt vs Argon2 2025 comparison](https://guptadeepak.com/the-complete-guide-to-password-hashing-argon2-vs-bcrypt-vs-scrypt-vs-pbkdf2-2026/) -- MEDIUM confidence
- [Sonner toast library](https://blog.logrocket.com/react-toast-libraries-compared-2025/) -- MEDIUM confidence
- [jose JWT library](https://github.com/panva/jose) -- HIGH confidence
