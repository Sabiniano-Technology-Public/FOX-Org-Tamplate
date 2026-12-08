# Tasks — add-note-search

**Scout:** add-note-search

- [x] `bd-7f3a91` — Add keyword search to the notes store
  - [x] `searchNotes(notes, term)` in `src/notes.mjs`
  - [x] tests: hit, miss, case-insensitivity, empty term
- [ ] `bd-2c8de4` — Expose search in the CLI (depends on `bd-7f3a91`)
  - [ ] `search <term>` branch in `src/cli.mjs`
  - [ ] usage message and exit 1 for an empty term
- [ ] `bd-91b0ff` — Document the notes CLI (depends on `bd-2c8de4`)
  - [ ] update `tracks/notes-cli.md` capability table
  - [ ] note the shipped behaviour in the change log

## Definition of done

All three tasks closed with evidence, `npm test` green, `TRAILS.md` regenerated
by `./bin/fox sync`, and the scout archived.
