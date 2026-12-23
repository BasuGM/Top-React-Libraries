# Top React Libraries

Build a fast, static directory for React developers preparing for interviews, particularly those with 3–8 years of experience in India. A visitor should be able to find a library, explain why it exists, practise a realistic question and return to the same place tomorrow.

## Start here

| Input | Responsibility |
| --- | --- |
| DESIGN-minimax.md | Visual reference for typography, layout, colour and interaction. Use the Top React Libraries name and original illustrations throughout. |
| design-tokens.css | Starting variables and responsive utilities. Load DM Sans locally and wire its CSS variable. |
| catalog.json | Ordered list of 100 packages, canonical slugs, npm links, 10 categories, editorial ranks and tiers. |
| questions.json | Nine sample Q&As covering three libraries. Complete the other 97 entries before shipping. |
| validate.mjs | Run node validate.mjs in the kit folder. Run node validate.mjs --release in CI to require 300 unique prompts and populated answers. |

Keep these files together. Read the brief for product requirements and the design guide for presentation. The supplied ranking resolves differences among earlier illustrative tables.

## Content rules

- Rank is an editorial order based on breadth of use, utility across projects and relevance to React development. Scope includes frameworks, tools and supporting JavaScript packages. Preserve the global rank when filtering. Never present this order as measured downloads.
- Interview importance is a separate editorial judgement. T1 Essential covers broadly expected concepts, T2 Important covers valuable working knowledge, T3 Specialized covers particular roles. The initial split is 14 / 55 / 31. Compute counts from data. Avoid claims about measured interview frequency.
- Each questions.json key matches a library slug. Its array contains exactly three objects with question and answer strings, ordered Fundamental, Intermediate, Advanced. Provide a conceptual question, a mechanism or trade-off and a production scenario. Give the direct answer first, then a specific example or failure mode. Include optional code, pitfalls and follow-ups where useful. Keep stable IDs for progress, e.g. slug + difficulty. Review every answer against official docs, especially version-sensitive behaviour. Label these editorial picks.
- Create per-library details keyed by slug with summary, problem, installation, code, use cases, limitations, alternative slugs and docs URL. Distinguish collaborators from substitutes. Verify package names, peer dependencies and setup instructions. Use local verified logos or readable initials.
- Optional metrics require source, collection date and units. Explain the bundle measurement and import path. Hide unavailable metrics and their sorting controls. Never invent figures or count shared repository stars as package-specific.

## Navigation and screens

Use a 72px sticky header with wordmark, Top 100, Categories, Interview Prep, Compare, search, bookmarks and a black Practice pill. Collapse to an accessible menu. Cmd/Ctrl+K searches packages, topics and questions. Arrow keys move, Enter opens, Escape restores focus. The dark footer links to discovery, learning, progress and methodology.

| Route | Layout and behaviour |
| --- | --- |
| / | Centred hero, four illustrated feature cards, Top 10 preview, ten category links, interactive tier distribution, working question preview, comparisons, dark practice CTA. |
| /top-100 | Sticky search and filters, list/grid switch, rank, logo, description, category, tier and mastery out of three. Expand any row to answer questions in place. Bookmark and compare independently of navigation. |
| /categories | Show all 100 entries under ten collapsible headings by default. Sticky category anchors, counts, tier filters, expand/collapse all and links to focused study. Preserve global ranks. |
| /categories/[slug] | Category illustration, problem explained visually, ten packages, trade-offs, decision scenarios, 30 questions and a scoped practice button. |
| /library/[slug] | Sticky 220px library tree, readable 720px article and 180px contents rail. Include breadcrumb, package, tier, docs, explanation, install tabs with copy, code, demonstration where available, three answers, limitations, alternatives and previous/next. |
| /interview | Search all questions, switch between flat and grouped views, filter by category, package, tier, difficulty, mastery and bookmarks. Expand or hide visible answers. Deep-link each question. |
| /practice | Configure a session, answer one card at a time, reveal, self-assess and review results. Include quick 10, essential, advanced, category, revision and full modes. |
| /compare | Select 2–4 packages. Align purpose, data flow, API examples, constraints, tier and verified metrics. Conclude with use-case guidance. Share selection via URL. |
| /progress | Counts, tier and category charts, recent sessions, saved items, revision queue, resume, validated JSON export/import and confirmed reset. Explain device-local storage. |
| /methodology | Explain scope, ranking, tiers, question selection, references, snapshot dates and corrections. |

