# Hidden Lotus

[![CI](https://github.com/XYIAN/hidden-lotus/actions/workflows/ci.yml/badge.svg)](https://github.com/XYIAN/hidden-lotus/actions/workflows/ci.yml)

Marketing site built for **Hidden Lotus**, a yoga and sound-healing studio in Fountain Valley, California. It was designed and built in 2025 as client work and served at `hiddenlotusmor.com`.

**Status: retired.** The site is no longer deployed. The repository is kept as a record of the build and is maintained so that it still installs, lints, tests and builds on current tooling.

## What it is

A statically exported Next.js site with no backend:

| Route | Content |
| --- | --- |
| `/` | Hero, address, contact buttons, links into the main sections |
| `/classes`, `/classes/[id]` | Class list and detail pages |
| `/team`, `/team/[name]` | Instructor cards and profile pages |
| `/story`, `/story/[id]` | Studio story with search and category filter |
| `/about`, `/mor` | Mission and the Motion / Open heart / Revival philosophy |
| `/membership`, `/contact` | Membership options and contact details |
| `/privacy`, `/terms` | Legal pages |

All content lives in typed constants under `src/constants`. Booking was handled by an embedded Calendly badge.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, `output: 'export'`, Turbopack) |
| UI | React 19.3, PrimeReact 10.9, PrimeFlex, PrimeIcons |
| Styling | Sass, styled-components 6, Tailwind CSS 4.1 |
| Language | TypeScript 6.0 (strict) |
| Quality | ESLint 10 (flat config), Vitest 5 + Testing Library |
| Runtime | Node 26 (`.nvmrc`), `engines` `>=24` |
| CI | GitHub Actions: lint, typecheck, test, build, gitleaks; Dependabot weekly |

## Getting started

```bash
nvm use
npm ci
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint over the repo |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest, single run |
| `npm run test:watch` | Vitest in watch mode |

No environment variables are needed. See `.env.example`.

## Project layout

```
src/
  app/          routes (App Router)
  components/   layout, cards, filters, page sections
  constants/    classes, team, stories, images
  lib/          providers, theme, slug and filter helpers
  styles/       Sass partials and component CSS
  test/         test setup and page smoke tests
docs/           architecture, components, styling and data-flow notes
public/         images and brand assets
```

## Known limits

Kept as they are on purpose; each would change how the site looks or is a rebuild.

- **Tailwind is pinned at 4.1.11.** With this setup 4.1 generates almost no utility classes, and the look of the site depends on that. Tailwind 4.3 starts generating them and changes the layout of several pages.
- **PrimeReact stays on 10.x.** Version 11 is a rewrite with a different component API.
- **`netlify.toml` is historical.** It records how the site was deployed; there is no Netlify project attached any more.
- **Git history contains a Monday.com API token** from an early integration that was removed in September 2025. The token no longer authenticates. History was not rewritten; CI scans every push with gitleaks.

## License

The **source code** in this repository is released under the MIT License. See [LICENSE](LICENSE).

The MIT License does **not** cover the client's material: the Hidden Lotus name and logos (`public/Logo Files/` and the icon and background images), staff and studio photographs, biographies and all site copy. Those remain the property of Hidden Lotus and are included only to show the finished work. Do not reuse them.
