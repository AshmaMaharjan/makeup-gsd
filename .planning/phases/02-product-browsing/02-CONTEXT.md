# Phase 2: Product Browsing - Context

**Gathered:** 2026-03-10
**Status:** Ready for planning

<domain>
## Phase Boundary

Product listing page showing all makeup products in a grid, individual product detail pages with full info, and search functionality to find products by name. This phase delivers the core browsing experience.

</domain>

<decisions>
## Implementation Decisions

### Product Listing Layout
- 4 product cards per row on desktop (responsive: fewer on mobile)
- Each card shows: image, product name, brand name, price, and an Add to Cart button
- Reuse/extend existing ProductCard component from Phase 1
- Note: Add to Cart button will be non-functional until Phase 4 (cart) — render as placeholder/disabled

### Product Detail Page
- Stacked layout: large image on top, info below (mobile-first approach)
- Shows: image, product name, brand name, price, full description
- Prominent Add to Cart button with quantity selector (non-functional until Phase 4)
- URL structure: `/products/[slug]` with SEO-friendly slugs (e.g., `/products/velvet-matte-lipstick`)

### Search Behavior
- Search bar in the navigation bar — always visible, search from any page
- Instant filtering: results update as user types, no submit button needed
- Debounced input to avoid excessive queries
- Friendly empty state when no results: "No products found for [query]" with link to browse all products

### Page Navigation
- Nav bar links: Home, Products/Shop, Cart (cart link placeholder until Phase 4)
- Products page at `/products` showing full grid
- Back navigation from detail page to listing

### Claude's Discretion
- Responsive breakpoints for grid columns
- Debounce timing for search
- Slug generation approach (from product name)
- Card hover effects and transitions
- Detail page spacing and typography

</decisions>

<specifics>
## Specific Ideas

- Maintain pastel pink color theme established in Phase 1
- Keep it clean, simple, beginner-friendly
- Add to Cart buttons should be visually present but can be non-functional stubs until Phase 4

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/ProductCard.tsx`: Existing card component with pastel pink styling — extend with brand name and Add to Cart button
- `src/components/HeroBanner.tsx`: Hero banner pattern for reference
- `src/components/CategoryCard.tsx`: Category card pattern
- `src/lib/db.ts`: Database singleton with direct import pattern
- `src/types/product.ts`: TypeScript product interfaces

### Established Patterns
- Server Components query SQLite directly via `db.ts` import (no API routes for reads)
- Pastel pink theme: pink-50 backgrounds, rose-300/400 accents, #fdf2f8 base
- Tailwind CSS for all styling

### Integration Points
- Nav bar in `src/app/layout.tsx` — add search bar and Products/Cart links
- Product grid queries same `products` table used by home page featured grid
- Slug field needs to exist in products table (may need schema update or computed from name)

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 02-product-browsing*
*Context gathered: 2026-03-10*
