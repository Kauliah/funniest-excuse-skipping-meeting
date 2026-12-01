// The Funniest Excuse for Skipping a Meeting — make.fun entry
// (u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334).
//
// The entry is a single line of text: the funniest excuse a person gives
// for skipping a meeting. This program writes that one line to
// /output/entry.txt and nothing else. Node 22, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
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

if ([...EXCUSE].length > 140) {
  throw new Error("excuse is longer than 140 characters");
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be blank");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), EXCUSE, "utf8");
