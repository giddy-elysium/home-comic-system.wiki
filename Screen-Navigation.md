# Screen: Navigation

How you move between search, your collection, a run, an issue and the wishlist, on desktop at 1440 px. Designed in [#75](https://github.com/giddy-elysium/home-comic-system/issues/75), built in [#18](https://github.com/giddy-elysium/home-comic-system/issues/18). It follows the [[Page Map]] (decision 007) and uses only the [[Design System]] (decision 008).

## The top bar

[![Top bar on the Collection page, light](design/screens/nav-collection-light.png)](design/screens/nav-collection-light.png)

[![Top bar on the Collection page, dark](design/screens/nav-collection-dark.png)](design/screens/nav-collection-dark.png)

The same 72 px bar is on every page. From left to right:

- **Comic Collection** goes to your collection.
- **Collection, Wishlist and Add.** The current section is in full-strength text with a 3 px accent line under it, and is marked `aria-current="page"`.
- **Wishlist count:** how many issues and covers you want. It's left out while it loads, and the bar never waits for it.
- **The search box,** 380 px, always visible. Press <kbd>/</kbd> anywhere to focus it.
- **Settings,** behind the gear icon.

The top bar is the same on every page and never waits for data, so it appears straight away while the content loads.

### Which section is highlighted

The highlight comes from the URL, not from where you came from, so a page always looks the same however you reached it:

| URL | Highlighted |
| --- | --- |
| `/collection`, `/runs/…` and the issue and copy pages under it | Collection |
| `/wishlist` | Wishlist |
| `/add`, `/runs/new`, `/runs/{run}/issues/new` | Add |
| `/search` | Nothing: the search box shows your search instead |
| `/settings` | Nothing: the gear is highlighted |

This replaces the idea in the page map that the section you came from stays highlighted. That would make the same issue page look different depending on how you got there.

## Breadcrumbs on detail pages

[![Breadcrumbs on an issue page, light](design/screens/nav-issue-light.png)](design/screens/nav-issue-light.png)

[![Breadcrumbs on an issue page, dark](design/screens/nav-issue-dark.png)](design/screens/nav-issue-dark.png)

- Run and issue pages show where they sit: **Collection › X-Men (1991) › #3**. Each part except the last is a link, and the last is marked as the current page.
- The breadcrumbs follow where the page sits, not the route you took. Your browser's back button returns you to where you came from, with search and filters kept (decision 007).
- The issue page has **‹ #2** and **#4 ›** to move along the run without going back up.

## Searching from anywhere

[![Quick results under the search box, light](design/screens/nav-search-light.png)](design/screens/nav-search-light.png)

[![Quick results under the search box, dark](design/screens/nav-search-dark.png)](design/screens/nav-search-dark.png)

Typing in the search box shows **quick results** below it, so most "do I own this?" checks end without leaving the page:

- Up to six covers, grouped by run with publisher and start year, each with its status label: Owned, Wanted, Not owned, or Not in collection for a run you don't collect.
- <kbd>↑</kbd> and <kbd>↓</kbd> move through them, and <kbd>↵</kbd> opens the selected one on its issue page with that cover chosen.
- **See all 14 results ›**, or <kbd>↵</kbd> with nothing selected, opens the full search page (`/search?q=x-men+4`, designed in [#76](https://github.com/giddy-elysium/home-comic-system/issues/76)).
- <kbd>Esc</kbd> closes the results, and a second <kbd>Esc</kbd> clears the box. Clicking outside also closes them.
- The page behind is dimmed, and nothing on it changes.
- Screen readers hear it as a combo box with a list of options, and the number of results is announced.

## Keyboard

[![Skip to content link on focus](design/screens/nav-keyboard-light.png)](design/screens/nav-keyboard-light.png)

[![Focus ring on the Wishlist link](design/screens/nav-wishlist-focus-light.png)](design/screens/nav-wishlist-focus-light.png)

- **Skip to content** is the first thing <kbd>Tab</kbd> reaches. It appears over the logo and jumps past the top bar.
- Then <kbd>Tab</kbd> goes: logo, Collection, Wishlist, Add, search box, Settings, then the page.
- Every link shows the 2 px focus ring.
- <kbd>/</kbd> focuses search from anywhere, except while you're typing in a field.
- There are no other shortcuts in V1, so nothing clashes with the browser's.

## When a page can't be shown

[![A run that couldn't load](design/screens/nav-error-light.png)](design/screens/nav-error-light.png)

[![An issue that can't be found](design/screens/nav-not-found-light.png)](design/screens/nav-not-found-light.png)

The top bar and breadcrumbs stay, so you're never stranded.

- **Couldn't load:** what happened, that nothing was changed, **Try again**, and **Go to your collection**.
- **Not found** (an old or mistyped link): a search box to find it, and **Go to your collection**.

## Checked against #75

| Acceptance criterion | Result |
| --- | --- |
| On any screen, pressing <kbd>/</kbd> focuses the search box | Yes, everywhere except while typing in a field |
| Covers uncropped, every action reachable by keyboard | Yes: quick results keep the cover shape, and the tab order is above |
| Text and labels meet WCAG AA in light and dark | Yes: only design system colours are used |
| Linked from #18 | Yes |

The frames are also available as HTML (for example [nav-search-light.html](design/screens/nav-search-light.html)) and PNG. The covers are stand-ins.
