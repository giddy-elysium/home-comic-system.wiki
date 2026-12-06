# Page Map

Every page V1 needs, its URL, what it shows, and how collectors move between pages. It is the reference for the navigation ([#18](https://github.com/giddy-elysium/home-comic-system/issues/18)) and the screen designs ([#75](https://github.com/giddy-elysium/home-comic-system/issues/75)–[#82](https://github.com/giddy-elysium/home-comic-system/issues/82)). Planned in [#70](https://github.com/giddy-elysium/home-comic-system/issues/70).

## Navigation

V1 is designed for desktop. Phone layouts are parked until after V1 ([#84](https://github.com/giddy-elysium/home-comic-system/issues/84)).

- **Main navigation:** a top bar with Collection, Wishlist and Add, and a search box that is always visible. Press <kbd>/</kbd> to focus it.
- **Settings:** a gear icon in the top bar.
- **Going back:** breadcrumbs (Collection › X-Men (1991) › #4), and the browser back button.

Run, Issue and the copy forms are detail pages. They are not in the top bar: you reach them from a list. The highlighted section comes from the URL (see [[Screen Navigation]]).

```mermaid
flowchart LR
  Collection --> Run
  Search --> Run
  Search --> Issue
  Wishlist --> Issue
  Run --> Issue
  Issue --> CopyForm[Add or edit a copy]
  Wishlist -- I bought it --> CopyForm
  Add --> Run
  Add --> NewRun[Add a series]
  NewRun --> NewIssues[Add issues]
  NewIssues --> Run
  Settings
```

## Pages

URLs use **stable keys** that never change when a label is corrected, such as `x-men-1991` for a run. Everything a collector picks (search text, filters, sort, view, page) is in the query string, so reload, back and forward, and sharing a link all keep it.

| Page | URL | Purpose | Main content | Links out |
| --- | --- | --- | --- | --- |
| **Collection** | `/collection`<br>`?view=shelves\|list&q=&publisher=&kind=&read=&sort=&page=` | Browse what I own at home | Shelves: one row of uncropped covers per run, with progress. List: one compact row per run or issue. Filter sidebar. | Run, Issue, Add |
| **Search** | `/search?q=` | Answer "do I own this, which cover?" | Field focused on open. Results grouped by run (title, publisher, start year), each issue with its covers and a large owned or wanted label. | Run, Issue (with the cover selected) |
| **Run** | `/runs/{run}`<br>`?show=all\|missing\|owned\|wanted&view=grid\|list` | See a run's progress and gaps | Header: title, publisher, years, "12 of 20" progress. Issues in order, annuals and specials after the main run, upcoming issues marked and not counted. Quick toggles for owned and wanted on each issue. | Issue, Add issues (for a series I added) |
| **Issue** | `/runs/{run}/issues/{issue}`<br>`?cover={edition}` | See every cover and my copies | All covers, uncropped, each with owned or wanted. My copies in a details table (grade, certificate, box). Read or unread and rating. Previous and next issue. | Add a copy, Edit a copy, previous and next issue, Run |
| **Add or edit a copy** | `/runs/{run}/issues/{issue}/copies/new?cover=&from=wishlist`<br>`/copies/{copy}` | Record a physical copy | Cover (or unknown), grade, certificate, signature, box, price paid, purchase date, notes. A dialog over the issue page. | Back to where it was opened from |
| **Wishlist** | `/wishlist?q=&sort=` | See what I'm hunting for | Wanted issues and covers grouped by run. **I bought it** on each entry. | Issue, Add a copy (from the wishlist) |
| **Add a comic** | `/add?q=` | Start from the catalogue, so I don't create a duplicate | Search of the catalogue. If the run isn't there: **Add a series**. | Run, Add a series |
| **Add a series** | `/runs/new` | Add a run the catalogue doesn't know | Publisher, title, start year. Warns and links to the existing run if the title and year already exist. | Add issues |
| **Add issues** | `/runs/{run}/issues/new` | Add issues to a run I created | Printed label or a range (`1-10`), release date if known, optional cover image. | Run |
| **Settings** | `/settings` | Look after my data and the app | Theme (light, dark or system). Back up and restore ([#28](https://github.com/giddy-elysium/home-comic-system/issues/28)). Import marks from 0.3.0. | None |

`/` opens the Collection. It redirects rather than showing the collection itself, so a home page can take `/` later without breaking links.

## In the app (v0.5.0)

Every page above exists in the app. Parts marked **Preview** show sample data and don't save yet; they become real in v0.7.0 and v0.8.0.

| Collection | Run | Issue: Cover A owned, Cover B wanted |
| --- | --- | --- |
| ![Collection](design/app/collection.png) | ![Run](design/app/run.png) | ![Issue](design/app/issue.png) |
| **Wishlist**, after I bought it | **Add a comic** (dark) | **Add a series** (Preview) |
| ![Wishlist](design/app/wishlist.png) | ![Add a comic](design/app/add.png) | ![Add a series](design/app/add-series.png) |
| **Add a copy**, with a failed save (Preview) | **Settings** (dark) | **Collection list** |
| ![Add a copy](design/app/copy-new.png) | ![Settings](design/app/settings.png) | ![Collection list](design/app/collection-list.png) |

## States every page has

| State | What it shows |
| --- | --- |
| **Loading** | Cover-shaped placeholders at the final size, so nothing jumps when covers arrive. |
| **Empty** | What the page is for and the one action that fills it. An empty collection links to Add a comic. An empty wishlist explains how to want an issue from a run. |
| **No results** | The search text, and links to clear filters or to Add a comic. |
| **Not found** | The run or issue no longer exists: a link to search for it. |
| **Failed to load** | What failed, and **Try again**. |
| **Failed to save** | The change stays on screen with **Try again**. A retry saves once and never creates a second copy, series or issue. |

## Flows

### 1. Check whether I own a book

| Step | Page | URL | Way back |
| --- | --- | --- | --- |
| Press <kbd>/</kbd> and type | Search | `/search` | The previous page |
| "x-men 4" | Search results | `/search?q=x-men+4` | Clear the field |
| Most answers end here: the owned or wanted label is beside each cover | | | |
| Click Cover B of #4 | Issue | `/runs/x-men-1991/issues/4?cover=b` | Back: the same results, at the same scroll position |

### 2. Browse at home and pick something to read

| Step | Page | URL | Way back |
| --- | --- | --- | --- |
| Open the app | Collection, shelves | `/collection` | |
| Filter to unread | Collection | `/collection?read=unread` | Clear the filter |
| Click a run's shelf | Run | `/runs/saga-2012` | Back: the same filters and scroll position |
| Click the next unread issue | Issue | `/runs/saga-2012/issues/7` | Back to the run, or up through the header |
| Mark it read | Issue | (same) | |

### 3. Complete a run

| Step | Page | URL | Way back |
| --- | --- | --- | --- |
| Open the run and show what's missing | Run | `/runs/x-men-1991?show=missing` | Show all |
| Mark #12 as wanted (any cover), or open it to want one cover | Run or Issue | `/runs/x-men-1991/issues/12` | Back to the missing list |
| Later, after buying it: open **Wishlist** | Wishlist | `/wishlist` | |
| Click **I bought it** | Add a copy | `/runs/x-men-1991/issues/12/copies/new?from=wishlist` | Cancel: back to the wishlist, nothing changed |
| Save | Wishlist | `/wishlist` | The entry is marked acquired and the run's progress goes up |

### 4. Add my first ten comics

| Step | Page | URL | Way back |
| --- | --- | --- | --- |
| First open: an empty collection | Collection | `/collection` | |
| Click **Add your first comic** | Add a comic | `/add` | Back to the collection |
| Search "saga": it isn't in the catalogue | Add a comic | `/add?q=saga` | |
| Click **Add a series**: Image, Saga, 2012 | Add a series | `/runs/new` | Cancel: back to the search |
| Add issues `1-10` | Add issues | `/runs/saga-2012/issues/new` | Back to the run |
| Mark the ones I own | Run | `/runs/saga-2012` | Collection |

If the run is in the catalogue, step 4 goes straight to its run page and I mark the issues I own there.

## Coming back to where I was

- **Search, filters, sort, view and page** are in the URL, so going back restores them. Nothing is kept only in memory.
- **Scroll position** is restored by the browser on back. It lands correctly because covers load into placeholders of the final size.
- **Long collections** use pages (`?page=3`) rather than endless scrolling, which can't reliably restore your place. The page is in the URL, so the page count is kept too.
- **Quick toggles** on a run or in search results save in place and don't navigate, so you never lose your place to mark an issue.

## What each page needs from the data

| Page | Needs | Covered by |
| --- | --- | --- |
| Collection | Run title, publisher, start year, a cover per run, owned and released counts, read state, when each copy was added, issue kind for the format filter | [#15](https://github.com/giddy-elysium/home-comic-system/issues/15), [#14](https://github.com/giddy-elysium/home-comic-system/issues/14), [#45](https://github.com/giddy-elysium/home-comic-system/issues/45) |
| Search | Run titles and years, printed labels, owned and wanted per cover | #15, #14, [#32](https://github.com/giddy-elysium/home-comic-system/issues/32) |
| Run | Issues in sort order with kind, release date (to mark upcoming), default cover image, and owned, wanted and read per issue | #15, #14, #45 |
| Issue | Editions with cover images, copies and their details, wishlist entries, reading status and rating, previous and next issue | #15, #14 |
| Wishlist | Entries with issue, optional edition and acquired date, grouped by run | #14 |
| Add pages | Series and issues entered by hand, marked as entered by the user | #15, [#69](https://github.com/giddy-elysium/home-comic-system/issues/69) |
| Settings | Backups | #28 |

### Gaps raised

- **On #15:**
  - URL keys for runs and issues that stay the same when a title or label is corrected.
  - A cover image for each edition, including one uploaded by the user.
  - A record of whether a series, issue or edition came from the catalogue or was entered by the user.
  - Labels that search can match as typed (`1/2` finds `½`, `annual 1` finds `Annual 1`).
- **On #14:**
  - What a quick "owned" toggle creates: one copy, with the cover unknown, or the default cover when the issue has only one.
  - Reading status is read or unread per issue. "Currently reading" is worked out per run, not stored.
