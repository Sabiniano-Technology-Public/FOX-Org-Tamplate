# Proposal — add-note-search

**Author:** @maintainer
**Status:** open
**Created:** 2026-12-08

## Why

The sample project can add and list notes but not find one. Anyone using it as
a reference reaches for a filter the moment the list is longer than a screen,
and there is no written place that says "not yet" — so agents tend to invent
their own version of search mid-task.

## What changes

Add case-insensitive keyword search over note text:

- `searchNotes(notes, term)` in `src/notes.mjs`
- `node src/cli.mjs search <term>`
- one new test file case per behaviour below

## What does not change

- The note shape and the in-memory store.
- The existing `add` and `list` output format.
- No new dependencies, no persistence.

## Success looks like

- `node src/cli.mjs search standup` prints matching notes, one per line.
- A search for a term that appears in no note prints nothing and exits 0.
- An empty term is rejected with a usage message, exit 1.
- `npm test` passes with the new cases.

## Out of scope

Ranking, fuzzy matching, multi-term queries. If those are wanted, they get their
own scout so the diff stays reviewable.
