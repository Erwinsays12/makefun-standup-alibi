# Standup Alibi Sprint

[![Standup Alibi Sprint](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Erwinsays12/makefun-standup-alibi/rank.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Erwinsays12/makefun-standup-alibi/reward.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) competition on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single-sentence excuse for missing the morning standup
meeting to `/output/entry.txt`. The line was chosen as the champion of a
12-candidate head-to-head tournament judged against the competition's own
rubric (a real excuse for missing standup, an unexpected twist, landing in
one breath, concrete detail, fresh wording):

> I missed standup because I stood up too fast, got dizzy, and had to lie
> down to recover from standing up for standup.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The program is deterministic: it always
writes the same text, with no network or clock input.
