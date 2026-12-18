import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { checkPosts } from "./validate.ts";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = JSON.parse(readFileSync(join(sourceDir, "POSTS.json"), "utf8"));
const links = checkPosts(entry.posts);
mkdirSync(targetDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(targetDir, "POSTS.json"));
links.forEach((link) => console.log(link));
console.log(`done ${links.length}`);
