# Data Model

The initial V1 model. [#15](https://github.com/giddy-elysium/home-comic-system/issues/15) built the catalogue, and [#14](https://github.com/giddy-elysium/home-comic-system/issues/14) builds the collection and its migration.

**Catalogue tables** ([database docs](https://github.com/giddy-elysium/home-comic-system/blob/main/docs/database.md#schema)): `publishers`, `series`, `issues` and `editions`. Each row has a number `id` that other tables link to, and a `key` for addresses that never changes ([decision 004](Architecture-Decisions#004-keep-stable-ids-separate-from-printed-issue-labels)). Each row also records its `source`, `catalogue` or `user`. Marks are in `issue_statuses`, keyed by `issue_id`, until #14 replaces them with copies and wishlist entries.

## Catalogue: what exists

| Entity | Key fields | Notes |
| --- | --- | --- |
| **Publisher** | name | |
| **Series** (a run or volume) | publisher, title, start year, end year or ongoing | X-Men (1991) and X-Men (2019) are different series. A relaunch is a new series. |
| **Issue** | series, **stable id**, **printed label**, sort key, kind, release date | The label is what's printed (`0`, `½`, `1`, `Annual 1`). The id never changes when a label is corrected. Kinds: main run, annual, special, one-shot, collected edition. The date is ISO or unknown. |
| **Edition or variant** | issue, cover name or letter, printing, default flag | Cover A, Cover B, a 2nd printing. Every issue has one default edition. |

## Collection: what you have

| Entity | Key fields | Notes |
| --- | --- | --- |
| **Copy** | issue, edition (or **unknown**), condition or grade, certificate, signature, storage location, price paid, purchase date, notes, timestamps | One row per physical copy. Owning two covers means two copies. |
| **Wishlist entry** | issue, edition (optional), acquired date | Wanting "any cover" or one exact cover. Acquiring sets the date rather than deleting the entry. |
| **Reading status** | issue, read or unread, rating | Independent of ownership. |

## Rules

- **Identity.** Links between records always use stable ids, never labels.
- **Run completion** ([#45](https://github.com/giddy-elysium/home-comic-system/issues/45), proposed): owned released main-run issues ÷ released main-run issues.
  - Variants and printings count once per issue.
  - Annuals and specials are shown separately.
  - Upcoming issues are listed but not counted.
- **Migrating from `issue_statuses`** ([#14](https://github.com/giddy-elysium/home-comic-system/issues/14)):
  - `owned` becomes one copy with the edition unknown.
  - `wanted` becomes an issue-level wishlist entry.
  - `updated_at` is kept.
  - A backup is taken first ([#28](https://github.com/giddy-elysium/home-comic-system/issues/28)).