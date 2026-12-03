import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast: a 10-minute, high-protein breakfast from a basic
// student fridge — one pan, one hob, nothing that needs a chopping board.
const recipe = `The 8:55 Lecture Hash
Serves 1 · 10 minutes · one pan · ~22 g protein

You need:
2 eggs
2 slices bread, cut into 2 cm cubes
80 g frozen mixed veg
2 tbsp plain yogurt
1 tbsp oil
Salt, black pepper and a pinch of chilli flakes

1. Heat the oil in a pan over medium-high heat until it shimmers.
2. Fry the bread cubes for 2 minutes, turning once, until golden and crisp at the edges.
3. Tip in the frozen veg and cook 2 minutes more, stirring once, until the pan stops hissing.
4. Push everything to one side, crack the eggs into the empty space and scramble for 1 minute until just set.
5. Fold the eggs through the hash, season boldly and slide it onto a plate.
6. Spoon the yogurt over the top, cold against the hot crisp hash, and eat it while the bread still crunches.

Protein: ~22 g per serving — 12 g eggs, 8 g bread, 2 g yogurt. Swap the veg for frozen peas or sweetcorn, whatever the freezer gives you.

One pan, one plate, no chopping board — wash the pan while the kettle boils.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
