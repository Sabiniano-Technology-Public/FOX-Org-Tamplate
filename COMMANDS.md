# COMMANDS.md

_The repo's real build, test and governance commands. Regenerate with
`./bin/fox introspect` after adding or renaming scripts — do not hand-maintain
this list beyond the first version._

## Project commands

| Task | Command |
|---|---|
| Install | `npm install` — not needed; this template has no dependencies |
| Test | `npm test` (runs `node --test`) |
| Run the demo | `node src/cli.mjs add "first note"` then `node src/cli.mjs list` |
| Format | none configured — keep diffs small rather than reformatting |

## FOX governance commands

| Task | Command |
|---|---|
| Test the repo (including FOX's own checks) | `./bin/fox test` |
| Environment + repo health | `./bin/fox doctor` |
| Unblocked work | `./bin/fox ready` |
| Claim / release / close a task | `./bin/fox claim <id>` · `release <id>` · `close <id> --evidence "…"` |
| Scope check staged files | `./bin/fox scope check` |
| Decision staleness | `./bin/fox lore stale --days 90` |
| Regenerate derived docs | `./bin/fox sync` |
| Hand off a session | `./bin/fox handoff` |
| Terminal dashboard | `./bin/fox tui` |
| AI-readiness score | `./bin/fox score` |
