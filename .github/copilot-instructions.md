# Copilot instructions

## Trust this guide

Use this file as the repository map and default validation guide. Follow it without repeating repository searches unless a task needs information not covered here or you find that something is incomplete or incorrect. Keep changes focused and preserve existing conventions.

This repository uses Next.js 16.5.0, whose APIs and conventions may differ from older Next.js knowledge. Before changing application code, read the relevant version-matched guide under `node_modules/next/dist/docs/`, from inside the Podman container. `AGENTS.md` contains Next.js-managed guidance: preserve its managed block and any other existing content.

## Project and architecture

Dictum is a small Next.js App Router starter, not a mature product application. It uses TypeScript, React, and Tailwind CSS and runs in a rootless Podman development container.

- `src/app/page.tsx` — home route (`/`).
- `src/app/layout.tsx` — required root layout, metadata, and Geist fonts via `next/font/google`.
- `src/app/globals.css` — Tailwind CSS v4 import, theme variables, and global styles.
- `public/` — static SVG assets and favicon.
- `next.config.ts` — enables Cache Components and Partial Prefetching; configures Tailwind's Turbopack CSS loader.
- `eslint.config.mjs` — ESLint flat config with Next.js Core Web Vitals and TypeScript presets.
- `tsconfig.json` — strict TypeScript configuration; `@/*` aliases to `src/*`.
- `package.json` / `package-lock.json` — scripts and locked npm dependencies.
- `Containerfile` — Node.js 22 image, `/app` working directory, and built-in `node` user.
- `compose.yaml` — rootless Podman `app` service, port 3000, source bind mount, and named `node_modules` volume.
- `.devcontainer/devcontainer.json` — editor dev-container settings, port forwarding, and VS Code extensions.
- `README.md` — Podman setup and development commands. `AGENTS.md` contains the Next.js documentation rule above.

App Router pages and layouts are Server Components by default. Add a `"use client"` boundary only where interactivity, React client hooks, or browser APIs require it. Use the existing path alias and Tailwind v4 setup rather than introducing parallel conventions.

## Voice transcription architecture decisions

Before changing voice dictation, transcription, or desktop packaging, read [`docs/voice-transcription-architecture.md`](../docs/voice-transcription-architecture.md). These are the current project decisions:

- Package the shared UI as a **Tauri** desktop app and run **local Whisper through `whisper.cpp`**; bundle the selected model with the app.
- Target **macOS Apple Silicon, macOS Intel, and Windows x64**. Windows ARM64 is out of scope.
- Keep the website as a synthetic-only mock: no microphone access, real audio capture, transcription service, or browser persistence.
- Treat any future transcript as an unverified draft for explicit user review. Do not silently submit or save it.
- The prototype has no PHI. Do not introduce real patient data; any future PHI support requires a separate data-handling and security review.

Minimum supported OS versions, exact model selection, and model size limits are not yet decided. Validate packaging, microphone permissions, and local inference on all three supported targets before claiming desktop support.

## Container-only setup and validation

**Never run `node`, `npm`, or `npx` directly on the host.** Use rootless Podman for all Node.js and npm commands; do not use Docker. The source is bind-mounted at `/app`, and dependencies belong in the Compose-managed `/app/node_modules` volume, never in a host `node_modules` directory.

Use Node.js 22, matching `Containerfile`. Next.js 16 requires Node.js 20.9 or newer. No environment variables or secrets are configured for the starter. The root layout loads Geist via `next/font/google`, so builds may need network access to fetch fonts when they are not cached.

On macOS, start the rootless Podman machine if needed and ensure a Podman Compose provider is installed. Then run all package commands through the service:

```sh
podman machine start
podman compose run --rm app npm ci
podman compose run --rm app npm run lint
podman compose run --rm app npm run build
```

`lint` runs ESLint. `build` runs the optimized Next.js production build and TypeScript checks; Next.js 16 does **not** run lint as part of `next build`. There is no `test` script or checked-in CI workflow, so do not report tests or CI as having run.

To check the app interactively, run `podman compose up -d` and visit `http://localhost:3000`. For a production smoke check, first run the build command above, then run `podman compose run --rm --service-ports app npm run start`. Only one server should use port 3000 at a time; stop the dev server with `podman compose down` before starting production. `podman compose logs -f app` follows development logs.

## Verified command behavior

- `podman build -t next-dev -f Containerfile .` succeeded.
- The app was scaffolded with `create-next-app` inside the rootless Podman container.
- `podman compose run --rm app npm ci` succeeded with 361 packages and zero reported vulnerabilities. npm emitted peer-dependency warnings because the scaffold uses ESLint 10 while some Next.js ESLint plugins declare support only through ESLint 9.
- `podman compose up -d` started the service as the built-in `node` user in rootless mode; `curl -sI localhost:3000` returned `HTTP/1.1 200 OK`.
- Run lint or build only through Podman and report their results only after they have actually been run.

For UI or route changes, the container-backed dev-server smoke check is useful in addition to lint and build.
