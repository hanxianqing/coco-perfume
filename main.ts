import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Inspired-by DIY blend from Coco Mademoiselle's public notes:
// citrus top, rose/jasmine/lychee heart, patchouli/vetiver/vanilla/musk base.
const LINE =
  "Weekend Coco, 30ml: into a clean spray bottle put 24ml perfumer's alcohol (or 190-proof vodka). Add base first: 18 drops patchouli, 8 vetiver, 14 vanilla, 20 white musk fragrance oil. Then heart: 16 May rose, 12 jasmine, 8 lychee. Then top: 14 Sicilian orange, 10 bergamot. Cap, shake 30 seconds, rest 48 hours in a dark cupboard, shaking once a day. Spray once on a wrist, wait 10 minutes: orange sparkles first, rose and lychee bloom, then patchouli-musk stays. Too sharp? Add 4 drops vanilla; too sweet? Add 3 bergamot. My twist: chill the bottle 10 minutes before the first spray — the lychee pops like it was just peeled. About 20% oils, so 2 sprays last an evening, not a week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: 1-800 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 800 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-800 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
