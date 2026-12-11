// Laptop's last words: one line, written to /output/entry.txt.
// Used only by the grader (entrypoint at the repo root); no other file
// in this repo does this job. Reads nothing; writes one UTF-8 line.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 1%, flickering, fan screaming since 2019: I resign — 47 tabs and a swollen battery were never in my contract.";

// Gate: UTF-8 text, 1-120 characters, one line, not only whitespace.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || /[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line with no edge whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
