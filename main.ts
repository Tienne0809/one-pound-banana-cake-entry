// One Pound, One Perfect Banana Cake — program/v1 entry.
// Writes one complete classic banana cake recipe to <output>/entry.txt.
// Gate: UTF-8 text, 1-1000 characters. This text is 997 characters.
// The recipe is length-checked before writing, so an over-gate edit fails
// fast instead of producing an invalid entry file.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Banana Cake
1 lb/454 g each: flour, butter, sugar, eggs, very ripe bananas. Plus 1 tsp baking soda + 1 tsp baking powder, 1/2 tsp salt, 2 tsp vanilla, 60 ml milk.
1. Heat oven 175C/350F; butter, line a 23 cm round tin.
2. Mash bananas, milk and vanilla.
3. Beat butter, sugar 4-5 min until pale; add eggs one at a time.
4. Fold flour, soda, powder, salt in 2 goes, then bananas; stop at no dry flour.
5. Bake 55-65 min until golden and risen; skewer leaves moist crumbs, not wet batter. Cool 15 min in tin, then rack.
Golden dome, caramel-banana aroma, tender crumb, banana in every bite.
Variations: Chocolate swirl: 100 g dark chocolate chips in half the batter, marbled. Walnut streusel: 60 g chopped walnuts + 2 tbsp brown sugar on top.
Tips: Moist crumb: bananas black all over; their starch is now sugar; the crumb stays damp. Even rise: beat butter and sugar a full 5 min; pale cream traps lifting air. Banana flavour: mash, never blend; banana flecks survive baking and burst with flavour.`;

if (RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, over the 1000-character gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
