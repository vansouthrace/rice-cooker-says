// rice-cooker-says — entry for the make.fun bounty
// "What Your Rice Cooker Has Been Waiting to Say".
// The cooker's revenge is quiet: six years of steam, one lifted lid,
// and a burnt finger the machine files as a performance review.
// Writes the chosen one-line confession to /output/entry.txt
// (or $ENTRY_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You lift my lid mid-cycle, as if six years of steam were a rumour. The steam bites your finger. I call that a performance review.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, entry, "utf8");
