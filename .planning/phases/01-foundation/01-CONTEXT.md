# Phase 1: Foundation - Context

**Gathered:** 2026-03-10
**Status:** Ready for planning

<domain>
## Phase Boundary

Project scaffold with Next.js, SQLite database with schema for products/users/cart/orders, seed script with 20+ makeup products, and a home page. This phase delivers the infrastructure every subsequent phase builds on.

</domain>

<decisions>
## Implementation Decisions

### Seed Data Content
- 3 categories: Lips (lipstick, gloss, liner), Eyes (shadow, liner, mascara), Face (foundation, concealer, blush, bronzer, primer)
- 20-25 products spread across all three categories
- Fictional brand names (e.g., "GlamGlow", "VelvetLux", "BloomBeauty") — avoids trademark issues
- Mid-range pricing: $15-45 per product
- Each product needs: name, description, price, category, image URL, brand

### Home Page Design
- Hero banner at top with gradient/image background, tagline, and "Shop Now" CTA button
- Featured products grid below hero showing 4-6 highlighted products
- Category cards section with clickable cards for Lips, Eyes, Face — each linking to filtered product views

### Image Approach
- Use placeholder service (placehold.co) for product images with colored rectangles
- Fast setup, no external image dependencies, works consistently

### Claude's Discretion
- Database schema specifics (column types, indexes)
- Project folder structure
- Tailwind/styling configuration
- Seed script implementation approach
- Hero banner gradient/color choices
- Typography and spacing

</decisions>

<specifics>
## Specific Ideas

No specific requirements — open to standard approaches. Keep it clean, simple, and beginner-friendly per PROJECT.md.

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project, no existing code

### Established Patterns
- None — patterns will be established in this phase

### Integration Points
- Database singleton pattern must be set up for all future phases
- Layout/nav structure must accommodate auth UI (Phase 3) and cart icon (Phase 4)

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation*
*Context gathered: 2026-03-10*
