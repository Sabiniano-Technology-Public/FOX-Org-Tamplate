# Review · Find a note regardless of case

**HOLD · Run 2 missed a match.** This fictional exercise uses the proposed
note search feature. The values below illustrate a review and supply no
execution evidence for the sample project.

## Agreement

- **Task** · `bd-7f3a91` covers the search function in `src/notes.mjs` and its tests. CLI changes wait.
- **Candidate** · Sample revision B based on A, using fixture F and check C.
- **Reviewer expectation** · Given note 1 “Standup” and note 2 “Lunch”, the query “standup” must return exactly `[1]` in the list of matching IDs.
- **Negative control** · The reviewer submits `[1,2]`. The check must reject the extra ID.
- **Boundary** · Assume the reviewer has verified disposable, unprivileged sandboxes with read-only inputs, limited scratch space, resource limits and no network, credentials or publishing access.

## Observations

| Step | Illustrative run | Result | Verdict |
| --- | --- | --- | --- |
| Negative control | C0 | Rejected extra ID 2 | Expected rejection |
| Run 1 | R1 | `[1]` | Pass |
| Run 2 | R2 | `[]` | Hold |
| Run 3 | — | — | Unrun |

## Handoff

The last good result was R1. R2 returned no IDs for the same query. The
reviewer should compare the recorded fixture, candidate and check identities
for R1 and R2 before attributing the difference to the search function.

Keep the CLI task blocked. Preserve both results. If a correction is needed,
open a new review and link it to this hold. A later pass cannot erase R2.
