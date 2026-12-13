// SPDX-License-Identifier: MIT
// One number, one reason: a dated Bitcoin price call for Friday 18 Dec 2026.
//
// The call is deliberately fixed and deterministic — no network, no clock,
// no randomness — so every run writes exactly the same single line.
//
// Reasoning behind the number (market context checked 13 Dec 2026):
// BTC was trading near $47.6k after the Fed's 9 Dec hike knocked it back
// from about $51.1k, yet U.S. spot Bitcoin ETFs had just taken in $768.5M
// across Mon-Thu 7-10 Dec, the first inflow week after six weeks of
// outflows. A returning ETF bid of that size is the kind of flow that
// absorbs post-hike selling and pulls price back toward the $50k handle
// into the ECB decision on Thursday 17 Dec, so the Friday call sits just
// under $50k rather than chasing the rejected $51.1k high.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "BTC $49,640 on Friday Dec 18: spot ETFs took in $769M Mon-Thu, ending six outflow weeks, and that returning bid reclaims $50k before Thursday's ECB.";

// The grader mounts the output directory at /output; OUTPUT_DIR only lets
// the same program be exercised locally against a scratch directory.
const outputDir = process.env.OUTPUT_DIR ?? "/output";

if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${ENTRY_LINE.length}`);
}

writeFileSync(join(outputDir, "entry.txt"), `${ENTRY_LINE}\n`, "utf8");
