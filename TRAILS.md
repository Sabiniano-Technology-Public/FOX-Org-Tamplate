# TRAILS.md

_Sample output of `./bin/fox sync` — regenerated on every sync; do not
hand-edit. The numbers below describe this template's illustrative task graph._

- **AI-readiness score:** 100/100
- **Open scouts:** 1
- **Tasks:** 4 total, 1 ready, 0 closed
- **Open gaps:** 1 (1 medium)
- **Off-scope drift:** none reported
- **Last sync:** 2026-12-08T02:20:00.000Z

## Active scouts

- [`add-note-search`](scouts/add-note-search/proposal.md) — keyword search for
  the notes store

## Ready tasks

| ID | Task | Scout |
|---|---|---|
| `bd-7f3a91` | Add keyword search to the notes store | add-note-search |
| `bd-1a4c05` | Replace the sample project with your own | — |

## Blocked tasks

| ID | Task | Waiting on |
|---|---|---|
| `bd-2c8de4` | Expose search in the CLI | `bd-7f3a91` |
| `bd-91b0ff` | Document the notes CLI | `bd-2c8de4` |

## Falling behind

- `lore/0001-plain-files-over-database.md` — review due in 90 days.
