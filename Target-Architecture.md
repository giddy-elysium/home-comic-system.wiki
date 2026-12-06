# Target Architecture

Where the V1 code is heading. This page describes direction, not a finished design: each part is settled in the issue linked to it, and decisions are recorded in [[Architecture Decisions]].

## Principles

- **Your data stays yours.** One local SQLite file that you can back up and restore ([#28](https://github.com/giddy-elysium/home-comic-system/issues/28)).
- **Comics first.** Copies, locations and wishlists are ordinary entities that other collections could reuse later ([#64](https://github.com/giddy-elysium/home-comic-system/issues/64)), but nothing is generalised before there is evidence.
- **Measure before optimising.** Performance changes need before and after numbers on the same fixtures ([#31](https://github.com/giddy-elysium/home-comic-system/issues/31)).

## Layers

Everything stays inside `src/`, and each concern has one obvious home:

| Concern | Location | Responsibility |
| --- | --- | --- |
| Routes and screens | `src/app/` | Search, collection, run, issue and wishlist pages, each with its own URL ([#18](https://github.com/giddy-elysium/home-comic-system/issues/18)). Server Components read data directly. |
| Server Actions | `src/app/**/actions.ts` | The only way to write. They validate and bound input with zod, call the store, and refresh only what changed. |
| UI components | `src/components/` | shadcn/ui primitives in `ui/`, plus feature components. No database access ([#16](https://github.com/giddy-elysium/home-comic-system/issues/16)). |
| Domain rules | `src/lib/` | Pure functions with no I/O: issue label parsing and sorting, completion counting ([#45](https://github.com/giddy-elysium/home-comic-system/issues/45)), and import matching. Unit tested. |
| Catalogue and collection access | `src/lib/*-store.ts` | Queries and transactions. Server-only. |
| Persistence | `src/db/` | Schema, migrations, seed data, backup and restore. |

## Data flow

1. **Read.** Pages query only what they show, with pagination and indexes where the measurements justify them ([#29](https://github.com/giddy-elysium/home-comic-system/issues/29)). The full catalogue no longer goes to the browser.
2. **Write.** Actions run in a transaction and are safe to retry. A newer choice is never undone by an older response ([#33](https://github.com/giddy-elysium/home-comic-system/issues/33)).
3. **Import and refresh.** Every import and refresh is previewed and validated, and reports inserted, skipped and rejected counts. Ambiguous matches wait for review ([#44](https://github.com/giddy-elysium/home-comic-system/issues/44), [#24](https://github.com/giddy-elysium/home-comic-system/issues/24)).

## Deployment

V1 runs on one machine at home. Access from other devices waits for the deployment decision ([#39](https://github.com/giddy-elysium/home-comic-system/issues/39)), and network access requires authentication first ([#34](https://github.com/giddy-elysium/home-comic-system/issues/34)).

A phone app that works away from home is V2. Its approach is decided in Milestone 06 ([#52](https://github.com/giddy-elysium/home-comic-system/issues/52), [#53](https://github.com/giddy-elysium/home-comic-system/issues/53)).

## Not decided yet

- Pagination and indexing strategy: waits for the [#31](https://github.com/giddy-elysium/home-comic-system/issues/31) measurements.
- The browser test tool for the journey test ([#47](https://github.com/giddy-elysium/home-comic-system/issues/47)).
- Worker threads: only if a measured, CPU-heavy job needs one.
