# Bablu Reddy — portfolio

A responsive portfolio built with Vite, React, strict TypeScript, Tailwind CSS and GSAP. It showcases full-stack and app development, BIM and 3D work.

## Develop

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run lint
```

If your npm cache is unavailable, use `npm ci --cache /tmp/bablu-npm-cache`.

## Add a project

Add a typed object to `src/data/projects.ts` with a unique slug, category, stack, links, cover and case-study sections. Add real media to `src/assets`; representative images are labeled. See `ASSETS_NEEDED.md` for missing media.

## Deploy

Import the repository into Vercel, set the framework to Vite, the build command to `npm run build`, and the output directory to `dist`. `vercel.json` directs application routes to the SPA entry point. No application secrets are required.
