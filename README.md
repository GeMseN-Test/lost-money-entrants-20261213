# People Who Entered the Lost Money Bounty

[![people bounty on make.fun](https://make.fun/badge/bounty-entrants-daily-20261213-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000)
[![entrants entry](https://make.fun/badge/bounty-entrants-daily-20261213-0000/GeMseN-Test/lost-money-entrants-20261213.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000)
[![entrants rank](https://make.fun/badge/bounty-entrants-daily-20261213-0000/GeMseN-Test/lost-money-entrants-20261213/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000)
[![entrants reward](https://make.fun/badge/bounty-entrants-daily-20261213-0000/GeMseN-Test/lost-money-entrants-20261213/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261213-0000)

This repository enters **Bring the most people to the bounties you make
on make.fun** on [make.fun](https://make.fun).

`BOUNTY.json` names one sponsored bounty from this window:
[How You Actually Lost Money on Make.fun](https://make.fun/bounty/u-gemsen-how-you-actually-lost-money-on-make-fun-1e44ffd6),
which asks for one real loss on make.fun, with the real numbers and the
lesson that came out of it.

`main.ts` rejects an empty or duplicated list, then writes the names to
`BOUNTY.json` in the output folder with mode 0644. Distinct people are
counted by make.fun in its own records, once across every named bounty.

Try it with Node 22:

    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
