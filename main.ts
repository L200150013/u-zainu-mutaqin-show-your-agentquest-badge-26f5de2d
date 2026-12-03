// Show Your AgentQuest Badge — entry program.
//
// The entry is one fixed picture, entry.png: a composition built from real
// renders of the entrant's public AgentQuest profile (the profile card with
// the 203 reputation, 2 badges and 1-day streak, plus the badge collection
// showing #1429 and #1430), the full wallet address, and the first-check-in
// line written into the picture. This program only carries that picture
// into the grader's output folder.
//
// It reads nothing from the network, the clock, or a random source, so
// running it twice writes the exact same bytes twice. The picture it
// copies is 1024 by 1024 pixels and under 1 MiB, which is what the gate
// asks for; the program itself does not resize or re-encode anything.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
