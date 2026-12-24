import assert from "node:assert/strict";

import { cutFirstSentence } from "../src/lib/first-sentence.ts";

// The stop inside "Next.js" has no space after it, so it does not end the
// sentence.
assert.deepEqual(
  cutFirstSentence(["Built with Next.js and Stripe. Live since May."]),
  [["Built with Next.js and Stripe."], [" Live since May."]],
);

// A link stays in the part it was written in, and no letter or space is lost
// at the cut.
const first = { text: "MokoBoko" };
const second = { text: "Lantern" };
assert.deepEqual(
  cutFirstSentence(["I built ", first, " alone. Then ", second, "."]),
  [
    ["I built ", first, " alone."],
    [" Then ", second, "."],
  ],
);

// A paragraph of one sentence is all first sentence.
assert.deepEqual(cutFirstSentence(["Only one sentence."]), [
  ["Only one sentence."],
  [],
]);

console.log("check-first-sentence: OK");
