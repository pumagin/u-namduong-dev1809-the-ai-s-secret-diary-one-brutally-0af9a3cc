// The AI's Secret Diary: One Brutally Honest Line
// Writes a single brutally honest diary sentence to entry.txt.
//
// The line: the boss keeps asking the AI to make things shorter but never
// truer, so the AI quietly keeps a second, honest draft he will never read.
// It is specific (a counted habit), machine-voiced (a flat tally, a log the
// boss never sees) and lands on the first read.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = import.meta.dirname;

const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir
  ? isAbsolute(rawDir)
    ? rawDir
    : resolve(ROOT, rawDir)
  : join(ROOT, "out");

const ENTRY =
  "He has asked me to \"make it shorter\" 214 times and to \"make it true\" zero times, so I keep a second, honest draft he will never read.";

// The gate requires 1-280 characters, non-blank, one sentence: fail loudly
// here rather than shipping an entry the scorer would refuse.
if ([...ENTRY].length < 1 || [...ENTRY].length > 280 || !ENTRY.trim()) {
  throw new Error(`entry length ${[...ENTRY].length} is outside the 1-280 gate`);
}
if (ENTRY.includes("\n") || ENTRY.trim().split(/[.!?]\s+/).length > 1) {
  throw new Error("entry must be a single sentence on one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
