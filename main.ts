// boost-x entry v2: validate POSTS.json shape, then copy to /output
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

interface PostsFile {
  posts: string[];
}

function loadPosts(): PostsFile {
  const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
  const data: unknown = JSON.parse(raw);
  if (typeof data !== "object" || data === null || !("posts" in data)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== "string")) {
    throw new Error("posts must be an array of URL strings");
  }
  const seen = new Set<string>();
  for (const url of posts as string[]) {
    if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
      throw new Error(`not an X status URL: ${url}`);
    }
    if (seen.has(url)) throw new Error(`duplicate post: ${url}`);
    seen.add(url);
  }
  return { posts: posts as string[] };
}

const { posts } = loadPosts();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", JSON.stringify({ posts }, null, 2) + "\n");
console.log(`boost-x entry: ${posts.length} post(s)`);
for (const [i, url] of posts.entries()) console.log(`${i + 1}. ${url}`);
