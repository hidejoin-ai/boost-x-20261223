// Entry program for the make.fun Boost X bounty.
// It copies POSTS.json from the repository root to the output directory.
// The house reads POSTS.json from the repository itself; this program only
// has to run cleanly twice and write identical bytes both times.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read and validate the post list before copying it out, so a malformed
// POSTS.json fails loudly here instead of silently at grading time.
const raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json must look like {"posts": ["https://x.com/..."]}');
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length > 4) {
  throw new Error(`POSTS.json names ${posts.length} posts; at most 4 are allowed`);
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(post)) {
    throw new Error(`Not an X post address: ${String(post)}`);
  }
}

// Write the exact source bytes so two runs always produce identical output.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`Wrote POSTS.json with ${posts.length} post(s) to ${outputDir}`);
