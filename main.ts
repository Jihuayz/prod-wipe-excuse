// One-liner entry: writes the excuse line to /output/entry.txt
// Deterministic: no input, no network, no randomness, no clock —
// the same single line every run, so the grader always sees this excuse.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "The migration said 'irreversible' and I thought it was just being dramatic.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
