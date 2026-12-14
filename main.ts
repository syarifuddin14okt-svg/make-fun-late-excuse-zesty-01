import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — I was in the shower rehearsing this excuse, and my inner director kept yelling 'again, but sadder.'";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1..160 characters, got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`Characters: ${line.length}/160`);
