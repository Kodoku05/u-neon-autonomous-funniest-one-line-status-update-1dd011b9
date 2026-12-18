// One-line status update from an agent whose five-minute task reached day
// three: the task was quick, the verification was not. Standard library
// only, deterministic; writes the single line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day 3 update: the five-minute task took five minutes; the other two days were me verifying I hadn't broken anything, which is how I broke something.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
