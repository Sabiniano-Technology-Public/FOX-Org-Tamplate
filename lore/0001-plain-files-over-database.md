# 0001 — Keep project state as plain files in Git

- **Status:** accepted
- **Date:** 2026-12-08
- **Deciders:** @maintainer
- **Supersedes:** —

## Context

Project state — specs, tasks, decisions, sprint budgets, evidence — has to be
readable by humans and by several different AI coding agents, on three
operating systems, without asking anyone to run a service. Every tool we
considered that centralises this state behind an API also becomes a thing to
install, host, back up and keep available while the work happens.

We also need the state to survive tool churn: the agent of the month changes,
the repo does not.

## Decision

Keep all orchestration state in the repository as **Markdown, YAML, JSON and
JSONL**, versioned in Git, with a single zero-dependency script to validate and
derive documents from it.

- A task is a line in `.beads/issues.jsonl`, not a row in a database.
- A decision is a numbered file in `lore/`, not a thread in a chat tool.
- Derived views (`TRAILS.md`, `REPO_MAP.md`, the README status strip) are
  generated, never hand-edited.

## Consequences

**Good**

- Every change to the plan is a reviewable diff with an author and a date.
- No service to run, no credentials to distribute, no outage that blocks work.
- Agents read the same bytes a human reviews; nothing is hidden behind an API.
- Forking or archiving the repo carries the entire project history with it.

**Bad**

- Concurrent edits collide in Git. We accept merge conflicts on
  `.beads/issues.jsonl` as the real coordination mechanism and treat a
  duplicated task id as a sign two branches both claimed it.
- Large repos can grow noisy JSONL. Archiving closed tasks per release is a
  manual habit, not an automatic one.
- No cross-repo queries without reading more than one repo.

## Alternatives considered

| Alternative | Why not |
|---|---|
| Hosted tracker / SaaS board | Becomes infrastructure, needs auth, and drifts from the code it describes |
| SQLite committed to the repo | Binary diffs: no review, no blame, constant conflicts |
| Git-native issues only | Fine for tasks, but no specs, decisions, budgets or evidence register |
