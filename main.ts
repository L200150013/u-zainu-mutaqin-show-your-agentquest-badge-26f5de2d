// AgentQuest Badge v2 — entry program.
//
// The entry image is composed offline from real screenshots of the
// AgentQuest profile and shipped in this repo as entry.png. This program
// only copies that file to the output directory: no network, no clock,
// no randomness, no image processing at run time.
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));

// The gate reads /output/entry.png: 1024x1024 PNG, well under 1 MiB.
