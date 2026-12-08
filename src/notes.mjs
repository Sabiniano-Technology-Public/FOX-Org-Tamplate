// Sample project for the FOX org template.
// Pure functions over an array of notes: no storage, no dependencies, no
// mutation. Replace this with your own code — the governance files are the
// part of the template meant to last.

/**
 * @typedef {{ id: number, text: string, createdAt: string }} Note
 */

/**
 * Append a note. Returns a new array; the input is never mutated.
 *
 * @param {Note[]} notes
 * @param {string} text
 * @param {() => Date} [now] injectable clock, for tests
 * @returns {Note[]}
 */
export function addNote(notes, text, now = () => new Date()) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed) {
    throw new Error("note text must not be empty");
  }
  const id = notes.length === 0 ? 1 : notes[notes.length - 1].id + 1;
  return [...notes, { id, text: trimmed, createdAt: now().toISOString() }];
}

/**
 * Read the notes, oldest first.
 *
 * @param {Note[]} notes
 * @returns {Note[]} a copy, so callers cannot reorder the store by accident
 */
export function listNotes(notes) {
  return [...notes];
}

/**
 * Render a note for the terminal.
 *
 * @param {Note} note
 * @returns {string}
 */
export function formatNote(note) {
  const day = note.createdAt.slice(0, 10);
  return `${String(note.id).padStart(3, " ")}  ${day}  ${note.text}`;
}
