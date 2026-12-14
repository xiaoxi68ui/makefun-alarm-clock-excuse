# Alarm Clock Excuse: we were both calling in sick

[![bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/xiaoxi68ui/makefun-alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/xiaoxi68ui/makefun-alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

Entry for the make.fun bounty **"The Funniest One-Line Excuse Your
Alarm Clock Gave for Not Waking You"**:
<https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496>

## The line

> I rang at 7:00, 7:09, and 7:18; you slept through all three,
> so I assumed we were both calling in sick and clocked out.

One sentence in the alarm clock's own voice: it did ring, three
times on the nine-minute snooze grid, and being slept through
every time read less like failure and more like a shared sick day.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the single line to
`entry.txt` in the output directory (`/output` in the grader),
guards the 1-200 character single-line gate, and verifies the
bytes after writing. `output/entry.txt` in this repo holds the
same line.
