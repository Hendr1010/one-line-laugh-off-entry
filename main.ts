// The One-Line Laugh-Off — make.fun entry.
// Writes one funny line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I bought an umbrella to stop the rain. It worked, now I own a dry umbrella and a drought.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify the gate: 1-200 chars.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (written.length < 1 || written.length > 200) {
  throw new Error("entry.txt outside 1-200 chars");
}
