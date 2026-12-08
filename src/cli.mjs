#!/usr/bin/env node
// Sample CLI for the FOX org template.
//
//   node src/cli.mjs add "remember the milk"
//   node src/cli.mjs list
//
// In-memory only: each invocation starts empty, which is the point. A file
// store would be a new scout, not a patch to this one.

import { addNote, formatNote, listNotes } from "./notes.mjs";

const USAGE = `usage:
  node src/cli.mjs add "<text>"   add a note
  node src/cli.mjs list           list notes`;

function main(argv) {
  const [command, ...rest] = argv;

  if (command === "add") {
    const text = rest.join(" ").trim();
    if (!text) {
      console.error('cli: "add" needs text — node src/cli.mjs add "<text>"');
      return 1;
    }
    const notes = addNote([], text);
    console.log(formatNote(notes[0]));
    return 0;
  }

  if (command === "list") {
    const notes = listNotes([]);
    if (notes.length === 0) {
      console.log("(no notes in this process — try: add \"first note\")");
      return 0;
    }
    for (const note of notes) console.log(formatNote(note));
    return 0;
  }

  console.error(USAGE);
  return command === undefined ? 0 : 1;
}

process.exit(main(process.argv.slice(2)));
