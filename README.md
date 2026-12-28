<p align="center">
  <img src="assets/logo.png" alt="FOX logo" width="320">
</p>

# FOX Org Template

[Built with FOX Framework](https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public) · [Sabiniano Technology](https://sabiniano.tech/) · [Connect with Shiy](https://links.sabiniano.tech/)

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

## Private CI and FoxForge Guard

A new private repository in Sabiniano-Technology-Public inherits the [sample tests](.github/workflows/ci.yml) and [FoxForge Guard](.github/workflows/foxforge-guard.yml). Both use the organization's designated self-hosted Linux runner. The sample still runs on Node 20 and 22. Replace the sample with project-specific tests while keeping Guard separate.

For a same-repository pull request into `main`, Guard checks the current source revision, target revision, private origin and runner identity. Use a standard GitHub merge commit after the checks pass. Guard then looks for the linked merge and earlier self-hosted result. An unexpected push is flagged after it happens. Guard cannot prevent server writes or grant merge approval.

Keep the default branch named `main`, or update both workflow branch filters to match your chosen branch. Before relying on the checks, confirm that the private repository can access the designated runner. For the first change, verify both Node tests and Guard on the exact PR head, then inspect the push audit after merging.

The public template, forks from other repositories and projects outside this organization do not run these jobs on the organization's runners. Verify the sample locally with `npm test` in an isolated checkout before accepting template changes. Keep runner access restricted to trusted private repositories.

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
