# Architecture Decisions

Short records of the decisions that shape the code. A decision is never edited after it is accepted. To change it, add a new record that supersedes it.

| # | Decision | Status |
| --- | --- | --- |
| 001 | Store the collection in a local SQLite file | Accepted |
| 002 | Write through Server Actions that validate with zod | Accepted |
| 003 | Build the UI with Tailwind CSS and shadcn/ui | Accepted, built in [#16](https://github.com/giddy-elysium/home-comic-system/issues/16) |
| 004 | Keep stable ids separate from printed issue labels | Proposed, implemented in [#15](https://github.com/giddy-elysium/home-comic-system/issues/15) |

## 001: Store the collection in a local SQLite file

- **Context:** 0.3.0 kept marks in the browser, so clearing browser data lost them, and each browser had a different collection.
- **Decision:** one SQLite file on the server (`data/collection.db`), using better-sqlite3 and Drizzle migrations that run on start-up. It was chosen over Postgres because it needs no server and you back it up by copying a file.
- **Consequences:**
  - Single-machine by default. Network or phone access needs [#39](https://github.com/giddy-elysium/home-comic-system/issues/39) and [#34](https://github.com/giddy-elysium/home-comic-system/issues/34).
  - better-sqlite3 needs prebuilt binaries for Windows ([#38](https://github.com/giddy-elysium/home-comic-system/issues/38)).

## 002: Write through Server Actions that validate with zod

- **Context:** the old API routes had no shared validation.
- **Decision:** all writes go through Server Actions. Each one validates and bounds its input with zod and checks it against the catalogue before touching the database.
- **Consequences:**
  - The database is only reached on the server.
  - Actions are tested through the logic they call. Browser-level tests arrive with [#47](https://github.com/giddy-elysium/home-comic-system/issues/47).

## 003: Build the UI with Tailwind CSS and shadcn/ui

- **Context:** one hand-written stylesheet, no shared components, and accessibility gaps ([#16](https://github.com/giddy-elysium/home-comic-system/issues/16)).
- **Decision:** Tailwind CSS design tokens, with shadcn/ui components copied into the repo, so they can be changed freely.
- **Consequences:** there's a short migration of the current screen, then consistent, accessible controls on every new screen.

## 004: Keep stable ids separate from printed issue labels

- **Context:** issues are identified by a positive whole number today, which can't express #0, #½, annuals or printings.
- **Decision (proposed):** every issue and edition has an internal id that never changes. The printed label and the sort key are separate fields.
- **Consequences:**
  - Corrections and catalogue refreshes never break links to copies or wishlist entries.
  - Existing marks need a one-time mapping ([#14](https://github.com/giddy-elysium/home-comic-system/issues/14)).
