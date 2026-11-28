# GitHub Pages SPA Deployment

Status: accepted

BetterConnect's static React + Vite SPA deploys to GitHub Pages under its custom domain (`https://thebetterconnect.com/`) via the `gh-pages` package (`npm run deploy` pushing `dist/` to the `gh-pages` branch), preserving `public/CNAME` and clean route URLs through `public/404.html` (`pathSegmentsToKeep = 0`) rather than `HashRouter`.

## Considered Options

- **`gh-pages` branch deploy + root `/` base path + `public/CNAME` + `404.html` redirect**: Works directly from `npm run deploy`, preserves the `thebetterconnect.com` custom domain in `dist/CNAME`, and supports clean URLs (`/services`, `/work/malabar-fresh-commerce`).
- **GitHub Actions Pages workflow**: Automates builds on `main` pushes, at the cost of requiring repository-level Pages-via-Actions enablement before the first deploy succeeds.
- **`HashRouter` (`/#/services`)**: Avoids `404.html` redirects, at the cost of hash-prefixed URLs across links and shares.

## Consequences

- Production and local builds use `base: '/'` (overridable via `VITE_BASE_PATH`) and `<BrowserRouter basename={import.meta.env.BASE_URL}>`.
- `public/CNAME` must remain present so `gh-pages -d dist` never strips the custom domain configuration on deploy.
- All local fonts live under `src/assets/fonts/` for Vite bundling, and `public/` assets resolve from `/`.
- `node_modules/` and `dist/` are untracked from Git and ignored via `.gitignore`.
