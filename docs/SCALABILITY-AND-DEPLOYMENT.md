# Scalability & deployment (high-traffic / million users)

This app is set up to scale to high traffic and run smoothly as an SPA.

## What’s in place

- **Lazy-loaded routes** – Only the shell (header, footer, router) loads first. Page chunks (e.g. home) load on demand, keeping the initial bundle small and cache-friendly.
- **Router preloading** – After the first load, other route chunks are preloaded in the background so navigation feels instant.
- **Scroll restoration** – Scroll position and anchor scrolling are enabled for a consistent SPA experience.
- **HttpClient with fetch** – When you add API calls, `provideHttpClient(withFetch())` uses the Fetch API for better behavior and scalability.
- **Production build** – Optimized build with hashed filenames and bundle size budgets to avoid regressions.

## For millions of users (deployment)

1. **Serve over a CDN** – Put `dist/angular-test-project/browser` (or your build output) behind a CDN (Cloudflare, Fastly, AWS CloudFront, etc.) so static assets are cached at the edge and scale globally.
2. **Caching headers** – Configure your CDN or server so:
   - Hashed files (e.g. `main-*.js`, `styles-*.css`) are cached long-term (e.g. 1 year).
   - `index.html` is not cached (or has a short cache) so users always get the latest entry point and script references.
3. **HTTPS** – Use HTTPS everywhere; required for many CDN and browser features.
4. **Optional: PWA** – For repeat visits and offline, add `@angular/service-worker` and enable the service worker in the production build. Then the worker can cache app and API responses.

## Adding more pages

Use the same pattern so every page is a separate chunk:

```ts
// In app.routes.ts
{
  path: 'about',
  loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent),
},
```

Preloading will load these chunks in the background after the app is idle.
