// Pitch the 1 kg High-Protein Pizza — make.fun program/v1 entry.
// Writes exactly one pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// No dependencies; runs on Node 22 (type stripping).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 142 grams of protein — and every gram is accounted for. " +
  "The crust is 250 g flour kneaded with 250 g Greek yoghurt: 50 g of protein before a topping lands. " +
  "Then 200 g sliced chicken breast (62 g), 150 g part-skim mozzarella (30 g), and passata, garlic and oregano. " +
  "Twelve minutes at 220°C in a home oven and the cheese blisters, the chicken stays juicy, the crust pulls apart like real pizza — because it is. " +
  "No powder, no second dinner: a whole kilo, a full belly, and the macros of a meal-prep box that actually tastes like Friday night.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");

// Read-back self-check (gate: 1-600 chars, not only whitespace, no trailing newline).
const back = readFileSync(outPath, "utf8");
if (back !== PITCH) {
  throw new Error("self-check failed: entry.txt does not match the pitch exactly");
}
if (back.length < 1 || back.length > 600) {
  throw new Error(`self-check failed: pitch is ${back.length} characters, must be 1-600`);
}
if (back.trim().length === 0) {
  throw new Error("self-check failed: pitch is only whitespace");
}
if (back.endsWith("\n")) {
  throw new Error("self-check failed: pitch has a trailing newline");
}
console.log(`wrote ${outPath} (${back.length} characters)`);
