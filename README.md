# arhumjb.com

Source for my personal site: a single-page resume built with Vite, React, TypeScript and GSAP.
Scrolling the hero drives an F1 car across the finish line in front of an alpine range.

## Develop

```bash
npm install
npm run dev
```

## Edit the content

Everything written on the page is in `src/data/content.ts`.
The hero animation is in `src/components/Hero.tsx` and the artwork is in `src/components/Scene.tsx`.

## Deploy

Hosted on Cloudflare (Workers static assets). `npm run build` produces `dist/`, which `wrangler.jsonc` serves.
