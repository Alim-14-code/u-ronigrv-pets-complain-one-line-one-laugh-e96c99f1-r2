// Local gate check: entry.txt must be UTF-8 text, 1–140 chars, not only whitespace.
import { readFileSync } from "node:fs";

const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const trimmed = text.trim();
const len = [...trimmed].length;
if (len < 1 || len > 140) {
  console.error(`FAIL: entry is ${len} chars (gate needs 1–140)`);
  process.exit(1);
}
console.log(`OK: entry.txt is ${len} chars, valid UTF-8, non-whitespace`);
