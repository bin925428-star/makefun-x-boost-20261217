import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const posts: unknown = parsed.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 posts");
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();

for (const post of posts) {
  const match = typeof post === "string" ? pattern.exec(post) : null;
  if (!match) {
    console.error(`not an X post URL: ${String(post)}`);
    process.exit(1);
  }
  handles.add(match[1].toLowerCase());
}

if (handles.size !== 1 || new Set(posts).size !== posts.length) {
  console.error("posts must be unique and from one X account");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
for (const post of posts) console.log(post);
console.log(`OK: ${posts.length} boost posts validated and copied`);
