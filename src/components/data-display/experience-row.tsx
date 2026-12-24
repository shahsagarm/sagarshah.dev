import Image from "next/image";

import { Text } from "@/components/primitives/text";
import { VisuallyHidden } from "@/components/primitives/visually-hidden";
import type { Role } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import {
  formatDuration,
  formatMonth,
  type IsoMonth,
  placeInSpan,
  yearsInSpan,
} from "@/lib/duration";
import { NOW } from "@/lib/now";

// The same character formatRange() uses, so this row and that function can
// never render the range differently.
const EN_DASH = " – ";

type ExperienceRowProps = {
  role: Role;
  // The first month of the whole career. Every row draws its role on a line
  // that runs from that month to today, so the lines share one scale.
  careerStartISO: IsoMonth;
};

export function ExperienceRow({ role, careerStartISO }: ExperienceRowProps) {
  const place = placeInSpan(careerStartISO, role.startISO, role.endISO, NOW);

  return (
    // From lg the two inner boxes step aside (contents) and the row is one
    // grid of two lines: logo, title and the line of time on the first, the
    // summary and the dates on the second. Sharing a grid line is what puts
    // the summary and the dates on one baseline at every width; a margin
    // would hold at one. Between md and lg the row is too narrow for three
    // parts, so the line and its dates sit under the words.
    <li
      className={cn(
        "grid gap-y-5 py-8 first:pt-0 md:grid-cols-12 md:gap-x-6 md:py-10 lg:gap-y-2 lg:py-12",
        tokens.overrides["hairline-bottom"],
      )}
    >
      {/* The logo is the only place the company is named, so its alt text is
          the name. */}
      <div className="md:col-span-3 md:row-span-2 lg:col-span-2 lg:row-span-1 lg:self-center">
        <Image
          src={role.logo}
          alt={role.company}
          sizes="112px"
          className={tokens.overrides["company-logo"]}
        />
      </div>

      <div className="flex flex-col gap-1 md:col-span-9 lg:contents">
        <Text
          variant="display-sm"
          className="lg:col-span-5 lg:col-start-3 lg:row-start-1 lg:self-center"
        >
          {role.position}
        </Text>
        {/* max-w-lg: between md and lg this column is up to 677px wide, and a
            line would run to about 90 characters. */}
        <Text
          variant="body-md"
          className="max-w-lg text-pretty lg:col-span-5 lg:col-start-3 lg:row-start-2 lg:self-baseline"
        >
          {role.summary}
        </Text>
      </div>

      <div className="flex flex-col gap-2 md:col-span-9 md:col-start-4 lg:contents">
        {/* Only a picture, so screen readers skip it: the dates and the length
            under it say the same in words. The three parts grow by their
            month counts, and that is what draws them to scale. The counts
            change every month, so they are inline styles and not classes.
            h-4 is the height of one row of dot-rule's dots.
            The dots are on the three parts, not on the line as a whole: each
            part then spaces whole dots between its own ends, and the last
            dot before the ink always stands clear of it. Laid out along the
            whole line, a dot ran into the ink's round end. The middle part
            has dots too, so the line is dotted under ink that is not drawn
            yet (span-draw). */}
        <div
          aria-hidden="true"
          className="flex h-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-center"
        >
          <span
            className={tokens.overrides["career-track"]}
            style={{ flexGrow: place.before }}
          />
          <span
            className={cn(
              tokens.overrides["career-track"],
              "flex items-center",
            )}
            style={{ flexGrow: place.during }}
          >
            <span
              className={cn(
                tokens.overrides["career-fill"],
                "h-1.5 w-full motion-safe:span-draw",
              )}
            />
          </span>
          <span
            className={tokens.overrides["career-track"]}
            style={{ flexGrow: place.after }}
          />
        </div>

        {/* Built from formatMonth pieces, not formatRange: that returns one flat
            string with nowhere to attach <time> elements. "Present" stays a bare
            word — HTML has no datetime value for "still ongoing", and writing
            today's date would claim the role ended today.
            flex-wrap: on a 320px phone the two do not fit on one line, and the
            length then goes under the dates instead of squeezing them. */}
        <p
          className={cn(
            tokens.overrides["date-range"],
            "flex flex-wrap items-baseline justify-between gap-x-4 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-baseline",
          )}
        >
          <span>
            <time dateTime={role.startISO}>{formatMonth(role.startISO)}</time>
            {EN_DASH}
            {role.endISO === "present" ? (
              "Present"
            ) : (
              <time dateTime={role.endISO}>{formatMonth(role.endISO)}</time>
            )}
            {/* The dates and the length sit at the two ends of one line, with
                nothing between them. The comma gives a screen reader a pause
                there. */}
            <VisuallyHidden>, </VisuallyHidden>
          </span>
          <span className={tokens.overrides["date-length"]}>
            {formatDuration(place.during)}
          </span>
        </p>
      </div>
    </li>
  );
}

// The ruler under the last role: one part per calendar year, as wide as its
// months, so it has the scale of the lines above it. A picture, like them.
// Two elements, because they hang from different things: the ticks from the
// top edge of the box they are in (which must be `relative`), the two dates
// from the baseline of the sentence beside them. Not shown below lg, where
// the lines no longer share a column with it.
// The two ends are named by month, never by year alone: the first tick is
// January of the career's second year, 3px from the left end, and a bare
// "2015" under it made every tick read one year early.
export function CareerRuler({
  careerStartISO,
}: {
  readonly careerStartISO: IsoMonth;
}) {
  const years = yearsInSpan(careerStartISO, NOW);
  // UTC, like every month in duration.ts.
  const todayISO: IsoMonth = `${NOW.getUTCFullYear()}-${NOW.getUTCMonth() + 1}`;

  return (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 hidden h-1.5 lg:col-span-5 lg:col-start-8 lg:flex"
      >
        {years.map(({ year, months }, index) => (
          <span
            key={year}
            className={index > 0 ? tokens.overrides["career-tick"] : undefined}
            style={{ flexGrow: months }}
          />
        ))}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          tokens.overrides["career-end"],
          "hidden justify-between lg:col-span-5 lg:col-start-8 lg:flex",
        )}
      >
        <span>{formatMonth(careerStartISO)}</span>
        <span>{formatMonth(todayISO)}</span>
      </span>
    </>
  );
}
