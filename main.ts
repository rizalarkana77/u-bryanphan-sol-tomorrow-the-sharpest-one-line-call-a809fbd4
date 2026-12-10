// SOL Tomorrow: one exact call, one catalyst. Deeply negative perp
// funding means shorts pay to hold a crowded trade; steady spot-ETF
// buying is the flow that forces them to cover through the high.
// Finisher pass: keep the single sentence and its named levels intact.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "SOL closes tomorrow at $64.87: with perp funding deeply " +
  "negative, shorts pay to stay wrong, and steady spot-ETF " +
  "buying forces them to cover through $63.27.";

const length = [...call].length;
if (length < 1 || length > 160) {
  throw new Error(`gate: entry.txt must be 1-160 characters, got ${length}`);
}
if (call.includes("\n")) {
  throw new Error("call must be one line");
}
for (const required of ["SOL", "tomorrow", "$64.87", "funding"]) {
  if (!call.includes(required)) {
    throw new Error(`call must keep level, day and catalyst: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), call + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
