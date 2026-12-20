// One line from a houseplant that has given up.
// Draft 2: draft 1's "low maintenance" jab, sharpened with the new fern
// getting daily water in plain sight — the grievance is the comparison,
// and the resignation lands in "I just ration October and watch." 
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You water the new fern daily and call me 'low maintenance' to guests — I've stopped expecting refills; I just ration October and watch.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${LINE.length} chars to ${outFile}`);
