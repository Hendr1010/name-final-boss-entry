// Name the Final Boss: writes one original final-boss name to /output/entry.txt.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Iron Liturgy";

// The gate only accepts 1-60 characters of non-blank UTF-8 text, and the
// judge brief wants one to three words and nothing else, so refuse to write
// anything that would fail either instead of submitting an invalid entry.
// The check runs before any file is touched, so a bad name can never leave
// a stale entry.txt behind for the grader to read. Byte length matters too:
// on an exact rate tie the smaller text places first, so keep it short.
function assertGate(name: string): void {
  if (name.length < 1 || name.length > 60) {
    throw new Error(`name is ${name.length} characters; the gate needs 1-60`);
  }
  if (Buffer.byteLength(name, "utf8") > 60) {
    throw new Error("name is over 60 bytes");
  }
  if (!/\S/.test(name)) {
    throw new Error("name must not be only white space");
  }
  if (/[\r\n]/.test(name)) {
    throw new Error("name must be a single line");
  }
  const words = name.trim().split(/\s+/).length;
  if (words < 1 || words > 3) {
    throw new Error(`name is ${words} words; the judge brief wants 1-3`);
  }
}

assertGate(NAME);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
