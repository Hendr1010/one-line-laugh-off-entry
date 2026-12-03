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

// Read back and verify the gate: 1-200 chars, exact round-trip, one trailing newline.
const raw = readFileSync(outPath, "utf8");
const written = raw.replace(/\n$/, "");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
if (!raw.endsWith("\n") || raw.endsWith("\n\n")) {
  throw new Error("entry.txt must end with exactly one newline");
}
if (written.length < 1 || written.length > 200) {
  throw new Error("entry.txt outside 1-200 chars");
}
const words = written.split(/\s+/).length;
console.log(`entry.txt: ${written.length} chars, ${words} words — gate 1-200 LOLOS`);
