# Angular Test Project

A modern Angular 21 SPA with Tailwind CSS, lazy-loaded routes, and scalability-focused setup. Built for high traffic and smooth single-page app experience.

---

## Table of contents

- [Prerequisites](#prerequisites)
- [Project setup](#project-setup)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Development guide & rules](#development-guide--rules)
- [Testing & quality](#testing--quality)
- [Build & deploy](#build--deploy)
- [Further reading](#further-reading)

---

## Prerequisites

- **Node.js** 20.x or 22.x (LTS)
- **npm** 10.x (comes with project `packageManager`)

Check versions:

```bash
node -v
npm -v
```

---

## Project setup

### 1. Clone and install

```bash
git clone <repository-url>
cd angular-test-project
npm install
```

### 2. Run locally

```bash
npm start
```

App runs at **http://localhost:4200**. Changes reload automatically.

### 3. Production build

```bash
npm run build
```

Output is in `dist/angular-test-project/browser`. Serve that folder (or use a CDN) for production.

---

## Scripts

| Command              | Description                                       |
| -------------------- | ------------------------------------------------- |
| `npm start`          | Start dev server (default: http://localhost:4200) |
| `npm run build`      | Production build (optimized, hashed assets)       |
| `npm run watch`      | Build in watch mode (development)                 |
| `npm test`           | Run unit tests (Vitest)                           |
| `npm run lint`       | Run ESLint                                        |
| `npm run lint:check` | Lint with zero warnings (use in CI)               |
| `npm run lint:fix`   | Auto-fix lint issues where possible               |

---

## Project structure

```
angular-test-project/
├── src/
│   ├── app/
│   │   ├── app.ts              # Root component (shell: header, router-outlet, footer)
│   │   ├── app.html
│   │   ├── app.config.ts       # App config (router, HttpClient, preloading)
│   │   ├── app.routes.ts       # Lazy-loaded route definitions
│   │   ├── layout/
│   │   │   ├── header/         # App header
│   │   │   └── footer/         # App footer
│   │   └── pages/
│   │       └── home/           # Home page (lazy-loaded)
│   ├── index.html
│   ├── main.ts                 # Bootstrap
│   └── styles.scss             # Global styles (Tailwind)
├── docs/
│   ├── DEVELOPER-GUIDE.md      # Conventions and rules
│   └── SCALABILITY-AND-DEPLOYMENT.md
├── angular.json
├── tailwind.config.js
├── eslint.config.js
├── .prettierrc
└── .editorconfig
```

- **Standalone components only** – no NgModules.
- **Lazy loading** – each page is a route with `loadComponent()` so chunks stay small.
- **Layout** – `header` and `footer` are in the shell; page content goes in `<router-outlet>`.

---

## Development guide & rules

Any developer on this project should follow these so the codebase stays consistent and maintainable.

### Code style

- **Prettier** – Use project settings (`.prettierrc`): single quotes, 100-character line width. Enable _Format on Save_ in your editor.
- **EditorConfig** – Use `.editorconfig`: 2 spaces, UTF-8, trim trailing whitespace, final newline.

### ESLint (must pass before commit)

- Run `npm run lint:check` (zero warnings allowed in CI).
- Fix automatically where possible: `npm run lint:fix`.

**Rules you must follow:**

| Rule                                 | Requirement                                                      |
| ------------------------------------ | ---------------------------------------------------------------- |
| `@typescript-eslint/no-explicit-any` | No `any`; use proper TypeScript types.                           |
| `max-lines-per-function`             | Max 50 lines per function (blank lines and comments excluded).   |
| `max-lines`                          | Max 300 lines per file (blank lines and comments excluded).      |
| `template/no-negated-async`          | In templates, avoid negated async pipe (e.g. `!(obs \| async)`). |

### Naming and structure

- **One folder per component.** Example: `src/app/pages/home/` contains `home.ts`, `home.html`, `home.scss`.
- **Selectors** use the `app-` prefix (e.g. `app-header`, `app-landing`).
- **File names** match the component name (e.g. `home.ts` for `HomeComponent`).

### Adding a new page

1. In `src/app/app.routes.ts`, add a lazy route:

   ```ts
   {
     path: 'about',
     loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
   },
   ```

2. Create the page under `src/app/pages/<name>/` with:
   - `<name>.ts` – standalone component
   - `<name>.html` – template
   - `<name>.scss` – styles (optional)

3. Follow the same standalone pattern as `home` (see `src/app/pages/home/`).

### Before you commit

Run and ensure all pass:

```bash
npm run lint:check
npm test
npm run build
```

---

## Testing & quality

- **Unit tests** – Vitest; specs next to components (e.g. `home.spec.ts`).
- **Linting** – ESLint + Angular ESLint (TypeScript and templates).
- **Bundle budgets** – Production build will fail if initial or lazy chunks exceed configured limits (see `angular.json`).

---

## Build & deploy

- **Development:** `npm start` (no optimization, source maps on).
- **Production:** `npm run build` → output in `dist/angular-test-project/browser`. Use for static hosting or behind a CDN.
- For high traffic and global users, see **[docs/SCALABILITY-AND-DEPLOYMENT.md](docs/SCALABILITY-AND-DEPLOYMENT.md)** (CDN, caching, optional PWA).

---

## SEO

The app is **SEO-friendly**: SSR/prerender, per-route meta tags (title, description, Open Graph, Twitter Card), `robots.txt`, `sitemap.xml`, and semantic HTML. See **[docs/SEO.md](docs/SEO.md)** for setup and how to add titles/descriptions for new routes.

## Further reading

| Document                                                                 | Purpose                                                 |
| ------------------------------------------------------------------------ | ------------------------------------------------------- |
| [docs/DEVELOPER-GUIDE.md](docs/DEVELOPER-GUIDE.md)                       | Conventions and rules (short reference).                |
| [docs/SCALABILITY-AND-DEPLOYMENT.md](docs/SCALABILITY-AND-DEPLOYMENT.md) | Scaling to high traffic and deployment tips.            |
| [docs/SEO.md](docs/SEO.md)                                               | SEO setup, meta tags, SSR, and crawler files.           |
| [docs/PERFORMANCE.md](docs/PERFORMANCE.md)                               | Lighthouse performance: run audits on production build. |

---

## Tech stack

- **Angular** 21 (standalone components, signals-ready)
- **Tailwind CSS** 3
- **TypeScript** 5.9
- **ESLint** + **Prettier**
- **Vitest** (unit tests)
