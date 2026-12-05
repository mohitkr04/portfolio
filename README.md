# Mohit Kumar — Risk & Fraud Analyst Portfolio

Live Site: **https://portfolio.mohitgupta-araria.workers.dev/**  
GitHub Repository: **https://github.com/mohitkr04/portfolio**

A modern, motion-rich, 3D animated personal portfolio built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **Three.js (`@react-three/fiber` + `@react-three/drei`)**, **Framer Motion**, **GSAP + ScrollTrigger**, and **Lenis**.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei` (lazy-loaded with adaptive particle density & `prefers-reduced-motion` support)
- **Motion & Scroll**: Framer Motion, GSAP (`ScrollTrigger`), Lenis smooth scrolling
- **Icons**: `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Editing Content

All portfolio copy, metrics, experience, projects, LinkedIn data-analysis post links, and contact info live in one file:
- `src/data/content.ts`

Check `TODO` comments in `src/data/content.ts` to:
1. Confirm whether to display the ~85% review accuracy improvement metric.
2. Confirm the daily payout validation figure (`~Rs. 1 Cr`).
3. Replace the 4 LinkedIn post URLs with direct post permalinks if desired.
4. Optionally add a Formspree endpoint in `contact.formspreeEndpoint`.

## Deployment (Cloudflare Workers Static Assets / Pages)
Connected directly to `mohitkr04/portfolio` (`main` branch) for automatic redeploys on every push:
- **Live URL**: `https://portfolio.mohitgupta-araria.workers.dev/`
- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`
- **Output directory**: `dist`
- **Node version**: `20` or later
- **SPA fallback**: Configured in `wrangler.jsonc` (`"not_found_handling": "single-page-application"`)
