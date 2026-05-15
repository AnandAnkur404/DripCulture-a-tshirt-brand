# Verdant — Plant E-commerce PRD

## Original Problem Statement
Build a React app, use react router, redux toolkit, and tailwind css. E-commerce app selling plants with home page, product page, and product cart page. Responsive and aesthetic.
Plant categories: Indoor Plants, Outdoor Plants, Flowering Plants, Succulents & Cactus, Air Purifying Plants, Medicinal Plants, Fruit Plants, Low Maintenance Plants.

## User Choices
- Frontend with mock/seed product data
- JWT authentication
- Real Stripe checkout
- Surprise design (delivered: organic/earthy)
- Extra features: wishlist, reviews, search/filters, featured collections

## Architecture
- **Frontend**: React 19, Redux Toolkit (auth/cart/wishlist slices), React Router v7, Tailwind, sonner toasts, lucide-react icons. Fonts: Playfair Display + Manrope.
- **Backend**: FastAPI + MongoDB (motor). JWT auth (bcrypt). Stripe via emergentintegrations. Routes prefixed `/api`.
- **Data**: 30 mock products in `/app/frontend/src/data/products.js` across all 8 categories.

## User Personas
- **Shopper**: Browses, filters, adds to cart/wishlist, checks out via Stripe.
- **Member**: Signs up, leaves reviews, persists wishlist.
- **Admin**: Seeded admin user (admin@verdant.com / admin123).

## Implemented (2026-02-15)
- Home page (hero, trust strip, bento category grid, featured collections, featured products, newsletter)
- Shop page (category param + sidebar filters: search, category, max price, sort)
- Product detail page (gallery, light/water info, qty selector, add to cart, wishlist toggle, reviews)
- Cart page (qty update, remove, totals, Stripe checkout)
- Wishlist page (protected route)
- Login / Register pages
- Checkout success page with polling
- Backend: register, login, me, logout, reviews CRUD (GET, POST), Stripe session create/status, webhook, payment_transactions + orders persistence
- Graceful Stripe status fallback to cached transaction state

## Backlog / Next Tasks
- P1: Admin dashboard for managing products
- P1: Order history page for users (data is already persisted)
- P2: Real product backend with CMS
- P2: Email confirmations (Resend integration)
- P2: Coupons / promo codes
- P2: Plant care guides / blog section
- P2: AI plant doctor (chat) for care advice
