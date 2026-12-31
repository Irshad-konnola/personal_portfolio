# Irshad Konnola | Engineering portfolio

[Portfolio](https://irshadkonnola.vercel.app) · [Selected work](https://irshadkonnola.vercel.app/work) · [Contact](https://irshadkonnola.vercel.app/contact)

A work-led portfolio built with Next.js App Router, React, and TypeScript. It presents Tencio products, client work, and professional contributions with clear responsibility boundaries. Tencio GMS is the product; Altrex Fitness is its first customer deployment. Its documented snapshot contains 239 registered member records, rather than a monthly-active-user claim.

## Run locally

Use Node.js 22.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No database or third-party API credentials are needed. Copy `.env.example` when overriding the canonical origin or indexing settings.

## Architecture

- Public pages are prerendered. Project routes use `generateStaticParams`, and unknown project slugs return 404.
- Product switching uses native radio controls. Case-study chapters and workflow disclosures work without JavaScript.
- Mobile navigation uses a native disclosure, with keyboard dismissal, outside-click handling, and active-route indication added as a small client enhancement.
- Local screenshots use Next.js image optimization; fonts are self-hosted at build time.
- Metadata includes canonical URLs, Open Graph and Twitter previews, sitemap, and structured data describing visible content.
- Contact links open email or LinkedIn. This site has no contact-form backend.

Content lives in `src/lib/projects.ts`, `src/app/`, and `src/components/gms-case-study.tsx`. Identity and metadata helpers are in `src/lib/site.tsx`. Owner-supplied, redacted product images are in `public/projects/`.

## Visual system

Warm-white surfaces, charcoal typography, and a deep-teal accent keep attention on the work. One self-hosted Inter family, shared spacing and border tokens, and restrained image framing apply across the site. Phone layouts use a compact header, full-width project copy, and separate media areas instead of squeezing desktop columns. Text enlargement and keyboard navigation are checked alongside ordinary responsive layouts.

## Verify changes

```sh
npm run build
npm run typecheck
npm run test:e2e
```

Browser tests use installed Google Chrome locally. In CI, install Playwright Chromium with `npx playwright install --with-deps chromium`. Tests start a production server on port 4317 and cover server-rendered content, metadata, structured-data syntax, navigation, responsive overflow, automated accessibility checks, reduced motion, keyboard controls, and reading without JavaScript. Automated checks do not establish complete accessibility conformance.

The GitHub workflow runs the same build, type check, and browser tests on pushes and pull requests. Local Lighthouse scores are lab measurements; field Core Web Vitals should be assessed after launch.

## Deployment and indexing

This repository is linked to the existing Vercel project `personal-portfolio`. The production branch is `main`.

Set these variables in Vercel, then rebuild:

| Variable         | Production                         | Preview / development |
| ---------------- | ---------------------------------- | --------------------- |
| `SITE_URL`       | `https://irshadkonnola.vercel.app` | Same canonical origin |
| `SITE_INDEXABLE` | `true`                             | `false`               |

Indexing is opt-in. Vercel preview and development deployments remain `noindex` even if the indexing variable is accidentally enabled. Crawling stays allowed so crawlers can read that instruction. `/business` permanently redirects to `/tencio`; the old resume URL redirects to `/resume.pdf`.

After release, verify the live canonical links, robots rules, sitemap, social image, redirects, and resume. Verify domain ownership in Google Search Console and submit `/sitemap.xml`. Search visibility and AI citations are not guaranteed. Google's [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) follows the same foundations as ordinary search: accessible pages, useful first-hand content, and accurate supporting information.

## Documents and content accuracy

The public resume is exported from an editable Word document kept outside this repository; `python scripts/create-resume.py` generates the earlier one-page version; `python scripts/create-gms-case-study.py` generates the reusable case-study documents. These scripts require ReportLab, PyMuPDF, Pillow, and Windows Arial fonts. Render and inspect generated PDFs before replacing public documents.

Employer products remain confidential; the site describes individual contributions without distributing employer source code. Product limitations are stated alongside shipped capabilities. Backups, additional GMS deployments, and shared multi-tenancy remain future work. Research captures, personal planning notes, credentials, and generated QA outputs are excluded from this repository and deployment.

## Rights

This repository is public for inspection. No open-source license is granted for the portfolio, client products, screenshots, or branding. Do not assume permission to redistribute client assets. The planned independent Instagram project will have its own license.
