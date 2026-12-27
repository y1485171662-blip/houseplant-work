import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "My houseplant didn't die — it saw my search history, filed for emancipation, and moved in with the neighbor who remembers to water things.";

console.log(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
}
