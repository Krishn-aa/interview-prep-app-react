# Interview Prep Notes

A personal, no-backend study app: crisp notes (JSON), your own comments, read/completed tracking and spaced revision.
Stack: React + TypeScript + Vite, installable PWA, hosted free on GitHub Pages.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```
Needs Node 18+.

## Add or edit notes
1. Create `public/data/<topic-id>.json` (see `public/data/js-event-loop.json` for the format: `points`, `puzzles`, `quiz`).
2. List it in `public/data/index.json` under a track.
No code changes needed. Notes support `` `code` `` and `**bold**`.

## Deploy to GitHub Pages (and open on your phone)
1. Create a GitHub repo and push this folder to the `main` branch.
2. In the repo go to Settings, then Pages, and set Source to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`.
4. Your app will be at `https://<your-username>.github.io/<repo-name>/`.
5. Open that link on your phone, then use "Add to Home Screen" (Chrome: menu, Install app; Safari: Share, Add to Home Screen).

## Your progress and comments
They live in the browser's localStorage, per device. Use Settings, Export on one device and Import on the other to move them.
