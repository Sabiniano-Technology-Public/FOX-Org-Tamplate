# Project notebook · Notes

**Goal** — Find a saved note by keyword.

**Next decision** — Can the reviewer reproduce a case-insensitive match?

**Current state** — Search is proposed. The example has no accepted search result.

Use this page as the project home. Replace the sample entries for your project.
Keep the repository revision with every snapshot so readers can check for drift.

## Task board

Import `tasks.csv` as a database. Keep the table for dependency checks and
add a board grouped by **Status**. Open a task row to add review notes.
Include its **ID** in every decision so a renamed task remains easy to find.

| Task | Next action | What has to happen first |
| --- | --- | --- |
| Search the store · bd-7f3a91 | Review a fixed input and expected match | Already claimed |
| Expose search in the CLI · bd-2c8de4 | Wait for the store review | bd-7f3a91 closes |
| Document the CLI · bd-91b0ff | Wait for verified behaviour | bd-2c8de4 closes |
| Replace the sample · bd-1a4c05 | Start here when adopting the template | No dependencies |

**Open** includes blocked tasks. The **Depends on** column contains plain IDs.
Check each dependency in Git before claiming work. Moving a card only changes
this notebook.

## Documentation map

| When you need to know… | Read in Git |
| --- | --- |
| What a user can do today | `tracks/notes-cli.md` |
| What the next change should do | `scouts/add-note-search/proposal.md` |
| Which checks matter and why | `scouts/add-note-search/design.md` and `tasks.md` in that folder |
| Who owns the work and what blocks it | `.beads/issues.jsonl` |
| What the team wants to deliver | `MILESTONES.md` and `sprints/sprint-01.md` |
| Why a decision was made | `lore/` |
| What remains uncertain | `risk/gaps.jsonl` and `evidence/discrepancies.jsonl` |
| Where to verify a claim | `evidence/sources.jsonl` |

## Review and handoff

Copy the review worksheet for one candidate. Link it from the task row. Use
the example to practise stopping at the first inconsistent result.

- **Snapshot** · [repository revision]
- **Milestone and task** · [outcome and ID]
- **Last verified result** · [observable result and safe reference]
- **Blocker or open question** · [one specific issue]
- **Decision** · [reviewer, rationale and next permitted step]

Compare the handoff with the latest task record before proposing an update in
Git. Preserve the prior review, especially a hold. Refresh your working copy
from the reviewed revision when the task changes.
