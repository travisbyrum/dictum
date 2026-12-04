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
