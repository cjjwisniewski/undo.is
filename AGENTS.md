# undo.is - Agent Guidelines & Repository Specifics

This repository contains the static SvelteKit portfolio and status site for **`https://www.undo.is`** (`cjjwisniewski/undo.is`).

## 1. Git, CI/CD & Documentation Continuity
- **Commit & Push**: Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat(scope):`, `fix(scope):`, `chore(scope):`, `docs(scope):`, `style(scope):`) and push to `origin/main`.
- **Auto-Deploy on `main`**: Pushing to `main` triggers `.github/workflows/deploy.yml`, which syncs resume data, builds `dist/`, generates and verifies `dist/resume.pdf`, and deploys `dist/` to the `$web` container of Azure Storage Account `undoissite` via Azure OIDC and preinstalled `az` CLI.
- **Explicit MIME Types & Pruning**: `deploy.yml` sets explicit `--content-type` headers (including `image/webp`, `font/woff2`, `font/woff`, and `; charset=utf-8` for text/HTML/XML/JSON/JS), gives `/resume.pdf`, `/llms.txt`, and `/sitemap.xml` the same `s-maxage=300, must-revalidate` edge TTL as HTML, uploads `_app/env.js` and `theme-init.js`, and prunes orphaned non-immutable blobs after upload.
- **Keep BookStack up to date**: When routes, build/deploy behavior, or the resume sync / status integration change, update the **`undo.is`** book in BookStack (`HomeLab` shelf, via `bookstack` MCP).

## 2. Architecture & Static Hosting Invariants
- **Static Adapter & Trailing Slashes**:
  - `svelte.config.js` uses `@sveltejs/adapter-static` outputting to `dist/` with `fallback: '404.html'` and `strict: true`, plus `csp: { mode: 'hash', directives: { 'script-src': ['self'] } }` to emit SHA-256 script hashes for SvelteKit's boot script.
  - `src/routes/+layout.ts` sets `prerender = true` and `trailingSlash = 'always'`. **Do not remove `trailingSlash = 'always'`** - Azure Blob Storage `$web` static hosting requires `/route/index.html` directory mappings. Keep `export const prerender = true;` in `+server.ts` endpoints (`sitemap.xml`, `llms.txt` with `trailingSlash = 'never'`).
  - `svelte.config.js` intentionally suppresses prerender 404 errors for `/resume.pdf` because `dist/resume.pdf` is generated after `vite build` by `scripts/generate-resume-pdf.mjs` (which aborts all non-`127.0.0.1` requests).
- **Sitemap, Data & SEO**:
  - When adding or removing public top-level routes, update `src/routes/+layout.svelte` and `src/routes/sitemap.xml/+server.ts`. (`/domains/` is intentionally `noindex, nofollow` and excluded from `sitemap.xml`.)
  - Keep profile, selected work, enterprise highlights, and project metadata in `src/lib/siteData.ts` so `/`, `/projects/`, JSON-LD (`src/lib/seo.ts`), and `/llms.txt` stay in sync.
- **Client-Only Data Fetching**:
  - Dynamic data (e.g., `src/lib/status.svelte.ts` polling same-origin `/api/status`, which `undo.is_infra` routes to the `undois-status-api` Cloudflare Worker also served at `https://status.undo.is/api/status`) must run inside `onMount` with graceful error handling, a request timeout, and short caching (`30s` `sessionStorage` + in-memory TTL, bypassing cache on manual refresh).

## 3. Resume Data Sync (`personal_resume`)
- `src/lib/resumeData.json` is committed to the repo so local `npm run dev` / `npm run build` works standalone.
- In CI (`.github/workflows/deploy.yml`), the workflow checks out the private `cjjwisniewski/personal_resume` repo (using `secrets.RESUME_SYNC_TOKEN` with `persist-credentials: false`) into `resume-data/` and runs `npm run sync-resume` (`scripts/sync-resume.js`) to regenerate `src/lib/resumeData.json` from `resume-data/_data/*.yml`.
- `scripts/sync-resume.js` sanitizes inline HTML against a strict tag allowlist and strips inline `style` attributes so `style-src` can stay free of `'unsafe-inline'`.

## 4. UI, Svelte 5 & Verification
- **Follow `STYLE_GUIDE.md`**: Dual-mode warm drafting paper (light default) / warm charcoal (dark) theme with IBM Plex typography, Svelte 5 runes (`$state`, `$derived`, `$derived.by`, `$props`, `{@render children()}`), `onclick={...}` syntax, `<svelte:head>` SEO/OG/Twitter/canonical tags via `src/lib/seo.ts`, and `target="_blank" rel="noopener noreferrer"` on external links.
- **No Inline Styles**: Keep templates, `src/app.html`, `theme-init.js`, and `src/lib/theme.svelte.ts` free of inline `style=` attributes or JS `.style.*` mutations so CSP `style-src` can stay locked down.
- **Pre-commit & CI checks**: `npm run check` (`svelte-check`) and `npm run test` (`scripts/run-tests.mjs`) run as pre-deploy gates in GitHub Actions. Automated tests enforce `GITHUB_ACTIONS === 'true'` and are CI-only.
- **Local Runtime Environment**: `node` and `npm` are not installed locally on the host. Execute them inside a container (e.g., `docker run --rm -v "$PWD:/work" -w /work node:22-slim ...`).

## 5. Privacy & GDPR Compliance
- **Self-Host Fonts & Assets**: Bundle fonts locally via `@fontsource/*` (latin subsets) and use inline SVGs; never load fonts, icons, stylesheets, or scripts from third-party CDNs.
- **No Third-Party Trackers**: Do not add Google Analytics, Meta pixels, third-party tracking scripts, or non-essential cookies.
- **Keep CSP Tight**: Keep `style-src` and `font-src` restricted to `'self'` in `undo.is_infra/cloudflare.tf` so external asset leaks fail closed.
