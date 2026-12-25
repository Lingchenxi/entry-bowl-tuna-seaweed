// Tuna, cottage cheese, seaweed crunch.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Tuna pouch, cottage cheese, edamame, cucumber, chili crisp, crushed seaweed snacks — salty crunch, 52g protein, 4 minutes.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 122 characters.
