// The Pettiest Line a Program Ever Delivered — entry for make.fun.
// One line naming the pettiest thing a piece of software has ever done to a
// person. The sealed scorer requires UTF-8 text of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The update reopened all 47 tabs I closed, then asked me to rate the experience.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line outside the 1-140 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
