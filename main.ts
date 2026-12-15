import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Pocket Sunrise Day: step outside, find one warm patch of light, and stand in it until your first drink is gone.";

function validate(text) {
  if (text.length > 140) throw new Error(`Too long: ${text.length} > 140`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("Must be a single line");
  if (text !== text.trim()) throw new Error("Must be trimmed");
  if (text.includes("  ")) throw new Error("Must not contain double spaces");
  if (!/[.!?]$/.test(text)) throw new Error("Must end with terminal punctuation");
  if (text.length === 0) throw new Error("Must not be empty");
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line.length} characters (including newline: ${line.length + 1})`);
console.log(line);
