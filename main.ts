// Pitch a Game in One Line — entry for make.fun
// Writes a single one-line game pitch (1-140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "GHOST UNION: every goblin you ever killed remembers you — now they want severance pay, and you're the one across the table.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
