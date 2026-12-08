// One Sentence That Fixes Coding Agents — make.fun entry.
//
// Writes a single system-prompt line (177 characters) to /output/entry.txt.
// The line targets two failure modes coding agents hit in production work:
// hallucinated library APIs and declaring work done without running the
// verification loop. It names the exact behaviour — verify the call against
// the installed version, run the tests on the exact changed code, and state
// what could not be confirmed — so it can be pasted into a system prompt or
// CLAUDE.md unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Verify every library call against the installed version before using it, " +
  "run the tests on the exact code you changed before declaring done, and " +
  "state what you could not confirm.";

function main(): void {
  if (ENTRY.length === 0 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
    throw new Error(`Entry must be 1-200 non-blank characters, got ${ENTRY.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
