import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My houseplant didn't die from neglect; it died from optimism — I kept watering the empty pot for a month, certain it was only resting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
