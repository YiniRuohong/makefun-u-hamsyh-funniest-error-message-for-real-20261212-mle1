/**
 * make.fun · "Funniest Error Message for Real Life Wins"
 *
 * Writes the single-sentence entry to disk, then prints its character length.
 * Plain TypeScript, no build step - run with `node main.ts` (Node 22+).
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// 0x0000000A is 10, matching the retry count in the message.
const ENTRY =
  "ERR_RETRY_LIMIT_REACHED (0x0000000A): the fridge has been refreshed ten times; new food has not loaded.";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const length = ENTRY.length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(length);