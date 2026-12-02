import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Resolve paths relative to this script file, never the working directory
const scriptDir = dirname(fileURLToPath(import.meta.url));

const RECIPE = `SMOKY GOCHUJANG-BUTTER FRIED RICE (serves 1-2, 12 min)
Base: 250g (1 bowl) cold cooked rice.
Sauce: 1 Tbsp soy, 1 tsp gochujang, 1 tsp oyster sauce, 1/2 tsp sugar, 1 tsp sesame oil, 1 tsp vinegar.
Protein: 100g diced chicken thigh.
Veg: 60g peas, 30g corn, 1 spring onion sliced.
Egg: 2 beaten + pinch salt.
Aromatics: 2 garlic minced, 1 tsp ginger, 1/2 tsp white pepper, 1 Tbsp oil + 10g butter.
1) Wok HIGH 1 min till smoking; add oil.
2) Protein 2 min till golden; remove.
3) MEDIUM: garlic+ginger 20s; eggs 30s soft scramble.
4) HIGH: rice flat, 45s still for crust, toss 1 min.
5) Veg+protein 1 min; sauce round edges, toss 30s. Off heat: butter, onion, pepper, sesame oil.
Variations: 1) Kimchi-bacon: 60g bacon+80g kimchi, no vinegar. 2) Thai basil: swap gochujang for fish sauce+chilli, basil+lime.
Tips: 1) Cold dry rice only; fresh=soggy, tray 10 min if wet. 2) Smoking-hot uncrowded wok = smoky separate grains. 3) Sauce last round hot edges; never soak.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars from ${scriptDir} to ${join(outputDir, "entry.txt")}`);
