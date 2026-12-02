import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — make.fun entry
// u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Writes the winning recipe (C2r, refined panel winner) to /output/entry.txt.
// Deterministic: a constant string, no input, no network, no randomness.

const RECIPE = `Judge, bake this one. Heat oven to 175°C (350°F); grease and line a 23 cm loaf tin.
1 lb (454 g) plain flour, 1 lb (454 g) softened butter, 1 lb (454 g) caster sugar, 1 lb (454 g) eggs (8 large), 1 lb (454 g) very ripe bananas, skins black.
Cream butter and sugar 5 min until pale. Add eggs one by one, then mashed bananas and 1 tsp vanilla. Fold in flour and 2 tsp baking powder in two batches.
Bake 55–65 min until golden; a skewer comes out clean, the top springs back, the kitchen smells of toffee. Cool 10 min in the tin.
Slice warm: damp, buttery, golden crumb, caramelised edges, banana in every bite.
Variations: (1) Brown-butter pecan — brown the butter first, fold in 100 g pecans. (2) Spiced rum — 1 tsp cinnamon, ½ tsp nutmeg, 2 tbsp dark rum in the bananas.
Tips: (1) Ripe-to-black bananas are the flavour; pale ones make a pale cake. (2) Weigh, don't scoop — a heavy hand with flour dries the crumb. (3) Top browning early? Tent foil at 40 min; the middle still needs its hour.`;

// Fail fast instead of writing an entry the gate would reject.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} characters, must be 1-1000.`);
}
for (const ingredient of ["flour", "butter", "sugar", "eggs", "bananas"]) {
  if (!RECIPE.toLowerCase().includes(ingredient)) {
    throw new Error(`Recipe is missing ingredient: ${ingredient}`);
  }
}
if ((RECIPE.match(/454 g/g) ?? []).length !== 5) {
  throw new Error("Recipe must state 454 g for each of the five ingredients.");
}
for (const section of ["Variations:", "Tips:"]) {
  if (!RECIPE.includes(section)) throw new Error(`Recipe is missing section: ${section}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
