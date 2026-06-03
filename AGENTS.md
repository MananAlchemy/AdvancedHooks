# AGENTS.md

## Cursor Cloud specific instructions

### Product overview

Single-page **React Hooks Tutorial** app (Create React App 5). Hook demos live under `src/UseState`, `src/UseEffect`, `src/UseContext`, `src/UseReducer`, `src/UseRef`, and `src/UseMemo and Callback`. Only one demo is active at a time: uncomment the desired import and JSX in `src/App.js`.

### Services

| Service | Required? | How to run |
|---------|-----------|------------|
| React dev server | Yes (for manual/E2E testing) | `npm start` → http://localhost:3000 |
| Backend / DB / Docker | No | Not used by this repo |

Use `BROWSER=none npm start` in headless/cloud environments to avoid opening a local browser.

### Commands (see also `README.md`)

| Task | Command |
|------|---------|
| Install deps | `npm ci` (or `npm install`) |
| Dev server | `npm start` |
| Production build | `npm run build` → output in `build/` |
| Unit tests (CI) | `CI=true npm test -- --watchAll=false` |
| Lint | `npx eslint src` (no `lint` script in `package.json`; CRA also runs ESLint during `npm start` / `npm run build`) |

### Non-obvious notes

- **Default `App.js` is empty** (all demos commented out). To exercise a hook in the browser, uncomment one demo import and render it in `App.js`.
- **`App.test.js` expects CRA boilerplate** (`/learn react/i`) and fails against the current empty `App`. The test runner and environment still work; update the test or enable a demo if you need green CI.
- **ESLint**: `src/UseEffect/Main.js` has a `react-hooks/exhaustive-deps` warning when running `npx eslint src`.
- **Node**: Works with Node 22 (verified). Package manager is **npm** (`package-lock.json`).
