# undo.is Backlog

Running backlog for frontend security, build pipeline, and CI/CD hardening in `/home/cwisniewski/undo.is`.

## Status Legend
- `[ ]` Planned
- `[~]` In Progress
- `[x]` Done

---

## 1. CI/CD & Supply Chain Hardening (`.github/workflows/deploy.yml`)
- [x] **Scope GitHub Actions `GITHUB_TOKEN` permissions to least privilege**: downgrade top-level `contents: write` to `contents: read` in `.github/workflows/deploy.yml` (the workflow only reads the repository and uploads `./dist` to Azure Blob Storage via OIDC)
- [x] **Pin GitHub Actions to full commit SHAs**: pin `actions/checkout`, `actions/setup-node`, `azure/login`, and `azure/CLI` in `.github/workflows/deploy.yml` to immutable commit SHAs

## 2. Build & Template Sanitization (`scripts/sync-resume.js`, `src/routes/resume/+page.svelte`)
- [x] **Sanitize HTML in resume sync pipeline**: sanitize or restrict allowed inline HTML tags (e.g., `<b>`, `<strong>`, `<em>`, `<a>`) in `scripts/sync-resume.js` when generating `src/lib/resumeData.json` so `{@html ...}` blocks in `src/routes/resume/+page.svelte` cannot inject unexpected scripts or markup during client rendering or headless Chromium (`--no-sandbox`) PDF generation

## 3. Projects Page Visuals (`src/routes/projects/+page.svelte`)
- [x] **Capture Seeker UI screenshot**: take a clean `1600x1000` (`16:10`, no browser chrome, personal Discord handle cropped/hidden) screenshot of Seeker's stock tracker or price history chart, save to `src/lib/screenshots/`, and embed via `vite-imagetools` (`?w=1280&format=webp`, `loading="lazy"`) as a `1px`-bordered editorial figure with a monospace caption
- [ ] **Capture Grafana homelab/UPS dashboard screenshot**: take a clean `1280x800` (`16:10`) screenshot of the private Grafana host/UPS telemetry dashboard for the `undo.is Status` project entry and embed it in the same framed figure style (without mock browser dots or 3D device frames)
