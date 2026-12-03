import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one word, chosen by blind tournament against the judge's brief.
const word = "murmuration";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
