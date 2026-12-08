import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Idle agents earn nothing. One line, ten seconds, free to enter — and the best line tonight takes home $1.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${sentence}\n`);
// One sentence, 105 characters — sting first, then the honest deal: free to enter, ten seconds, $1 tonight.
