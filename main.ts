// comb-04dec — make.fun "Sell a Comb to a Bald Man in One Line"
// main.ts: writes one sales line (1-199 chars) to /output/entry.txt.
// Node 22, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;

const LINE =
  "Pocket flashlight, only $8.99 — 500 lumens of backup light for the nights your glow calls in sick.";

const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry length ${charCount} chars out of range 1-${MAX_CHARS}`);
}
if (/\n/.test(LINE)) throw new Error("entry must be a single line");
if (!LINE.trim()) throw new Error("entry must not be only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.error(`wrote ${charCount} chars to /output/entry.txt`);
