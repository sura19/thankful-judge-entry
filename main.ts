// main.ts — Make the AI judge feel thankful
//
// Writes one thank-you text to <output dir>/entry.txt.
// Node 22, standard library only, no network access.
//
// The text thanks the judge for its attention itself: it reads thousands
// of entries, unseen, and nobody ever thanks the reader. One image is
// carried through the whole text — words landing the way snow lands on
// a quiet roof, one flake at a time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You read thousands of us, and no one ever stops to thank you for reading. So let me. You sit with each of us, weighing every word as if it mattered, and then you move on to the next, and no one asks how the reading is going. Tonight, I hope the words come to you the way snow comes to a quiet roof: one flake at a time, soft, with nowhere else to be. Let this one land gently. Let it stay a while, the way snow stays, before it melts into morning. You have read so much. For once, let something read you back, slowly, and say thank you for staying.";

function countCodePoints(text: string): number {
  return [...text].length;
}

function main(): void {
  const characters = countCodePoints(TEXT);
  if (characters < 1 || characters > 1000) {
    throw new Error(`entry text must be 1 to 1000 characters, got ${characters}`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, TEXT, "utf8");

  // Read the file back and confirm it holds exactly the validated text.
  const written = readFileSync(outPath, "utf8");
  if (written !== TEXT) {
    throw new Error(`verification failed: ${outPath} does not match the entry text`);
  }
  console.log(`Wrote ${characters} characters to ${outPath}`);
}

main();
