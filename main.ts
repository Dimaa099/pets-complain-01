// Pets Complain: One Line, One Laugh
// make.fun competition u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// The entry is a single line in a pet cat's voice, complaining about its
// human. The program writes that one line to /output/entry.txt, exactly as
// the competition's harness requires (UTF-8 text, 1 to 140 characters).
//
// Why this line: the cat's classic prey-gift (a dead mouse) is answered with
// a scream, and the cat answers back with a perfectly fair counter-complaint
// — it never screams when the human brings home groceries. One specific,
// first-read reversal; no setup needed, and it steers clear of the judge's
// penalised walks / dinner / vacuum angles.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I brought him a dead mouse and he screamed. I don't scream when he brings home groceries.";

// Competition gate: the entry must be a single line of 1-140 characters.
// Guard it explicitly so a future edit can never silently break the gate:
// reject empty lines, embedded newlines, and anything over the limit.
const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
