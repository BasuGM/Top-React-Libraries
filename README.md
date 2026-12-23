# Top React Libraries

[![Next.js CI](https://github.com/BasuGM/Top-React-Libraries/actions/workflows/nextjs.yml/badge.svg)](https://github.com/BasuGM/Top-React-Libraries/actions/workflows/nextjs.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-171717?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Node.js 22](https://img.shields.io/badge/Node.js-22-38783C?logo=nodedotjs&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-Chrome-6D28D9)

**Find a library, compare your options and practice explaining the trade-offs.** Explore 100 ranked libraries across 10 categories, try 25 interactive demos and study 300 interview questions.

[**Open the live site ↗**](https://basugm.github.io/Top-React-Libraries/) · [Screens](#screens) · [Quick start](#quick-start) · [Architecture](#architecture)

[![Top React Libraries homepage with illustrated tiles for the ranking, categories, questions and importance tiers](qa/home1440.png)](https://basugm.github.io/Top-React-Libraries/)

## Screens

### Find a library

[Top 100](https://basugm.github.io/Top-React-Libraries/top-100/) lets you filter the ranking by category and interview importance. Open a guide to see installation instructions, examples and production considerations.

![Ranked libraries with search, tier filters and bookmark controls](docs/images/top-1001440.png)

### Explore a category

Browse the [collection](https://basugm.github.io/Top-React-Libraries/categories/) by engineering task. Jump to State Management, for example, then start a practice session for that group.

![Category navigation and expanded State Management collection](docs/images/categories1440.png)

### Compare approaches

[Compare Zustand and Redux Toolkit](https://basugm.github.io/Top-React-Libraries/compare/?ids=zustand,redux-toolkit) side by side. Review the API examples and constraints, then copy the comparison link to share your selection.

![Zustand and Redux Toolkit comparison with API examples and documentation links](qa/compare1440.png)

### Practice for interviews

Each library has three questions. Filter the [question bank](https://basugm.github.io/Top-React-Libraries/interview/) by difficulty or mastery, reveal an answer and follow its official documentation link.

![Interview Prep question list with difficulty and mastery filters](docs/images/interview1440.png)

<details>
<summary>View a worked answer in the HeroUI guide</summary>

![Expanded HeroUI answer with official documentation and three self-assessment choices](qa/library1440.png)

</details>

## Quick start

Use Node.js 22 and npm. No API keys or database are required.

```sh
git clone https://github.com/BasuGM/Top-React-Libraries.git
cd Top-React-Libraries
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Technology stack

| Layer | Technologies | Role |
| --- | --- | --- |
| Routing and rendering | Next.js 16 App Router, React 19 | Pre-render 118 content routes and hydrate interactive controls |
| Content | TypeScript 5, Node.js 22, JSON | Validate the catalog and generate study material |
| Visual design | CSS, DM Sans, Lucide React | Responsive layouts, illustrations and icons |
| Demos | TanStack Query, React Hook Form, Zustand, Zod | Load examples on demand |
| Verification | ESLint, Node test runner, Playwright, axe-core | Check code, links, interactions and accessibility |
| Hosting | GitHub Actions, GitHub Pages | Test and publish the static export |

## Architecture

```mermaid
flowchart LR
  A[Ranked catalog] --> C[Content compiler]
  B[Prompts, notes and references] --> C
  C --> D[Guides and questions]
  A --> E[Next.js App Router]
  D --> E
  E --> F[Static export]
  F --> G[GitHub Pages]
  G --> H[Browser]
  H -->|Open demo| I[Lazy-loaded modules]
  H <-->|Bookmarks and mastery| J[(Local storage)]
```

### Practice flow

```mermaid
flowchart LR
  A[Choose session] --> B[Read question]
  B --> C[Reveal answer]
  C --> D[Rate confidence]
  D --> E[Save locally]
  E --> F{More questions?}
  F -->|Yes| B
  F -->|No| G[Review progress]
  G -->|Revision| A
```

## Verification and deployment

Build before running the route tests. They read the exported HTML directly. For a root deployment, omit the export line.

```sh
export BASE_PATH=/Top-React-Libraries
npm run validate
npm run lint
npm run build
npm run check
npm test
npm run qa
npm run audit:ui
```

The browser checks use installed Google Chrome and loopback ports 8871 and 8872. The audit reports accessibility findings, first contentful paint and JavaScript size.

[CI](.github/workflows/nextjs.yml) checks both the root and project paths on pull requests and pushes to main. When both jobs pass on main, the [Pages workflow](.github/workflows/pages.yml) publishes the tested project artifact from `out/`. To redeploy, run **Next.js CI** manually on main. Select **GitHub Actions** as the Pages source when setting up a fork and adjust the project path.

## Content

The original ranks, slugs, category IDs and importance tiers live in data/catalog.json. The question ID uses the slug and zero-based difficulty index. Keep those stable to preserve saved progress. The kit validator checks shape and unique prompts. It does not verify technical claims.

Edit data/prompts.txt, data/notes.txt and data/use.txt in rank order. Each notes line contains the topic, fundamental answer, second prompt and answer, third prompt and answer, and one example separated by pipes. A dash retains the three supplied samples in data/questions.json for that rank. Run `node data/compile.mjs` to regenerate the JSON files. Review changes before committing. Metadata refresh via sources.mjs reads the public npm registry and replaces data/sources.json. Reapply documentation overrides with the compiler after a refresh.

Storage uses trl-v1. Export progress on the Progress page before clearing browser data. Import replaces current saved state after validation.

## Local preview and QA

After a subpath build, start `node preview.mjs` and open http://127.0.0.1:8787/Top-React-Libraries/. Run `node qa/final.mjs` with that preview running to compare the homepage with the saved Chrome captures and inspect the comparison and guide layouts. The full QA script also reports pixel differences. Browser and font rasterization changes can affect comparisons.

Documentation overrides in data/references.json are keyed by catalog rank and difficulty order. Missing entries fall back to the official project reference in data/sources.json. Use `node verify-links.mjs` to report HTTP errors or timeouts. Link availability does not establish editorial accuracy.
