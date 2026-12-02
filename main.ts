import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sagittarius: someone from your past is thinking of you today. They have just opened your code, and they are thinking of you by name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
