import assert from "node:assert/strict";

import {
  formatDuration,
  formatMonth,
  formatRange,
  monthsBetween,
  placeInSpan,
  yearsInSpan,
} from "../src/lib/duration.ts";

const now = new Date();

assert.equal(monthsBetween("2015-12", "2017-05", now), 18);
assert.equal(formatDuration(18), "1 yr 6 mos");

assert.equal(monthsBetween("2017-07", "2021-10", now), 52);
assert.equal(formatDuration(52), "4 yrs 4 mos");

// Recomputed from the clock so this keeps asserting something real instead of
// rotting into a frozen literal.
const expectedFreelanceMonths =
  (now.getUTCFullYear() - 2021) * 12 + (now.getUTCMonth() + 1 - 11) + 1;
assert.equal(monthsBetween("2021-11", "present", now), expectedFreelanceMonths);

// Below 120 months the copy may no longer say "over a decade"; at 144 it is
// stale in the other direction and a human must revisit the wording.
const careerMonths = monthsBetween("2015-12", "present", now);
assert.ok(
  careerMonths >= 120,
  `career is ${careerMonths} months, expected >= 120`,
);
assert.ok(
  careerMonths < 144,
  `career is ${careerMonths} months, expected < 144`,
);

assert.equal(formatMonth("2021-11"), "Nov 2021");
assert.equal(formatMonth("2017-07"), "Jul 2017");
assert.equal(formatMonth("2015-12"), "Dec 2015");

assert.equal(formatDuration(0), "0 mos");
assert.equal(formatDuration(1), "1 mo");
assert.equal(formatDuration(12), "1 yr");
assert.equal(formatDuration(13), "1 yr 1 mo");

assert.equal(
  formatRange("2017-07", "2021-10", now),
  "Jul 2017 – Oct 2021 · 4 yrs 4 mos",
);
assert.match(formatRange("2021-11", "present", now), /^Nov 2021 – Present · /);

// Each role's place on the career line the Experience rows draw: the months
// before it, the months it lasted, the months since. A fixed day, so the
// numbers are counted by hand: Dec 2015 to Dec 2026 is 133 months.
const dec2026 = new Date(Date.UTC(2026, 11, 11));
// Starts with the career, so nothing comes before it; everything after it
// runs to today, not to its own last month.
assert.deepEqual(placeInSpan("2015-12", "2015-12", "2017-05", dec2026), {
  before: 0,
  during: 18,
  after: 115,
});
// Dec 2015 to Jun 2017 is 19 months. One more would count Jul 2017, its own
// first month, twice.
assert.deepEqual(placeInSpan("2015-12", "2017-07", "2021-10", dec2026), {
  before: 19,
  during: 52,
  after: 62,
});
// Still running: it ends today, and nothing comes after it.
assert.deepEqual(placeInSpan("2015-12", "2021-11", "present", dec2026), {
  before: 71,
  during: 62,
  after: 0,
});

// The ruler under those rows, on the same fixed day: Dec 2015 is the only
// month of its year in the span, and the parts must add up to the 133 months
// the lines are drawn across, or ruler and lines have two scales.
const ruler = yearsInSpan("2015-12", dec2026);
assert.deepEqual(ruler.at(0), { year: 2015, months: 1 });
assert.deepEqual(ruler.at(-1), { year: 2026, months: 12 });
assert.equal(
  ruler.reduce((sum, part) => sum + part.months, 0),
  133,
);

console.log(`check-duration: OK (career = ${formatDuration(careerMonths)})`);
console.log(`  freelance  ${formatRange("2021-11", "present", now)}`);
console.log(`  greenapex  ${formatRange("2017-07", "2021-10", now)}`);
console.log(`  dotnpixel  ${formatRange("2015-12", "2017-05", now)}`);
