# Village Coffee Shop — Newtown, Ohio

Modern TypeScript + Vite informational website for **Village Coffee Shop** (`7397 Main St, Suite H, Newtown, OH 45244`).

## Stack
- **TypeScript 5 (strict mode)** — Modular interactive architecture under `src/` (`types/`, `data/`, `modules/`, `styles/`)
- **Vite 6** — Fast bundling and production builds to `dist/`
- **Progressive Enhancement** — All menu items, weekly hours, and customer reviews are rendered directly in semantic HTML for instant load and search indexing, then enhanced with TypeScript
- **Vercel Serverless OG Endpoint** — Self-hosted `/og-image.jpg` social sharing card via `api/og.js`

## Scripts
```bash
npm install
npm run dev        # Local development server
npm run typecheck  # Strict TypeScript check (tsc --noEmit)
npm run build      # Typecheck + Vite production build
npm run preview    # Preview production bundle
```

## Deployment (Vercel)
Push to `main` on `Anis1988/villagecoffeenewtown` — Vercel runs `npm run build` and deploys `dist/` alongside `/api/og`.
