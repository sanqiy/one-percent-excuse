// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// A laptop's dying one-liner, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The gate: entry.txt must be UTF-8 text of 1-200 characters, not only
// whitespace. The file holds exactly the line, with no trailing newline,
// so the judged text is the line and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: the laptop speaks in the first person, owns its last
// moment, and spends its final percent on the sentence instead of the save —
// a fresh turn on the save-your-work gag, not the gag done straight.
const LINE =
  "I spent my last one percent writing this sentence instead of saving your document. You're welcome. Goodbye.";

function validate(line) {
  if (typeof line !== "string" || line.length < 1 || line.length > 200) {
    throw new Error("entry must be 1-200 characters, got " + line.length);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main() {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read the artifact back and re-check it: the file on disk, not just the
  // string in memory, is what the gate scores.
  const written = readFileSync(target, "utf8");
  validate(written);
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
  console.log("wrote " + target + " (" + written.length + " characters)");
}

main();
