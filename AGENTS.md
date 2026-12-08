# AGENTS.md — Universal AI Operating Manual

This file follows the [agents.md](https://agents.md) convention and is the one
set of instructions every AI coding agent should read. Thin mirrors
(`CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`) point here so the
rules cannot drift between tools.

## Read these first, in order

1. [`THE_DEN.md`](THE_DEN.md) — non-negotiable global rules.
2. [`TRAILS.md`](TRAILS.md) — current generated status of this repo (read-only).
3. The open scout for your change: `scouts/<slug>/proposal.md` → `design.md` →
   `tasks.md`.
4. [`REPO_MAP.md`](REPO_MAP.md) — compact file index, so you do not have to
   read the whole tree to orient yourself.

## Before writing code

- Confirm there is an open scout for this change. If there is not, create one
  (`./bin/fox scout new <slug>`) — the one-line-fix exception is in
  `THE_DEN.md` §3.
- Run `./bin/fox ready` and claim a task (`./bin/fox claim <id>`) before you
  start. Do not work unclaimed.
- Run `./bin/fox budget` before anything token-expensive.
- Read [`COMMANDS.md`](COMMANDS.md) for the real build/test commands. If it is
  stale, regenerate it with `./bin/fox introspect`.

## While working

- Checkpoint progress (`./bin/fox checkpoint <scout-id> <step-id> ok|failed`)
  so `./bin/fox resume` can recover a dropped session.
- Stay inside your task's stated scope. If a file outside it must change, stop
  and open a second task.
- Write assumptions down — in `design.md`, the task description, or the session
  log. An assumption that only exists in your context is invisible to the next
  session.
- Record architecture decisions that supersede a prior one:
  `./bin/fox lore "<title>"`.

## Before committing

- `./bin/fox test` must pass.
- If the task was created with `--require-test-first`, close it with
  `--test-evidence "<command -> result>"`.
- If the task was created with `--require-evidence`, close it with
  `--evidence "<link or note>"`.
- Never bypass the pre-commit or pre-push guards. Fix the cause, or ask a human.

## Before ending a session

- `./bin/fox handoff` — regenerate `HANDOFF.md` for whoever picks this up next.
- `./bin/fox sync` — regenerate `TRAILS.md`, `REPO_MAP.md` and the README status
  strip.
- Leave a dated entry in `sessions/<agent>/<date>.md` if the work was
  non-trivial: what you did, what you decided, what is still open.

## If FOX is not installed yet

This template ships the state, not the CLI. Install FOX from the
[framework repo](https://github.com/xgrayfoxss21/FOX-Framework---Focus-Orchestration-eXecution)
(`install.sh` / `install.ps1`) — it plans first, applies on `fox/bootstrap`,
and keeps the files already here. Until then, treat the files in this repo as
the source of truth and edit them by hand: the formats are plain Markdown,
YAML and JSONL, and every one of them is documented in the
[public tour](https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public/tree/main/docs).
