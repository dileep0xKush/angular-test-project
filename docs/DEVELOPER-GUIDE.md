# Developer guide and project rules

Use this with the main **README.md** for setup. This file focuses on rules and conventions.

---

## Code style

- **Prettier:** Use the project `.prettierrc` (single quotes, 100-char line length). Enable format on save.
- **ESLint:** Run `npm run lint` and `npm run lint:fix`. CI uses `npm run lint:check` (zero warnings).

## ESLint rules (must follow)

- No `any`; use proper TypeScript types.
- Max 50 lines per function (blank lines and comments excluded).
- Max 300 lines per file (blank lines and comments excluded).
- Templates: avoid negated async.

## Adding new pages

1. Add a lazy route in `src/app/app.routes.ts` using `loadComponent()`.
2. Create a folder under `src/app/pages/<name>/` with `<name>.ts`, `<name>.html`, `<name>.scss`.
3. Use standalone components and the same pattern as `home`.

## Naming and structure

- One folder per component. Selectors use the `app-` prefix. File names match the component name.

## Before commit

Run: `npm run lint:check`, `npm test`, and `npm run build`.
