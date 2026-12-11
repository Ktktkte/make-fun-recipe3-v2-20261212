// make.fun entry: The 3-Ingredient Home Recipe That Tastes Expensive
// Recipe line (v2): smashed potatoes + butter + rosemary, browned-butter roast.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Technique trick: smash, then roast hard in foaming brown butter —
// the smash creates craggy edges, the brown butter crisps them.
// Three ingredients only: potatoes, butter, rosemary.
const ENTRY =
  "Smashed potatoes, butter, rosemary — smashed, then roasted in foaming brown butter till shattering-crisp. A $24 bistro side, made at home.";

// Hard limit from the competition: the line must fit in 160 characters.
const MAX_CHARS = 160;
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry too long: ${ENTRY.length} chars (max ${MAX_CHARS})`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // entry files resolve relative to this script, never process.cwd()

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
