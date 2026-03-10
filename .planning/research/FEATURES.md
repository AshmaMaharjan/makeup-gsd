# Feature Landscape

**Domain:** Makeup product e-commerce (beginner project, mock checkout)
**Researched:** 2026-03-10

## Table Stakes

Features users expect from any product browsing/shopping site. Missing these and the site feels broken or amateur.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Product listing page with grid layout | Users expect to visually browse products; makeup is visual-first | Low | Card grid with product image, name, price. Pagination or "load more" optional at small catalog size |
| Product detail page | Users need full info before adding to cart | Low | Image, name, description, price, shade/variant info, "Add to Cart" button |
| Product search by name | Explicitly in project requirements; users expect to find things fast | Low | Simple text search against product names; debounced input |
| Shopping cart (add, view, remove, update quantity) | Core e-commerce mechanic; explicitly required | Medium | Persistent cart tied to user session; quantity adjustments with +/- buttons; line item totals and cart total |
| User registration and login | Required for cart persistence and checkout | Medium | Email + password with bcrypt hashing; session management via cookies/JWT |
| Logout | Completes the auth flow | Low | Clear session/token, redirect to home |
| Mock checkout with confirmation | Completes the shopping flow; explicitly required | Medium | Form collecting shipping info (no real validation needed); confirmation page showing order summary |
| Responsive/mobile-friendly layout | Over 70% of beauty e-commerce traffic is mobile; users will leave if it looks broken on phones | Medium | CSS-first responsive design; no separate mobile app needed |
| Product images | Makeup is an intensely visual category; no image = no trust | Low | Each product needs at least one image; use high-quality stock/placeholder images in seed data |
| Clear pricing display | Users need to see price at every touchpoint: listing, detail, cart | Low | Price on product cards, detail page, and cart line items |
| Navigation / category structure | Users expect to browse by category (lips, eyes, face, etc.) | Low | Top nav or sidebar with makeup categories; category pages filter products |
| Loading and error states | Empty pages and silent failures make a site feel broken | Low | Loading spinners/skeletons; error messages for failed API calls; empty state for search with no results |

## Differentiators

Features that elevate GlamCart beyond a generic product list. Not expected in a beginner project, but add real polish and learning value.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Color/shade swatches on product cards | Makeup shoppers care deeply about color; swatches let users see shade options without clicking into each product | Medium | Small colored circles on product cards representing available shades; clicking a swatch updates the product image if variants exist |
| Filter by category, price range, brand | Lets users narrow down products efficiently; standard on real beauty sites | Medium | Sidebar or top-bar filters with checkboxes for category, price range slider, brand dropdown |
| Product image hover/zoom | Gives users a closer look at color and texture, critical for cosmetics | Low | CSS-only zoom on hover or lightbox on click |
| "Shade finder" or skin tone grouping | Beauty-specific feature that adds domain authenticity | Medium | Group shades by undertone (warm/cool/neutral) or skin tone (light/medium/dark); filterable |
| Cart item count badge on nav | Visual feedback that items are in cart; standard UX pattern | Low | Small counter badge on cart icon in header; updates on add/remove |
| Order history page | Lets logged-in users see past mock orders | Medium | Stores completed mock orders in SQLite; simple list view with order date and items |
| Toast notifications for cart actions | Immediate feedback when adding/removing items feels polished | Low | "Added to cart" toast appears briefly on add action |
| Product "badges" (New, Bestseller, Sale) | Visual merchandising that makes the catalog feel curated | Low | Tag/badge on product cards based on seed data flags |
| Ingredient list on product detail page | Beauty shoppers increasingly care about ingredients; builds trust | Low | Text list on detail page from seed data; no complex analysis needed |
| Wishlist / "Save for later" | Common on beauty sites; lets users bookmark products without committing to cart | Medium | Separate saved-items list per user; move between wishlist and cart |
| Sort options (price low-high, name A-Z, newest) | Standard catalog UX that helps users find what they want | Low | Dropdown on listing page that re-orders products |
| Animated page transitions | Makes the SPA feel smooth and premium | Low | Next.js page transitions or CSS transitions between routes |

## Anti-Features

