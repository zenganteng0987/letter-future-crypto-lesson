import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry = `Dear future me,

Remember the gas-station receipt where I copied my seed phrase because my notebook was at home? I drove back at midnight, heart hammering, and found it folded under a cold coffee cup, my handwriting already fading. Nothing was stolen. That luck cost me a week of dread.

Keep the boring ritual: paper, pen, drawer, done. Excitement belongs in the trade, never in custody.

— me, still relieved`;

const localTarget = join(process.cwd(), "out", "entry.txt");
let target = "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
} catch {
  target = localTarget;
}

mkdirSync(dirname(localTarget), { recursive: true });
writeFileSync(localTarget, entry, "utf8");

console.log(`Wrote ${entry.length} characters to ${target} and ${localTarget}`);
