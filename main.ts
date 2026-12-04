// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
// Writes one deterministic forecast (1-280 chars) to entry.txt.
//
// Market snapshot grounding the call (2026-12-04 ~03:31 UTC / 10:31 WIB):
// BTC ~$52,500-52,800, down ~-10.5% in 24h after a sharp sell-off driven by
// US quantum-encryption warnings and ~$2.64B of liquidations. 24h range
// $50,923-$59,558; Dec 3 close $51,956; 7-day low $51,802 already reached.
// Key level below: $49,500 (a daily close below it opens $44,000).
//
// Call: an oversold bounce. The flush cleared leveraged longs, the $50,923
// low held, Dec 3 closed at $51,956, and with forced selling exhausted the
// market reclaims $54,000 into the weekend. One definite number, no range,
// no hedge. The invalidation level is named, not hedged: a daily close
// below $49,500 flips the call to $44,000.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORECAST =
  "BTC $54,200 at 21:00 WIB Sat 5 Dec. Dec 3 closed $51,956 after the -10.5% flush to $50,923 cleared $2.64B of leveraged longs; with forced selling exhausted, an oversold bounce reclaims $54,000. Wrong if a daily close breaks $49,500 — then $44,000 opens.";

// Gate guard: the sealed scorer requires 1-280 non-blank UTF-8 chars.
// Fail loudly instead of writing an invalid entry.
if (!FORECAST.trim() || FORECAST.length > 280) {
  throw new Error(
    `Invalid forecast: ${FORECAST.length} chars (must be 1-280, non-blank).`,
  );
}

// Honour the grader's output dir; fall back to output/ next to this file
// (not process.cwd(), so the program works from any working directory).
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to ${outPath}`);
