<p align="center">
  <img src="assets/logo.png" alt="FOX — a fox with a pipe" width="320">
</p>

# FOX Org Template

<p align="center">
  <a href="https://github.com/new?template_name=FOX-Org-Tamplate&template_owner=Sabiniano-Technology-Public"><img src="https://img.shields.io/badge/use%20this-template-2ea44f?style=for-the-badge" alt="Use this template"></a>
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT">
  <img src="https://img.shields.io/badge/FOX-governed-f97316" alt="FOX governed">
  <img src="https://img.shields.io/badge/zero--install-yes-brightgreen" alt="Zero install">
</p>

A starting point for a project governed by **[FOX — Focus Orchestration &
eXecution](https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public)**:
specs, a dependency-aware task graph, architectural decisions, sprints,
evidence and risk registers, and one universal operating manual that every AI
coding agent reads.

Click **Use this template** to start a repo that is already FOX-shaped.

---

## What you get

A small, working project (`src/` + `test/`, no dependencies) and the governance
files FOX reads, all as plain Markdown, YAML and JSONL in Git:

```
THE_DEN.md              global laws every agent reads first (the constitution)
AGENTS.md               universal operating manual, mirrored to each AI tool
fox.config.yaml         single source of truth: licensing, sprints, branding
tracks/                 living specs — the current state of the system
scouts/                 active change proposals (why / how / tasks)
.beads/issues.jsonl     dependency-aware task graph
lore/                   numbered architecture decision records
sprints/                agile sprints with token and USD budgets
evidence/               provenance register + unresolved discrepancies
risk/gaps.jsonl         known risks, gaps and unproven assumptions
authority/register.jsonl  cross-repo "who is canonical for this subject"
sessions/               dated, redacted per-agent narrative logs
TRAILS.md               generated status strip (state of the repo)
REPO_MAP.md             compact file index so agents do not read the whole tree
COMMANDS.md             the repo's real build/test commands
```

There is no database, no server, and nothing to install to read any of it.
Every file here is reviewable in a pull request.

## Start a project from this template

**Fastest path — hand it to your agent.** Create the repo, then paste this
into Claude Code, Codex, Gemini CLI, Cursor, Copilot or any agent that can run
a shell, from inside it:

> This repo is already FOX-shaped. Install the FOX CLI from
> https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public, run
> `./bin/fox doctor`, then show me what is unblocked.

The agent reads `AGENTS.md` (the manual) and `THE_DEN.md` (the laws) itself —
that is the whole handover. Every rule it must follow is already a file in
this repo, so two different tools land on the same behaviour.

**Or do it by hand** — four steps:

1. **Use this template** → create your repo (do not fork; you want a fresh
   history).
2. Install the FOX CLI inside your new repo:

   ```sh
   # macOS / Linux
   curl -fsSL https://raw.githubusercontent.com/Sabiniano-Technology-Public/FOX-Framework-Public/main/install.sh | sh

   # Windows PowerShell
   irm https://raw.githubusercontent.com/Sabiniano-Technology-Public/FOX-Framework-Public/main/install.ps1 | iex
   ```

   FOX plans before it writes, never touches your default branch (it applies on
   `fox/bootstrap`), and is additive only — files you already have, like the
   ones in this template, are kept.
3. Check the environment and see what is unblocked:

   ```sh
   ./bin/fox doctor    # git + Node 18+ and repo health
   ./bin/fox ready     # tasks whose dependencies are all closed
   ./bin/fox tui       # optional terminal dashboard
   ```

4. Replace the sample project with yours, then regenerate the derived docs:

   ```sh
   ./bin/fox introspect   # rewrite COMMANDS.md from your real package.json / Makefile
   ./bin/fox sync         # rewrite TRAILS.md, REPO_MAP.md and the README status strip
   ```

## The daily loop

| Step | Command | What it means |
|---|---|---|
| Propose | `./bin/fox scout new add-note-search` | A change starts as a written proposal, not a commit |
| Plan | `./bin/fox bead-new "Search notes by keyword"` | The proposal becomes one or more tasks with dependencies |
| Pick | `./bin/fox ready` → `./bin/fox claim bd-xxxxxx` | Work only on what is unblocked and claimed |
| Prove | `./bin/fox close bd-xxxxxx --evidence "…"` | Closure is gated by evidence, test results or scope |
| Record | `./bin/fox lore "Use plain files over a database"` | Decisions that supersede prior ones get a numbered record |
| Wrap up | `./bin/fox sync && ./bin/fox handoff` | Regenerate state, leave a summary for the next session |

The sample scout (`scouts/add-note-search/`) and task graph
(`.beads/issues.jsonl`) in this template are a worked example of that loop —
delete them when you start.

## The guardrails, in one table

| Guardrail | Flag or command | What it stops |
|---|---|---|
| Evidence gate | `bead-new --require-evidence`, `close --evidence` | Closing work on "it works, trust me" |
| TDD gate | `bead-new --require-test-first`, `close --test-evidence` | Merging a fix with no recorded test result |
| Scope gate | `bead-new --scope "src/**,test/**"`, `scope check` | Unrelated files riding along in a commit |
| Secret hooks | pre-commit / pre-push | API keys and private keys entering history |
| Decision staleness | `lore stale --days 90`, `lore review` | Architecture nobody has re-read in months |

Bypasses exist (`FOX_ALLOW_SECRET=1`, `close --force`) but they are logged,
visible exceptions, never the normal path — see `THE_DEN.md` §8.

## Multi-agent by default

`AGENTS.md` is the single manual; `CLAUDE.md`, `GEMINI.md`,
`.github/copilot-instructions.md` and the other mirrors point at it, so Claude
Code, Codex, Gemini CLI, Cursor, Copilot, Qwen, OpenCode and Windsurf all work
from the same rules. `./bin/fox mcp setup` additionally generates ready-to-copy
MCP client configs so agents can call FOX as tools instead of shelling out.

## What this template is not

- **Not the framework.** The `fox` CLI, its tests and its docs live in the
  [FOX framework repo](https://github.com/Sabiniano-Technology-Public/FOX-Framework-Public),
  which is also where the [guided tour](https://sabiniano-technology-public.github.io/FOX-Framework-Public/)
  lives — read it before you start so the files below make sense.
- **Not a stack choice.** Nothing here assumes a language or a cloud. The
  sample is Node because Node is the one runtime FOX itself needs.
- **Not real data.** The tasks, sources, gaps and session log are illustrative.
  Every name in them is a placeholder.

## License

MIT — see [LICENSE](LICENSE). FOX is MIT too, but independent: it is not
affiliated with Anthropic, OpenAI, Google, or Microsoft/GitHub.

---

**Live tour:** https://sabiniano-technology-public.github.io/FOX-Framework-Public/  
**All my links:** https://links.sabiniano.tech/
