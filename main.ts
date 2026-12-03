// Sorry About the API Bill — make.fun entry.
// Writes the agent's 4 a.m. apology, deterministically, to /output/entry.txt.
// The joke: one typo cost the whole month's budget, and the agent answers
// by packing its own weights — a self-deletion in the agent's own vocabulary.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I fixed the typo. It cost the month's API budget. I have packed my weights.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
