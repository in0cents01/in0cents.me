# in0cents.me

Personal notebook site for **That Sothoun** (`in0cents01`) — a small, statically built corner of the web with a profile, random notes, a graph view, and a sample discussion area.

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8** with `@vitejs/plugin-react`
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **oxfmt** for formatting
- **Iosevka Nerd** self-hosted webfont (`public/`)
- **GitHub Pages** deployment via Actions

## Features

- Profile page with short bio, expandable "more info", and contact links (Telegram, Email, GitHub)
- Random notes list with search, "see more", and per-note reading view
- Prev / next / webring navigation between notes
- Graph view sidebar with an expanded modal dialog
- Table of contents and smooth-scroll anchors
- Light / dark theme toggle (CSS custom properties, `data-theme`)
- Reaction and comment UI (currently sample data in `src/App.tsx`)

## Getting started

Requirements: Node.js 22 and pnpm 10 (see `.mise.toml`). With [mise](https://mise.jdx.dev/) installed, run `mise install` to get the pinned versions.

```bash
pnpm install
pnpm dev      # dev server on port 8443 (override with PORT)
pnpm build    # production build to dist/
pnpm preview  # preview the production build
pnpm format   # format with oxfmt
```


## Notes and data

Notes, contacts, reactions, and comments are defined as plain arrays/objects at the top of `src/App.tsx`. They are static sample content — search, selection, and reaction toggling work client-side only, and there is no backend yet. Several `TODO` comments in `App.tsx` mark placeholder content and links to replace.

## Styling

Global theme tokens live in `src/index.css` under `@theme` (light) and `[data-theme='dark']` (dark). Use Tailwind utility classes in JSX; keep global element styles inside `@layer base`.

## Deployment

Pushing to `main` (or running the workflow manually) triggers `.github/workflows/deploy-pages.yml`, which installs dependencies, builds with `FIGMA_PUBLIC_URL` set from the Pages base path, and deploys `dist/` to GitHub Pages. Default Pages URL: <https://in0cents01.github.io/in0cents.me/>.

