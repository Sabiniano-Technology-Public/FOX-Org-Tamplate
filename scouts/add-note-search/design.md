# Design — add-note-search

**Scout:** add-note-search
**Status:** open

## Approach

One pure function, one CLI branch, one test file. Search is a substring match on
`note.text`, lower-cased on both sides. Return a new array; never mutate the
input, matching the rest of the store.

```js
export function searchNotes(notes, term) {
  const needle = String(term ?? "").toLowerCase();
  if (!needle) return [];
  return notes.filter((n) => n.text.toLowerCase().includes(needle));
}
```

## Decisions

| Decision | Why | Alternative rejected |
|---|---|---|
| Substring, not tokenised | Matches how people actually search a short list | A tokeniser is a dependency or 80 lines of code |
| Return `[]` for an empty term at the library level | Keeps the function total; the CLI decides how to complain | Throwing from a pure filter |
| CLI rejects an empty term with exit 1 | A silent empty result is indistinguishable from "no matches" | Treating empty as "list everything" |

## Assumptions

- Note text is plain text, not Markdown with structure worth parsing.
- The list stays small enough that an O(n) scan is not worth optimising. If
  that stops being true, this becomes its own scout.

## Risks

- Case folding with `toLowerCase()` is not locale-aware. Acceptable for a
  sample; noted in `risk/gaps.jsonl` as `G-001`.
