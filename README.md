# Travel Friends

React 19 + Vite + SCSS travel website.

## Scripts

- `pnpm install` then `pnpm dev` – start the dev server at http://localhost:3000
- `pnpm build` – production build into `dist/`
- `pnpm preview` – serve the production build locally

Styles live in `src/scss` and are imported directly from `src/main.scss` — Vite compiles them, no separate sass watcher needed.


## Blog

The `/blog` tab is backed by an Express + MongoDB API in `server/`.

- Local: copy `server/.env.example` to `server/.env`, fill it in, then `pnpm dev` starts both the site and the API (port 5000).
- Vercel: `api/index.js` serves the same app. Add the variables from `server/.env.example` to the project's Environment Variables, and allow access from anywhere (`0.0.0.0/0`) in MongoDB Atlas → Network Access.
- `pnpm test` checks the API against a temporary in-memory MongoDB (the first run downloads about 900 MB).
