# Akinkem

A premium car-dealership marketplace built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Zustand**, and **lucide-react**.

> Nigeria's most-trusted marketplace for buying, selling, and financing premium and everyday vehicles. Every car inspected. Every seller verified.

## Stack

- **Next.js 14.2** with the App Router
- **React 18.3**
- **TypeScript 5.5** (strict)
- **Tailwind CSS 3.4** with custom theme (brand purple `#5328D3` + ink neutrals)
- **Zustand 4.5** for state (saved cars, compare, currency, dark mode) — persisted to `localStorage`
- **lucide-react** for icons
- **framer-motion** available for animation (currently CSS-driven; included for future use)
- **Inter** (sans) + **Instrument Serif** (display italic) via `next/font/google`

## Features

### Pages
- **/** — landing page with hero search, popular makes, featured inventory, "Why us", testimonials, FAQ, newsletter
- **/inventory** — full filter rail (brand, body, condition, fuel, transmission, year, price slider, mileage), sort, grid/list toggle, brand pills, pagination, compare bar
- **/car/[id]** — vehicle details with image gallery, tabbed overview/specs/features/inspection report, sticky pricing rail, loan calculator (live), test-drive modal, share modal, similar cars. Statically generated for every car.
- **/sell** — multi-step valuation wizard (live price formula), seller stories, "vs. selling alone vs. roadside dealer" comparison, seller FAQ
- **/about** — story, principles, timeline, leadership, 11-hub locator across 6 cities
- **/saved** — your shortlisted cars (persisted)

### Cross-cutting
- Dark mode (toggle in header)
- Currency toggle (₦ NGN ↔ $ USD)
- Saved-cars counter badge in header
- Compare-cars side-by-side modal (up to 4 cars)
- Responsive mobile-first layout with hamburger drawer
- All state persisted to `localStorage` via Zustand `persist`
- SEO metadata + per-car static generation (`generateStaticParams` + `generateMetadata`)

## Setup

```bash
# 1. Install dependencies (pnpm recommended, npm/yarn also work)
pnpm install

# 2. Run the dev server
pnpm dev

# 3. Open http://localhost:3000
```

### Build for production

```bash
pnpm build
pnpm start
```

## Project structure

```
.
├── app/
│   ├── layout.tsx              # Root layout (fonts, theme bootstrap, header/footer)
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Tailwind directives + custom utilities
│   ├── not-found.tsx           # 404
│   ├── inventory/page.tsx      # Browse + filters
│   ├── car/[id]/
│   │   ├── page.tsx            # Server component (SSG + metadata)
│   │   └── CarDetailClient.tsx # Client interactivity (gallery, modals, tabs)
│   ├── about/page.tsx          # About Us
│   ├── sell/page.tsx           # Sell flow (server) + wizard component
│   └── saved/page.tsx          # Saved/favourites
│
├── components/
│   ├── Header.tsx              # Sticky header with nav + currency + dark + saved badge
│   ├── Footer.tsx              # Footer w/ socials
│   ├── Logo.tsx                # Akinkem mark + wordmark
│   ├── CarCard.tsx             # Grid + list listing cards
│   ├── ImageWithFallback.tsx   # next/image w/ shimmer + placeholder
│   ├── CompareBar.tsx          # Floating compare bar + side-by-side modal
│   ├── LoanCalculator.tsx      # Interactive loan estimator
│   ├── SellWizard.tsx          # Multi-step valuation form
│   ├── SellFAQ.tsx             # Sell-page FAQ accordion
│   └── ThemeBootstrap.tsx      # Applies dark-mode class from Zustand on mount
│
├── lib/
│   ├── data.ts                 # Inventory, brands, testimonials, FAQs
│   ├── store.ts                # Zustand store (saved, compare, currency, dark) w/ persist
│   ├── types.ts                # Car, Brand, etc.
│   └── format.ts               # Currency + number formatters; Unsplash URL helper
│
├── public/
│   └── favicon.svg             # Brand mark favicon
│
├── tailwind.config.ts          # Custom theme tokens
├── next.config.mjs             # Image remotePatterns for Unsplash
├── tsconfig.json               # Strict TypeScript
└── package.json
```

## Branding

| Token              | Value       |
|--------------------|-------------|
| Brand primary      | `#5328D3`   |
| Brand 300 (light)  | `#b399f1`   |
| Brand 600 (deep)   | `#4720b0`   |
| Ink (body text)    | `#0a0a0a`   |
| Ink 50 (page bg)   | `#fafafa`   |
| Dark page bg       | `#0a0a0a`   |

Logo: an "A" mark with the wordmark **Akinkem** + tracking-spaced **A U T O S** subtitle. SVG inline in `components/Logo.tsx` and `public/favicon.svg`.

## Replacing the inventory

`lib/data.ts` is the single source of truth for inventory, brands, and FAQs. Swap it for a real API/database fetch — the rest of the app reads `Car[]` and `Brand[]` so the types will guide the migration.

## Notes

- **State is client-side only.** Saved/compare/currency/dark are local to each browser via Zustand `persist`. For a real product you'd wire these to an authenticated user record.
- **Vehicle images** point at Unsplash for the prototype. Replace with your CDN URLs and remove `images.unsplash.com` from `next.config.mjs > images.remotePatterns`.
- **No backend** is included — forms (test-drive booking, sell-wizard, newsletter) only simulate submission. Wire to your API of choice.
- **Ant Design** was in the original brief but was swapped for hand-rolled components matching the Akinkem visual system. If you need it, install `antd` and replace forms/modals as needed — the page logic is decoupled.

---

© 2026 Akinkem
# akinkem
