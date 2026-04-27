# Changelog

All notable changes to the Outbridge Global website are documented here.
Dates use ISO 8601 (`YYYY-MM-DD`). Latest entries appear at the top.

## [0.1.5] - 2026-04-27

### Added
- GitHub Pages hosting via GitHub Actions:
  `.github/workflows/deploy.yml` builds the project on every push to
  `main` and publishes `dist/` to Pages using
  `actions/configure-pages@v5` (with `enablement: true`),
  `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.
- `postbuild` script copies `dist/index.html` to `dist/404.html` so
  client-side routes (e.g. `/about`, `/services/:slug`) survive a
  hard refresh on GitHub Pages.

### Changed
- `vite.config.ts`: switched to the function form of `defineConfig`
  and set `base` conditionally — `'/public_site/'` for `vite build`
  (GitHub Pages project sub-path) and `'/'` for `vite` dev.
- `src/main.tsx`: `BrowserRouter` now uses
  `basename={import.meta.env.BASE_URL}` so React Router 7 routes
  resolve correctly under the Pages sub-path while remaining
  unchanged in development.
- `package.json`: bumped `version` from `0.0.0` to `0.1.5` to align
  with the changelog.

### Operations
- Initialized the local git repository, committed the codebase, and
  pushed to `https://github.com/PrimaryAdmin/public_site` on `main`.
- Live site published at
  `https://primaryadmin.github.io/public_site/`.

## [0.1.4] - 2026-04-26

### Operations
- Installed `cloudflared` 2026.3.0 to
  `%LOCALAPPDATA%\cloudflared\cloudflared.exe`.
- Started a Cloudflare Quick Tunnel forwarding the Vite dev server on
  `:5173` to a public HTTPS URL (`*.trycloudflare.com`). Note: the URL
  is regenerated on every tunnel restart.
- Verified the public URL returns HTTP 200 with the correct page title.
- ngrok was attempted but Windows Defender continued to remove the
  binary even after a folder exclusion, so we switched to cloudflared.

## [0.1.3] - 2026-04-26

### Removed
- Uninstalled nginx 1.28.3 from `C:\nginx` and stopped all nginx workers.
- Deleted `nginx.conf` and `DEPLOY.md` from the repository.

### Changed
- `vite.config.ts`: added a `server` block (`host: true`, `port: 5173`,
  `strictPort: true`, `allowedHosts: true`) so the Vite dev server binds
  to all interfaces and accepts forwarded hosts from tunnels
  (ngrok/cloudflared/localtunnel).

## [0.1.2] - 2026-04-26

### Changed
- Header dropdown menus (Services / Industries): removed the truncated
  summary line under each entry in `Header.tsx`. `ListItemText` now
  renders only the bold primary title for a cleaner navigation surface.
- Rebuilt `dist/` (new bundle hash served via nginx on `:8080`).

## [0.1.1] - 2026-04-26

### Changed
- `Logo` component: removed the `MARKET ENTRY · SUSTAINABLE TECH`
  subtitle so the wordmark shows only "Outbridge Global". Simplified the
  internal layout to a single `Typography` element.

### Operations
- Installed nginx 1.28.3 (Windows zip) to `C:\nginx`.
- Deployed `nginx.conf` to `C:\nginx\conf\nginx.conf` and started the
  service on port 8080 serving `c:\dev\outbridge_global\dist`.
- Verified `http://127.0.0.1:8080/` and SPA fallback for `/about`
  return HTTP 200. LAN URL: `http://192.168.4.31:8080/`.

## [0.1.0] - 2026-04-26

### Added
- Initial Vite + React 19 + TypeScript scaffold for the Outbridge Global site.
- Material UI v7 with a custom Bain-inspired theme (`src/theme.ts`):
  navy primary, cream/off-white surfaces, refined serif/sans pairing,
  component overrides for `Button`, `AppBar`, `Container`, `Paper`.
- React Router 7 routing with nested layout (`src/App.tsx`,
  `src/components/layout/Layout.tsx`) and a `ScrollToTop` helper.
- SEO infrastructure: `react-helmet-async`, per-page `useSeo` hook,
  `public/robots.txt`, `public/sitemap.xml`, custom `favicon.svg` and
  `logo-mark.svg`.
- Shared layout: sticky transparent-to-solid `Header` with mega-menu
  dropdowns for Services/Industries (MUI v7 `slotProps` API), mobile
  drawer navigation, and a comprehensive `Footer` with sitemap links.
- Reusable section components: `Hero`, `PageHero`, `Section`,
  `ServicesOverview`, `IndustriesGrid`, `TrackRecord`, `TargetAudience`,
  `WhyOutbridge`, `CallToAction`, `Eyebrow`, `Logo`.
- Centralized content data:
  - `src/data/services.ts` – three core service offerings with hero copy,
    key topics, and deliverables.
  - `src/data/industries.ts` – eight target industries (fuel cells,
    mining, data centers, etc.) with positioning copy.
- Pages:
  - `HomePage` – hero, services overview, target audience, track record,
    industries grid, why-Outbridge, CTA.
  - `AboutPage` – firm narrative emphasizing 16+ years of conduit/agent
    experience.
  - `ApproachPage` – methodology and engagement model.
  - `ServicesPage` + `ServiceDetailPage` (dynamic by `:slug`).
  - `IndustriesPage` + `IndustryDetailPage` (dynamic by `:slug`).
  - `ContactPage` – validated inquiry form using React state.
  - `NotFoundPage` – branded 404 fallback.
- Deployment artifacts:
  - `nginx.conf` – production-ready static file server on port 8080 with
    SPA fallback, gzip, long-cache headers for `/assets/*`, and
    sensible security headers.
  - `DEPLOY.md` – step-by-step build, LAN preview, and nginx setup
    instructions for Windows/PowerShell.

### Changed
- Replaced Vite's default `App.tsx` / `main.tsx` boilerplate with the
  Outbridge router, theme, and Helmet providers.
- Removed unused starter assets (`src/assets/*`, `App.css`, `index.css`,
  `public/icons.svg`, default README).

### Fixed
- MUI v7 build errors:
  - Migrated deprecated `MenuListProps`, `PaperProps`,
    `primaryTypographyProps`, and `secondaryTypographyProps` to the
    unified `slotProps` API on `Menu`, `Drawer`, and `ListItemText`.
  - Wrapped typography style overrides on `slotProps.primary` in `sx`
    to satisfy the new `TypographyProps` slot type.
  - Moved `alignItems` / `justifyContent` from direct `Grid` and `Stack`
    props to `sx` to work around MUI v7's stricter overload resolution.
  - Replaced the removed `containedPrimary` / `outlinedPrimary` style
    override keys on `MuiButton` with class-selector rules under `root`.
  - Corrected icon import path from `CheckCircleOutline` to
    `CheckCircleOutlined` to match the published `@mui/icons-material`
    module names.
  - Tightened the navigation item discriminated union in `Header.tsx`
    so `openMenu` receives a narrowed `'services' | 'industries'` key.

### Verified
- `npm run build` produces a clean production bundle
  (`dist/index.html`, `dist/assets/index-*.js`).
