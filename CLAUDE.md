# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server with Turbopack (http://localhost:3000)
- `npm run build` — production build (Turbopack)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (native flat config importing `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`)

TypeScript is intentionally pinned to `~6.0.x`: `typescript-eslint` (pulled in by `eslint-config-next`) does not support TS 7 yet and ESLint crashes with it. Only bump to 7 once `typescript-eslint`'s peer range allows it.

There is no test suite. Verify changes with `npm run lint` and `npm run build`.

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 (via `@tailwindcss/postcss`, no tailwind.config), Heroicons, Nodemailer. Deployed on Vercel. Path alias `@/*` → `src/*`. Code comments and UI copy are in French.

Note: `PORTFOLIO_README.md` describes an older Vite version of the project and is outdated; `README.md` is the GitHub profile README, not project docs.

## Architecture

- **Single-page portfolio**: [src/app/page.tsx](src/app/page.tsx) composes section components (Hero, About, Skills, Projects, Contact). A separate `/cv` route renders [src/components/cv/CV.tsx](src/components/cv/CV.tsx).
- **Layout/theme**: [src/app/template.tsx](src/app/template.tsx) wraps every page in `LayoutWrapper`, which owns the dark-mode state (toggles the `dark` class on `<html>`) and renders Header/Footer. SEO metadata, OG, robots and verification live in [src/app/layout.tsx](src/app/layout.tsx); `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts` are Next.js file-convention routes.
- **Content sources** (edit these, not the components, to change content):
  - [src/lib/personal.ts](src/lib/personal.ts) — identity/contact/social info, read from `NEXT_PUBLIC_*` env vars with hardcoded fallbacks.
  - [src/data/cvData.ts](src/data/cvData.ts) — CV data (experience, skills, education, availability `status`), also consumed by Skills.
  - [src/components/projects/projectsData.tsx](src/components/projects/projectsData.tsx) — project list.
- **CV PDF export**: [src/hooks/usePDFExport.ts](src/hooks/usePDFExport.ts) opens a print window with HTML built by `src/hooks/iInlineTemplate.ts` (inlined A4 print styles) — no PDF library.
- **API routes** (`src/app/api/`):
  - `contact` — validates form input and sends mail via Nodemailer/Gmail (`GMAIL_USER`, `GMAIL_APP_PASSWORD`).
  - `github-stats` — aggregates GitHub user/repo stats (optional `GITHUB_TOKEN` for rate limits).
- **Email templates**: [src/lib/email-template-engine.ts](src/lib/email-template-engine.ts) renders `{{variable}}` templates. For serverless compatibility it imports the `.js` versions in `src/templates/emails/` (each exports the HTML as a string), not the `.html` files — the `.html` files are editing sources, so keep each `.html`/`.js` pair in sync. New templates must be added to the `importTemplate` switch. See `src/templates/emails/README.md`.
- **Dev-only pages**: [next.config.ts](next.config.ts) adds `*.dev.tsx`/`*.dev.ts` to `pageExtensions` only when `NODE_ENV=development`, so `test-contact/page.dev.tsx` and `api/test-email/route.dev.ts` exist in dev and are excluded from production builds.
- Remote images must be whitelisted in `images.remotePatterns` in `next.config.ts`.

## Environment

Copy `.env.example` to `.env.local`. Server-only secrets not listed there: `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `GITHUB_TOKEN` (optional).
