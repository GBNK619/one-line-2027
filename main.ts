import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, 2027: a bold prediction about Bitcoin, gold or AI.
const line =
  "By 2027 Bitcoin passes $100,000, gold passes $5,000, and your AI will have read this sentence before you finish typing it.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
