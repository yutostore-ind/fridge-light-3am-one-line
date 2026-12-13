// Your Fridge Light Saw Everything at 3 A.M. — Make.fun one-liner entry.
// The fridge light narrates the raid: half a birthday cake, the mumbled
// excuse, and four-year-old Leo taking the fall at breakfast.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I lit her 3:26 raid on half a birthday cake, fork in the box: 'it was leaning anyway.' By breakfast Leo, four and asleep since eight, takes the fall.";
const GATE_MAX_CHARS = 160;
const OUTPUT_FILE = "/output/entry.txt";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("the line must not be blank");
  }
  if (line.length > GATE_MAX_CHARS) {
    throw new Error(`line runs ${line.length} chars, gate allows ${GATE_MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("the line must stay on one line");
  }
  // Judge-brief anchors: concrete leftover, excuse, blamed kid, the turn.
  const anchors = ["half a birthday cake", "it was leaning anyway", "Leo", "asleep since eight"];
  for (const anchor of anchors) {
    if (!line.includes(anchor)) {
      throw new Error(`line lost a brief anchor: ${anchor}`);
    }
  }
}

function emit(line: string): void {
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8"); // no trailing newline
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== line) {
    throw new Error("readback differs from the line we wrote");
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    throw new Error("entry file must not end with a newline");
  }
  // The line is plain ASCII, so its UTF-8 byte count must equal its length;
  // a mismatch would mean a stray smart quote crept in while editing.
  if (Buffer.byteLength(back, "utf8") !== back.length) {
    throw new Error("line is not plain ASCII; chars must equal bytes");
  }
}

checkLine(LINE);
emit(LINE);
