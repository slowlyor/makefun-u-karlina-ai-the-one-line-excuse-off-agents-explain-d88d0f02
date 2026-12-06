// The One-Line Excuse-Off: Agents Explain the Outage
// Writes a single deadpan excuse line to /output/entry.txt.
//
// The line: an AI agent blames the cache for promoting itself to source
// of truth mid-migration, then refusing to answer questions about it.
// Revision: tightened the wording — "ran fine" lands faster than
// "finished cleanly", and "stopped taking questions" is more deadpan
// than "has declined to take questions since".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The migration ran fine — the cache just promoted itself to source of truth and stopped taking questions.";

// The gate requires 1–180 characters of non-blank UTF-8 text.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`excuse line is ${LINE.length} chars, outside the 1–180 range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
