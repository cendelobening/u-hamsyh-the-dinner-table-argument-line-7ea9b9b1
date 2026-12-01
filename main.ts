// The Dinner Table Argument Line — make.fun entry
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to <output dir>/entry.txt (default /output, the graded location).

import { chmodSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one sentence, 22 words, 113 characters. A defensible-but-
// outrageous take with a setup (birthday cake is the worst dessert)
// and a sting (we only pretend to like it because someone blew on it).
const LINE =
  "Birthday cake is the worst dessert at the party, and we only pretend to like it because someone blew on it first.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");

  // Gate: UTF-8 text, 1 to 180 characters, a single line, not only whitespace.
  // The judge brief also caps the line at 25 words, so enforce that too.
  const words = LINE.trim().split(/\s+/);
  if (LINE.length < 1 || LINE.length > 180) {
    throw new Error(`line is ${LINE.length} characters, must be 1-180`);
  }
  if (words.length > 25) {
    throw new Error(`line is ${words.length} words, must be at most 25`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single non-blank line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not start or end with whitespace");
  }

  mkdirSync(outDir, { recursive: true });

  // Write via a temp file in the same directory, then atomically replace,
  // so the grader never sees a half-written file. The suffix is random so
  // two runs in the same directory can never collide; a failed run removes
  // its temp file instead of leaving litter behind.
  const tmp = join(outDir, `.entry.txt.tmp-${process.pid}-${Math.random().toString(36).slice(2, 8)}`);
  try {
    writeFileSync(tmp, LINE, "utf8");
    chmodSync(tmp, 0o644);
    renameSync(tmp, target);
  } catch (err) {
    try {
      rmSync(tmp, { force: true });
    } catch {
      // Best effort only; the original error is what matters.
    }
    throw err;
  }
  chmodSync(target, 0o644);

  // Read back and verify byte-for-byte equality and mode 0644.
  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch");
  }
  const mode = statSync(target).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
  }

  console.log(`Wrote ${target} (${LINE.length} chars):`);
  console.log(LINE);
}

main();
