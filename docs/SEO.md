# SEO setup

This project is configured for search-engine and social sharing.

## What’s in place

### Server-side rendering (SSR) & prerender

- **SSR** is enabled via `@angular/ssr`. The app is rendered on the server so crawlers receive full HTML.
- The **home route** is **prerendered** (static HTML at build time). See `src/app/app.routes.server.ts` and add more routes or change `RenderMode` (e.g. `RenderMode.Server` for dynamic pages).

### Meta tags and titles

- **Default meta** in `src/index.html`: description, robots, canonical, Open Graph, Twitter Card.
- **Per-route SEO** is driven by `SeoTitleStrategy` (`src/app/core/seo/seo-title.strategy.ts`). It sets:
  - Document title
  - `meta name="description"`
  - Open Graph: `og:title`, `og:description`, `og:type`, optional `og:image`
  - Twitter Card: `twitter:title`, `twitter:description`, optional `twitter:image`

**Adding or changing SEO for a route:** set `data` on the route in `src/app/app.routes.ts`:

```ts
{
  path: 'about',
  loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
  data: {
    title: 'About | Angular Test Project',
    description: 'Short description for search results and social shares.',
    image: 'https://yoursite.com/assets/og-about.jpg',  // optional
  },
},
```

### Crawler files

- **`public/robots.txt`** – Allows all crawlers and points to the sitemap. Copied to the build output.
- **`public/sitemap.xml`** – Sample sitemap. **Before go-live:** replace `https://yoursite.com/` with your real base URL and add more `<url>` entries for each public route.

### Semantic HTML and accessibility

- **One `<h1>` per page** (e.g. home hero).
- **Sections** use `aria-labelledby` and heading IDs where useful.
- **Navigation** uses `<nav>` and `aria-label` (e.g. “Main navigation”, “Footer links”).
- **Links** use `routerLink` for in-app navigation and `href="#anchor"` for in-page anchors (e.g. `#features`).
- **Screen-reader-only** utility: `.sr-only` in `src/styles.scss` for headings that describe sections without extra visible text.

## Deploy and production

1. **Build:** `npm run build`. Output is in `dist/angular-test-project/` (browser + server).
2. **Serve:** Use the Node server (e.g. `node dist/angular-test-project/server/server.mjs`) or a platform that runs the Angular SSR server. Static assets and prerendered pages are served with the app.
3. **Canonical and sitemap:** Set your production base URL. You can:
   - Replace the placeholder in `public/sitemap.xml` and redeploy.
   - Or generate `sitemap.xml` and canonical URLs at runtime (e.g. from environment config) if you need a single source of truth.
4. **Open Graph image:** For best social previews, add an image (e.g. 1200×630) and set `data.image` on the route or use a default in `index.html`.

## Checking SEO

- **View page source** (after build/serve): You should see full HTML with meta tags and content, not only `<app-root></app-root>`.
- **Lighthouse** (Chrome DevTools): Run the SEO (and Accessibility) audit.
- **Social debuggers:** Use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and [Twitter Card Validator](https://cards-dev.twitter.com/validator) with your production URL.
