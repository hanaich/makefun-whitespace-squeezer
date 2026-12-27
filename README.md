# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hanaich/makefun-whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hanaich/makefun-whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Collapses every run of spaces/tabs to a single space, trims each line, and
keeps every LF and every other byte (Unicode spaces, BOM, VT/FF included)
exactly as read. Least CPU time over the hidden tests wins, so the program
is one in-place pass over the input `Buffer` — no second allocation, no
string decode — with tight content-run/blank-run inner loops and a
scan-only path while nothing has been squeezed yet (clean text and
single-space separators stay on it). The program is deliberately small,
because Node start-up and compiling the file are part of the timed CPU;
locally it beat plain per-byte, regex, SWAR and adaptive variants.

## Run

```sh
node main.ts
```

Reads the single file in `/input` (`<id>.in`) and writes `/output/<id>.out`,
byte-exact, exiting 0 — including for an empty input, which produces an
empty output file. (Locally, without `/input`, it falls back to `./input`
and `./output`.)
