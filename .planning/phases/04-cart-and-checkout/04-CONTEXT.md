# Phase 4: Cart and Checkout - Context

**Gathered:** 2026-03-10
**Status:** Ready for planning

<domain>
## Phase Boundary

Shopping cart management and mock checkout flow. Users can add products to cart, view cart with quantities and totals, update quantities, remove items, fill a shipping form, and see an order confirmation. No real payment processing.

</domain>

<decisions>
## Implementation Decisions

### Cart Page Layout
- Card grid layout — product cards with image, name, price, quantity controls, and remove button
- Reuse/adapt ProductCard styling for cart item cards with +/- quantity buttons and X remove
- Order summary (subtotal + "Proceed to Checkout" button) below the card grid
- Empty cart state: friendly "Your cart is empty" message with a "Shop Now" link to /products

### Add to Cart Behavior
- Works from both the product listing grid (ProductCard) and the product detail page
- Activate the existing disabled "Add to Cart" button on ProductCard (remove disabled/opacity)
- Detail page quantity selector is honored — adds N items at once
- If product already in cart: increment quantity silently (no duplicate rows)
- Feedback: button text briefly changes to "✓ Added" then reverts to "Add to Cart"

### Quantity Controls
- +/- buttons flanking the quantity number on cart cards
- Minus at quantity 1 disables or removes the item (Claude's discretion)

### Checkout Flow
- Single page form at /checkout — no multi-step wizard
- Shipping form fields match existing schema: Full Name, Address, City, ZIP (4 fields)
- Order summary section on the same page showing cart items and total
- "Place Order" button submits the form

### Order Confirmation
- Confirmation page shows: "Order Confirmed!" message, order number, list of items purchased, total amount, shipping address
- Link to continue shopping (back to /products)
- Cart is cleared from database after order is created

### Claude's Discretion
- Cart card exact layout and spacing
- +/- button styling and behavior at qty boundaries
- "✓ Added" animation/transition timing
- Form validation approach (inline errors vs submit-time)
- Order number format
- Confirmation page layout details

</decisions>

<specifics>
## Specific Ideas

- Keep the card grid consistent with the existing ProductCard pastel pink styling
- Pastel pink theme must carry through cart, checkout, and confirmation pages
- Keep it simple and beginner-friendly — no complex state management

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/ProductCard.tsx`: Card component with pastel pink styling — adapt for cart items with quantity controls
- `src/lib/auth.ts`: `getSession()` helper to get current user for cart operations
- `src/lib/db.ts`: Database singleton for cart queries
- `src/types/product.ts`: CartItem, Order, OrderItem interfaces already defined

### Established Patterns
- Server Components for reads, API routes for mutations (POST/PUT/DELETE)
- Client Components ("use client") for interactive forms (LoginForm, RegisterForm pattern)
- Pastel pink theme: pink-50 backgrounds, rose-300/400 accents, #fdf2f8 base
- Tailwind CSS for all styling

### Integration Points
- ProductCard button: change from disabled to functional Add to Cart (needs "use client" wrapper or separate button component)
- Product detail page: activate existing quantity selector + Add to Cart button
- Nav bar cart link at `/cart` — already exists in layout.tsx
- Middleware already protects /cart and /checkout routes (Phase 3)
- DB schema: cart_items, orders, order_items tables ready with all needed columns

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 04-cart-and-checkout*
*Context gathered: 2026-03-10*
