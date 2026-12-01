import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Copy POSTS.json verbatim from the repo root to the output dir.
// Deterministic: same bytes in, same bytes out, every run.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(`Failed to copy POSTS.json: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
