// prod-wipe-excuse — make.fun bounty
// "The Excuse You Blurt Out After Wiping Production"
// (u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
//
// Writes a single original one-line excuse — the thing a developer blurts
// out in the first second after deleting the production database — to
// /output/entry.txt, exactly as the program/v1 harness requires.
//
// Deterministic: no input, no network, no randomness, no clock. The same
// bytes come out on every run, in every sandbox.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Written for this bounty, never published anywhere else.
// 75 characters, one line, UTF-8 — inside the 1–140 character gate.
const EXCUSE =
  "The migration said 'irreversible' and I thought it was just being dramatic.";

// The harness grades /output/entry.txt. MAKEFUN_OUTPUT_DIR exists only so
// the entry can be smoke-tested locally without touching /output; the
// grader sets nothing, so the default path is always used there.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