Features to deliberately NOT build. These add complexity without value for this project's scope.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Real payment processing (Stripe, PayPal) | Massive complexity, PCI compliance concerns, out of scope | Mock checkout form that simulates the flow; confirmation page with fake order number |
| AR/Virtual try-on | Requires camera APIs, face detection libraries, complex 3D rendering; far beyond beginner scope | Use good product photography and color swatches to show shades |
| Admin panel / CMS for products | Adds a second app surface (admin UI, auth roles, CRUD forms); out of scope | Seed database with a script; edit seed data file to change products |
| Real inventory tracking | Requires stock management, concurrency handling, out-of-stock logic | All products are always "in stock" in the mock catalog |
| OAuth / social login (Google, Facebook) | Adds third-party API complexity, callback handling, token management | Simple email + password auth with bcrypt |
| Email notifications (order confirmation, welcome) | Requires email service integration (SendGrid, etc.) | Show confirmation on-screen only |
| User reviews and ratings | Requires moderation, spam prevention, another data model | Optionally seed fake reviews as static data if desired |
| Multi-currency / internationalization | Adds translation files, locale detection, currency conversion | Single currency (USD), English only |
| Recommendation engine / "You might also like" | Real recommendations need ML or collaborative filtering | If desired, show random products from same category as simple "Related Products" section |
| Voice search or chatbot | Adds AI/NLP complexity far beyond project scope | Standard text search is sufficient |
| Subscription / auto-replenishment | Requires recurring billing logic, scheduling, notifications | One-time mock purchases only |
| Real-time inventory / WebSocket updates | Adds infrastructure complexity with no value for static catalog | Standard request-response pattern |

## Feature Dependencies

```
User Registration --> Login --> Session Management
                                      |
                                      v
Product Listing --> Product Detail --> Add to Cart --> View Cart --> Mock Checkout --> Confirmation
                                           |
                                           v
                                    Cart Persistence (requires session)

Category Navigation --> Product Listing (filtered)
Search --> Product Listing (filtered)

Login --> Order History (requires completed orders)
Login --> Wishlist
```

Key dependency chain: Auth must work before cart persistence. Cart must work before checkout. Product listing must work before detail pages make sense.

## MVP Recommendation

Prioritize these features for the initial working version:

1. **Product listing page with grid layout** - The core experience; show all products
2. **Product detail page** - Full product info with "Add to Cart"
3. **Category navigation** - Browse by makeup type (lips, eyes, face, etc.)
4. **Product search** - Find products by name
5. **User registration + login + logout** - Auth flow for cart persistence
6. **Shopping cart (add, view, remove, update quantity)** - Core commerce mechanic
7. **Mock checkout with confirmation** - Completes the shopping loop
8. **Responsive layout** - Must work on mobile from the start

Defer to post-MVP:
- **Color swatches**: Nice polish but requires variant data modeling; add after core works
- **Filtering and sorting**: Valuable but the catalog is small (seeded data); add when core flow is solid
- **Wishlist**: Separate feature that doesn't block the main shopping flow
- **Order history**: Requires completed orders to exist first; build after checkout works
- **Toast notifications**: Polish layer; add after core interactions work

## Sources

- [Baymard Institute - Health & Beauty UX Research](https://baymard.com/research/health-and-beauty)
- [1Center - Top 10 Features Every Beauty eCommerce Store Needs](https://www.1center.co/top-10-features-every-beauty-ecommerce-store-needs-in-2025/)
- [Shopify - Best Beauty Ecommerce Sites](https://www.shopify.com/enterprise/blog/best-beauty-ecommerce-sites)
- [FireBear - Beauty Ecommerce Trends](https://firebearstudio.com/blog/beauty-ecommerce-trends.html)
- [nopCommerce - Best Beauty eCommerce Websites](https://www.nopcommerce.com/en/blog/12-best-beauty-ecommerce-websites-inspiring-examples-tips)
- [Swanky Agency - UX Strategies for Skincare Ecommerce](https://swankyagency.com/ux-strategies-skincare-ecommerce-website/)
- [Searchanise - Color Swatches UX](https://searchanise.io/blog/color-swatches/)
- [Elastic Path - eCommerce Shopping Cart Examples](https://www.elasticpath.com/blog/ecommerce-shopping-cart-design-examples)
- [Medusa - Ecommerce Cart Functionality](https://medusajs.com/blog/ecommerce-cart-functionality/)
