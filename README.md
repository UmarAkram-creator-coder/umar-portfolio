# Umar Akram — Portfolio

Personal portfolio of Umar Akram, frontend developer and UI/UX designer based in
Kharian, Pakistan. A single-page, statically prerendered Next.js site with an
editorial design language, light and dark themes, and restrained motion.

Production: **https://umarakram.dev**

## Stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4, design tokens as CSS custom properties |
| Motion | CSS keyframes for above-the-fold entrances; [framer-motion](https://motion.dev) (`m` + `LazyMotion`) for scroll reveals, parallax and overlays |
| Font | Archivo via `next/font` (self-hosted, one preload) |
| Images | `next/image`, AVIF with WebP fallback |
| CI | GitHub Actions — lint, typecheck, production build |

## Features

- **Two designed themes.** Dark by default, light designed separately rather than
  inverted. The theme is set by a blocking inline script before first paint, so
  there is no flash of the wrong theme. All text tiers meet WCAG AA in both.
- **Content never depends on the animations.** The hero and header entrances
  are CSS animations, so the first screen is drawn as soon as the HTML and CSS
  arrive. Scroll reveals below it may start hidden only while a class set by a
  blocking head script says the animation system is expected to start; if it
  can't (JavaScript disabled, a script that fails to load, the animation
  features failing, no `IntersectionObserver`, or not ready within 4 seconds),
  every section, image and overlay is shown at rest instead. Without JavaScript
  the theme stays dark and the mobile menu and image lightbox don't open.
- **Accessibility.** Skip link, labelled section landmarks, one heading per
  section, focus traps with focus restore in the mobile menu and lightbox,
  visible focus rings, `prefers-reduced-motion` respected everywhere.
- **Sharing and search.** Generated Open Graph image, apple-touch icon, web app
  manifest, `robots.txt`, `sitemap.xml`, canonical URL and `Person` JSON-LD.

## Getting started

Requires **Node.js 20.9 or newer** (CI uses Node 24).

```bash
npm ci          # install exactly what package-lock.json pins
npm run dev     # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (static prerender) |
| `npm start` | Serve the production build (`npm run build` first) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate Next's route types, then `tsc --noEmit` |

CI runs `npm ci`, `lint`, `typecheck` and `build` on every push and pull request
(`.github/workflows/ci.yml`).

## Project structure

```
src/
  app/
    layout.tsx            Root layout: metadata, theme script, JSON-LD
    page.tsx              The page — composes the sections
    globals.css           Design tokens (both themes), textures, keyframes
    opengraph-image.tsx   Share card, generated at build time
    icon.tsx              Browser-tab icon, generated at build time
    apple-icon.tsx        Home-screen icon, generated at build time
    manifest.ts  robots.ts  sitemap.ts
  components/
    layout/               Nav, Footer
    sections/             Hero, About, Services, Skills, Work, ProjectCard, Contact
    motion/               Entrances, scroll reveals, lightbox, focus trap
    primitives/           Button, Container, Numeral
    theme/                ThemeToggle
  lib/
    content.ts            All site copy and data — the one file to edit
    og.ts                 Fonts and colours for generated images
  assets/fonts/           Archivo TTFs, used only to render the generated images
public/
  portrait.png
  images/projects/        Project screenshots (WebP)
```

## Editing content

All copy lives in `src/lib/content.ts`: identity, hero text, about, services,
skills, projects, contact details and social links. Components only read from it.

- **Domain:** `site.url`. Metadata, the share image, robots, sitemap and JSON-LD
  all read this one value.
- **Project links:** add `liveUrl` and/or `repoUrl` to a project. The card then
  shows "Live site" / "Source" links and its title links to the live site.
  Nothing renders for fields that aren't set.
- **Project images:** put a WebP in `public/images/projects/` and set `image`,
  `imageAlt`, and the real `imageWidth` / `imageHeight` (used for the aspect
  ratio, so cards never crop or letterbox).

## Theming

Colours are CSS custom properties in `src/app/globals.css`: `:root` holds the
dark theme, `[data-theme="light"]` the light one. Tailwind utilities map 1:1 to
the tokens (`bg-canvas`, `bg-elevated`, `text-primary`, `text-secondary`,
`text-tertiary`, `border-subtle`, `border-strong`, `text-accent`, …). If a token
changes, re-check contrast — every text tier currently clears AA in both themes.
`src/lib/og.ts` mirrors the dark palette for the generated images.

## Deployment

### Vercel (recommended)

Import the repository at [vercel.com/new](https://vercel.com/new). Vercel detects
Next.js; no configuration is needed. Every push to the default branch deploys to
production and every other branch gets a preview URL. Add the custom domain
(`umarakram.dev`) under **Project → Settings → Domains**.

### Self-hosting

```bash
npm ci && npm run build && npm start   # listens on port 3000
```

- A Node.js server is required: `next/image` optimises images on request, so a
  plain static export won't serve them.
- If a proxy or CDN sits in front, forward the `Accept` header — Next uses it to
  choose AVIF or WebP.

## Licences

Code © Umar Akram. Archivo is by Omnibus-Type, licensed under the
[SIL Open Font License 1.1](https://openfontlicense.org).
