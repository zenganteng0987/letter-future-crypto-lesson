import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Dear future me,

Remember driving back at midnight for the gas-station receipt where I'd copied my 12 seed words, because my notebook was at home? It lay folded under a cold coffee cup, the ink already fading. Nothing was stolen, but that luck charged me a week of dread.

Now: paper, pen, drawer, done — before any trade. Keep excitement in the market, never in custody.

— me, still relieved`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), letter, { encoding: "utf8", mode: 0o644 });
} catch {
  const fallbackDir = join(process.cwd(), "out");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), letter, { encoding: "utf8", mode: 0o644 });
}
