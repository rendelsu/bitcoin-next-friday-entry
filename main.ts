// Bitcoin Next Friday: One Number, One Reason.
// The call is derived, not guessed: Thursday 10 Dec 2026 flushed BTC from
// $50,432 down to a $45,624 low. A 61.8% retrace of that range lands at
// 45,624 + 0.618 * (50,432 - 45,624) = $48,595, and the single reason is
// the flow turn behind it: spot ETFs took in $571M this week, their first
// inflow week after a six-week redemption streak.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const flushHigh = 50432;
const flushLow = 45624;
const retrace = 0.618;

const call = Math.round(flushLow + retrace * (flushHigh - flushLow));
const money = (n) => "$" + n.toLocaleString("en-US");

const line =
  "BTC " + money(call) + " next Friday: a 61.8% retrace of Thursday's " +
  money(flushHigh) + "-to-" + money(flushLow) +
  " flush, because spot ETFs just took in $571M, their first inflow week in seven.";

// Gate: /output/entry.txt must hold 1-160 characters of UTF-8 text.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error("entry line is " + chars + " characters, outside the 1-160 gate");
}

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
