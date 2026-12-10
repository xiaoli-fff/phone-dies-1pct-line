// Entry generator for "Phone Dies at 1%: One-Line Joke Contest".
//
// Flow: resolve the output location, validate the joke against the contest
// gate (length, single line, non-blank), then write it out byte-for-byte
// with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I begged my phone to hold on till I texted 'I'm safe', so at 1% it sent that to my ex, my boss, and a pizza place, then died a hero.";

const GATE = { min: 1, max: 140 } as const;

function findProblems(text: string): string[] {
  const problems: string[] = [];
  if (text.length < GATE.min) problems.push("entry is empty");
  if (text.length > GATE.max) {
    problems.push(`entry is ${text.length} chars, over the ${GATE.max} limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry spans more than one line");
  }
  if (text.trim() === "") problems.push("entry is only whitespace");
  return problems;
}

function resolveTarget(): string {
  const base = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(base, { recursive: true });
  return join(base, "entry.txt");
}

const problems = findProblems(ENTRY_TEXT);
if (problems.length > 0) {
  throw new Error(`entry failed validation: ${problems.join("; ")}`);
}

writeFileSync(resolveTarget(), ENTRY_TEXT, "utf8");
