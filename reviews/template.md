# Review · [task name]

**HOLD** until every check below has independent evidence. Copy this page for
each candidate. Keep sensitive evidence in an approved store and use safe
references here. Leave out keys, personal data, private URLs and raw logs.

## 1. Agree on one change

| Field | Record before the first run |
| --- | --- |
| Task and outcome | [one task ID and observable result] |
| Allowed changes | [paths and explicit exclusions] |
| Base and candidate | [fixed revisions] |
| Test and input | [fixed check version and fixture] |
| Expected result | [exact value supplied independently by a reviewer] |
| Negative control | [known bad output and expected rejection reason] |
| Reviewer | [role responsible for the decision] |

## 2. Verify the boundary

Have the external runner enforce these controls. A checked box alone cannot
establish isolation. Stop here if a control is missing or unverifiable.

- [ ] The task is claimed, dependencies are closed and all changes are in scope.
- [ ] Each run has a fresh, disposable, unprivileged sandbox with no network or credentials.
- [ ] Inputs and checks are read-only. Only bounded scratch space is writable.
- [ ] CPU, memory and time limits are set. No merge, publishing or deployment access exists.
- [ ] The reviewer can verify the runner settings and distinguish fresh runs from replays.

## 3. Check the result

Run the negative control first. The check must reject it for the expected reason.
Then run the same candidate and inputs three times, one fresh sandbox at a time.
Compare each result to the independently agreed value before moving on.

| Step | Unique run ID | Actual result | Verdict | Evidence reference |
| --- | --- | --- | --- | --- |
| Negative control | — | — | Pending | — |
| Run 1 | — | — | Pending | — |
| Run 2 | — | — | Pending | — |
| Run 3 | — | — | Pending | — |

**Stop at the first problem.** Hold on mismatch, replay, timeout, incomplete
evidence or changed inputs. No automatic retries or majority vote. Retain the
failed row and leave later rows unrun. Three matching passes make a candidate
eligible for human review only.

## 4. Hand off

- **Decision** · [Hold / Ready for review / Accepted by reviewer / Rejected]
- **Last verified step** · [step and evidence reference]
- **First difference** · [expected versus observed, or none]
- **Next action** · [one diagnostic and its owner]
- **Reviewer decision and rationale** · [pending until recorded]

If a write result is unknown, check the destination before considering another
write. A correction or changed check starts a new review linked to this one.
Record the reviewed decision in Git. Keep the previous evidence intact.
