# Current Architecture

How the app works today, on `main` plus the open layout pull request ([#12](https://github.com/giddy-elysium/home-comic-system/pull/12)). For setup steps, see the [README](https://github.com/giddy-elysium/home-comic-system#readme).

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) with React 19 and TypeScript, on Node.js 24.
- SQLite through [better-sqlite3](https://github.com/WiseLibs/better-sqlite3), with [Drizzle ORM](https://orm.drizzle.team/) for the schema and migrations.
- Input validation with [zod](https://zod.dev/).
- CI on GitHub Actions: lint, typecheck, tests and build.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/app/` | The single page (`page.tsx`), layout, global styles, and the Server Actions that save changes (`actions.ts`). |
| `src/components/dashboard/` | The one screen, split into header stats, series rail, issue panel and cover wall. |
| `src/lib/` | The series catalogue (`catalog.ts`), collection types (`collection.ts`), database reads and writes (`collection-store.ts`), and the browser import parser (`browser-import.ts`, in [#35](https://github.com/giddy-elysium/home-comic-system/pull/35)). |
| `src/db/` | The connection, schema, migrations and seed JSON for the catalogue. |
| `tests/` | Tests against temporary databases, in [#35](https://github.com/giddy-elysium/home-comic-system/pull/35). |
| `data/` | Your `collection.db`. It is never committed. |

## How data flows

1. **Page load.** `src/app/page.tsx` runs on the server. It reads every mark from SQLite and passes them, with the whole catalogue, to one client component.
2. **Marking an issue.** The screen updates straight away (`useOptimistic`). The `setIssueStatus` Server Action validates the input, saves it, and calls `revalidatePath("/")`, which renders the whole page again.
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
| `main` requires a pull request, but no checks have to pass first | [#37](https://github.com/giddy-elysium/home-comic-system/issues/37) |

## Series catalogue

The catalogue is reference data rather than your data, so for now it lives in committed JSON files. Each series has an entry in `src/lib/catalog.ts` that points at its file in `src/db/seed/catalog/`.

`npm run sync:series` refreshes A Man Among Ye from Image Comics. New Mutants data is maintained by hand. Validating refreshes is tracked in [#44](https://github.com/giddy-elysium/home-comic-system/issues/44).

## Cover images

Covers load from the publishers' sites through Next.js image optimization, which resizes them for the screen. The allowed sites are listed under `images.remotePatterns` in `next.config.mjs`. A series whose covers come from another site needs that site added there.
