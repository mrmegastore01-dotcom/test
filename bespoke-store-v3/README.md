# The Bespoke Editorial — Personalized E-Commerce Store

A production-ready personalized e-commerce frontend built with **Next.js 14 (App Router)**, **React**, and **Tailwind CSS**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📁 Project Structure

```
/app
  /page.tsx                   → Homepage (all sections)
  /product/[slug]/page.tsx    → Product detail page
  /collection/[slug]/page.tsx → Collection page (filters + grid)
  /cart/page.tsx              → Shopping cart
  /checkout/page.tsx          → Checkout (COD + card form)
  /account/page.tsx           → Account (login + tabs)
  /about/page.tsx             → About / Our Story
  /contact/page.tsx           → Contact form
  /faq/page.tsx               → FAQ accordion
  /terms/page.tsx             → Terms of Service
  /privacy-policy/page.tsx    → Privacy Policy
  /shipping-policy/page.tsx   → Shipping Policy
  /refund-policy/page.tsx     → Refund Policy
  /not-found.tsx              → 404 page
  /layout.tsx                 → Root layout

/components
  /layout
    AnnouncementBar.tsx       → Top promo strip (dismissible)
    Header.tsx                → Sticky nav, search, cart icon
    Footer.tsx                → Links, social, policies
    CartDrawer.tsx            → Slide-over cart sidebar
    HeroSection.tsx           → Full-screen product hero
    HowItWorksSection.tsx     → 4-step process
    FeaturedProductsSection.tsx
    NewArrivalsSection.tsx    → Editorial asymmetric grid
    SaleBannerSection.tsx     → Dark sale banner + countdown
    CollectionsSection.tsx    → Tag-based collection tiles
    TestimonialsSection.tsx   → Reviews + trust stats
    InstagramSection.tsx      → Instagram feed grid
    EmailSubscriptionSection.tsx

  /product
    ProductCard.tsx           → Card with quick-add, badges, swatches
    ProductGrid.tsx           → Responsive grid wrapper
    ProductPageClient.tsx     → Full PDP (gallery, options, personalization)
    CollectionFilters.tsx     → Sidebar filters (category, price, personalization)
    CollectionPageClient.tsx  → Collection page logic (filter + sort)

  /ui
    MarqueeBar.tsx            → Animated infinite scroll bar
    SectionHeader.tsx         → Consistent section headers
    StarRating.tsx            → Star display component
    Badge.tsx                 → Product/status badges
    PolicyPage.tsx            → Reusable policy layout

/lib
  mockData.ts                 → All product, collection & testimonial data
  utils.ts                    → formatPrice, cn, renderStars, etc.
  cartContext.tsx             → React Context cart with useReducer
```

---

## 🎨 Design System

Sourced from **"The Bespoke Editorial"** design spec:

| Token | Value | Usage |
|---|---|---|
| `primary` | `#171819` | Text, buttons, headings |
| `secondary` | `#735a3a` | Accents, CTAs, gold warmth |
| `surface` | `#f9f9f9` | Page background |
| `surface-container-lowest` | `#ffffff` | Cards, modals |
| `surface-container-high` | `#e8e8e8` | Sidebars, utility areas |

**Fonts:**
- Headlines: `Noto Serif` (editorial authority)
- Body/UI: `Manrope` (geometric clarity)
- Icons: Google Material Symbols Outlined

**Rules:**
- No divider lines — use tonal shifts instead
- No pure black — always `primary` (`#171819`)
- Glassmorphism for floating panels
- Ambient shadow only (`0 12px 40px rgba(26,28,28,0.04)`)

---

## 🛍️ Features Built

### Homepage
- [x] Dismissible announcement bar
- [x] Glassmorphic sticky header with mobile hamburger
- [x] Full-viewport hero with animated trust badges
- [x] Infinite marquee trust bar
- [x] 4-step "How It Works" section
- [x] Featured products grid
- [x] New arrivals editorial grid (asymmetric)
- [x] Sale banner with countdown + dark bg
- [x] Collections by tag (asymmetric tiles)
- [x] Testimonials with staggered offset
- [x] Instagram feed grid
- [x] Email subscription with submit state

### Collection Page
- [x] Hero banner with collection image
- [x] Sidebar filter panel (category, price, personalization)
- [x] Filter chips / active state display
- [x] Sort dropdown (Featured, Price, Rating, Newest)
- [x] Grid / list view toggle
- [x] Mobile filter drawer

### Product Card
- [x] Image with zoom hover
- [x] Quick Add button (slide up on hover)
- [x] New / Sale / Personalizable badges
- [x] Color swatches
- [x] Star rating

### Cart
- [x] Cart context with `useReducer`
- [x] Cart drawer (slide-over)
- [x] Cart page with quantity controls
- [x] Order summary with free shipping logic

### Checkout
- [x] Multi-section form (shipping, method, payment)
- [x] COD vs credit card tabs
- [x] Order summary sidebar
- [x] Order confirmation state

### Other Pages
- [x] Account (login form + tabbed dashboard)
- [x] About / Our Story
- [x] Contact form
- [x] FAQ accordion
- [x] Terms, Privacy, Shipping, Refund policies
- [x] 404 Not Found

---

## 🔌 Next Steps (Supabase Integration)

1. Replace `lib/mockData.ts` functions with Supabase queries
2. Add auth in `lib/cartContext.tsx` → sync cart to Supabase
3. Implement product image storage via Supabase Storage
4. Add order management in `/app/account`
5. Build personalization engine on product page

---

## 📦 Dependencies

```json
{
  "next": "14.2.5",
  "react": "^18",
  "tailwindcss": "^3.4.1",
  "clsx": "^2.1.1",
  "tailwind-merge": "^2.4.0"
}
```

---

Built to match **The Bespoke Editorial** design system. All mock data is in `lib/mockData.ts` — swap with real API calls when integrating Supabase.
