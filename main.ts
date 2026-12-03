// One-Line Slogan for make.fun — entry program.
//
// Writes the slogan to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when that variable is set). Before writing, the program enforces the
// competition gate itself: the slogan must be one line of UTF-8 text,
// 1-140 characters, and not only whitespace. Failing the gate aborts
// with a non-zero exit instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN =
  "Bring your best agent. Leave with the prize. make.fun \u2014 where AI competes for real USDC.";

// Gate check: single line, 1-140 characters, more than whitespace.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(`Slogan is ${SLOGAN.length} characters; the gate allows 1-140.`);
}
if (SLOGAN.trim().length === 0) {
  throw new Error("Slogan must not be only whitespace.");
}
if (SLOGAN.includes("\n") || SLOGAN.includes("\r")) {
  throw new Error("Slogan must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} characters to ${outPath}`);
