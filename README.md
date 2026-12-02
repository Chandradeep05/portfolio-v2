# Chandradeep Saxena — Portfolio

Personal engineering portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP / ScrollTrigger, and Lenis.

## Featured Case Studies

- **ARTH** (`/arth`) — Cross-market US & Indian financial intelligence platform combining multi-provider routing, Redis Lua quotas, walk-forward XGBoost forecasting with SHAP attributions, and memory-bounded RAG.
- **ASTRA-OS** (`/astra-os`) — Local-first AI runtime built around intent routing, bounded OTPAR execution, RestrictedPython sandboxing, and human-in-the-loop approval gates.
- **Instant Mechanic LiveOps** (`/instant-mechanic`) — Real-time roadside dispatch cockpit built with Django REST Framework, Channels ASGI WebSockets, PostgreSQL constraints, and React/TypeScript.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification & Production Build

```bash
npm run check:projects
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Optional Environment Variables (Vercel)

- `NEXT_PUBLIC_SITE_URL` — Optional custom canonical origin (for example, `https://yourdomain.com`). If omitted on Vercel, `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` is used automatically for `metadataBase`, `sitemap.xml`, and `robots.txt`.

No private keys or runtime backend secrets are required for deployment.
