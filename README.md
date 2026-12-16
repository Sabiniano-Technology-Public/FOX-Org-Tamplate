<p align="center">
  <img src="assets/logo.png" alt="FOX logo" width="320">
</p>

# FOX Org Template

<p align="center">
  <a href="https://github.com/new?template_name=FOX-Org-Tamplate&template_owner=Sabiniano-Technology-Public"><img src="https://img.shields.io/badge/use%20this-template-2ea44f?style=for-the-badge" alt="Use this template"></a>
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT">
</p>

<!-- FOX:STATUS:START -->
**Open change proposals:** 1 · **Ready tasks:** 1/4 · **Open gaps:** 1 · **Open discrepancies:** 0 · _Updated 2026-12-08T02:20:00.000Z_
<!-- FOX:STATUS:END -->

A starting point for a repository tracked by
**[FOX](https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public)**:
change proposals, a dependency-aware task list, decision records, sprint
budgets, evidence and risk registers, and one operating manual that every AI
coding tool reads. All of it is plain Markdown, YAML and JSONL in Git.

Click **Use this template** to start a repository that already has that
structure.

---

Start your team roadmap in [MILESTONES.md](MILESTONES.md). Replace the fictional examples with outcomes and evidence in your own repository.

## Bring a project into Offidia

Use these files directly in Git or work with a local copy in
[Offidia](https://cr545l.github.io/offidia/#p/p-start), an optional notebook
by [cr545l](https://github.com/cr545l/offidia). The starter uses the fictional
notes project. No connection to your repository is needed.

| File | What to do |
| --- | --- |
| [Native Offidia notebook](notebook/fox-project.html) | Import the board, dependency links, plan, calendar, docs and review pages together. |
| [Project home](notebook/start.md) | Follow the task sequence, find the relevant docs and prepare a handoff. |
| [Task board data](notebook/tasks.csv) | Group the four sample tasks by status and inspect dependencies. |
| [Review worksheet](reviews/template.md) | Copy it for one candidate and compare three fresh runs with the reviewer's expected result. |
| [Worked example](reviews/example.md) | See why a missed match on the second run puts the change on hold. |

**Quick start** — Download the raw `fox-project.html`. In an editable
Offidia notebook choose **Import → From offidia…** and select **Project
desk** with its children. Open a card to see the checklist. Set a date in
**Plan** to put the card on **Deadlines**. The CSV is an alternative for
teams that want to design their own board. Import the board only once.

**For individual pages** — Download the raw files. In an editable local Offidia notebook, choose
**Import** for the Markdown pages and import the CSV as a new database.
Keep **ID** and **Depends on** as text. The worksheet documents the checks
your runner must enforce. It cannot create a sandbox or approve a change.

Git remains the source of truth. There is no automatic sync. Review proposed
changes by task ID before recording them in Git. Keep private material out
of shared notebooks and use only reviewed, sanitized copies for import.

## What is in the template

A working sample project (`src/` + `test/`, no dependencies) and the files FOX
reads:

```
THE_DEN.md                repository rules every agent reads first
AGENTS.md                 agent manual, mirrored to each AI tool
fox.config.yaml           licensing, sprint budgets, branding
tracks/                   current behaviour, one file per capability area
scouts/                   change proposals (proposal, design, tasks)
.beads/issues.jsonl       task list with dependencies
lore/                     numbered decision records
sprints/                  sprint scope with token and USD budgets
evidence/                 source records and unresolved discrepancies
risk/gaps.jsonl           known risks and unproven assumptions
authority/register.jsonl  which repository is canonical for a subject
sessions/                 dated, redacted session notes
TRAILS.md                 generated status summary
REPO_MAP.md               generated file index
COMMANDS.md               this repository's real commands
```

Reading any of it needs no database, no server and no install step.

## Start a repository from this template

**With an agent.** Create the repository, then give your agent this from inside
it:

> This repository already has FOX's file layout. Install the FOX CLI from
> https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public, run
> `./bin/fox doctor`, then `./bin/fox ready`, and tell me what is unblocked.

The agent reads `AGENTS.md` (the manual) and `THE_DEN.md` (the rules). Every
rule it has to follow is a file in the repository, so two different tools read
the same text.

**By hand.** Four steps:

1. **Use this template** → create your repository. Do not fork it; you want a
   fresh history.

2. Install the FOX CLI inside the new repository. Download the script, read it,
   then run it — it is fetched over HTTPS and nothing verifies it for you:

   ```sh
   # macOS / Linux
   curl -fsSL -o install.sh https://raw.githubusercontent.com/Sabiniano-Technology-Public/FOX-Framework-Public/main/install.sh
   sh install.sh
   ```

   ```powershell
   # Windows PowerShell
   irm https://raw.githubusercontent.com/Sabiniano-Technology-Public/FOX-Framework-Public/main/install.ps1 -OutFile install.ps1
   .\install.ps1
   ```

   The script prints the source ref, the resolved commit, the sha256 of
   `bin/fox` and every path it would touch, then asks before writing. `FOX_REF`
   pins a tag, branch or commit, and `FOX_BIN_SHA256` aborts the install if the
   fetched `bin/fox` does not match. It applies on the `fox/bootstrap` branch
   and keeps the files already here.

3. Check the environment and list unblocked tasks:

   ```sh
   ./bin/fox doctor    # git, Node.js 18+ and repository health
   ./bin/fox ready     # tasks whose dependencies are all closed
   ./bin/fox tui       # optional terminal dashboard
   ```

4. Replace the sample project with your own, then regenerate the derived
   files:

   ```sh
   ./bin/fox introspect   # rewrite COMMANDS.md from package.json / Makefile
   ./bin/fox sync         # rewrite TRAILS.md, REPO_MAP.md and the README status block
   ```

## The loop

| Step | Command | Result |
|---|---|---|
| Propose | `./bin/fox scout new add-note-search` | `scouts/add-note-search/` with proposal, design and tasks |
| Plan | `./bin/fox bead-new "Search notes by keyword"` | One task in `.beads/issues.jsonl` |
| Pick | `./bin/fox ready`, then `./bin/fox claim bd-xxxxxx` | The task is in progress and assigned |
| Prove | `./bin/fox close bd-xxxxxx --evidence "…"` | The task closes only if its gate is satisfied |
| Record | `./bin/fox lore "Use plain files over a database"` | A numbered record in `lore/` |
| Wrap up | `./bin/fox sync && ./bin/fox handoff` | Regenerated status files and `HANDOFF.md` |

The sample scout (`scouts/add-note-search/`) and task list
(`.beads/issues.jsonl`) are a worked example of the loop. Delete them when you
start.

## Gates

| Gate | Created with | Effect |
|---|---|---|
| Evidence | `bead-new --require-evidence` | `close` needs `--evidence "<link or note>"` |
| Test result | `bead-new --require-test-first` | `close` needs `--test-evidence "<command -> result>"` |
| Scope | `bead-new --scope "src/**,test/**"` | `scope check` lists staged files outside those paths |
| Secrets | pre-commit and pre-push hooks | commits containing API-key or private-key shaped lines are rejected |
| Decision review | `lore stale --days 90`, `lore review <id>` | decision records not reviewed within that window |

Overrides exist (`FOX_ALLOW_SECRET=1`, `close --force`) and are recorded — see
`THE_DEN.md` §8.

## Several agents in one repository

`AGENTS.md` is the manual. `CLAUDE.md`, `GEMINI.md`,
`.github/copilot-instructions.md` and the other mirrors point at it, so Claude
Code, Codex, Gemini CLI, Cursor, Copilot, Qwen, OpenCode and Windsurf read the
same rules. `./bin/fox mcp setup` also writes MCP client configs, so an agent
can call FOX as tools instead of shelling out.

## Scope

- **Not the framework.** The `fox` CLI, its tests and its documentation live in
  the [FOX framework repository](https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public),
  along with the [guided tour](https://sabiniano-technology-public.github.io/FOX-Framework-Public/).
- **Not a stack choice.** Nothing here assumes a language or a cloud provider.
  The sample is Node because FOX itself requires Node.
- **Not real data.** The tasks, sources, risks and session log are
  illustrative; every name in them is a placeholder.

## License

MIT — see [LICENSE](LICENSE). FOX is MIT as well and is not affiliated with
Anthropic, OpenAI, Google, or Microsoft/GitHub.

---

**Live tour:** https://sabiniano-technology-public.github.io/FOX-Framework-Public/
**All my links:** https://links.sabiniano.tech/
