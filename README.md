# Village Coffee Shop — Newtown, Ohio

Modern **Vite + TypeScript** informational showcase website for **Village Coffee Shop** (`7397 Main St, Suite H, Newtown, OH 45244`).

## Stack & Architecture
- **Vite 6 + Strict TypeScript 5 (`tsc --noEmit`)** — Modular, strictly typed client code in `src/`:
  - `src/types/shop.ts` — Domain types for weekly schedules, dietary filters, and pairing logic.
  - `src/data/shopData.ts` — Verified Newtown hours, address constants, and Drink & Bite Finder recommendation rules.
  - `src/modules/hours.ts` — Eastern Time (`America/New_York`) live open/closed & closing-soon telemetry overlaid on static HTML weekly hours.
  - `src/modules/menu.ts` — Sliding-underline tabs, keyboard navigation, dietary filtering, live search with count/clear, and Web Animations API smooth `<details>` accordions.
  - `src/modules/finder.ts` — Interactive Drink & Bite pairing recommender.
  - `src/modules/motion.ts` — Scroll-progress hairline, scroll-spy nav highlighting, subtle hero depth drift, staggered scroll reveals, ambient cursor glow, smooth mobile drawer, and sticky mobile quick-action dock.
  - `src/styles/main.css` — Fluid `clamp()` typography, dark/light themes, mobile-first responsiveness, and `prefers-reduced-motion` support.
- **SEO-First Static HTML** — All 19 menu items and weekly hours live directly in `index.html` so search engines and non-JS clients see everything immediately.
- **Self-Hosted Social Preview** — `api/og.js` serves `/og-image.jpg` (`800×420` JPEG) via `vercel.json` rewrites.

## Local Development
```bash
npm install
npm run dev
```

## Build & Deployment (Vercel)
```bash
npm run build
```
`vercel.json` automatically runs `npm run build` (`tsc --noEmit && vite build`) and deploys `dist/` alongside the `/api/og` serverless function.
