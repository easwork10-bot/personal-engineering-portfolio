# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Use Bun 1.4.2 as the package manager and keep `bun.lock` as the dependency source of
truth. Use Node.js 22.12 or newer for the Node-based tools; this baseline is verified
with Node.js 24.11.0. Do not generate npm, Yarn, or pnpm lockfiles.

```sh
git clone <this-repository-url>
cd <repository-name>
bun install --frozen-lockfile
bun run dev
```

### Validation

```sh
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run build
git diff --check
```

`bun run format` applies the existing Prettier configuration. For intentional
dependency changes, use Bun and commit the updated `bun.lock`; use frozen installs
for validation. Keep the existing release-age policy in `bunfig.toml`.

### Production preview

```sh
bun run build
bun run preview
```

Open http://127.0.0.1:4173. Preview uses the locked Wrangler CLI to serve the generated
Cloudflare Worker and static assets locally, with remote bindings disabled. It does
not deploy or require a Cloudflare login. Rebuild after source changes.

The Lovable configuration retains its existing Nitro `cloudflare-module` target.
Plain `vite preview` expects `dist/server/server.js`, which this build does not
produce, so the preview script uses `.output/server/wrangler.json` instead. Do not
edit the generated output. `nitro.config.ts` pins the Worker compatibility date to
match the local `workerd` runtime in the lockfile. Verify the preview when updating
the runtime or the compatibility date.

### Known tooling warnings

- Lovable's configuration imports and requires `vite-tsconfig-paths` internally.
  Vite 8 calls it redundant, but removing the dependency would break that wrapper.
  Keep it until the wrapper supports Vite's native resolver.
- ESLint retains seven Fast Refresh warnings for shared exports in the geometry
  and UI components. They do not fail lint or production builds; splitting those
  modules is deferred to avoid unnecessary component restructuring.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
