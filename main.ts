// boost-x entry: reads POSTS.json and copies it to /output
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", raw);
console.log(raw);
