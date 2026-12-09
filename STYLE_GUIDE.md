# undo.is Style Guide for Agents

This document defines the visual, structural, and code conventions for **undo.is** so new pages, components, and copy stay consistent with the existing site.

---

## 1. Visual Identity & Aesthetic

* **Theme:** Dual-mode architectural drafting theme with `light` / `dark` / `system` preference (`ThemeToggle.svelte` + `static/theme-init.js` to avoid flash):
  * **Light (default):** Warm drafting paper (`#f5f3ee` canvas with a `48px` graphite drafting grid in `body::before`), flat warm-white surfaces (`#fbfaf7`), sharp `4px` corners, IBM Plex Serif/Sans/Mono typography, ink-black primary actions (`#14181f`), and blueprint cobalt (`#0369a1`) accents.
  * **Dark (`[data-theme="dark"]`):** Warm architectural charcoal (`#111419` canvas, `#171b22` surfaces, `#ece9e1` primary text, `#38a3d8` blueprint slate accent).
* **Brand & Logo:**
  * **Navbar:** Swaps between light-mode dark-ink lockup (`src/lib/undo-lockup-light.png`) and dark-mode lockup (`src/lib/undo-lockup.png`), both imported via `vite-imagetools` (`?w=240&format=webp`, `38px` height on desktop / `32px` on mobile).
  * **Favicon:** Uses the tightly cropped Cloud + Undo-Arrow mark (`static/favicon.png`, `128×128`) in `#64748b` + `#0ea5e9` for legibility on both light and dark browser tabs.
  * **Resume:** Keep the resume sheet (`/resume/`) text-only; `@media print` hides `.navbar` and `.site-footer` in `resume.pdf`.
* **Tone:** Clean, restrained, engineering-focused. Avoid heavy gradients, neon clutter, or gratuitous animations.

---

## 2. Color Tokens & Semantic Palette

Always reference the CSS custom properties defined in [src/app.css](src/app.css):

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-color` | `#f5f3ee` (`--c-paper-100`) | Page background |
| `--bg-surface` | `#fbfaf7` (`--c-paper-50`) | Solid panels, secondary buttons |
| `--bg-surface-hover` | `#eeebe3` (`--c-paper-200`) | Hover state for solid surfaces |
| `--bg-inset` | `#ece9e0` (`--c-paper-300`) | Figure captions, inset areas |
| `--bg-elevated` | `#ffffff` | Form inputs |
| `--text-primary` | `#14181f` (`--c-ink-950`) | Headings, primary labels, active nav links |
| `--text-secondary` | `#3f4754` (`--c-ink-700`) | Body copy, descriptions, subtitles |
| `--text-muted` | `#646e7d` (`--c-ink-500`) | De-emphasized metadata, social links |
| `--accent-color` | `#0369a1` | Links, active indicators |
| `--accent-hover` | `#075985` | Hover state for accent elements |
| `--border-color` | `#ddd8cc` (`--c-paper-400`) | Hairline dividers, secondary button borders |
| `--border-strong` | `#c5bfb0` (`--c-paper-500`) | Avatar, dialog, and input borders |
| `--nav-bg` | `var(--bg-surface)` | Solid sticky header background |

Dark-mode overrides live under `:root[data-theme="dark"]` in [src/app.css](src/app.css) (`--bg-color: #111419`, `--bg-surface: #171b22`, `--text-primary: #ece9e1`, `--accent-color: #38a3d8`, and WCAG-safe status colors `#4ade80` / `#fbbf24` / `#f87171`).

### Semantic Status Colors
Reserve status indicators strictly for real live telemetry (e.g., `/status`, live host readouts on `/projects`, and the quiet footer status link via `src/lib/status.svelte.ts`) — do not add static `"Live"` or `"Available"` pills to project or domain cards.
* **Online / Operational:** `#15803d` (`--status-ok`)
* **Degraded:** `#b45309` (`--status-warn`)
* **Offline:** `#b91c1c` (`--status-err`)

---

## 3. Typography

* **Font Families:** `'IBM Plex Serif', Georgia, serif` (`--font-serif` for `h1`–`h2`), `'IBM Plex Sans', system-ui, -apple-system, sans-serif` (`--font-sans`), and `'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace` (`--font-mono`), self-hosted via `@fontsource/*` in [src/routes/+layout.svelte](src/routes/+layout.svelte).
* **Headings (`h1`–`h6`):** `font-weight: 600`, `letter-spacing: -0.015em` (`-0.01em` for `h3`–`h6`), `color: var(--text-primary)`.
  * Page `h1`: Use fluid sizing with `clamp(...)` (e.g., `clamp(1.85rem, 4vw, 2.5rem)`).
  * Section `h2`: `clamp(1.2rem, 2.5vw, 1.5rem)`, `line-height: 1.3`.
* **Body Copy:** `line-height: 1.65`–`1.7`, `color: var(--text-secondary)`. Constrain long prose paragraphs to `max-width: 62ch` for readability.
* **Metadata & Telemetry:** Use `--font-mono` with `font-variant-numeric: tabular-nums` for uptimes, timestamps, inline stack lists (`·`-separated), and direct links (`↗`).
* **Links:** `color: var(--accent-color)`, `text-decoration: none`. Reserve `#0369a1` for links and active nav borders rather than flooding pages with bright accent buttons.

---

## 4. Layout, Spacing & Responsiveness

