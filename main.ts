// A refrigerator's one-line complaint at 2 AM, at most 139 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's 2 a.m. — stop staring: nothing new moved in, the March soup pays no rent, and I hum all night so your leftovers can ignore you too.";

if (line.length === 0 || line.length > 139) {
  throw new Error("line must be 1 to 139 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
