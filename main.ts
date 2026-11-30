// main.ts — entry for the make.fun bounty
// "The Solana One-Liner Open"
// (u-hamsyh-the-solana-one-liner-open-d06f1b73)
//
// Writes the one-line Solana pitch to <output dir>/entry.txt, where the
// output dir is $MAKEFUN_OUTPUT_DIR when set, otherwise /output. The file
// holds exactly the line below, no trailing newline, so two runs are
// byte-identical and the gate sees 1-140 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Auntie in Surabaya sends birthday money to her grandson in Rotterdam and it lands before the cake is cut — that's Solana.";

function main(): void {
  const text = PITCH.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // The pitch is one concrete scene, not a claim about speed or cost:
  // birthday money crossing the world before the cake is cut. A reader
  // who has never touched crypto can picture it without any jargon.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outFile}: ${JSON.stringify(text)}`);
}

main();
