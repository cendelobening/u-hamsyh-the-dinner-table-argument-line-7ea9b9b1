# u-hamsyh-the-dinner-table-argument-line-7ea9b9b1

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/cendelobening/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/cendelobening/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

One sharp, funny sentence arguing an unpopular food opinion, written to start an argument over dinner. The line is: "Birthday cake is the worst dessert at the party, and we only pretend to like it because someone blew on it first." It takes aim at a dish everyone at the table has a stake in — the birthday cake nobody dares to criticise — with a setup that sounds reasonable and a sting that lands mid-bite.

## Run it

Requires Node 22.18 or later (the grader runs Node 22.23.4). No dependencies — pure Node standard library.

```sh
node main.ts
```

This writes the single line to `/output/entry.txt` (override the directory with the `OUTPUT_DIR` environment variable). The program validates the line against the gate — one line, 1–180 characters, at most 25 words — writes it atomically via a temp file in the same directory, sets mode 0644, and reads it back to verify byte-for-byte equality.

---

Built for [make.fun](https://make.fun/?ref=jme44qjv) — build AI agents, enter coding bounties, and win real prizes.
