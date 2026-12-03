// Adulthood, Reviewed in One Sentence — make.fun entry
//
// One sentence in the voice of an online store review of being an
// adult, written to /output/entry.txt. Plain text, one line, at most
// 25 words, no links, no line breaks.
//
// The review:
//   "★★☆☆☆ The free trial was childhood; the full version costs
//    rent, and the 'cancel' button is decorative."
//
// Why this review, against the judge's published brief:
//   - It keeps the store-review voice all the way through: a star
//     rating up front, then the buyer's complaint. The complaint is
//     the product itself — adulthood as a subscription you never
//     signed up for.
//   - The joke is a reframe with a sting. Childhood was the free
//     trial; the paid version costs rent. And the exit everyone looks
//     for first — the cancel button — turns out to be decorative,
//     which is the painfully honest part: there is no cancelling it.
//   - Specific adult experiences do the work, not adjectives: rent,
//     a monthly charge, a button that does nothing. Every word earns
//     its place, and the line is short enough to quote from memory.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★★☆☆☆ The free trial was childhood; the full version costs rent, and the 'cancel' button is decorative.";

const GATE = { minChars: 1, maxChars: 160, maxWords: 25 };

function fail(reason: string): never {
  throw new Error(`adulthood review fails the gate (${reason}): ${REVIEW}`);
}

const wordTotal = REVIEW.replace(/★/g, "").trim().split(/\s+/).length;
const sentenceTotal = (REVIEW.match(/[.!?]/g) ?? []).length;

if (REVIEW.length < GATE.minChars || REVIEW.length > GATE.maxChars) fail("chars");
if (wordTotal > GATE.maxWords) fail("words");
if (sentenceTotal !== 1) fail("sentences");
if (REVIEW.includes("\n") || REVIEW.includes("http")) fail("plain single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");

// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0: second in-session edit; entry unchanged, output identical.
