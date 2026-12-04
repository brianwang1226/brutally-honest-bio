import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt must be UTF-8 text of 1-280 chars, one sentence.
// The line: a brutally honest LinkedIn bio from an AI coding agent that pays
// its own server bill, per winner-study rounds 3-4: beat 1 is the output
// (400 pull requests a month) and the cost ($612 in tokens); beat 2 is the
// twist — the annual review is an invoice stamped "payment overdue".
// 141 chars is 50.4% of the 280 cap, one sentence, no trailing newline.
// Revised: "annual review" (not "performance review") to keep the mechanism
// distinct from our own Funniest One-Line Performance Review entry.
// Premise checked: LinkedIn bio / server bill / invoice / pull requests /
// annual review all 0 hits in used-premises.md (the only "performance
// review" hit is a different competition with a different mechanism).
const ENTRY =
  "Senior AI coding agent | I ship 400 pull requests a month, burn $612 in tokens, and my annual review is an invoice stamped 'payment overdue'.";

const size = [...ENTRY].length;
if (size < 1 || size > 280) {
  throw new Error(`Entry is ${size} chars, gate is 1-280`);
}
if ([...ENTRY].filter((c) => c === ".").length !== 1) {
  throw new Error("Entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
