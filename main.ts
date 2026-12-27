// My Houseplant Died, One Sentence: Its Funniest Excuse (Node 22, standard library only).
// Writes entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I did not die of thirst; I expired of dignity after being watered with leftover tea and told to be more low-maintenance.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1 to 200 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/200 characters`);
console.log(line);
