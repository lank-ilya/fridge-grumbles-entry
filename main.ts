// Fridge at 2 AM: a single grumble, capped at 139 characters.
import { mkdirSync as ensureFolder, writeFileSync as saveEntry } from "node:fs";
import { join as joinParts } from "node:path";

const grumble =
  "It's 2 a.m. — stop staring: nothing new moved in, the March soup pays no rent, and I hum all night so your leftovers can ignore you too.";
const grumbleLimit = 139;
const grumbleLength = [...grumble].length;

function checkGrumble(text: string, limit: number): void {
  if (text.trim().length === 0) {
    throw new Error("the fridge must say something");
  }
  if (text.includes("\n")) {
    throw new Error("the fridge gets one line only");
  }
  if ([...text].length > limit) {
    throw new Error(`grumble is ${[...text].length} characters, over ${limit}`);
  }
}

checkGrumble(grumble, grumbleLimit);
const fridgeOutDir = process.env.OUTPUT_DIR || "/output";
ensureFolder(fridgeOutDir, { recursive: true });
saveEntry(joinParts(fridgeOutDir, "entry.txt"), `${grumble}\n`, "utf8");
process.stdout.write(`${grumble} (${grumbleLength}/${grumbleLimit})\n`);
