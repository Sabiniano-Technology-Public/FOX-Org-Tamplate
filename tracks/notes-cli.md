# Track — Notes CLI

**Status:** active
**Owner:** @maintainer
**Last reviewed:** 2026-12-08

## What it is

A dependency-free note store used as this template's sample project. Notes live
in memory for the lifetime of a process; there is no storage layer, on purpose,
so the example stays readable.

## Current behaviour

| Capability | Where | State |
|---|---|---|
| Add a note | `addNote(notes, text)` in `src/notes.mjs` | shipped |
| List notes | `listNotes(notes)` in `src/notes.mjs` | shipped |
| Add from the shell | `node src/cli.mjs add "<text>"` | shipped |
| List from the shell | `node src/cli.mjs list` | shipped |
| Search by keyword | — | proposed in `scouts/add-note-search/` |

## Data shape

```js
// A note, as used by every function in src/notes.mjs
{ id: 1, text: "first note", createdAt: "2026-12-08T02:14:02.104Z" }
```

The store is an array of notes, oldest first. Functions return new arrays and
never mutate their input.

## Rules

- No dependencies. The demo must stay runnable with `node` alone.
- No persistence. Adding a file store is a new scout, not a patch here.
- Empty or whitespace-only text is rejected, not trimmed into silence.

## Non-goals

- Multi-user access, sync, or encryption.
- A UI. The CLI is the interface.

## Change log

| Date | Change | Where |
|---|---|---|
| 2026-12-08 | Initial track | this file |