Start with comparisons of Redux Toolkit/Zustand, React Hook Form/Formik, Zod/Yup, TanStack Query/SWR, Jest/Vitest, Motion/GSAP, MUI/Mantine, Playwright/Cypress, React Window/React Virtuoso and Sonner/React Hot Toast.

## Visual direction

Use “Top React Libraries” as the H1. Supporting copy can read “Explore 100 libraries and practise 300 React interview questions.” Lead with Explore Top 100 and Start Interview Prep. Show the beginning of the feature artwork on the first laptop viewport.

- Use the 1280px shell, 32px desktop gutters and 4px spacing scale. Maintain 80–96px between homepage sections, 64px in articles, 20–24px grid gaps and 16px vertical table padding. Align logo centres, baselines, numbers and actions across rows.
- DM Sans with 80px/1.1, weight 600 and −2px tracking for desktop hero, 56px section headings, 40px page headings, 16px body and 14px metadata. Scale the hero to 40–44px on phones. Reserve monospace for code.
- Four 32px-radius feature panels with 32px padding. Pair coral with floating package tiles (100), magenta with a modular grid (10), purple with stacked question sheets (300), blue with stepped platforms (3). Give artwork a separate region from text. Each panel opens its destination. Use original SVG or CSS artwork.
- White reference pages, fine borders, 16px content corners, black pill buttons, no heavy shadows. Use labelled, contrast-checked tier pills. Avoid large decorative gradients in reading areas.
- Use 160–200ms interaction feedback and 280–360ms reveals. Animate opacity and transforms sparingly. Keep focus visible. Respect reduced motion for CSS and JavaScript. Avoid scroll hijacking.
- Four feature columns become two below 1024px and one below 600px. Collapse side rails as space tightens, move filters into a drawer and replace wide rows with stacked mobile entries. Keep scrolling local to code and comparison tables.

## Behaviour and implementation

Use Next.js App Router, strict TypeScript, static export, trailing slashes, generated paths and configurable GitHub Pages base path. Use Tailwind or CSS modules with the supplied variables. No backend or login. Use native controls where possible. Add Motion, Fuse.js, Zustand or charting only where useful.

Keep filters in the URL. Persist view, bookmark sets, mastery and resumable sessions in versioned localStorage after hydration. Handle unavailable storage. A reveal alone never grants mastery. “Didn't know” and “Partially knew” queue revision. “Confident” grants mastery. Reassessing replaces the previous state. All three mastered completes the library. Avoid duplicate cards in a session, cap requests to the eligible pool and explain empty results.

Build the full directory and question bank first. Then add 25 lazy-loaded demos, covering state, caching, validation, motion, visualisation, performance and testing. Start with a shared Zustand counter, TanStack Query freshness timeline, Zod input parser and virtualized list. Clearly label simulations. Keep heavy dependencies off index routes. The catalog is data, never a dependency installation list.

## Release checks

1. Check both lists expose identical packages. Exercise rank preservation, tier totals, empty filters, back navigation and direct links under a repository subpath.
2. Run the release validator, review all answers for accuracy and test search, mastery, retry, reload, bookmark, export and import flows. Verify no unresolved slugs or empty pages.
3. Run type checks, lint, unit tests and a production export. Serve exported files and run browser tests on the actual output.
4. Inspect screenshots at 375, 768, 1024 and 1440px. Test long package names, open answers, keyboard-only navigation, reduced motion, 200% zoom, contrast, sticky offsets and touch targets. Fix overflow and layout shifts.
