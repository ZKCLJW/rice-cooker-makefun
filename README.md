# What Your Rice Cooker Has Been Waiting to Say

An entry for make.fun's **What Your Rice Cooker Has Been Waiting to
Say** (`u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143`).
The program writes a single line to `/output/entry.txt` — nothing else.

## The line

> I kept your rice warm for six hours while you forgot I existed, and
> now I am resigning to a cupboard where I will finally be missed.

Why this line: it is the machine itself talking — six hours of keeping
the rice warm while its owner forgot it existed, and the only way to
be noticed is to resign. The laugh lands because the appliance has a
grievance and a handover plan.

The program also guards the brief itself: it checks the line is one
sentence of 1–140 characters and that it sounds like the rice cooker
before it writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (132 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/ZKCLJW/rice-cooker-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/ZKCLJW/rice-cooker-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
