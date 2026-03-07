# Performance & Lighthouse

## Why diagnostics show “Minify JavaScript”, “Minify CSS”, “Unused JS”

These Lighthouse diagnostics appear when you run the audit against **`ng serve`** (development).

- In **development**, the build is **not** minified and includes extra code (e.g. for HMR), so you see:
  - **Minify JavaScript** (e.g. “Est savings 609 KiB”)
  - **Minify CSS** (e.g. “Est savings 2 KiB”)
  - **Reduce unused JavaScript** (e.g. “Est savings 1,862 KiB”)

In a **production** build (`npm run build`), the app is already optimized:

- JS and CSS are **minified**
- **Tree-shaking** and bundling reduce unused code
- Output is hashed and cached (e.g. `main-XXX.js`)

So to get accurate **Performance** and **Diagnostics** scores, run Lighthouse against the **production** build, not the dev server.

## How to run Lighthouse on the production build

1. Build and serve production locally:

   ```bash
   npm run serve:prod
   ```

   This runs `ng build` then starts the Node server (default: **http://localhost:4000**).

2. Open **http://localhost:4000** (or **http://127.0.0.1:4000**).

3. In Chrome DevTools, open **Lighthouse**, choose “Performance” (and any other categories), then **Analyze page load**.

You should see:

- **Minify JavaScript** and **Minify CSS** passing (or much smaller savings).
- **Reduce unused JavaScript** improved (smaller bundles and better tree-shaking).

## Back/forward cache (bfcache)

“Page prevented back/forward cache restoration” can show up in development or due to extensions. This project does **not** add `beforeunload` / `unload` listeners. If it still appears:

- Run the audit on the **production** build (as above).
- Try in an **incognito** window with extensions disabled.
- Check Chrome’s **Application** → **Back/forward cache** (or the bfcache panel) for the exact reason.

## Long tasks and user timings

“Avoid long main-thread tasks” and “User Timing marks and measures” are informational. Long tasks are common during initial load; the production build keeps them shorter. User timings come from the framework and are normal.

## Summary

| Diagnostic              | In dev (`ng serve`)      | In prod (`npm run serve:prod`)   |
|-------------------------|--------------------------|-----------------------------------|
| Minify JavaScript       | Fails (not minified)     | Passes                            |
| Minify CSS              | May warn                 | Passes                            |
| Reduce unused JavaScript| Large “savings”          | Much smaller / passes             |
| Back/forward cache      | Can fail (dev/plugins)    | Often passes when tested in prod  |

Use **`npm run serve:prod`** and audit **http://localhost:4000** for realistic Performance and Diagnostics results.
