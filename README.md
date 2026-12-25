# undo.is

The personal website and technical portfolio of Cameron Wisniewski.

## Tech Stack
* **Framework**: [SvelteKit](https://kit.svelte.dev/) (Svelte 5 runes)
* **Language**: TypeScript
* **Adapter**: `@sveltejs/adapter-static` (Generates raw HTML/CSS/JS with zero Node.js server dependencies)
* **Image Pipeline**: `vite-imagetools` (WebP optimization)
* **Typography**: Self-hosted IBM Plex Serif, Sans, and Mono via `@fontsource/*` (latin subsets)
* **Styling**: Vanilla CSS with design tokens and CSS custom properties

## Key Features
* **Dual-Mode Drafting Theme**: Warm architectural drafting paper light mode (default) and warm charcoal dark mode (`light` / `dark` / `system` via `ThemeToggle.svelte` and `static/theme-init.js`), documented in [STYLE_GUIDE.md](STYLE_GUIDE.md).
* **Profile & Selected Work (`/`)**: Split hero with optimized WebP/JPEG avatar, copy-email button, and selected work index backed by `src/lib/siteData.ts`.
* **Projects & Architecture (`/projects/`)**: Showcases enterprise cloud initiatives alongside **Seeker**, **Lattice**, **undo.is Status**, **City of Traitors**, and **Pitt Imps** with light/dark screenshots.
* **Live System Status (`/status/`)**: Client-side telemetry polling the edge-hosted Cloudflare Worker status API with shared footer summary and 30s `sessionStorage` caching (`src/lib/status.svelte.ts`).
* **Automated Resume PDF & Print Export (`/resume/`)**: Clean print stylesheet and automated `/resume.pdf` generation in CI via headless Chromium (with external network requests aborted) after `vite build`.
* **Contact Modal (`ContactModal.svelte`)**: Accessible dialog backed by the `/api/contact` Cloudflare Worker (`undo.is_infra`).
* **SEO & Discovery**: Prerenders `/sitemap.xml` and `/llms.txt`, plus `robots.txt`, canonical URLs, JSON-LD structured data (`src/lib/seo.ts`), and Open Graph/Twitter meta tags.
* **Unlisted Domains Page (`/domains/`)**: `noindex, nofollow` listing for owned domains available for acquisition.

## Local Development

Ensure you are running **Node.js 22+** (`engine-strict=true` in `.npmrc`).

```bash
# Clean install the dependencies
npm ci

# Start the Vite development server on localhost:5173
npm run dev
```

## Production Build & CI/CD Pipeline

This application is bundled statically into `/dist`. Routing relies on Azure Blob Storage directory mappings (`trailingSlash: 'always'`), matching URLs like `/resume/` to `/resume/index.html`.

```bash
# Compile the raw HTML/CSS/JS static output to /dist
npm run build

# Generate /dist/resume.pdf from the built /resume/ route (requires Chrome/Chromium)
npm run generate-pdf

# Locally preview the compiled output
npm run preview
```

### Verification & CI-Only Tests
The repository includes a CI-only automated test suite (`tests/site.test.mjs`) executed via `scripts/run-tests.mjs`. Tests enforce `GITHUB_ACTIONS === 'true'` and run exclusively in GitHub Actions before deployment:

```bash
# Typecheck and Svelte diagnostics
npm run check

# Automated tests (GitHub Actions CI only)
npm run test
```

### Automated Deployment
`.github/workflows/deploy.yml` runs `test` (`npm run check` and `npm run test`) on `push` to `main` and `pull_request`. On `main` pushes or `repository_dispatch` (`resume_updated`) from `personal_resume`, `build-and-deploy`:
1. Checks out `personal_resume` (with `persist-credentials: false`) and runs `npm run sync-resume` (which sanitizes inline HTML and strips inline `style` attributes).
2. Verifies the synced data, builds `/dist`, and generates/verifies `/dist/resume.pdf` (offline Chromium via `page.route`).
3. Logs in via Azure OIDC (`azure/login@v2`, pinned by SHA) and uploads `/dist` to the `$web` container of `undoissite` using the runner's `az` CLI with explicit `Content-Type` headers (including `image/webp`, `font/woff2`, and `charset=utf-8` on text assets), short edge TTLs on HTML/PDF/`llms.txt`/`sitemap.xml`, and orphan pruning for non-immutable blobs.

## License
MIT License. See [LICENSE](LICENSE) for details.
