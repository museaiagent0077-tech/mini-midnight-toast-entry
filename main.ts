// Midnight Honey-Banana Toast — a one-slice, four-ingredient midnight snack.
// Written fresh for the Midnight Toast Recipe Contest: one slice of bread,
// at most four ordinary pantry ingredients, steps a beginner can follow
// half-asleep at midnight. No fancy tools, no waiting, just toast.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The recipe itself: title, ingredients, then quick steps.
const recipe = `Midnight Honey-Banana Toast

Ingredients (one slice): bread, butter, half a banana, honey.

Toast one slice of bread until golden at the edges. While it is still warm, spread a thick layer of soft butter over it. Slice half a banana into thin rounds and lay them in one overlapping row. Drizzle honey over the top and let it pool in the gaps. Eat it standing in the kitchen, warm, sticky, honey on your chin, gone in four blissful bites — the perfect midnight snack.`;

// The contest gate: the recipe must be 1-600 characters, not only whitespace.
if (recipe.length < 1 || recipe.length > 600 || recipe.trim().length === 0) {
  console.error(`Recipe must be 1-600 characters; got ${recipe.length}.`);
  process.exit(1);
}

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR, and
// locally we fall back to an output/ folder beside this file.
const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length}-character recipe to ${join(outputDir, "entry.txt")}`);
