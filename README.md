# in0cents.me

[![Live Site](https://img.shields.io/badge/live-in0cents.me-0ea5e9?style=flat-square&logo=googlechrome&logoColor=white)](https://in0cents01.github.io/in0cents.me/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## Features

- Home page with profile, portrait and contact links
- Notes sidebar with search and a "see more" toggle
- Previous / next navigation and a "webring" button to browse all notes
- Clickable graph view, expandable into a dialog
- Light and dark themes
- Responsive layout with a skip link and labelled controls
- Demo reactions and comments (sample data, nothing is saved)

## Getting Started

You need [Node.js](https://nodejs.org/) 22 and [pnpm](https://pnpm.io/) 10.

```bash
git clone https://github.com/in0cents01/in0cents.me.git
cd in0cents.me
pnpm install
pnpm dev
```

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Start the development server       |
| `pnpm build`     | Build for production into `dist/`  |
| `pnpm preview`   | Preview the production build       |
| `pnpm typecheck` | Check types without emitting files |
| `pnpm format`    | Format the code with oxfmt         |

## Editing Content

| What                    | Where                            |
| ----------------------- | -------------------------------- |
| Notes and project links | `src/data/notes.ts`              |
| Dates                   | `src/data/site.ts`               |
| Intro text              | `src/components/HomeView.tsx`    |
| Contacts                | `src/components/ContactList.tsx` |
| Graph nodes             | `src/components/NoteGraph.tsx`   |

## Deployment

Every push to `main` runs the GitHub Actions workflow, which type-checks, builds and deploys the site to GitHub Pages. You can also run it manually from the **Actions** tab.

## Roadmap

- [ ] Replace the sample notes with real writing
- [ ] Give each note its own date
- [ ] Add more nodes to the graph view
- [ ] Connect real comments and reactions, or remove them

## Credits

The [Iosevka](https://github.com/be5invis/Iosevka) font is licensed under the SIL Open Font License 1.1. See [`public/iosevka-license.txt`](public/iosevka-license.txt).
