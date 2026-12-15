// One formula, same face: identity, style and light locked in fixed slots.
import { mkdir, writeFile } from "node:fs/promises";

const formula = [
  "SAME-FACE FORMULA — change only [SCENE] and [ACTION].",
  "FACE LOCK (never edit): Mara Venn, 34, oval face, deep-set green eyes, straight",
  "dark brows, small scar through left brow, copper bob with blunt fringe, faint freckles.",
  "STYLE LOCK: soft editorial illustration, warm gouache texture, muted teal-and-amber palette.",
  "LIGHT LOCK: golden-hour side light from camera-left, soft shadows, gentle rim light.",
  "TEMPLATE: [FACE LOCK], [ACTION], in [SCENE]; [STYLE LOCK]; [LIGHT LOCK];",
  "same character reference, identical likeness, no palette drift.",
  "SCENE 1: Mara Venn waters tomato plants on a rooftop at dawn, same scar, same copper bob.",
  "SCENE 2: Mara Venn repairs a brass telescope in a cluttered observatory, fringe unchanged.",
  "SCENE 3: Mara Venn rows a teal boat across a misty lake, freckles and green eyes identical.",
  "CHECKLIST: scar on left brow? fringe blunt? eyes green? light from left? palette teal-amber?",
  "Any no = likeness drift: regenerate with all three locks repeated at the prompt's end.",
].join("\n");

if (formula.length > 1000) throw new Error(`formula is ${formula.length} chars, cap is 1000`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
await writeFile(`${dir}/entry.txt`, formula + "\n", "utf8");
console.log(`formula: ${formula.length} chars`);
