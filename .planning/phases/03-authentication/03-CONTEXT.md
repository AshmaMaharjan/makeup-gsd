# Phase 3: Authentication - Context

**Gathered:** 2026-03-10
**Status:** Ready for planning

<domain>
## Phase Boundary

User registration, login, logout, and session management. Delivers auth infrastructure that Phase 4 (cart/checkout) depends on. Protected routes redirect unauthenticated users to login.

</domain>

<decisions>
## Implementation Decisions

### Login/Register UI
- Separate pages: `/login` and `/register` with links to switch between them
- Centered card form layout on a clean background
- Maintain pastel pink theme (pink-50 backgrounds, rose accents)

### Auth Feedback
- After successful login: redirect to home page
- Error messages shown inline on the form (wrong password, email already exists, etc.)
- Success feedback: brief toast or inline message before redirect

### Protected Pages
- Cart and checkout pages require authentication
- Unauthenticated users redirected to `/login` when accessing cart/checkout
- All other pages (home, products, detail, search) remain public

### Nav Auth State
- When logged out: show "Login" link in nav bar
- When logged in: show profile avatar icon with dropdown menu containing logout option
- Dropdown styled with pastel pink theme

### Claude's Discretion
- Password hashing approach (bcrypt/bcryptjs)
- JWT vs session cookie implementation details
- Form validation specifics
- Error message wording
- Avatar icon design (initials or generic icon)
- Middleware implementation for protected routes

</decisions>

<specifics>
## Specific Ideas

- Keep forms simple and beginner-friendly — email + password only, no complex validation
- Pastel pink theme must be consistent with existing pages

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/lib/db.ts`: Database singleton — users table already in schema
- `src/app/layout.tsx`: Nav bar — add auth state (login link / avatar dropdown)
- `src/components/SearchBar.tsx`: Client component pattern with "use client"

### Established Patterns
- Server Components for reads, API routes for mutations
- Pastel pink theme: pink-50 backgrounds, rose-300/400 accents, #fdf2f8 base
- Tailwind CSS for all styling

### Integration Points
- Nav bar in layout.tsx — add login/avatar dropdown
- Users table already exists in schema.sql (id, email, password_hash, name, created_at)
- Middleware for route protection (cart/checkout)

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-authentication*
*Context gathered: 2026-03-10*
