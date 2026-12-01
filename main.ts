// The Funniest Excuse for Skipping a Meeting — make.fun entry
// (u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334).
//
// The entry is a single line of text: the funniest excuse a person gives
// for skipping a meeting. This program validates that one line, writes it
// to /output/entry.txt, and reads it back to prove the file is an exact
// copy. Node 22, no dependencies, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a dentist appointment booked on purpose, specifically to
// dodge the meeting — and the dentist ringing to confirm it, so the cover
// story and the crime arrive in the same phone call. 127 characters, said
// the way a real person would say it in a chat message: an apology first,
// then the confession hiding inside the excuse itself.
const EXCUSE =
  "Sorry, I have to miss this one — my dentist just called to confirm the appointment I booked specifically to avoid this meeting.";

// The grader runs the program in a sandbox where /output exists; a local
// run can point OUTPUT_DIR at a scratch folder instead.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// A one-line bounty entry has hard limits: it must be a single, clean,
// non-blank line, short enough to read at a glance. Anything else is a
// malformed entry, not a funny one.
const MAX_LINE_CHARS = 160;

function fail(message: string): never {
  throw new Error(`invalid entry: ${message}`);
}

function validateLine(line: string): void {
  if (line.length === 0 || line.trim().length === 0) {
    fail("line must not be blank");
  }
  if (line !== line.trim()) {
    fail("line must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if ([...line].length > MAX_LINE_CHARS) {
    fail(`line is longer than ${MAX_LINE_CHARS} characters`);
  }
  // Guard against a mojibake-style corruption of the entry: the text
  // must survive an encode/decode round trip unchanged.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    fail("line is not clean UTF-8");
  }
}

function writeEntry(line: string): string {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(target, line, "utf8");
  // Read the file back and verify it matches byte-for-byte: a partial
  // write would silently submit a broken entry.
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the entry line byte-for-byte");
  }
  return target;
}

function main(): void {
  validateLine(EXCUSE);
  const target = writeEntry(EXCUSE);
  console.log(`wrote ${target}`);
}

try {
  main();
} catch (error) {
  console.error(
    `error: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exit(1);
}
