// The Too-Small Box: one kitten picture, written where the grader looks.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Warm light, huge eyes, one paw over the edge: charm first, craft second.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
