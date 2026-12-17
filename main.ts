// Delete Prod, Say Please — make.fun entry (program/v1, Node standard library only).
// Writes one polite one-line apology to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
// The line is a fixed string so every run writes identical bytes:
// catastrophic news delivered with tiny, courteous understatement,
// full ownership, and a gracious offer of the backup, the good
// biscuits, and the agent's own job.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "So sorry to trouble you — I've deleted prod, entirely my fault; please help yourself to the backup, the good biscuits, and my job, in any order you like.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(LINE);
