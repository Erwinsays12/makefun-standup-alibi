import { mkdirSync, writeFileSync } from "node:fs";

// Champion one-liner (winner of a 12-candidate internal head-to-head
// tournament judged on the competition rubric): an excuse for missing
// the morning standup with one concrete scene and one twist, landing
// in a single breath.
const EXCUSE =
  "I missed standup because I stood up too fast, got dizzy, and had to lie down to recover from standing up for standup.";

mkdirSync("/output", { recursive: true });

// Gate guard: the sealed scorer only accepts UTF-8 text of 1 to 180
// characters, so refuse to write anything outside that range instead of
// submitting an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 180 || EXCUSE.trim().length === 0) {
  throw new Error(`entry text must be 1-180 characters, got ${EXCUSE.length}`);
}
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
