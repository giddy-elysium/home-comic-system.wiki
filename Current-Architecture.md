# Current Architecture

How the app works today, as of [v0.5.0](https://github.com/giddy-elysium/home-comic-system/releases/tag/v0.5.0). For setup steps, see the [README](https://github.com/giddy-elysium/home-comic-system#readme).

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) with React 19 and TypeScript, on Node.js 24.
- SQLite through [better-sqlite3](https://github.com/WiseLibs/better-sqlite3), with [Drizzle ORM](https://orm.drizzle.team/) for the schema and migrations.
- Input validation with [zod](https://zod.dev/).
- Styling with [Tailwind CSS](https://tailwindcss.com/) 4 and theme tokens in CSS, components in the [shadcn/ui](https://ui.shadcn.com/) pattern, and [Lucide](https://lucide.dev/) icons. See [[Design System]].
- Tests with the Node.js test runner, [jsdom](https://github.com/jsdom/jsdom) and [axe-core](https://github.com/dequelabs/axe-core) for components, and [Playwright](https://playwright.dev/) in Chrome for pages, keyboard use and journeys.
- API documentation generated from the zod definitions as OpenAPI 3.1, shown with [Scalar](https://github.com/scalar/scalar) at `/api-docs`.
- CI on GitHub Actions, on pull requests, `main` and every `release/` branch: lint, typecheck, tests with coverage, build, then the page tests.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/app/` | The pages: Collection, Search, Run and Issue (`runs/`), Wishlist, Add a comic, the copy forms (`copies/` and `runs/.../copies/`), Settings, not found and errors. Also the API reference page (`api-docs/`), the routes under `api/` (quick results, the OpenAPI document, and the Scalar script served locally), the layout with the top bar, the theme tokens (`globals.css`), and the Server Actions that save changes (`actions.ts`). See [[Page Map]]. |
| `src/components/` | `ui/`: the design system components. `shell/`: the top bar, search box and breadcrumbs. `collection/`: cover cards, the owned and wanted control, I bought it and the copy fields. `settings/`: the theme choice. |
| `src/lib/` | The series catalogue (`catalog.ts`), collection types (`collection.ts`), database reads and writes (`collection-store.ts`), search (`search.ts`), the theme setting (`theme.ts`), the API definitions and OpenAPI document (`api/`), and the browser import parser (`browser-import.ts`). |
| `src/db/` | The connection, schema, migrations and seed JSON for the catalogue. |
| `tests/` | Unit, database and component tests, against temporary databases (`npm test`). |
| `e2e/` | Page tests in Chrome: accessibility in light and dark, keyboard use, and the four [[Page Map]] journeys (`npm run test:pages`, after `npm run build`). |
| `docs/openapi.json` | A copy of the OpenAPI document, written by `npm run docs:api` and checked by the tests. |
| `data/` | Your `collection.db`. It is never committed. |

## How data flows

1. **Page load.** Each page is a server component. It reads the marks it needs from SQLite and the catalogue, and renders on the server. The layout also reads the wanted count for the top bar.
2. **Marking an issue.** The owned and wanted control updates straight away (`useOptimistic`). The `setIssueStatus` Server Action validates the input, saves it, and calls `revalidatePath("/", "layout")`, so every page and the top bar show the change. If the save fails, the control shows **Try again**.
3. **Search.** The search box asks `/api/search` for up to six quick results as you type. Enter opens `/search?q=`, grouped by run.
4. **Theme.** Settings saves System, Light or Dark in a `theme` cookie, which the layout reads to set the theme on the page.
5. **Upgrading from 0.3.0.** Marks that 0.3.0 kept in the browser are sent once to `importBrowserMarks`. It inserts them without overwriting existing marks, and then the browser copy is removed.

## Data

- **The catalogue** is reference data: two series, held in JSON files in `src/db/seed/catalog/` and listed in `src/lib/catalog.ts`.
- **Your marks** are in one table, `issue_statuses`: series id, issue number, status (`owned` or `wanted`) and when it last changed.

## Known limits

Each limit is confirmed in the code and tracked in an issue.

| Limit | Tracked in |
| --- | --- |
| An issue is a positive whole number, so #0, #½, annuals and printings can't be stored | [#15](https://github.com/giddy-elysium/home-comic-system/issues/15) |
| Release dates are stored in two formats, and some are blank | [#15](https://github.com/giddy-elysium/home-comic-system/issues/15) |
| One status per issue: you can't own Cover A and want Cover B, or record read separately from owned | [#14](https://github.com/giddy-elysium/home-comic-system/issues/14) |
| The A Man Among Ye covers are 1200×630 social-media images. They are shown whole, so they look wide rather than like covers | [#36](https://github.com/giddy-elysium/home-comic-system/issues/36) |
| Copies, cover choice, reading, adding series and issues, and backup are Preview screens with sample data | [#46](https://github.com/giddy-elysium/home-comic-system/issues/46), [#22](https://github.com/giddy-elysium/home-comic-system/issues/22), [#69](https://github.com/giddy-elysium/home-comic-system/issues/69), [#28](https://github.com/giddy-elysium/home-comic-system/issues/28) |
| Every save renders the whole page again, and the whole catalogue goes to the browser | [#31](https://github.com/giddy-elysium/home-comic-system/issues/31), [#29](https://github.com/giddy-elysium/home-comic-system/issues/29) |
| No login, so the app is only safe on one trusted machine | [#39](https://github.com/giddy-elysium/home-comic-system/issues/39), [#34](https://github.com/giddy-elysium/home-comic-system/issues/34) |

## Series catalogue

The catalogue is reference data rather than your data, so for now it lives in committed JSON files. Each series has an entry in `src/lib/catalog.ts` that points at its file in `src/db/seed/catalog/`.

`npm run sync:series` refreshes A Man Among Ye from Image Comics. New Mutants data is maintained by hand. Validating refreshes is tracked in [#44](https://github.com/giddy-elysium/home-comic-system/issues/44).

## Cover images

Covers load from the publishers' sites through Next.js image optimization, which resizes them for the screen. The allowed sites are listed under `images.remotePatterns` in `next.config.mjs`. A series whose covers come from another site needs that site added there.
