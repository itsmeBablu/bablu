# Bablu Reddy — portfolio

A Vite, React, TypeScript, Tailwind CSS and GSAP portfolio for full-stack development, apps, BIM and 3D work.

## Develop

```sh
npm ci
npm run dev
```

Run `npm run build` for a production build and `npm run lint` for static checks. Node 20 or newer is recommended. If the default npm cache is unavailable, use `npm ci --cache /tmp/bablu-npm-cache`.

## Add a project

Add an object to `src/data/projects.ts`, including a unique slug, category, stack, links, cover and case-study sections. Add real media to `src/assets`; do not present representative images as project screenshots. See `ASSETS_NEEDED.md` for missing media.

## Deploy

Import the repository into Vercel. The Vite build produces `dist`, and `vercel.json` directs application routes to the SPA entry point. No application secrets are required.
