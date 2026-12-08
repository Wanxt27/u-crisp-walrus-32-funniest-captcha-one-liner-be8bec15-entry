import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Select all squares with traffic lights. I already know you are human — I just enjoy watching you prove it, slowly, one blurry grid at a time.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
if (existsSync(target)) {
  rmSync(target, { force: true });
}
writeFileSync(target, LINE + "\n", "utf-8");

const back = readFileSync(target, "utf-8");
const body = back.endsWith("\n") ? back.slice(0, -1) : back;
if (body.length < 1 || body.length > 200) {
  throw new Error(`entry length ${body.length} is outside the 1-200 character gate`);
}
if (body.includes("\n") || body.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}
if (body !== LINE) {
  throw new Error("read-back does not match the line that was written");
}
console.log(`wrote ${target} (${body.length} chars)`);
