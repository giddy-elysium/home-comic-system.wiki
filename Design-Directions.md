# Design Directions: the Collection screen

Three possible directions for the app's look, for [#68](https://github.com/giddy-elysium/home-comic-system/issues/68). All three show **the same collection**, including the hard cases: two X-Men runs with the same title, #½, an annual, a variant cover, a 2nd printing, missing issues, and A Man Among Ye's **landscape** covers. No cover is cropped in any direction.

Covers are drawn placeholders, with real aspect ratios but no artwork, so these pages can be public. The real app shows the actual covers.

## A. Contemporary comic shop

Dark, loud and energetic: racks of covers with price-tag-style labels.

| Phone | Desktop |
| --- | --- |
| ![Comic shop on a phone](design/collection-directions/a-comic-shop-phone.png) | ![Comic shop on a desktop](design/collection-directions/a-comic-shop-desktop.png) |

## B. Editorial shelf

Calm and led by the artwork: each run is a shelf, the covers are the hero, and a thin line shows progress.

| Phone | Desktop |
| --- | --- |
| ![Editorial shelf on a phone](design/collection-directions/b-editorial-shelf-phone.png) | ![Editorial shelf on a desktop](design/collection-directions/b-editorial-shelf-desktop.png) |

## C. Collector's archive

Compact and inventory-style: every copy in a row, with cover, grade and box, and filters down the side.

| Phone | Desktop |
| --- | --- |
| ![Collector's archive on a phone](design/collection-directions/c-collectors-archive-phone.png) | ![Collector's archive on a desktop](design/collection-directions/c-collectors-archive-desktop.png) |

## How they compare

| What matters | A. Comic shop | B. Editorial shelf | C. Collector's archive |
| --- | --- | --- | --- |
| Browsing covers at home | Good, but labels sit over the art | **Best**: covers lead, and runs read as shelves | Weak: thumbnails only |
| "Do I own this cover?" in a shop, one-handed | Good: big, bold labels | Fair: small status dots | **Best**: cover, status and box on one line |
| 1,500+ items | Busy: lots of colour and repetition | Needs the list view at scale | **Best**: dense, sortable |
| First ten comics | Feels empty and loud | **Best**: a short shelf still looks good | Feels like a spreadsheet |
| Shows run progress | Count only | **Count and line** | Not on this screen |
| Readability and accessibility | Condensed capitals are harder to read | Good contrast, but small captions need care | Good, but small text on phones needs care |
| Own identity | Strong, but close to generic "comic" styling | **Distinctive and calm** | Generic |

## Decision: a blend of all three

All three are kept for what each does best, with the editorial shelf as the base. Details are in [[Architecture Decisions]] (005):

- **B, editorial shelf:** the light theme, the calm layout, runs as shelves with progress, and covers as the hero.
- **A, comic shop:** the dark theme, and big, high-contrast status labels placed beside covers rather than over them.
- **C, collector's archive:** the compact List view, the filter sidebar, and copy details on the issue page.

## Original recommendation

**B, the editorial shelf, as the app's identity, using C's compact rows as the List view.** The grid and list views are already planned in [#20](https://github.com/giddy-elysium/home-comic-system/issues/20).

From A, keep only the idea of **big, high-contrast status labels** on the issue page, where you answer "do I own this cover?" in a shop.

Why:
- Browsing at home is about the artwork, and B makes runs feel like a shelf you're filling.
- Checking in a shop is about speed, and C's rows are the fastest to scan.
- Combining them avoids A's main problem: labels fighting the cover art.

The chosen direction is recorded in [[Architecture Decisions]] once agreed, and then becomes the brief for the shared colours and components ([#72](https://github.com/giddy-elysium/home-comic-system/issues/72)) and the screen designs ([#71](https://github.com/giddy-elysium/home-comic-system/issues/71)).

## Source

The mockups are static HTML, built by `design/collection-directions/build.mjs` in this wiki's repository. To change and re-render them: `node build.mjs <output folder>`, then screenshot at 390 px and 1440 px.
