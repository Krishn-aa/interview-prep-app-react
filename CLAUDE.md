# Interview Prep Cheatsheet App

## Vision

A personal revision tool for interviews at good product-based companies. I learn concepts but forget them, and get stuck on things like `setTimeout` / Promise output questions. So this is a **cheatsheet first**, with deeper notes behind it. It is NOT a course: no "mark as read", no lessons to complete.

Two layers that work together:
1. **Cheatsheet** (main): one dense, scannable page per track (JavaScript first). Compact cards, each with 3 to 5 bullets, a code snippet with its output beside it, and a gotcha line for interview traps. Around 120 JS cards including 35 output puzzles.
2. **Deep-dive notes** (reference): longer notes with an "In short" summary, key points, diagrams, puzzles and a quick check. Cheatsheet cards link to their note ("Deep dive").

## Features

- **Cheatsheet page** per track: sticky contents in the side nav, section chips on phone, filters (All / Output puzzles / Weak), and a "Hide answers" self-test mode that covers every output until clicked.
- **Search everywhere** (Ctrl/Cmd+K, or `/`): searches all cards and notes.
- **Weak spots**: star any card. A Weak spots page lists them for the night before an interview. (Replaces read/completed tracking.)
- **Practice**: shuffled output puzzles. Predict, reveal, then "Got it" or flag as weak.
- **Comments** on any card, note point or puzzle, plus a "My comments" page.
- **Mobile-first installable PWA** that works offline.

## Technical

- **React + TypeScript + Vite**, `react-router-dom` (HashRouter, works on GitHub Pages), `vite-plugin-pwa`, `lucide-react` icons. No backend, no database.
- Content is JSON in `public/data/`, loaded on demand:
  - `index.json`: lists deep-dive tracks and topics (`soon: true` = placeholder) and the `cheatsheets` (id, title, icon, file, `soon`).
  - `cheatsheet/<track>.json`: `{ id, title, sections: [{ id, title, icon, cards: [...] }] }`.
  - Card: `{ id, title, kind: 'concept' | 'puzzle', bullets[], code?, output?, why?, gotcha?, note? }`. `note` is a deep-dive topic id. Bullets support `code` and **bold**.
  - `<topic>.json` (deep dive): `summary[]`, `points[{id,text}]`, `diagrams[{id,src,caption,after}]`, `puzzles[{id,title,code,output,why}]`, `quiz[{q,a}]`.
  - `diagrams/*.svg`: hand-made SVGs. Colors: blue stack, purple host APIs, green microtasks, amber macrotasks, pink event loop.
- User data (weak-spot stars, comments) lives in localStorage key `ipn.state.v1` with export/import in Settings. Notes and user data are separate, so adding content never touches the user's data. Card ids must stay stable once published (stars and comments reference them).
- Deployed to GitHub Pages by `.github/workflows/deploy.yml`. `vite.config.ts` uses `base: './'`.

## Code layout

- `src/App.tsx`: layout (side nav with contents on desktop, topbar + icon bottom bar on phone), routes.
- `src/lib/`: `store.tsx` (weak spots, comments), `data.ts` (fetching, `getAllCards`), `types.ts`, `icons.tsx`, `format.tsx`.
- `src/screens/`: Home, Cheatsheet, CheatCard, SearchPalette, Practice, Weak, Library, TopicPage, Notes (My comments), Settings, Code (small JS highlighter), Comments.

## Writing content (for Claude)

- Short, crisp, one idea per bullet. Explain the why. Every card gets a gotcha when there is a real interview trap.
- **Run every code snippet in Node and paste the real output.** Never guess outputs. Keep snippets deterministic (avoid timing races and `setImmediate` vs `setTimeout(0)` order).
- Puzzle cards (`kind: 'puzzle'`) need a `why` that explains the order or result.
- Link a card to a deep dive with `note` when a note exists.
- Add new cards at the end of a section or in a new section so existing card ids and order stay stable.

## Topics and plan

1. **JavaScript** (done, keep growing): variables and scope, types and coercion, functions, closures, `this`, prototypes and classes, objects and arrays, event loop and timers, promises, async/await, output puzzles. Next: modules, generators and iterators, error handling, browser/DOM basics, more puzzles.
2. **Docker, Redis, Kafka**: what, why, how they are used, interview questions.
3. **System design**: scaling, load balancing, caching, databases, queues, classic designs.
4. **Java basics**.
Each new track gets its own cheatsheet JSON, with deep dives only where a topic needs diagrams or a longer explanation.
