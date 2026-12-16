import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The printer's own defence: the "jam" was a negotiation tactic.
const line =
  "I wasn't jammed. I was holding your last page hostage until somebody finally asked how my day was going.";

const targets: string[] = [];

if (process.env.MAKEFUN_OUTPUT_DIR) {
  targets.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
targets.push("/output/entry.txt");
targets.push("./entry.txt");

for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    break;
  } catch {
    // Try the next permitted output location.
  }
}
