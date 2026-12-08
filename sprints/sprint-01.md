# Sprint 01 — prove the loop

**Dates:** 2026-12-08 → 2026-12-21 (14 days)
**Goal:** ship keyword search through the full FOX loop — proposal, task graph,
gated close, regenerated state — so the template demonstrates a complete cycle
rather than a folder of empty structures.

## Budget

| Line | Amount |
|---|---|
| Token budget | 2,000,000 |
| USD budget | $25.00 |
| Degrade threshold | 80% of either budget |
| Spend to date | 312,400 tokens · $4.10 |

## Committed tasks

| ID | Task | Status |
|---|---|---|
| `bd-7f3a91` | Add keyword search to the notes store | in progress |
| `bd-2c8de4` | Expose search in the CLI | open (blocked) |
| `bd-91b0ff` | Document the notes CLI | open (blocked) |

Not committed to this sprint: `bd-1a4c05` (replace the sample project) — it is
the adopter's first task in their own copy, not ours.

## Risks this sprint

- `G-001` — case folding is not locale-aware. Accepted for a sample; revisit if
  the demo grows into something people actually use.

## Definition of done

All three committed tasks closed with evidence, `npm test` green, `TRAILS.md`
regenerated, sprint reviewed in a `sessions/` entry.

## Review (fill in at the end)

- What shipped:
- What slipped, and why:
- Budget outcome:
- Follow-up scouts opened:
