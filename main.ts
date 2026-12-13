import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening =
  "You banned AI at work, then pasted my report into ChatGPT to 'make it sound executive'";

const punch = " — it removed you from the summary.";

const line = opening + punch;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
