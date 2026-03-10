# Requirements: GlamCart

**Defined:** 2026-03-10
**Core Value:** Users can browse and discover makeup products easily, add them to a cart, and experience a complete (simulated) shopping flow.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Products

- [x] **PROD-01**: User can view a grid listing of all makeup products with image, name, and price
- [x] **PROD-02**: User can view a product detail page with full info (image, name, description, price)
- [x] **PROD-03**: User can search products by name and see matching results

### Authentication

- [x] **AUTH-01**: User can register with email and password
- [x] **AUTH-02**: User can log in and stay logged in across page navigations
- [x] **AUTH-03**: User can log out from any page

### Cart & Checkout

- [x] **CART-01**: User can add a product to the shopping cart
- [x] **CART-02**: User can view cart with all items, quantities, and line totals
- [x] **CART-03**: User can update item quantities in the cart
- [x] **CART-04**: User can remove items from the cart
- [x] **CART-05**: User can proceed through mock checkout with a shipping form
- [x] **CART-06**: User sees an order confirmation page after mock checkout

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Browsing Enhancements

- **BROWSE-01**: User can browse products by category (lips, eyes, face, nails)
- **BROWSE-02**: User can filter products by price range and brand
- **BROWSE-03**: User can sort products (price low-high, name A-Z, newest)
- **BROWSE-04**: User sees color/shade swatches on product cards

### UX Polish

- **UX-01**: User sees toast notifications for cart actions
- **UX-02**: User sees cart item count badge on navigation
- **UX-03**: Responsive/mobile-friendly layout
- **UX-04**: Loading skeletons and error states

### Post-Purchase

- **POST-01**: User can view order history
- **POST-02**: User can save products to a wishlist

## Out of Scope

| Feature | Reason |
|---------|--------|
| Real payment processing | Mock checkout only — avoids PCI compliance |
| OAuth / social login | Simple local auth keeps it beginner-friendly |
| Admin panel / CMS | Products managed via seed script |
| Email notifications | No email service needed |
| AR / virtual try-on | Far beyond project scope |
| Real inventory tracking | All products always "in stock" |
| Multi-currency / i18n | Single currency (USD), English only |
| User reviews and ratings | Requires moderation, out of scope |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| PROD-01 | Phase 2 | Complete |
| PROD-02 | Phase 2 | Complete |
| PROD-03 | Phase 2 | Complete |
| AUTH-01 | Phase 3 | Complete |
| AUTH-02 | Phase 3 | Complete |
| AUTH-03 | Phase 3 | Complete |
| CART-01 | Phase 4 | Complete |
| CART-02 | Phase 4 | Complete |
| CART-03 | Phase 4 | Complete |
| CART-04 | Phase 4 | Complete |
| CART-05 | Phase 4 | Complete |
| CART-06 | Phase 4 | Complete |

**Coverage:**
- v1 requirements: 12 total
- Mapped to phases: 12
- Unmapped: 0

---
*Requirements defined: 2026-03-10*
*Last updated: 2026-03-10 after roadmap creation*
