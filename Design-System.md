# Design System

The colours, type, spacing and components every screen shares. It turns the blend chosen in decision 005 ([[Architecture Decisions]]) into values that [#16](https://github.com/giddy-elysium/home-comic-system/issues/16) builds and the screen designs ([#75](https://github.com/giddy-elysium/home-comic-system/issues/75)–[#82](https://github.com/giddy-elysium/home-comic-system/issues/82)) use. Planned in [#72](https://github.com/giddy-elysium/home-comic-system/issues/72). Desktop only for V1: phone sizes are parked in [#84](https://github.com/giddy-elysium/home-comic-system/issues/84).

## The new look

The Collection page built only from these tokens, at 1440 px. The covers are stand-ins.

| Light | Dark |
| --- | --- |
| [![Collection, light](design/system/collection-light.png)](design/system/collection-light.png) | [![Collection, dark](design/system/collection-dark.png)](design/system/collection-dark.png) |

Every component and state in both themes:

[![Components in light and dark](design/system/components.png)](design/system/components.png)

The tokens are in [tokens.css](design/system/tokens.css), and the pages above are [collection-light.html](design/system/collection-light.html), [collection-dark.html](design/system/collection-dark.html) and [components.html](design/system/components.html).

## Colour

Light is the editorial shelf: warm paper, dark ink and a rust accent. Dark is the comic shop: near-black with a yellow accent. Both themes use the same names, so a component never picks a colour directly.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `bg` | `#f6f1e7` | `#121212` | Page background |
| `surface` | `#fffdf8` | `#1d1d1d` | Top bar, cards, inputs, toasts |
| `shelf` | `#e8dcc6` | `#2a2a2a` | The shelf under each run |
| `border` | `#d9cfbd` | `#333333` | Dividers that only separate |
| `border-strong` | `#857a6b` | `#8a8a8a` | Borders of controls you can use |
| `text` | `#1f1b16` | `#f5f5f5` | Body text and headings |
| `text-muted` | `#5c5346` | `#b8b8b8` | Secondary text and captions |
| `accent` / `on-accent` | `#a2412b` / `#ffffff` | `#ffd400` / `#000000` | Primary buttons, current page, progress, links |
| `owned` / `on-owned` | `#2f6b45` / `#ffffff` | `#4cc27f` / `#000000` | Owned label |
| `wanted` / `on-wanted` | `#ffd400` / `#1f1b16` | `#ffd400` / `#000000` | Wanted label |
| `missing` | `#a2412b` | `#ff8f7a` | Missing label and missing cover outline |
| `new` / `on-new` | `#d1001f` / `#ffffff` | `#ff4d6a` / `#000000` | The NEW badge for recently added issues |
| `danger` | `#b3261e` | `#ff7b72` | Errors and failed saves |
| `focus` | `#1f1b16` | `#ffd400` | The keyboard focus ring |
| `track` | `#e3d9c7` | `#333333` | The empty part of a progress bar |

The theme follows the system setting until it's changed in Settings, which offers Light, Dark and System.

### Contrast

Every pairing meets WCAG 2.2 AA: 4.5:1 for text, 3:1 for control borders, the focus ring and the progress bar. Checked with the WCAG relative luminance formula.

| What | Minimum | Light | Dark |
| --- | --- | --- | --- |
| Body text | 4.5:1 | 15.21:1 ✓ | 17.18:1 ✓ |
| Body text on cards | 4.5:1 | 16.84:1 ✓ | 15.46:1 ✓ |
| Secondary text | 4.5:1 | 6.71:1 ✓ | 9.44:1 ✓ |
| Secondary text on cards | 4.5:1 | 7.43:1 ✓ | 8.50:1 ✓ |
| Links and accent text | 4.5:1 | 5.61:1 ✓ | 13.09:1 ✓ |
| Text on accent buttons | 4.5:1 | 6.31:1 ✓ | 14.67:1 ✓ |
| Owned label | 4.5:1 | 6.34:1 ✓ | 9.33:1 ✓ |
| Wanted label | 4.5:1 | 11.96:1 ✓ | 14.67:1 ✓ |
| Missing label | 4.5:1 | 5.61:1 ✓ | 8.44:1 ✓ |
| Missing label on cards | 4.5:1 | 6.21:1 ✓ | 7.60:1 ✓ |
| New badge | 4.5:1 | 5.63:1 ✓ | 6.52:1 ✓ |
| Error text | 4.5:1 | 5.81:1 ✓ | 7.43:1 ✓ |
| Error text on cards | 4.5:1 | 6.43:1 ✓ | 6.69:1 ✓ |
| Control borders | 3:1 | 3.74:1 ✓ | 5.43:1 ✓ |
| Control borders on cards | 3:1 | 4.14:1 ✓ | 4.88:1 ✓ |
| Focus ring | 3:1 | 15.21:1 ✓ | 13.09:1 ✓ |
| Focus ring on cards | 3:1 | 16.84:1 ✓ | 11.78:1 ✓ |
| Progress fill against its track | 3:1 | 4.51:1 ✓ | 8.83:1 ✓ |

## Type

Serif headings from the editorial shelf, and a plain sans-serif for everything you read or use.

- **Display and headings:** Source Serif 4.
- **Interface and body:** Inter.
- Both are loaded with `next/font`, which builds the font files into the app, so no page asks Google for them. The sample pages use Georgia and Segoe UI as stand-ins.
- Numbers in counts and tables use tabular figures, so columns line up.

| Style | Font | Size and line height | Used for |
| --- | --- | --- | --- |
| Display | Serif 600 | 44 / 1.1 | Page titles |
| H1 | Serif 600 | 32 / 1.2 | Issue titles |
| H2 | Serif 600 | 24 / 1.25 | Run titles on shelves |
| H3 | Sans 600 | 18 / 1.3 | Section headings |
| Body | Sans 400 | 16 / 1.5 | Text |
| Small | Sans 400 | 14 / 1.45 | Captions under covers, table cells |
| Label | Sans 700 | 13 / 1 | Status labels |
| Caption | Sans 600, capitals, wide spacing | 12 / 1.3 | Publisher and years, filter headings |

Capitals are kept to short captions. Headings are never in capitals.

## Spacing and shape

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48 and 64 px. Nothing uses a value off the scale.
- **Corners:** 2 px on covers, 6 px on controls and labels, fully round on the search box and filter chips.
- **Controls** are 40 px high.
- **Page:** 48 px side margins, a 240 px filter sidebar, content up to 1440 px wide.

## Covers

Covers are the hero, and they are never cropped.

- **Sizes:** 48 px wide in list rows, 150 px on shelves and grids, 280 px on the issue page.
- **Height follows the cover's own shape.** A landscape cover (such as Image's 1200×630 images) takes double width on a shelf, so it's still shown whole.
- **Placeholders** have the cover's final size before it loads, so nothing jumps. This needs each cover's width and height stored with it ([#15](https://github.com/giddy-elysium/home-comic-system/issues/15)).
- **Missing issue:** a dashed outline in `missing`, with "Missing" and the issue number.
- **Not out yet:** a solid outline in `border-strong`, with "Not out yet".
- **No cover image:** the same shape as a missing issue, with a solid outline and the title.
- **Nothing is drawn over the art.** Labels and badges go below the cover.

## Components

### Status labels

Large, filled, with an icon and a word, so the state never depends on colour alone. Always below or beside the cover.

| Label | Looks like |
| --- | --- |
| Owned | ✓ Owned, filled `owned` |
| Wanted | ★ Wanted, filled `wanted` |
| Missing | Missing, dashed `missing` outline |
| Not out yet | Out 12 Feb, thin outline, muted text |
| Not owned | Not owned, thin outline, muted text. For a cover or issue you have no copy of, outside a run page |
| Read | ✓ Read, muted text with no fill, beside the other label |
| New | NEW, small filled `new` badge beside the issue number, for issues added in the last 7 days |

### Status toggle

Two joined buttons, ✓ Owned and ★ Wanted. Each is a toggle button with `aria-pressed`, so a screen reader says "Owned, toggle button, pressed".

| State | Looks like |
| --- | --- |
| Off | Both outlined |
| Owned | Owned filled `owned` |
| Wanted | Wanted filled `wanted` |
| Saving | The pressed button shows "Saving…", and both are disabled until the save ends |
| Failed | A `danger` outline, the previous state restored, and "Not saved · Try again" below |

Read or unread is a separate toggle, because reading doesn't depend on owning.

### Cover card

The cover, then the issue number (with NEW if recent), the cover name when there's more than one, the status label and Read. The whole card is one link to the issue page, with the focus ring around the card.

### List row

One line per issue: 48 px cover, run and issue, cover name, status label, storage box, read. Rows are 88 px high, with a divider between them.

### Search box

Always in the top bar, 380 px wide. It shows a <kbd>/</kbd> hint, and pressing <kbd>/</kbd> anywhere focuses it.

### Filters

The sidebar has checkbox groups for Publisher, Format and Reading. Each active filter also shows as a chip above the results; clicking a chip's ✕ removes that filter.

### Progress

A 4 px bar in `accent` on `track`, with the count in words beside it: "12 of 20 main run". Annuals and specials are counted separately.

### Buttons

| Kind | Looks like | Used for |
| --- | --- | --- |
| Primary | Filled `accent` | The one main action on a page, such as Add a copy |
| Secondary | Outlined, `surface` fill | Other actions, such as Cancel and Try again |
| Quiet | Underlined text | Low-key actions, such as Clear filters and Undo |

### Toasts

Bottom left, above the content.

- **Saved:** a green edge, what was saved, and **Undo**. It goes after 5 seconds.
- **Failed:** a red edge, what failed, "Your change is kept here", and **Try again**. It stays until it's dealt with, and the retry saves once.

### Focus

Every control shows a 2 px ring in `focus`, 2 px outside its edge, when reached by keyboard. Focus moves in reading order, and nothing traps it.

## For #16

- Copy the tokens into the Tailwind theme as CSS variables, so `bg-surface` and `text-muted` map to these names.
- Build the components above with shadcn/ui, restyled with these tokens. Don't add new colours or sizes.
- Switch the theme by setting `data-theme` on `<html>`, defaulting to the system setting.
