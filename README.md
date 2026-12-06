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

## Desktop app

The desktop app packages the same static Next.js UI in a Tauri v2 shell. Node.js and npm commands still run inside Podman; the Tauri CLI and Rust toolchain run on the host.

Install [Rust with rustup](https://www.rust-lang.org/tools/install) and the [Tauri CLI](https://v2.tauri.app/reference/cli/):

```sh
cargo install tauri-cli --version "^2.0.0" --locked
```

On macOS, install Xcode Command Line Tools with `xcode-select --install`. On Windows, install Microsoft C++ Build Tools with **Desktop development with C++** and the Microsoft Edge WebView2 Runtime.

Start the desktop app from the repository root:

```sh
cargo tauri dev
```

Tauri starts the existing Podman Compose app and opens its Next.js dev server. The Compose service remains running after the desktop app closes; stop it with `podman compose down`.

Build a desktop bundle with:

```sh
cargo tauri build
```

The build runs `next build` in the Podman container and packages its static `out/` export. Build on macOS for Apple Silicon or Intel, and on Windows for x64. Windows ARM64 is not supported. These initial settings do not enable microphone capture or transcription.

Push a version tag such as `v0.1.1` to run the **Desktop release** workflow. It builds macOS Apple Silicon, macOS Intel, and Windows x64 bundles, uploads them as workflow artifacts, and creates a draft GitHub Release. These bundles are unsigned; review and sign them before publishing.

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
