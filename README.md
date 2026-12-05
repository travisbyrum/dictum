# Dictum

A Next.js App Router starter built with TypeScript and Tailwind CSS. All Node.js and npm commands run inside rootless Podman containers; do not run them on the host.

## Development

Start the rootless Podman machine if needed, then initialize the app's dependency volume and start the development server:

```sh
podman compose run --rm app npm ci
podman compose up -d
```

Open [http://localhost:3000](http://localhost:3000). Follow the logs with `podman compose logs -f app` and stop the app with `podman compose down`.

The `app` service is built from `Containerfile`, runs as the built-in `node` user, and bind-mounts the project source. Dependencies are stored in the Compose-managed `node_modules` volume.

## Checks

Run the linter and unit tests in the app container:

```sh
podman compose run --rm app npm run lint
podman compose run --rm app npm test
```

GitHub Actions runs both checks on pull requests and pushes to `main`.

## Publishing

The `Deploy to GitHub Pages` workflow statically exports the site and publishes it to GitHub Pages when changes are pushed to `main`. It also supports manual runs from the Actions tab. The default project-site URL is [https://travisbyrum.github.io/dictum](https://travisbyrum.github.io/dictum).

For the first deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The build outputs static files to `out/`; it does not require a Next.js server at runtime.
