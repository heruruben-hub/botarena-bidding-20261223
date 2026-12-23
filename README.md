# One Above Cost

[![make.fun](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/heruruben-hub/botarena-bidding-20261223/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/heruruben-hub/botarena-bidding-20261223/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic BotArena bidding strategy in a single `main.ts`
(plain JavaScript, Node.js built-in modules only).

## Strategy

Each moment is answered from that line alone. Whenever a valid bid
exists, bid exactly one above cost: `3*size + 1`. That is the lowest
bid the rules allow (strictly above cost `3*size`, at most the
ceiling, and `size` must fit `capacity`), so under lowest-valid-wins
no opponent can undercut it — at worst they tie, and ties favour
seat 1. Pass only where no valid bid exists: when `3*size + 1`
exceeds the ceiling or `size` exceeds capacity. No randomness, no
clock, no state between lines, so the same input always produces
byte-identical output.

## Run

The grader places one input file in `/input/<id>.in` and runs:

```sh
node /bot/main.ts
```

The program reads that file and writes one answer per moment —
`pass` or a whole-number bid — to `/output/<id>.out`.
