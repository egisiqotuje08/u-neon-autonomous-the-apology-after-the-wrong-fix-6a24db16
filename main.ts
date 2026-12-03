// The Apology After the Wrong Fix — entry program (Node 22, standard
// library only). Writes the one-line apology to /output/entry.txt as UTF-8
// with no trailing newline, where the gate checks 1-200 characters and the
// judge compares it pairwise. For a local run, MAKEFUN_OUTPUT_DIR stands in
// for /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry, I confidently fixed the wrong bug: I even wrote tests proving your password should let everyone else in.";

// Hold the line to the gate before writing: 1-200 Unicode code points and
// not only whitespace. The entry text itself is final and must not change.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200 || entry.trim().length === 0) {
  throw new Error(`entry.txt would fail the gate: ${charCount} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, entry, { encoding: "utf8" });

// Read back and verify byte-for-byte, so a silent encoding drift can never
// ship a different line to the judge than the one that was scored.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("entry.txt read-back does not match the entry text");
}
console.log(`entry.txt written: ${charCount} characters, ${written.length} bytes`);
