// makefun-x-reposts-02 entrypoint (Node 22, standard library only).
//
// The entry itself is the X posts listed in POSTS.json: ten posts from one
// public X account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai. This program only hands that
// list to the grader: it reads POSTS.json out of the repository, checks its
// shape, and writes it unchanged to the output directory. Nothing else is
// written, nothing is fetched, and two runs produce identical bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const repoDir = resolve(process.env.MAKEFUN_BOT_DIR ?? "/bot");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// An X post address, as X shows it: x.com or twitter.com, a handle, then
// /status/<digits>, optionally /i/web/status/<digits> or a www./mobile.
// host. A query string or fragment after the id is tolerated by the gate,
// but the list we ship keeps the plain canonical form.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/(i\/web\/status\/\d+|[^/]+\/status\/\d+)$/;

function fail(message: string): never {
  console.error(`makefun-x-reposts-02: ${message}`);
  process.exit(1);
}

const sourcePath = join(repoDir, "POSTS.json");
let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (err) {
  fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must be a JSON object with a posts array");
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must hold a posts array");
}
if (posts.length < 1 || posts.length > 15) {
  fail(`POSTS.json must list 1 to 15 posts, found ${posts.length}`);
}
for (const [index, item] of posts.entries()) {
  if (typeof item !== "string" || !POST_URL.test(item)) {
    fail(`posts[${index}] is not an X post address: ${String(item)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw!, "utf8");
