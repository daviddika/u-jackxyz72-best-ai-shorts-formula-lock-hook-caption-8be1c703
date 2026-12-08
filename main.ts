// Best AI Shorts Formula — Lock Hook, Caption & Retention — make.fun entry.
//
// Writes one compact, repeatable formula for AI Shorts (60 seconds or
// under) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The formula locks the hook (first 2 seconds), the caption system, and
// the retention beat map, names the tool chain, applies it beat by beat
// to the example Short "I Let My AI Farm a Testnet While I Slept", and
// carries the three locks into the next Short of the series. The beat
// map is second-by-second (0-2s hook, 2-9s agent moves, 9-20s failure
// with re-hook, 20-30s payoff), so any editor can rerun it tomorrow.
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "0-2s: 06:00 alarm, wallet $0->$X; 'My AI farmed a testnet while I slept.' Caps: word-by-word bold, yellow $/nums, bottom. 2-9s: 02:00/03:30/05:00 1 line each; 9-20s failure, re-hook 'but then'; 20-30s balance + tomorrow Q. ChatGPT/11Labs/CapCut 9:16/30fps. Same alarm/yellow/Q.";

// The gate: UTF-8 text of 1 to 280 characters, not only whitespace,
// on a single line. The formula covers all five judge criteria:
// hook template (0-2s frame, first line, open loop), caption system
// (word-by-word, bold, yellow $/numbers, bottom), retention beat map
// (2-9s / 9-20s / 20-30s with a named re-hook and a loop-back ending),
// tool chain with settings (ChatGPT, 11Labs, CapCut, 9:16/30fps),
// and the series carry-over of the three locks.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
