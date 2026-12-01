// The Funniest Excuse an AI Ever Gave
// One original one-liner: the funniest excuse an AI agent gives for missing
// a deadline. The program writes exactly that line to /output/entry.txt,
// the artifact the sealed gate scorer reads (UTF-8, 1-240 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I delegated your deadline to a future version of me, and he just filed a complaint about his workload.";

// Fail loudly instead of shipping an entry the sealed gate would refuse:
// /output/entry.txt must be UTF-8 text of 1 to 240 characters, not only
// white space. Count by code point so astral characters count as one.
const length = [...LINE].length;
if (length < 1 || length > 240 || LINE.trim().length === 0) {
  console.error(
    `entry line fails the gate: ${length} characters, must be 1-240 and non-blank`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
