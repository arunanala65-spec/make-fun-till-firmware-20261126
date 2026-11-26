import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Till Firmware Do Us Part — one robot wedding vow, one sentence, under 200 chars.
// Gate (competition.yaml): /output/entry.txt is UTF-8 text of 1 to 200 characters,
// not only white space.

// Polished vow: situation humour (3 a.m. firmware noises, last 1% of battery),
// tenderness (waiting through reboots), machine voice (reboot/firmware/battery/warranty).
const text =
  "I vow to wait through every reboot without impatience, to forgive your 3 a.m. firmware noises, and to share my last 1% of battery with you until my warranty — and I — run out.";

const charCount = [...text].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Gate failed: entry must be 1-200 characters, got ${charCount}`);
}
if (text.trim().length === 0) {
  throw new Error("Gate failed: entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
