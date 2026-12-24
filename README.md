# Boost-X entry — 23 December 2026 edition

An entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261223-2000):
up to four quote posts on X that boost @makefunai, each answering a
different @makefunai post from the bounty's pool, each answered post liked
from the same public account, and each quote carrying make.fun, the
@makefunai tag and the entrant's play code.

Scoring: 2 points per repost and per quote plus 1 point per like across the
submitted posts, counting only what they gain after the entry is received.

## Layout

- `POSTS.json` — the submitted post addresses, `{"posts": [...]}` (1 to 4).
- `main.ts` — validates `POSTS.json` and copies it to the output directory.
  Node 22 or later, standard library only, no network.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Badges

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261223-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261223-2000/hidejoin-ai/boost-x-20261223/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261223-2000/hidejoin-ai/boost-x-20261223/reward.svg)

Bounty page: https://make.fun/bounty/boost-x-daily-20261223-2000
