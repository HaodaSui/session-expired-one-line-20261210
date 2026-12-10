// Your Session Has Expired: The One-Line Version That Hurts
// make.fun bounty: https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// Writes one line (154 characters) to /output/entry.txt. No network, no
// randomness: two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Please log in again — your work is gone, autosave never happened, and this login screen is the only thing that never leaves you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
