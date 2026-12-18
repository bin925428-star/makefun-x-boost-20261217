export function checkPosts(posts: unknown): string[] {
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("need one to four posts");
  }
  const seen = new Set<string>();
  const owners = new Set<string>();
  for (const item of posts) {
    if (typeof item !== "string") throw new Error("post must be text");
    const url = new URL(item);
    const parts = url.pathname.split("/").filter(Boolean);
    if (url.hostname !== "x.com" || parts[1] !== "status" || !parts[2]) {
      throw new Error("bad status link");
    }
    owners.add(parts[0].toLowerCase());
    seen.add(item);
  }
  if (owners.size !== 1 || seen.size !== posts.length) {
    throw new Error("posts must be unique, one account");
  }
  return [...seen];
}
