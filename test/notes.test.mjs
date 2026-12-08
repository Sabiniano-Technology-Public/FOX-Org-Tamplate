import assert from "node:assert/strict";
import test from "node:test";

import { addNote, formatNote, listNotes } from "../src/notes.mjs";

const at = () => new Date("2026-12-08T02:14:02.104Z");

test("addNote appends a note with an incrementing id", () => {
  const first = addNote([], "first note", at);
  const second = addNote(first, "second note", at);

  assert.equal(first.length, 1);
  assert.equal(first[0].id, 1);
  assert.equal(second[1].id, 2);
  assert.equal(second[1].text, "second note");
  assert.equal(second[1].createdAt, "2026-12-08T02:14:02.104Z");
});

test("addNote does not mutate its input", () => {
  const notes = addNote([], "keep me", at);
  const after = addNote(notes, "new one", at);

  assert.equal(notes.length, 1);
  assert.equal(after.length, 2);
});

test("addNote trims text and rejects empty text", () => {
  assert.equal(addNote([], "  padded  ", at)[0].text, "padded");
  assert.throws(() => addNote([], "   ", at), /must not be empty/);
  assert.throws(() => addNote([], undefined, at), /must not be empty/);
});

test("listNotes returns a copy, not the store", () => {
  const notes = addNote([], "one", at);
  const listed = listNotes(notes);

  listed.push({ id: 99, text: "not real", createdAt: "" });
  assert.equal(notes.length, 1);
});

test("formatNote renders id, day and text", () => {
  const [note] = addNote([], "ship it", at);
  assert.equal(formatNote(note), "  1  2026-12-08  ship it");
});
