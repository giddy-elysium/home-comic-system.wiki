# Architecture Decisions

Short records of the decisions that shape the code. A decision is never edited after it is accepted. To change it, add a new record that supersedes it.

| # | Decision | Status |
| --- | --- | --- |
| 001 | Store the collection in a local SQLite file | Accepted |
| 002 | Write through Server Actions that validate with zod | Accepted |
| 003 | Build the UI with Tailwind CSS and shadcn/ui | Accepted, built in [#16](https://github.com/giddy-elysium/home-comic-system/issues/16) |
| 004 | Keep stable ids separate from printed issue labels | Accepted, built in [#15](https://github.com/giddy-elysium/home-comic-system/issues/15) |
| 005 | Blend the three design directions, with the editorial shelf as the base | Accepted, from [#68](https://github.com/giddy-elysium/home-comic-system/issues/68) |
| 006 | Design and build V1 for desktop only, and park phone decisions | Accepted, parked in [#84](https://github.com/giddy-elysium/home-comic-system/issues/84) |
| 007 | Keep every page in the URL, with a desktop top bar for navigation | Accepted, from [#70](https://github.com/giddy-elysium/home-comic-system/issues/70) |
| 008 | Share one set of design tokens and components across every screen | Accepted, from [#72](https://github.com/giddy-elysium/home-comic-system/issues/72) |
| 009 | Move to the Drizzle 1.0 release candidate before the v0.6.0 migrations | Accepted, from [#95](https://github.com/giddy-elysium/home-comic-system/issues/95) |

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
- **Decision:** every publisher, run, issue and edition has two identities that never change:
  - a number `id`, which other tables link to
  - a text `key` for addresses, written in the seed rather than worked out from the label. Run keys are the title and start year (`x-men-1991`). Issue keys are unique within the run (`4`, `0`, `half`, `annual-1`).

  The printed label, the kind and the sort key are separate fields. Printings and covers are editions of an issue.
- **Consequences:**
  - Corrections and catalogue refreshes never break links to copies or wishlist entries.
  - The two runs used for testing were rekeyed (`new-mutants-2019`, `a-man-among-ye-2020`), and their marks were dropped rather than mapped, because they were test data. There are no redirects from the old addresses.
  - `new` can't be a key, because it names the add pages.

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

## 006: Design and build V1 for desktop only, and park phone decisions

- **Context:** the plan designed every V1 screen for phone and desktop. Designing both before anything is built doubles the design work, and the phone app approach isn't chosen until v1.1.0.
- **Decision:** V1 (up to v1.0.0) is designed, built and tested for desktop. It runs on this computer only ([#34](https://github.com/giddy-elysium/home-comic-system/issues/34)). Every phone decision is parked in [#84](https://github.com/giddy-elysium/home-comic-system/issues/84):
  - phone navigation and 390 px layouts
  - tap targets and reach by thumb
  - the one-handed shop test
  - reaching the collection from a phone ([#39](https://github.com/giddy-elysium/home-comic-system/issues/39))
- **Consequences:**
  - V1 issues check keyboard use and desktop widths instead of touch.
  - New phone ideas go on [#84](https://github.com/giddy-elysium/home-comic-system/issues/84), not on V1 issues.
  - The layouts must not rule out a phone version later, but nothing is designed for one yet.

## 007: Keep every page in the URL, with a desktop top bar for navigation

- **Context:** the proof of concept has one page. V1 needs search, collection, runs, issues, the wishlist and adding comics, and you must be able to go back without losing your place.
- **Decision:** the [[Page Map]]:
  - Each page has its own URL, using stable keys (`/runs/x-men-1991/issues/4`), never labels that can be corrected.
  - Search text, filters, sort, view and page number live in the query string, so reload, back and forward keep them.
  - Long collections use numbered pages, not endless scrolling.
  - Navigation is a top bar with Collection, Wishlist and Add, a search box that is always visible (<kbd>/</kbd> focuses it), and Settings behind a gear.
  - `/` redirects to `/collection`.
- **Consequences:**
  - Runs and issues need URL keys that never change ([#15](https://github.com/giddy-elysium/home-comic-system/issues/15)).
  - Quick toggles save in place, so marking an issue never loses your place.
  - A home page can take `/` later without breaking links.

## 008: Share one set of design tokens and components across every screen

- **Context:** the proof of concept has one hand-written stylesheet. It crops covers, and its status buttons don't show which state is on.
- **Decision:** the [[Design System]]:
  - **Colour tokens** for light (paper, ink and rust) and dark (near-black and yellow), every pairing at WCAG 2.2 AA.
  - **Fonts:** Source Serif 4 for headings and Inter for text, built in with `next/font`.
  - **A spacing scale.**
  - **Covers** are never cropped, with nothing drawn over the art.
  - **Status labels** with an icon and a word: Owned filled green, Wanted filled yellow, Missing a dashed outline.
  - **One set of components**, with defined states for saving and a failed save.
- **Consequences:**
  - [#16](https://github.com/giddy-elysium/home-comic-system/issues/16) builds these as Tailwind tokens and shadcn/ui components (decision 003), and adds no colours or sizes of its own.
  - The screen designs ([#75](https://github.com/giddy-elysium/home-comic-system/issues/75) to [#82](https://github.com/giddy-elysium/home-comic-system/issues/82)) use only these tokens and components.
  - Each cover's width and height must be stored ([#15](https://github.com/giddy-elysium/home-comic-system/issues/15)).

## 009: Move to the Drizzle 1.0 release candidate before the v0.6.0 migrations

- **Context:** Drizzle 0.x (`drizzle-orm` 0.45, `drizzle-kit` 0.31) pulls in the deprecated `@esbuild-kit` packages, and needed an override to avoid a vulnerable esbuild. Drizzle 1.0 changes the migrations folder layout and the relational query API, but it is still a release candidate (1.0.0-rc.6). v0.6.0 adds the migrations for stable ids ([#15](https://github.com/giddy-elysium/home-comic-system/issues/15)) and variants ([#14](https://github.com/giddy-elysium/home-comic-system/issues/14)).
- **Decision:** use the 1.0 release candidate now, so the new migrations are written in its layout from the start, instead of converting them after 1.0 ships.
  - `drizzle-orm` and `drizzle-kit` are pinned to the same exact version, with no `^`, and move together.
  - The existing migration was converted with `drizzle-kit up`. Relational queries use `defineRelations` and object `where` filters.
- **Consequences:**
  - A release candidate can still change, so each Drizzle upgrade is its own change and must pass the upgrade tests for databases from 0.3.0, 0.4.0 and 0.5.0.
  - The project moves to the final 1.0 when it ships.
  - 1.0 can use Node's built-in SQLite once it is stable, which would remove the native better-sqlite3 add-on.
