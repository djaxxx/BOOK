# DESIGN.md — Portfolio Jacques Tirot

## 1. Aesthetic Point of View
- **Reference World**: Uncoated French architectural monograph paired with an engineering specification sheet (inspired by the warm cream tone of `CV-Jacques-TIROT.pdf` and the oak-and-navy palette of the portrait).
- **Surface Polarity**: Tinted Light (`#f6f3ed` warm paper canvas).
- **Density**: Balanced Editorial — airy headers and reading prose, crisp compact data/ledger tables for career timeline, metrics, and case study specs.
- **Ownable Element**: Numbered **Dossier Produit & Architecture** system — every case study appears as a scannable hairline row/sheet with tabular metrics, explicit scope boundaries, and an expandable native `<dialog>` specification sheet separating verified outcomes from known limits.

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#f6f3ed` — Primary warm paper background
- `--bg-surface`: `#fdfcfa` — Elevated sheet, header bar, and `<dialog>` dossier surface
- `--bg-subtle`: `#ebe5da` — Recessed filter tracks, metadata wells, and hover rows
- `--fg-primary`: `#171614` — Primary ink (16.33:1 on canvas, 17.64:1 on surface)
- `--fg-secondary`: `#4a4640` — Supporting prose and descriptions (8.46:1 on canvas, 9.14:1 on surface)
- `--fg-muted`: `#5e5951` — Metadata, dates, labels (6.27:1 on canvas, 5.54:1 on subtle)
- `--border-hairline`: `rgba(23, 22, 20, 0.14)` — 1px structural dividers and shared-hairline grids
- `--border-control`: `#7a746b` — Interactive control boundaries (4.18:1 on canvas)
- `--accent`: `#1b365d` — Deep Blueprint Navy matching portrait knitwear (10.95:1 on canvas)
- `--accent-hover`: `#132847` — Active/hover shift for primary navy action (14.4:1 with `--accent-fg`)
- `--accent-fg`: `#fdfcfa` — Ink on `--accent` (11.82:1 on `--accent`)
- `--status-ok`: `#14533d` — Verified / deployed status ink (8.0:1 on `--status-ok-bg`)
- `--status-ok-bg`: `#edf3ef` — Subtle status pill background

## 3. Typography & Optical Rules
- **Display Font**: `'Newsreader', 'Newsreader Fallback', Georgia, serif` (variable `400–500`, tracking `-0.025em`, line-height `1.06`, `text-wrap: balance`)
- **Body / UI Font**: `'IBM Plex Sans', 'IBM Plex Sans Fallback', system-ui, sans-serif` (variable `400–600`, measure `55–68ch`, line-height `1.6`)
- **Monospace Font**: `'IBM Plex Mono', ui-monospace, monospace` (`400`, `500`, `font-variant-numeric: tabular-nums lining-nums` for dates, KPIs, and dossier IDs)
- **Self-Hosting**: All `.woff2` files served locally from `./assets/fonts/` — zero external font requests (honoring Privacy by Design and Green IT).
- **Rendered Sizes (strict 6-step scale)**:
  - `--text-hero`: `clamp(2.25rem, 4.4vw, 3.5rem)`
  - `--text-h2`: `clamp(1.625rem, 2.8vw, 2.125rem)`
  - `--text-h3`: `1.25rem`
  - `--text-body`: `1rem`
  - `--text-sm`: `0.875rem`
  - `--text-xs`: `0.75rem`
- **Weights**: `400`, `500`, `600` (3 weights total).

## 4. Spatial Grid & Geometry
- **Max Container**: `72rem` (`1152px`) with `clamp(1rem, 4vw, 2.5rem)` inline gutter (zero horizontal overflow from `320px` to `1920px+`).
- **Spacing Scale**: Strict 4/8px base (`0.25rem` increments: `0.25`, `0.5`, `0.75`, `1`, `1.25`, `1.5`, `2`, `2.5`, `3`, `4`, `5`, `6rem`).
- **Primary Layout Motif**: `7fr / 5fr` asymmetric hero split, 1px shared-hairline matrices for KPIs and capabilities, horizontal hairline index ledger for career timeline and public repositories.
- **Corner Radius Scale**: `2px` (`--radius-xs` keycaps/tags), `4px` (`--radius-sm` buttons/controls), `6px` (`--radius-md` tracks/frames/dialog). Concentric padding: outer `6px` container with `2px` padding wraps `4px` inner tab button.
- **Elevation**: Maximum 2 levels — flat tonal canvas/surface/subtle plus crisp dialog overlay shadow.
- **Blur Budget**: `0` backdrop-blur surfaces (solid `--bg-surface` sticky header for instant paint and zero compositor cost).

## 5. Motion & Affordances
- **Curve & Timing**: `cubic-bezier(0.22, 1, 0.36, 1)` — `150ms` micro (color/background/border), `220ms` panel (`transform`/`opacity` on `<dialog>`).
- **Interactive States**: Crisp tonal hover shift, `translateY(1px)` active press on buttons, `2px solid var(--accent)` `:focus-visible` ring with `3px` offset.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables smooth scroll and collapses transition durations to `0.01ms`.
- **Asset & JS Budget**: Static HTML/CSS plus `< 12 KB` unbundled vanilla JS (progressive enhancement: category filter, native `<dialog>` dossier viewer, email clipboard morph). Portrait JPEG `63 KB`, latin fonts ~`207 KB`.

## 6. Anti-Patterns Specific to This Brand
- No generic dark-mode indigo/purple Linear clone gradients, glowing orbs, or neon accents.
- No arbitrary self-assigned skill progress bars (`3/5`, `85%`) — replace with concrete deliverables, methods, and stack evidence.
- No third-party CDNs, font pings, or analytics trackers (Privacy by Design must be literally verifiable in DevTools Network).
- No invented metrics, client testimonials, or confidential/personal data leaked in HTML (phone number stays inside the downloadable PDF only).
