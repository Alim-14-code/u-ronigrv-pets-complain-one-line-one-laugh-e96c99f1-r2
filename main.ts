// SPDX-License-Identifier: MIT
// Pets Complain: One Line, One Laugh — R2 entry (push after R1's 86/1850).
// R1's phone-knock line explained itself with a "because" clause; R2 is a
// pure cat-voice reversal: the litter scoop deserves no applause, and the
// punch lands in the last words. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "You scooped my litter and stood there waiting for praise — I don't applaud when you flush, do I?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

// Write-back verification: read it back and confirm exact bytes.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY + "\n") {
  throw new Error("entry.txt write-back mismatch");
}
console.log(`entry.txt ready: ${[...ENTRY].length} chars — the cat has filed its grievance`);
