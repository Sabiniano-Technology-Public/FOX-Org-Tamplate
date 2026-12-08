# THE DEN — Global Laws &amp; Guardrails

_The one supreme-law file for this repo. Every AI coding agent reads it before
planning or writing code, and every human change is expected to respect it._

_Edit deliberately: this file changes rarely. If a rule here needs to move,
that is a decision worth a `lore/` record._

## 1. Licensing

Only introduce dependencies under **MIT, Apache-2.0, BSD-2-Clause,
BSD-3-Clause or ISC**. Never **AGPL-3.0, SSPL or BSL**. The machine-readable
copy of this rule is `fox.config.yaml#licensing`; keep the two in step.

## 2. Stack & portability

- **Zero-install by default.** No dependency should be required just to read
  the repo's state — that state is Markdown, YAML, JSON and JSONL.
- **No secrets in Git.** Credentials belong in a secret manager or the
  platform's environment settings, never in a tracked file. The pre-commit and
  pre-push hooks scan for secret-shaped lines; do not bypass them to "get the
  commit through".
- **Cross-platform.** Assume Linux, macOS and Windows contributors. Prefer
  POSIX shell and Node where scripting is needed; avoid symlink-only designs.

## 3. Spec discipline

- **No production code change without an open scout** in `scouts/<slug>/`
  describing the why, the how and the tasks — unless it is a genuine one-line
  fix, in which case say so in the commit message.
- **`tracks/` describes the present, `scouts/` describes a proposed future.**
  When a scout ships, fold its outcome into the relevant track and archive the
  scout; do not leave both describing the same thing differently.
- **A decision that reverses an earlier one gets a numbered record in
  `lore/`**, referencing the record it supersedes. Never quietly contradict an
  accepted decision in code.

## 4. Task discipline

- **All work is a task in `.beads/issues.jsonl`.** Claim before starting
  (`./bin/fox claim <id>`), release if you stop (`./bin/fox release <id>`).
- **Dependencies are real.** A task is not ready until every id in its `deps`
  is closed.
- **One task, one concern.** If a fix outside the claimed scope is genuinely
  required, open a second task instead of folding it in.
- **Claims are advisory and local.** Two agents on different branches can both
  claim the same id; Git's merge conflict on `.beads/issues.jsonl` is the real
  backstop. Never resolve that conflict by keeping both sides — `./bin/fox
  doctor` reports a duplicated id as a sign it happened.

## 5. Budget discipline

Sprints carry a token budget and a USD budget (`sprints/`, defaults in
`fox.config.yaml#agile`). At 80% spend, stop starting new work in the sprint and
report the overrun in the sprint file rather than silently continuing.

## 6. Evidence, risk &amp; authority

- **A claim that could be wrong traces to a numbered source** in
  `evidence/sources.jsonl`. Precedence, strongest first: `live_read` >
  `dated_result` > `audit_runbook` > `design_conversation` >
  `generated_illustration`.
- **When two sources disagree, record it** in `evidence/discrepancies.jsonl`
  instead of silently picking a favourite. It stays open until reconciled.
- **A known exposure goes in `risk/gaps.jsonl`** with a severity and an owner.
  A gap is a known risk, not a committed unit of work — that is what the task
  graph is for.
- **Check `authority/register.jsonl` before claiming this repo is canonical**
  for a subject another repo may also cover. If another repo owns it, point at
  that repo instead of duplicating or contradicting it.
- **Non-trivial sessions leave a dated entry** in `sessions/<agent>/<date>.md`:
  what happened, what was decided, what is still open. Never write a real
  secret into one.

## 7. Named anti-patterns

An agent working here avoids these by name, not just "tries to write good code":

- **Scope creep** — touching files the claimed task did not describe.
- **Silent assumptions** — filling a gap in the spec with a guess instead of
  writing the assumption down where the next session will find it.
- **Bloated diffs** — a change that does more than its task says. Split it.
- **Unverified "it works"** — a claim without a source, a log or a test result.
- **Closing on say-so** — using `close --force` as a routine shortcut.
- **Reviving stale decisions silently** — revisit a `lore/` record openly and
  record the new one, rather than drifting away from it in code.

## 8. Attribution &amp; independence

FOX is independent and not affiliated with Anthropic, OpenAI, Google, or
Microsoft/GitHub. When this repo adopts third-party ideas, say so in a
`lore/` record or the README rather than presenting them as original.
