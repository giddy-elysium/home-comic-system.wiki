# Architecture Decisions

Short records of the decisions that shape the code. A decision is never edited after it is accepted. To change it, add a new record that supersedes it.

| # | Decision | Status |
| --- | --- | --- |
| 001 | Store the collection in a local SQLite file | Accepted |
| 002 | Write through Server Actions that validate with zod | Accepted |
| 003 | Build the UI with Tailwind CSS and shadcn/ui | Accepted, built in [#16](https://github.com/giddy-elysium/home-comic-system/issues/16) |
| 004 | Keep stable ids separate from printed issue labels | Proposed, implemented in [#15](https://github.com/giddy-elysium/home-comic-system/issues/15) |
| 005 | Blend the three design directions, with the editorial shelf as the base | Accepted, from [#68](https://github.com/giddy-elysium/home-comic-system/issues/68) |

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

## 005: Blend the three design directions, with the editorial shelf as the base

- **Context:** three directions for the Collection screen were compared in [[Design Directions]]: contemporary comic shop, editorial shelf and collector's archive. Each was strongest at something different.
- **Decision:** a blend.
  - **From B, editorial shelf (the base):** the light theme, the calm layout, serif display headings, runs shown as shelves with a progress line, and uncropped covers as the hero.
  - **From A, comic shop:**
    - **the dark theme:** near-black background with a bright accent
    - **big, high-contrast status labels** (Owned, Wanted, Missing), placed below or beside the cover, never over the art
    - an energetic accent for what's new
  - **From C, collector's archive:**
    - the compact **List** view: a thumbnail, title and issue, cover, status and box on one line
    - the filter sidebar on desktop
    - the copy details table on the issue page: grade, certificate and box
- **Not taken:** A's labels over the cover art and its condensed all-caps headings; C's spreadsheet look as the default view; B's small status dots.
- **Consequences:** [#72](https://github.com/giddy-elysium/home-comic-system/issues/72) turns this into colours, type and components for both themes, and [#71](https://github.com/giddy-elysium/home-comic-system/issues/71) applies it to each screen.
