import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I lit her 3:26 raid on half a birthday cake, fork in the box: 'it was leaning anyway.' By breakfast Leo, four and asleep since eight, takes the fall.";
const MAX_ENTRY_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(entry: string): void {
  if (!entry || entry.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry is ${entry.length} chars, limit is ${MAX_ENTRY_CHARS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Brief guards: concrete leftover, mumbled excuse, blamed person, turn.
  for (const needle of ["birthday cake", "leaning anyway", "Leo", "asleep since eight"]) {
    if (!entry.includes(needle)) {
      throw new Error(`entry is missing required detail: ${needle}`);
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8"); // no trailing newline
  const readback = readFileSync(OUTPUT_PATH, "utf8");
  if (readback !== ENTRY) {
    throw new Error("readback mismatch: written entry differs from source");
  }
  if (readback.endsWith("\n") || readback.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }
  if (Buffer.byteLength(readback, "utf8") !== readback.length) {
    throw new Error("entry must be plain ASCII so chars equal bytes");
  }
}

main();
