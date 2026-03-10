# Phase 3: Authentication - Research

**Researched:** 2026-03-10
**Domain:** Next.js 15 authentication with better-sqlite3
**Confidence:** HIGH

## Summary

This phase implements user registration, login, logout, and session management for GlamCart, a Next.js 15 app using better-sqlite3. The users table already exists in the schema (id, email, passwordHash, name, createdAt). The project has no API routes yet -- all data access is via Server Components querying SQLite directly.

The recommended approach is JWT-based session tokens stored in HTTP-only cookies, using `bcryptjs` for password hashing and the built-in `jose` library for JWT signing/verification. Next.js middleware handles route protection for /cart and /checkout. This keeps dependencies minimal and aligns with the project's beginner-friendly, no-external-services philosophy.

**Primary recommendation:** Use bcryptjs + jose (JWT) + HTTP-only cookies. No external auth services. API routes for login/register/logout mutations, middleware for route protection.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Separate pages: `/login` and `/register` with links to switch between them
- Centered card form layout on a clean background
- Maintain pastel pink theme (pink-50 backgrounds, rose accents)
- After successful login: redirect to home page
- Error messages shown inline on the form
- Success feedback: brief toast or inline message before redirect
- Cart and checkout pages require authentication
- Unauthenticated users redirected to `/login` when accessing cart/checkout
- All other pages (home, products, detail, search) remain public
- When logged out: show "Login" link in nav bar
- When logged in: show profile avatar icon with dropdown menu containing logout option
- Dropdown styled with pastel pink theme
- Keep forms simple and beginner-friendly -- email + password only, no complex validation

### Claude's Discretion
- Password hashing approach (bcrypt/bcryptjs)
- JWT vs session cookie implementation details
- Form validation specifics
- Error message wording
- Avatar icon design (initials or generic icon)
- Middleware implementation for protected routes

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| AUTH-01 | User can register with email and password | bcryptjs hashing, API route POST /api/auth/register, users table already in schema |
| AUTH-02 | User can log in and stay logged in across page navigations | JWT in HTTP-only cookie, jose library for signing/verification, middleware reads cookie |
| AUTH-03 | User can log out from any page | API route POST /api/auth/logout clears cookie, avatar dropdown in nav layout |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| bcryptjs | ^2.4.3 | Password hashing | Pure JS, no native compilation (avoids better-sqlite3-style build issues on Windows), compatible with bcrypt hashes |
| jose | ^5.x | JWT sign/verify | Zero-dependency, works in Edge runtime, built for modern JS, no native modules |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| (built-in) next/headers | - | Read/set cookies | Cookie management in Server Components and API routes |
| (built-in) next/navigation | - | Redirect, useRouter | Client-side redirects after login/logout |
| (built-in) NextResponse | - | Middleware responses | Route protection redirects |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| bcryptjs | bcrypt (native) | bcrypt requires native compilation -- risky on Windows given project history |
| jose | jsonwebtoken | jsonwebtoken doesn't work in Edge runtime (middleware); jose does |
| Custom JWT auth | NextAuth.js | NextAuth is overkill for email/password only with SQLite; adds massive complexity |

**Installation:**
```bash
npm install bcryptjs jose && npm install -D @types/bcryptjs
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── app/
│   ├── api/auth/
│   │   ├── register/route.ts    # POST: create user
│   │   ├── login/route.ts       # POST: verify credentials, set cookie
│   │   └── logout/route.ts      # POST: clear cookie
│   ├── login/page.tsx           # Login form page
│   ├── register/page.tsx        # Register form page
│   └── layout.tsx               # Updated: auth state in nav
├── components/
│   ├── LoginForm.tsx            # "use client" - form with state
│   ├── RegisterForm.tsx         # "use client" - form with state
│   └── UserMenu.tsx             # "use client" - avatar dropdown
├── lib/
│   ├── auth.ts                  # JWT helpers: signToken, verifyToken, getSession
│   └── db.ts                    # Existing - no changes needed
└── middleware.ts                # Route protection for /cart, /checkout
```

### Pattern 1: API Routes for Auth Mutations
**What:** Use Next.js Route Handlers (app/api/) for login, register, logout
**When to use:** All auth mutations (creating users, verifying passwords, managing cookies)
**Example:**
```typescript
// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { signToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = await signToken({ userId: user.id, email: user.email, name: user.name });
  const response = NextResponse.json({ success: true });
  response.cookies.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
  return response;
}
```

### Pattern 2: JWT Helper Module
**What:** Centralized token signing and verification
**Example:**
```typescript
// src/lib/auth.ts
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "glamcart-dev-secret-change-in-production"
);

export async function signToken(payload: { userId: number; email: string; name: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { userId: number; email: string; name: string };
  } catch {
    return null;
  }
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  return verifyToken(token);
}
```

### Pattern 3: Middleware for Route Protection
**What:** Next.js middleware.ts at src root to protect /cart and /checkout
**Example:**
```typescript
// src/middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "glamcart-dev-secret-change-in-production"
);

const protectedPaths = ["/cart", "/checkout"];

export async function middleware(request: NextRequest) {
  const isProtected = protectedPaths.some(p => request.nextUrl.pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  const token = request.cookies.get("session")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  try {
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/cart/:path*", "/checkout/:path*"],
};
```

### Pattern 4: Nav Auth State
**What:** Layout reads session, conditionally shows Login link or avatar dropdown
**Key detail:** `layout.tsx` is a Server Component. Call `getSession()` there, pass user data to a client `<UserMenu>` component for the dropdown interactivity.

