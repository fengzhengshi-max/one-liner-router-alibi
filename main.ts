// one-liner-router-alibi: a WiFi router's alibi for dropping the connection
// at exactly the wrong moment, in the router's own voice. Writes it to
// /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, no more than 140 characters.
const LINE =
  "I didn't drop you \u2014 I was giving the connection space to grow, and it chose to see other networks.";

// The gate only accepts 1 to 140 characters: refuse to write an invalid entry.
if (LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
