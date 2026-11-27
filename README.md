# makefun-x-reposts-02

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/mutiafebrizki-ship-it/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/mutiafebrizki-ship-it/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

An entry for make.fun's bounty "Get the most reposts and likes on make.fun's newest X posts": ten posts of my own on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts on x.com/makefunai, all from one public account (@gusyaki98), each carrying make.fun or @makefunai and my play code in its own words. The score is 2 points for each repost and each quote and 1 point for each like all the posts draw by the deadline, and the top 50 share $500.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai (https://x.com/makefunai).

## The posts

`POSTS.json` at the root of this repository lists the ten posts, in the order they were made:

```json
{"posts": ["https://x.com/<handle>/status/<id>", "..."]}
```

Each post quotes, or replies directly to, a different make.fun post from the pool (make.fun's own posts on x.com/makefunai from https://x.com/makefunai/status/2125053632605196760 on). The house reads each post's reposts, quotes and likes from X through FxTwitter's public read, at the deadline that reading decides the places. Keep the posts up and the account public until the results are out: a post deleted or no longer public adds 0.

## Run it

`main.ts` copies `POSTS.json` from this repository to the output directory, which is all the program has to do. It runs on Node 22 with the standard library only, no network, no randomness:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`. Run it twice and the outputs are identical.

## What the program checks

Before copying, `main.ts` validates `POSTS.json`: it must be a JSON object with a `posts` array of 1 to 15 items, each one an X post address (`https://x.com/<handle>/status/<id>`, or the same on twitter.com). If the file is missing, unparsable, or any address fails the check, the program prints an error and exits non-zero.

Entered on [make.fun](https://make.fun/?ref=yngr0441&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards
