# Kancharla Bhupal Reddy — Public Profile & Nalgonda Constituency Archive

Bilingual (English & Telugu) public-information website documenting **Kancharla Bhupal Reddy** (Former MLA, Nalgonda Assembly Constituency #92, 2018–2023), Nalgonda district and constituency history, verified electoral filings, media coverage, and all 54 entries extracted from the 2018–2023 *Pragathi Nivedika* Telugu development brochure.

---

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite 6
- **Routing**: React Router v6 (code-split lazy routes)
- **Styling**: Tailwind CSS v3.4 (`#941D35`, `#FAF9F6`, `#24734B`, `#B99A62`) with `Raleway` + `Noto Sans Telugu`
- **Localization**: `i18next` + `react-i18next` (`src/locales/en.json`, `src/locales/te.json`)
- **Motion & Icons**: `framer-motion` (with `prefers-reduced-motion` support) + `lucide-react`
- **SEO & Metadata**: `react-helmet-async`, `public/robots.txt`, `public/sitemap.xml`

---

## Getting Started

### Prerequisites

- Node.js 20+ (verified on v22.16.0)
- npm 10+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Type Check & Production Build

```bash
npm run lint
npm run build
```

### Local Preview of Production Build

```bash
npm run preview
```

---

## Deployment (Cloudflare Workers + GitHub Actions)

This project is configured for **Cloudflare Workers Static Assets** via `wrangler.jsonc` (`assets.directory = "./dist"`, `not_found_handling = "single-page-application"`, observability & traces enabled) with automatic and manually triggered GitHub Actions CI/CD:

- **Direct Deployment Workflow** (`.github/workflows/deploy.yml`):
  - Triggers automatically on every `push` to `main`, or manually via **Actions -> Deploy to Cloudflare Workers -> Run workflow** (`workflow_dispatch`, with an optional `dry_run` flag).
  - Runs `npm ci`, `npm run lint`, `npm run build`, validates `dist/sitemap.xml`, `dist/kancharla-bhupal-reddy.xml`, and `llms.txt`, executes `npx wrangler deploy --dry-run`, and deploys directly to Cloudflare Workers via `cloudflare/wrangler-action@v4`.
- **Pull Request Verification Workflow** (`.github/workflows/ci.yml`):
  - Runs on every `pull_request` targeting `main` to verify TypeScript, production build, XML feeds, and `wrangler deploy --dry-run` before merging.
- **Required GitHub Repository Secrets** (`Settings -> Secrets and variables -> Actions`):
  1. `CLOUDFLARE_API_TOKEN`: API token created with the **Edit Cloudflare Workers** permission policy scoped to your Cloudflare account.
  2. `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare Account ID.
- **Local Dry-Run / Deploy Commands**:
  - `npm run cf:dry-run` — builds `dist/` and validates the Worker bundle with `wrangler deploy --dry-run`.
  - `npm run cf:deploy` — builds `dist/` and deploys directly with `wrangler deploy`.
- **Fallback Host Configuration**: `vercel.json` (`rewrites` -> `/index.html`) is also included. (SPA fallback on Cloudflare Workers is handled natively by `not_found_handling: "single-page-application"` in `wrangler.jsonc`, so `public/_redirects` is omitted to avoid Cloudflare redirect loop code `100324`.)
- **Environment Variables**: None required for the static build.

---

## Content & Image Management

- **Biographical & Electoral Data**: `src/data/biography.ts`, `src/data/timeline.ts`
- **Nalgonda District & Constituency Data**: `src/data/nalgonda.ts`
- **Development Works (54 Brochure Entries)**: `src/data/projects.ts` (sourced from `research/brochure-extraction-en.json` and `research/brochure-extraction-te.json`)
- **News & Videos**: `src/data/news.ts`, `src/data/videos.ts`
- **Gallery & Optimized Images**: `src/data/gallery.ts` pointing to responsive `480w`, `960w`, `1600w` WebP and JPEG fallbacks inside `public/images/portraits/` and `public/images/nalgonda/`.

---

## Research & Source Verification

All factual claims, electoral statistics, financial classifications, and media attributions are documented in:

- `research/research-register.md`
- `research/brochure-extraction-te.json`
- `research/brochure-extraction-en.json`
- `research/brochure-extraction-notes.md`

### Primary Sources Referenced

- PRS India MLA Track: https://prsindia.org/mlatrack/kancharla-bhupal-reddy
- MyNeta 2023 ECI Affidavit: https://www.myneta.info/telangana2023/candidate.php?candidate_id=225
- Nalgonda District Portal: https://nalgonda.telangana.gov.in/
- Telangana Tourism (Nalgonda): https://tourism.telangana.gov.in/destinations/nalgonda
- Instagram: https://www.instagram.com/bhupalreddytrs/
- 2018–2023 *Pragathi Nivedika* Telugu Development Brochure (2 supplied pages, 54 entries)
