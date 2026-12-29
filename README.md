<div align="center">

<a href="https://himanshudev28.github.io/DroidDockWebsite/">
  <img src="public/droiddock-icon.png" width="88" alt="DroidDock icon — opens the live site" />
</a>

# DroidDock — Website

### The marketing site and documentation for [DroidDock](https://github.com/himanshudev28/MacDroid), the Android ↔ Mac bridge.

### [**himanshudev28.github.io/DroidDockWebsite**](https://himanshudev28.github.io/DroidDockWebsite/)

[![Visit the live site](https://img.shields.io/badge/Visit_the_live_site-5B5BF0?style=for-the-badge)](https://himanshudev28.github.io/DroidDockWebsite/)

<br />

![React](https://img.shields.io/badge/React-19-1f6feb?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-13-5B5BF0?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

[![Deploy to GitHub Pages](https://github.com/himanshudev28/DroidDockWebsite/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/himanshudev28/DroidDockWebsite/actions/workflows/deploy-pages.yml)

<br />

<a href="https://himanshudev28.github.io/DroidDockWebsite/">
  <img src=".github/media/hero.webp" alt="DroidDock: Your Android, on your Mac. A Mac window and a phone overlapping on violet" width="100%" />
</a>

</div>

---

## What this is

A static site: a home page, documentation, seven guides, privacy, terms
and a 404. No client-side router, no backend, no analytics, no cookies.

The design comes from the app icon: a Mac pane and a phone pane, in glass,
overlapping on violet. The hero is that icon at full size, built from real
screenshots. Every claim on the page is checked against the shipping app.

---

## Architecture

```mermaid
flowchart LR
    V["Visitor"] --> SITE["Static Marketing & Docs Site"]
    SITE --> DL["GitHub Releases (MacDroid App)"]
    SITE --> GH["GitHub Pages (Deploy Pipeline)"]
```

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # regenerates HTML shells, typechecks, builds to dist/
npm run preview
npm run typecheck
```

## Pages

A plain Vite **multi-page** build — real URLs, no router, works on any static
host without a rewrite rule.

| URL | Source | What's on it |
|---|---|---|
| `/` | [`HomePage.tsx`](src/pages/HomePage.tsx) | Hero, features, clipboard demo, install, limits |
| `/android-notifications-on-mac/`, `/android-mac-clipboard/`, `/mirror-android-to-mac/`, `/answer-android-calls-on-mac/`, `/send-sms-from-mac-with-android/`, `/phone-link-for-mac/`, `/android-mac-apps-compared/` | [`GuidePage.tsx`](src/pages/GuidePage.tsx) | One guide each |
| `/docs/` | [`DocsPage.tsx`](src/pages/DocsPage.tsx) | 14 sections, permissions table, 9 troubleshooting entries |
| `/privacy/` | [`PrivacyPage.tsx`](src/pages/PrivacyPage.tsx) | What's collected (nothing) and the honest encryption scope |
| `/terms/` | [`TermsPage.tsx`](src/pages/TermsPage.tsx) | As-is, no warranty, licence status, no affiliation |
| `404.html` | [`NotFoundPage.tsx`](src/pages/NotFoundPage.tsx) | Needed for GitHub Pages anyway |

> [!IMPORTANT]
> **The `.html` files are generated — don't hand-edit them.**
> [`scripts/gen-html.mjs`](scripts/gen-html.mjs) writes all of them from one
> template so the meta tags, font preloads and the no-flash theme script can't
> drift apart. Adding a page means editing that script,
> `rollupOptions.input` in [`vite.config.ts`](vite.config.ts) *and* the page list in
> [`src/prerender.tsx`](src/prerender.tsx), which renders each page to HTML at build time.

<details>
<summary><b>Deploying guide</b></summary>

Every push to `main` builds and publishes to GitHub Pages via
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).
Nothing to run by hand.

**Live:** https://himanshudev28.github.io/DroidDockWebsite/

Because that's a *project* site, everything is served from a sub-path, so
`base` in [`vite.config.ts`](vite.config.ts) defaults to
`/DroidDockWebsite/`. Moving to a custom domain or a root-hosted deploy means
overriding it:

```bash
BASE_PATH=/ npm run build
```

Internal links and `/public` assets referenced from JSX all go through
[`src/lib/paths.ts`](src/lib/paths.ts) — Vite rewrites URLs it can see at build
time, but not strings built at runtime, so a sub-path deploy would otherwise
ship broken image and video `src`s.

> [!NOTE]
> The workflow passes `BASE_PATH` from the repository name, so renaming the
> repo moves the deploy without a code change.

</details>


<details>
<summary><b>Theming, motion, media & fonts</b></summary>

The site follows the OS unless the visitor picks a theme in the nav, which
persists to `localStorage`. Tokens are in [`src/index.css`](src/index.css).

`.field` is the violet ground. Put `.on-field` on whatever sits on top: it
re-points the same colour names, so buttons, links and text invert without their
own variants.

</details>


## Motion and glass

- **Nav:** a liquid glass bar (`.glass`). It swaps between the violet and page
  versions using the `data-ground="field"` / `"page"` attributes on whatever is
  behind it. [`LiquidLens.tsx`](src/ui/LiquidLens.tsx) bends the background at the
  rim in Chromium; other browsers get plain blurred glass.
- **Reveals:** add `data-reveal=""` to an element. The HTML ships visible and only
  content still below the fold is hidden by script, so nothing is lost to crawlers.
- **Features** stay pinned while the scroll changes the tab. The media query is in
  both `index.css` (`.pin-track`) and `Showcase.tsx` (`PINNED`); keep them the same.
- Scroll and pointer motion is off under `prefers-reduced-motion`. The glass stays.

## Media

App screenshots live in `public/shots` as WebP (Mac at 1144 and 2288 px wide,
phone at 461 px), with sample data. The logo is `public/droiddock-icon.png`, and
[`src/ui/Logo.tsx`](src/ui/Logo.tsx) is its two panes as SVG for use on violet.

## Fonts

Gabarito, Instrument Sans and Martian Mono (all SIL Open Font License 1.1) are
self-hosted from `public/fonts`, so the site makes no third-party request and
the privacy policy can say so.

## Updating for a new DroidDock release

Every release fact lives in one file:
[`src/lib/content.ts`](src/lib/content.ts). The download links always
serve the newest release. Bump `RELEASE.version` once the text has been checked
against it.

<details>
<summary><b>Directory structure</b></summary>

| Path | What |
|---|---|
| [`src/index.css`](src/index.css) | Colour, type and the `.field` / `.pane` styles |
| [`src/lib/content.ts`](src/lib/content.ts) | Every release fact |
| [`src/lib/theme.ts`](src/lib/theme.ts) | Theme state; must stay in step with the `<head>` script |
| [`src/lib/paths.ts`](src/lib/paths.ts) | Base-aware URLs for links and public assets |
| [`src/ui/`](src/ui) | Buttons, sections, screenshots, logo, icons, theme switch |
| [`src/components/`](src/components) | One file per home page section |

</details>


## Licence

This website has no `LICENSE` file yet, so its code is all rights reserved. The
DroidDock apps are MIT, in [their own repo](https://github.com/himanshudev28/MacDroid).

<div align="center">
<br />
<sub>Built for a friction-free desk.</sub>
</div>