# John Jackson Realty — Premium Demo Site

A polished, Vercel-ready real estate website demo for **John Jackson Realty**, serving El Dorado Hills, Folsom, and greater Sacramento, California.

Built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Highlights

- Cinematic luxury homepage with strong personal branding
- Interactive property search (filters, grid/map views, detail pages)
- Community guides for El Dorado Hills, Folsom, and Sacramento
- Bay Area → Sacramento relocation hub
- Buyer & seller resource pages
- Interactive mortgage calculator
- YouTube showcase, sample testimonials, and journal/blog
- Home valuation, viewing request, contact, and newsletter lead forms
- Lightweight in-memory lead management dashboard
- IDX-ready listing architecture with clearly labeled **demo data only**

## Important demo disclaimers

- Listings are sample inventory — **not** a live MLS/IDX feed
- Testimonials are **sample personas**, not real client reviews
- Credentials/production stats are intentionally omitted
- Lead storage is in-memory for demo walkthroughs

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development (Turbopack)
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint

## Deploy on Vercel

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy with default Next.js settings

No environment variables are required for the demo.

## IDX-ready structure

See `src/lib/idx/` for the listing schema, filter engine, and client abstraction. Swap `getListings` in `src/lib/idx/client.ts` for a live provider when ready — keep the UI contracts the same.
