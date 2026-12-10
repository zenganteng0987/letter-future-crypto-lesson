import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Dear future me,

Years from now, remember the midnight drive back to the gas station for a receipt. I had written my 12 seed words on it because my notebook was at home. It lay folded under a cold coffee cup, the ink already fading. Nothing was stolen, but that luck still cost me a week of dread.

So keep custody boring: seed words on paper, locked in the drawer, before any trade. Let the market be exciting. Never let safekeeping be.

— me, the one who drove back`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), letter, { encoding: "utf8", mode: 0o644 });
} catch {
  const fallbackDir = join(process.cwd(), "out");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), letter, { encoding: "utf8", mode: 0o644 });
}