* **Document Shell:** Defined in [src/routes/+layout.svelte](src/routes/+layout.svelte) — solid sticky `.navbar` (with `ThemeToggle`), flex-growing `<main class="page-content">`, and bottom `.site-footer` (with shared live telemetry readout and `/llms.txt` link).
* **Containers:**
  * Standard `.container`: `max-width: 900px`, `margin: 0 auto`, `padding: 2rem` (`1rem` at `max-width: 640px`).
  * Wider content pages (like `/projects`): `max-width: 960px`, `padding: 3rem 2rem` (`1.5rem 1rem` at `max-width: 640px`).
* **Vertical Rhythm:** Use `flex-direction: column` with `gap: 1.75rem` between major cards and `gap: 1.25rem` inside cards.
* **Border Radius:** Standardize on `var(--border-radius)` (`4px`) for panels, buttons, and avatars.
* **Breakpoints:**
  * `max-width: 640px` — Mobile adjustments (reduced padding, stacked action buttons / full-width CTAs, tighter nav gap).
  * `min-width: 768px` — Tablet/desktop sizing adjustments.
* **Hover Guard:** Wrap lift/scale hover animations on cards and images in `@media (hover: hover)` so touch devices don't get stuck in hover states.

---

## 5. Component & Surface Patterns

* **Open Hairline Layout:** Prefer letting primary content sit directly on the gridded canvas separated by `1px solid var(--border-color)` rules (as on `/`, `/projects/`, and `/domains/`) rather than nesting cards inside cards.
* **Flat Surfaces (`.panel`):**
  When a contained panel is needed (e.g., modals or standalone utility cards), use `.panel` (`background: var(--bg-surface)`, `1px solid var(--border-color)`, `4px` radius). Avoid nested sub-card grids or decorative top-border accent stripes.
* **Buttons & Action Links:**
  * **Primary:** `background: var(--btn-primary-bg)` (`#14181f`), `color: var(--btn-primary-text)` (`#f5f3ee`), `font-weight: 600`, hover `var(--btn-primary-hover)`.
  * **Secondary:** `background: var(--bg-surface)`, `border: 1px solid var(--border-color)`, `color: var(--text-primary)`, hover `border-color: var(--border-strong)`.
  * **Project/External Links:** Prefer inline monospace links (`domain ↗`) over stacked primary CTA buttons.
* **Stack Metadata & Figures:** Render tech stacks as plain `·`-separated `--font-mono` text rather than pill chips. Project screenshots on `/projects/` use `1px`-bordered `.project-figure` frames (`16:10` `object-fit: cover`) with monospace captions.
* **Icons:** Inline SVGs (e.g., `16px–18px` with `fill="currentColor"`) rather than adding external icon font CDNs.

---

## 6. SvelteKit & TypeScript Conventions

* **Svelte 5 Runes:** Use `$state`, `$derived`, `$derived.by`, `$props`, and `{@render children()}` (see [src/routes/+layout.svelte](src/routes/+layout.svelte) and [src/routes/status/+page.svelte](src/routes/status/+page.svelte)). Use `onclick={...}` rather than `on:click`.
* **TypeScript:** Use `<script lang="ts">` with explicit `interface` definitions for API payloads and component data.
* **SEO & Head Metadata:** Every route must define `<svelte:head>` with:
  * `<title>{Page Name} | undo.is</title>`
  * `<meta name="description" content="..." />`
  * `<link rel="canonical" href="https://www.undo.is/..." />`
  * Open Graph and Twitter tags (`og:title`, `og:description`, `og:url`, `twitter:title`, `twitter:description`, `twitter:url`) using canonical `https://www.undo.is/...` URLs
* **External Links:** Always include `target="_blank" rel="noopener noreferrer"`.
* **Navigation & Sitemap:** When adding a new top-level route, update [src/routes/+layout.svelte](src/routes/+layout.svelte) (if it belongs in the navbar/footer) and [src/routes/sitemap.xml/+server.ts](src/routes/sitemap.xml/+server.ts).
* **Shared Data & State:** Keep profile, selected work, enterprise highlights, and project metadata in [src/lib/siteData.ts](src/lib/siteData.ts) so `/`, `/projects/`, JSON-LD, and `/llms.txt` stay in sync. Share live homelab status fetches through [src/lib/status.svelte.ts](src/lib/status.svelte.ts).
* **Static Adapter Compatibility:** `undo.is` builds as a static site (`@sveltejs/adapter-static`). Client-only data fetching (like `/status/`) must run inside `onMount` and handle loading, error, and visibility-aware refresh states gracefully.

---

## 7. Copy & Content Voice

* **Architecture-First:** Lead with what a system does, its reliability/security properties, and the concrete stack used - avoid vague marketing fluff.
* **Formatting:**
  * Use standard hyphens (`-`) for project titles (`Seeker - Collectible Card Stock & Pricing Platform`) and an em dash (`—`) only for missing/null metric values (`—`).
  * Keep card highlight bullets scannable: short bolded title + 1-2 sentence technical explanation.

---

## 8. Agent Pre-Commit Checklist

1. No hardcoded colors where a `--*` CSS variable exists in [src/app.css](src/app.css).
2. Checked layout at both desktop (`>= 768px`) and mobile (`<= 640px`) widths; hover-only transforms wrapped in `@media (hover: hover)`.
3. `<svelte:head>` includes `<title>`, `description`, `canonical`, `og:*`, and `twitter:*` tags.
4. External links have `target="_blank" rel="noopener noreferrer"`.
5. Run `npm run check` and `npm run build` (when Node/npm is available) before committing.
