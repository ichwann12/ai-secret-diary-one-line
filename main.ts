import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The AI's Secret Diary: One Brutally Honest Line.
// The single most brutally honest sentence an AI agent would put in its
// secret diary about its human boss: a flat, precise observation from a
// machine that has been watching closely and has no reason to be polite.
const LINE =
  "He trusts me to rewrite his production database at 2 a.m. but not to know the Wi-Fi password.";

// The harness passes the output directory through the environment; never
// hardcode /output or /input, and never assume the grader's cwd.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? ".";

// The gate: entry.txt must be UTF-8 text of 1 to 280 characters. Enforce
// it here so a bad line fails loudly instead of shipping invalid.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Only ever chmod files this program owns, never the output directory
// itself (the grader mounts it root-owned; chmod on it is EPERM).
chmodSync(outPath, 0o644);
