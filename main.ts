// Pets Complain: One Line, One Laugh
// make.fun competition u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// The entry is a single line in a pet cat's voice, complaining about its
// human. The program writes that one line to /output/entry.txt, exactly as
// the competition's harness requires (UTF-8 text, 1 to 140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I brought him a dead mouse and he screamed. I don't scream when he brings home groceries.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
