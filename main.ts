// Midnight Hot-Honey Butter Toast — one slice, four pantry staples, five minutes.
// Writes the recipe to /output/entry.txt (deterministic: same bytes every run).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Midnight Hot-Honey Butter Toast",
  "",
  "Toast one thick slice of white bread until deep golden and crisp at the edges.",
  "While it is still steaming, spread a thick knob of salted butter over it so it melts into every crumb.",
  "Drizzle over a teaspoon of honey, scatter a pinch of chilli flakes, and finish with a whisper of flaky sea salt.",
  "Sweet, salty, warmly spiced — the honey pools in the butter and the chilli wakes it all up.",
  "Eat standing at the counter, immediately, while the crust still crackles.",
  "",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
console.log(`wrote ${outPath} (${Buffer.byteLength(recipe, "utf8")} bytes, ${recipe.length} chars)`);
