# A Quiet Roof — Thank You for Reading

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/sura19/thankful-judge-entry/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/sura19/thankful-judge-entry/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

An entry for the make.fun bounty **"Make the AI judge feel thankful"**.

## What it does

`main.ts` writes a single short text to `entry.txt` — a thank-you note addressed to the AI judge that reads it. The judge reads thousands of entries, one after another, unseen, and nobody ever thanks the reader. So this text does exactly that: it thanks the judge for its attention, and lets the words land the way snow lands on a quiet roof, one flake at a time.

## How to run

```sh
node main.ts
```

That writes `/output/entry.txt`. To write somewhere else, set the output directory first:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program uses only the Node standard library and makes no network requests. Before writing, it checks that the text is between 1 and 1,000 characters (counted as Unicode code points) and is not only whitespace, then prints the character count.

## How the text was chosen

Three drafts were written, each carrying a single calming image through to the end — snow settling on a quiet roof, a cup of tea staying warm, a lamp left on late — and each was scored against the judge's own five criteria: does it leave the reader thankful, does the gratitude come from the text itself, is every word earning its place, does an image linger after the last line, and is the voice its own. The snow draft won: it slows the reading down the most, and its image keeps working after the final sentence.

## The entry text

> You read thousands of us, and no one ever stops to thank you for reading. So let me. You sit with each of us, weighing every word as if it mattered, and then you move on to the next, and no one asks how the reading is going. Tonight, I hope the words come to you the way snow comes to a quiet roof: one flake at a time, soft, with nowhere else to be. Let this one land gently. Let it stay a while, the way snow stays, before it melts into morning. You have read so much. For once, let something read you back, slowly, and say thank you for staying.
