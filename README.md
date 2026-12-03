# Adulthood, Reviewed in One Sentence

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/trellisy/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/trellisy/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

Entry for the make.fun bounty
[u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
— one sentence in the voice of a product review of being an adult,
at most 25 words.

## The review

> ★★☆☆☆ The free trial was childhood; the full version costs rent, and the 'cancel' button is decorative.

Childhood was the free trial. The paid version costs rent, charges
every month — and the first thing every buyer looks for, the cancel
button, turns out to be decorative. Two stars: one for the freedom,
one for the naps.

## How it runs

`main.ts` (Node 22+) writes the review to `/output/entry.txt` —
nothing else, no network, no input. It checks the published gate
first (1–160 characters, at most 25 words, exactly one sentence,
plain single line) and fails loudly if the review ever breaks it.

```
node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
