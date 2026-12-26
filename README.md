<div align="center">

# in0cents.me

**Personal notebook of That Sothoun (`in0cents01`)** — a small, statically built corner of the web for notes, profiles, and ideas.

[![Live Site](https://img.shields.io/badge/live-in0cents.me-0ea5e9?style=flat-square&logo=googlechrome&logoColor=white)](https://in0cents01.github.io/in0cents.me/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

##  Overview

A lightweight, statically built site that feels like a reading room: browse random notes, follow their connections in a graph view, and leave reactions or comments (client-side sample content for now).

##  Features

- **Profile page** — short bio, expandable "more info", and contact links (Telegram, Email, GitHub)
- **Notes** — searchable list with "see more" and a dedicated reading view
- **Navigation** — previous / next / webring links between notes
- **Graph view** — sidebar preview with an expanded modal dialog
- **Reading experience** — table of contents and smooth-scroll anchors
- **Theming** — light / dark toggle driven by CSS custom properties (`data-theme`)
- **Interactions** — reaction and comment UI backed by sample data in `src/App.tsx`

##  Tech Stack

| Layer      | Choice                                                 |
| ---------- | ------------------------------------------------------ |
| Framework  | React 19 + TypeScript                                  |
| Build tool | Vite 8 with `@vitejs/plugin-react`                     |
| Styling    | Tailwind CSS v4 via `@tailwindcss/vite`                |
| Font       | Self-hosted Iosevka Nerd webfont (`public/`)           |
| Formatting | oxfmt                                                  |
| Deployment | GitHub Pages via GitHub Actions                        |

##  Getting Started

**Requirements:** Node.js 22 and pnpm 10 (pinned in `.mise.toml`). If you use [mise](https://mise.jdx.dev/), run `mise install` to get both.

```bash
pnpm install

pnpm dev      # start the dev server (port 8443, override with PORT)
pnpm build    # build for production into dist/
pnpm preview  # preview the production build
pnpm format   # format source files with oxfmt
```

```

