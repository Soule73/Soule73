# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server with Turbopack (http://localhost:3000)
- `npm run build` — production build (Turbopack)
- `npm run start` — serve the production build
- `npm run design:board` — compile the design system reference page (`design/design-system/board.scss` → `board.css`)
- `npm run lint` — ESLint (native flat config importing `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`)

TypeScript is intentionally pinned to `~6.0.x`: `typescript-eslint` (pulled in by `eslint-config-next`) does not support TS 7 yet and ESLint crashes with it. Only bump to 7 once `typescript-eslint`'s peer range allows it.

There is no test suite. Verify changes with `npm run lint` and `npm run build`.

## Stack

Next.js 16 App Router, React 19, TypeScript, Sass (CSS Modules) + Emotion, IBM Plex via `next/font`, `@carbon/icons-react`, Nodemailer. No Tailwind. Deployed on Vercel. Path alias `@/*` → `src/*`. UI copy and content data are in French; code comments and commit messages are English only (legacy French comments get translated when a file is rewritten). Commits follow Conventional Commits, with a short body only when it adds information.

Note: `PORTFOLIO_README.md` describes an older Vite version of the project and is outdated; `README.md` is the GitHub profile README, not project docs.

## Architecture

- **Single-page portfolio**: [src/app/page.tsx](src/app/page.tsx) composes the story chapters in `src/components/home/` (Hero, Career, Method, Projects, Expertise, Contact); each chapter wraps its content in `ui/Chapter`. A separate `/cv` route renders [src/components/cv/CV.tsx](src/components/cv/CV.tsx).
- **Layout/theme**: [src/app/layout.tsx](src/app/layout.tsx) loads the fonts and `globals.scss`, runs `themeBootScript` from [src/lib/theme.ts](src/lib/theme.ts) in `<head>` (sets `data-theme` from localStorage or the system preference, and adds the `js` class that gates scroll-linked styles), and renders `EmotionRegistry`, Header and Footer from `src/components/layout/`. SEO metadata, OG, robots and verification live in [src/app/layout.tsx](src/app/layout.tsx); `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts` are Next.js file-convention routes.
- **Content sources** (edit these, not the components, to change content):
  - [src/lib/personal.ts](src/lib/personal.ts) — identity/contact/social info, read from `NEXT_PUBLIC_*` env vars with hardcoded fallbacks.
  - [src/data/story.ts](src/data/story.ts) — home page narrative: chapters, hero, career steps, method stages, skills, education.
  - [src/data/cvData.ts](src/data/cvData.ts) — data of the printable CV (experience, skills, education, availability `status`).
  - [src/components/projects/projectsData.tsx](src/components/projects/projectsData.tsx) — project list.
- **CV and PDF export**: the CV is one single-column A4 sheet (`CVDocument`, always g10) kept ATS-friendly: real text in reading order, standard section names, contact details in the body. The PDF is the browser's print of `/cv`: print styles (`@include print`) hide everything but the sheet, and `@page` sets A4 with no margin — no PDF library. The content must fit one page: after editing `cvData.ts`, check the print render (Playwright `page.pdf` with `preferCSSPageSize`).
- **API routes** (`src/app/api/`):
  - `contact` — validates input with the rules in [src/lib/contact.ts](src/lib/contact.ts) (shared with the form) and sends mail via Nodemailer/Gmail (`GMAIL_USER`, `GMAIL_APP_PASSWORD`).
  - `github-stats` — aggregates GitHub user/repo stats (optional `GITHUB_TOKEN` for rate limits).
- **Emails**: `/api/contact` sends a notification to `GMAIL_USER` and a confirmation to the sender, built in [src/lib/email/contactEmails.ts](src/lib/email/contactEmails.ts) from one layout and inline-styled blocks (`src/lib/email/`). Email clients cannot read CSS custom properties, so `email/palette.ts` resolves the Carbon tokens to hex once; keep it in sync with `src/styles/tokens`. Blocks escape every text value. The confirmation must never repeat what the sender wrote (otherwise the form can send arbitrary text to any address). A hidden honeypot field (`HONEYPOT_FIELD`) silently drops bots. Approved mockups: `design/mockups/emails/`. Dev preview: `/api/test-email?email=notification|confirmation&format=text`.
- **Dev-only pages**: [next.config.ts](next.config.ts) adds `*.dev.tsx`/`*.dev.ts` to `pageExtensions` only when `NODE_ENV=development`, so `api/test-email/route.dev.ts` exists in dev and are excluded from production builds.
- Remote images must be whitelisted in `images.remotePatterns` in `next.config.ts`.

## Design system

The site is built on the IBM Carbon Design System (v11). UI code must use the design system below, never ad-hoc values.

- **Source of truth**: [src/styles/tokens/](src/styles/tokens/) (palette, themes, spacing, layout, motion, typography). Values are copied from the official `@carbon/*` packages; do not change them unless Carbon changes. Base Carbon components are Sass mixins in [src/styles/components/](src/styles/components/); [src/styles/_design-system.scss](src/styles/_design-system.scss) emits every token as a `--cds-*` CSS custom property plus the base styles (include it once, at the root).
- **Rules**: no raw colors, sizes, spacing or durations in components. Use `token()`, `spacing()`, `type-style()`, `font-family()`, `duration()`, `motion()` and the breakpoint mixins. Only the colors in `$palette` are allowed, and components go through semantic theme tokens, not the palette. Plex Serif for the name and chapter headings, Plex Sans for everything else, Plex Mono only for code. One accent color (blue-60), no gradients, glows or decorative shadows. Every animation must have a reduced-motion fallback.
- **Styling split**: server components use Sass modules (`*.module.scss`, `@use 'tokens' as *;` and `@use 'components' as *;` resolve through `sassOptions.loadPaths`). Emotion is reserved for the animated client components (header progress and chapter nav, career timeline, method pipeline, projects index); in Emotion use the typed helpers in [src/styles/tokens.ts](src/styles/tokens.ts), which return `--cds-*` references. Scroll-linked components go through [src/hooks/useScrollFrame.ts](src/hooks/useScrollFrame.ts).
- **Themes**: g10 is the default; g100 (dark) is applied with `data-theme="g100"` on `<html>`.
- **Approved design**: [design/mockups/final.html](design/mockups/final.html) (story-style single page: full-height hero photo, Parcours timeline, Méthode pipeline, projects index with cursor preview). Other files in `design/mockups/` are earlier explorations.
- **Living reference**: [design/design-system/index.html](design/design-system/index.html) is generated from the Sass (rebuild with `npm run design:board`) and reads its tokens from the compiled CSS. Serve the repo over HTTP to view it; Playwright blocks `file://`.
- Code must stay DRY and follow SOLID: one responsibility per component or partial, variants extend a base mixin, and data stays in the data files.

## Environment

Copy `.env.example` to `.env.local`. Server-only secrets not listed there: `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `GITHUB_TOKEN` (optional).
