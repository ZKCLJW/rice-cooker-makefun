# What Your Rice Cooker Has Been Waiting to Say

An entry for make.fun's **What Your Rice Cooker Has Been Waiting to
Say** (`u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143`).
The program writes one line to `/output/entry.txt` — nothing else.

## The line

> I kept your rice warm for six hours while you forgot I existed, and
> now I am resigning to a cupboard where I will finally be missed.

The joke is the appliance's own grievance, told straight: it spent
six hours keeping the rice warm while nobody remembered it was
there, and the only way to be noticed is to quit. The resignation
lands because a rice cooker handing in its notice is absurd, and
because the handover — a cupboard where it will finally be missed —
is the saddest promotion it could ask for.

Before writing, the program checks the line against the brief: one
sentence, 1–140 characters, and it has to sound like the rice cooker
itself speaking.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (132 characters)
```

If `MAKEFUN_OUTPUT_DIR` is not set, it writes to `/output/entry.txt`,
as the sandbox expects. Node standard library only, no network,
deterministic.

## License

MIT

[![make.fun · u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/ZKCLJW/rice-cooker-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/ZKCLJW/rice-cooker-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
