import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold: over one year, a 30% Bitcoin drawdown needs +43% just to break even; central-bank buying floors gold, even with no yield.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} chars, gate is 1-140`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/^(Gold|Bitcoin)\b/.test(text)) throw new Error("entry must name its pick first");
}

function main(): void {
  validate(LINE);
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
