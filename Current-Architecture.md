# Current Architecture

How the app works today, as of [v0.4.0](https://github.com/giddy-elysium/home-comic-system/releases/tag/v0.4.0). For setup steps, see the [README](https://github.com/giddy-elysium/home-comic-system#readme).

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) with React 19 and TypeScript, on Node.js 24.
- SQLite through [better-sqlite3](https://github.com/WiseLibs/better-sqlite3), with [Drizzle ORM](https://orm.drizzle.team/) for the schema and migrations.
- Input validation with [zod](https://zod.dev/).
- CI on GitHub Actions: lint, typecheck, tests and build.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/app/` | The pages: Collection (`collection/`), Run and Issue (`runs/`), not found and errors. Also the layout with the top bar, the theme tokens (`globals.css`), and the Server Actions that save changes (`actions.ts`). |
| `src/components/` | `ui/`: the design system components. `shell/`: the top bar, search box and breadcrumbs. `collection/`: cover cards and the owned and wanted control. |
| `src/lib/` | The series catalogue (`catalog.ts`), collection types (`collection.ts`), database reads and writes (`collection-store.ts`), and the browser import parser (`browser-import.ts`). |
| `src/db/` | The connection, schema, migrations and seed JSON for the catalogue. |
| `tests/` | Tests against temporary databases (`npm test`). |
| `data/` | Your `collection.db`. It is never committed. |

## How data flows

1. **Page load.** Each page is a server component. It reads the marks it needs from SQLite and the catalogue, and renders on the server. The layout also reads the wanted count for the top bar.
2. **Marking an issue.** The owned and wanted control updates straight away (`useOptimistic`). The `setIssueStatus` Server Action validates the input, saves it, and calls `revalidatePath("/", "layout")`, so every page and the top bar show the change. If the save fails, the control shows **Try again**.
3. **Upgrading from 0.3.0.** Marks that 0.3.0 kept in the browser are sent once to `importBrowserMarks`. It inserts them without overwriting existing marks, and then the browser copy is removed.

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
| The A Man Among Ye covers are 1200×630 social-media images, cropped to 2:3 on screen | [#36](https://github.com/giddy-elysium/home-comic-system/issues/36), [#16](https://github.com/giddy-elysium/home-comic-system/issues/16) |
| Every save renders the whole page again, and the whole catalogue goes to the browser | [#31](https://github.com/giddy-elysium/home-comic-system/issues/31), [#29](https://github.com/giddy-elysium/home-comic-system/issues/29) |
| No login, so the app is only safe on one trusted machine | [#39](https://github.com/giddy-elysium/home-comic-system/issues/39), [#34](https://github.com/giddy-elysium/home-comic-system/issues/34) |

## Series catalogue

The catalogue is reference data rather than your data, so for now it lives in committed JSON files. Each series has an entry in `src/lib/catalog.ts` that points at its file in `src/db/seed/catalog/`.

`npm run sync:series` refreshes A Man Among Ye from Image Comics. New Mutants data is maintained by hand. Validating refreshes is tracked in [#44](https://github.com/giddy-elysium/home-comic-system/issues/44).

## Cover images

Covers load from the publishers' sites through Next.js image optimization, which resizes them for the screen. The allowed sites are listed under `images.remotePatterns` in `next.config.mjs`. A series whose covers come from another site needs that site added there.
