# Copilot instructions

## Trust this guide

Use this file as the repository map and default validation guide. Follow it without repeating repository searches unless a task needs information not covered here or you find that something is incomplete or incorrect. Keep changes focused and preserve existing conventions.

This repository uses Next.js 16.4.6, whose APIs and conventions may differ from older Next.js knowledge. Before changing application code, read the relevant version-matched guide under `node_modules/next/dist/docs/`. `AGENTS.md` contains Next.js-managed guidance: preserve its managed block and any other existing content.

## Project and architecture

Dictum is a small Next.js App Router starter, not a mature product application. It uses TypeScript, React, and Tailwind CSS and targets Node.js. There are 18 tracked files; the lockfile accounts for most of the repository's size.

- `src/app/page.tsx` — home route (`/`); currently the starter landing page.
- `src/app/layout.tsx` — required root layout, metadata, and Geist fonts via `next/font/google`.
- `src/app/globals.css` — Tailwind CSS v4 import, theme variables, and global styles.
- `public/` — static SVG assets and favicon.
- `next.config.ts` — enables Cache Components and Partial Prefetching; configures Tailwind's Turbopack CSS loader.
- `eslint.config.mjs` — ESLint 9 flat config with Next.js Core Web Vitals and TypeScript presets.
- `tsconfig.json` — strict TypeScript configuration; `@/*` aliases to `src/*`.
- `package.json` / `package-lock.json` — scripts and locked npm dependencies.
- `.devcontainer/devcontainer.json` — Node 22 dev container, port 3000 forwarding, and post-create `npm install`.
- `README.md` — brief setup and project overview. `AGENTS.md` adds the Next.js documentation rule above.

App Router pages and layouts are Server Components by default. Add a `"use client"` boundary only where interactivity, React client hooks, or browser APIs require it. Use the existing path alias and Tailwind v4 setup rather than introducing parallel conventions.

## Setup and validation

Use Node.js 22, matching the dev container. Next.js 16 requires Node.js 20.9 or newer; the commands below were also verified with Node 20.19.0 and npm 10.8.2. No environment variables or secrets are configured for the starter. The root layout loads Geist via `next/font/google`, so builds may need network access to fetch fonts when they are not cached; the build succeeded in the validation environment.

From the repository root, always install from the committed lockfile before validating a fresh checkout:

```bash
npm ci
```

Then run both checks for application changes:

```bash
npm run lint
npm run build
```

`lint` runs ESLint. `build` runs the optimized Next.js production build and TypeScript checks; Next.js 16 does **not** run lint as part of `next build`. There is no `test` script, test suite, or checked-in GitHub Actions/CI workflow, so do not report tests or CI as having run.

To check the app interactively, run `npm run dev` and visit `http://localhost:3000`. For a production smoke check, first complete `npm run build`, then run `npm run start` and visit the same URL. Only one server should use port 3000 at a time; stop the dev server before starting production. Both servers were verified to return the Dictum home page.

## Verified command behavior

- On a clean checkout with no `node_modules`, `npm ci` succeeded from `package-lock.json`; it installed 361 packages and reported zero vulnerabilities. npm emitted a deprecation warning for the locked ESLint 9.39.5 package, but installation succeeded.
- `npm run lint` exited successfully.
- `npm run build` completed compilation, TypeScript validation, and static prerendering successfully.
- `npm run dev` started successfully; `curl http://localhost:3000/` returned the page title `Dictum`.
- After the production build, `npm run start` started successfully and served the same page title.
- No command timed out or required a workaround. No global cache cleanup or special environment setup was needed.

There are no additional repository scripts or documented pre-check-in pipelines. For UI or route changes, the dev-server smoke check is a useful extra validation in addition to lint and build.
