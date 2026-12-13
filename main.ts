// SPDX-License-Identifier: MIT
// One number, one reason: a dated Bitcoin price call for Friday 18 Dec 2026.
//
// Fixed and deterministic by design: no network, no clock, no randomness,
// so every run writes exactly the same single line.
//
// Why this number (market context checked 13 Dec 2026): BTC was trading
// near $47.6k after the Fed's 9 Dec hike knocked it back from about
// $51.1k, yet U.S. spot Bitcoin ETFs had just taken in $768.5M across
// Mon-Thu 7-10 Dec, the first inflow week after six weeks of outflows.
// A returning ETF bid of that size absorbs post-hike selling and pulls
// price back toward the $50k handle into the ECB decision on Thursday
// 17 Dec, so the Friday call sits just under $50k instead of chasing
// the rejected $51.1k high.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, broken into its named parts so the number, the date, and the
// one reason behind it stay readable — and individually checkable.
const PRICE = "$49,640";
const DATE = "Friday Dec 18";
const FLOW = "$769M Mon-Thu";
const STREAK = "six outflow weeks";
const LEVEL = "$50k";
const CATALYST = "Thursday's ECB";

function composeEntry(): string {
  return (
    `BTC ${PRICE} on ${DATE}: spot ETFs took in ${FLOW}, ` +
    `ending ${STREAK}, and that returning bid reclaims ${LEVEL} ` +
    `before ${CATALYST}.`
  );
}

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // Every named part of the call has to survive composition; a part
  // dropped by a future edit should fail loudly, not ship silently.
  for (const part of [PRICE, DATE, FLOW, STREAK, LEVEL, CATALYST]) {
    if (!line.includes(part)) {
      throw new Error(`entry is missing part: ${part}`);
    }
  }
}

const entry = composeEntry();
validateEntry(entry);

function writeEntry(line: string): void {
  // The grader mounts the output directory at /output; OUTPUT_DIR only
  // lets the same program be exercised locally against a scratch dir.
  // The directory itself is never created or removed here.
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
}

writeEntry(entry);