### Anti-Patterns to Avoid
- **Storing passwords in plain text:** Always hash with bcryptjs (salt rounds 10)
- **JWT in localStorage:** Use HTTP-only cookies only -- prevents XSS token theft
- **Importing `db` in middleware:** Middleware runs in Edge-like runtime. Only use `jose` there, not `better-sqlite3`
- **Using `jsonwebtoken` in middleware:** It relies on Node.js crypto, doesn't work in Edge runtime

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Password hashing | Custom hash function | bcryptjs | Timing attacks, salt management, proven security |
| JWT tokens | Custom token format | jose library | Token expiry, signature verification, algorithm support |
| Cookie security | Manual Set-Cookie headers | NextResponse.cookies.set() | httpOnly, secure, sameSite flags handled correctly |

**Key insight:** Auth is a security-critical domain. Even "simple" auth has edge cases (timing attacks, token expiry, cookie flags) that libraries handle correctly.

## Common Pitfalls

### Pitfall 1: Middleware Cannot Use better-sqlite3
**What goes wrong:** Importing `db.ts` in middleware crashes -- better-sqlite3 is a native module
**Why it happens:** Next.js middleware runs in a restricted runtime (Edge-like), native modules are not available
**How to avoid:** Middleware only verifies the JWT using `jose`. All database queries happen in API routes and Server Components
**Warning signs:** Build errors mentioning "Dynamic Code Evaluation" or native module failures

### Pitfall 2: cookies() Is Async in Next.js 15
**What goes wrong:** Calling `cookies()` without `await` returns a Promise, not the cookie store
**Why it happens:** Next.js 15 made `cookies()` and `headers()` async (breaking change from 14)
**How to avoid:** Always `const cookieStore = await cookies(); cookieStore.get("session")`
**Warning signs:** Getting `undefined` when reading cookies in Server Components

### Pitfall 3: Layout Caching Hides Auth State Changes
**What goes wrong:** Nav shows stale login/logout state after auth action
**Why it happens:** Next.js caches layouts aggressively
**How to avoid:** Use `router.refresh()` after login/logout API calls to revalidate the layout. Or use `revalidatePath("/")` in API routes.
**Warning signs:** User logs in but nav still shows "Login" link

### Pitfall 4: Form Submission Without Client Component
**What goes wrong:** Using Server Actions for auth forms can cause confusion with redirects and error handling
**Why it happens:** Server Actions are newer and have different error-handling patterns
**How to avoid:** Use "use client" form components that `fetch()` the API routes. Simpler mental model, clearer error handling with try/catch
**Warning signs:** Complex error propagation between server and client

## Code Examples

### Registration API Route
```typescript
// src/app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { signToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { email, password, name } = await request.json();

  // Basic validation
  if (!email || !password || !name) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  // Check existing user
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }

  // Hash and insert
  const passwordHash = bcrypt.hashSync(password, 10);
  const result = db.prepare(
    "INSERT INTO users (email, passwordHash, name) VALUES (?, ?, ?)"
  ).run(email, passwordHash, name);

  // Auto-login after registration
  const token = await signToken({ userId: result.lastInsertRowid as number, email, name });
  const response = NextResponse.json({ success: true });
  response.cookies.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  return response;
}
```

### Client Login Form Pattern
```typescript
// src/components/LoginForm.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Login failed");
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh(); // Revalidate layout to update nav
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      {/* email, password inputs, submit button */}
    </form>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `cookies()` sync | `cookies()` async | Next.js 15 | Must await cookies() calls |
| jsonwebtoken everywhere | jose for Edge-compatible JWT | Next.js middleware adoption | jose works in middleware, jsonwebtoken does not |
| next-auth for everything | Custom JWT for simple cases | Ongoing | NextAuth adds complexity unnecessary for email/password only |

## Open Questions

1. **JWT Secret in Production**
   - What we know: A hardcoded dev secret works for development
   - What's unclear: No .env setup exists yet
   - Recommendation: Use hardcoded dev fallback, document that production needs JWT_SECRET env var

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None detected -- no test framework installed |
| Config file | none -- see Wave 0 |
| Quick run command | N/A |
| Full suite command | N/A |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| AUTH-01 | User can register with email/password | manual-only | Manual: visit /register, fill form, submit | N/A |
| AUTH-02 | User stays logged in across navigations | manual-only | Manual: login, navigate pages, verify nav state | N/A |
| AUTH-03 | User can log out from any page | manual-only | Manual: click avatar dropdown, logout, verify nav | N/A |

**Justification for manual-only:** No test framework is installed. Installing one (jest/vitest) and configuring it for Next.js 15 with better-sqlite3 native modules would be a significant effort outside this phase's scope. Auth behavior is best verified via browser interaction.

### Sampling Rate
- **Per task commit:** Manual browser verification
- **Per wave merge:** Full manual walkthrough of register -> login -> navigate -> logout flow
- **Phase gate:** All three auth flows verified manually before `/gsd:verify-work`

### Wave 0 Gaps
- No test framework installed -- adding one is out of scope for this phase
- Manual verification checklist serves as validation

## Sources

### Primary (HIGH confidence)
- Next.js 15 project source code -- examined package.json (Next 15.5.12, React 19.1.0), schema.sql, layout.tsx, db.ts
- jose library -- well-established JWT library for Edge-compatible environments
- bcryptjs -- pure JS bcrypt implementation, widely used

### Secondary (MEDIUM confidence)
- Next.js 15 async cookies/headers change -- widely documented breaking change
- Middleware Edge runtime limitations -- documented in Next.js middleware docs

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- bcryptjs and jose are the standard choices for this exact scenario (Next.js + no native deps + Edge middleware)
- Architecture: HIGH -- patterns follow established Next.js App Router conventions observed in project
- Pitfalls: HIGH -- middleware/Edge runtime limitation is well-documented; async cookies is a known Next.js 15 change

**Research date:** 2026-03-10
**Valid until:** 2026-04-10 (stable stack, unlikely to change)
