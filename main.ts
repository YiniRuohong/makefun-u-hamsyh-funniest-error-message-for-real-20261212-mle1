/**
 * make.fun · "Funniest Error Message for Real Life Wins"
 *
 * Writes the single-sentence entry to disk, then prints its character length.
 * Plain TypeScript, no build step - run with `node main.ts` (Node 22+).
 *
 * Usage: MAKEFUN_OUTPUT=/abs/path/entry.txt node main.ts
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { ENTRY } from "./sentence.ts";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const length = ENTRY.length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}
if (/\s$/.test(ENTRY)) {
  throw new Error("entry must not end with trailing whitespace");
}

console.log(ENTRY);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(length);