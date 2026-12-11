import Image from "next/image";

import { Card } from "@/components/primitives/card";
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
} from "@/lib/duration";
import { NOW } from "@/lib/now";

// The same character formatRange() uses, so this card and that function can
// never render the range differently.
const EN_DASH = " – ";

type ExperienceCardProps = {
  role: Role;
  // The first month of the whole career. Every card draws its role on a line
  // that runs from that month to today, so the lines share one scale.
  careerStartISO: IsoMonth;
};

export function ExperienceCard({ role, careerStartISO }: ExperienceCardProps) {
  const place = placeInSpan(careerStartISO, role.startISO, role.endISO, NOW);

  return (
    // Three columns only from lg: logo, words, dates. Between md and lg the
    // card is too narrow for all three, so there the dates sit under the words.
    <Card
      as="li"
      surface="outlined"
      className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8 lg:flex-1">
        {/* w-32 is exactly the logo token's own box. A quarter-width column
            would be 212px on a large screen — 84px wasted that the words
            need. The logo is the only place the company is named, so its alt
            text is the name. */}
        <div className="md:w-32 md:shrink-0">
          <Image
            src={role.logo}
            alt={role.company}
            sizes="128px"
            className={tokens.overrides["company-logo"]}
          />
        </div>

        {/* flex-1, not a fraction: the columns beside it have fixed widths, so
            the words take whatever is left. */}
        <div className="flex flex-col gap-1 md:flex-1">
          <Text as="h3" variant="title-md">
            {role.position}
          </Text>
          <Text variant="body-md" className="text-pretty">
            {role.summary}
          </Text>
        </div>
      </div>

      {/* Fixed w-72 (288px), not a fraction: the text under the line does not
          scale with the card. Its widest forms measure 144px (the dates) and
          94px (a length past ten years); with the 16px gap that is 254px, and
          w-64 (256px) would leave 2px. lg:mt-1.5 puts the line level with the
          middle of the role title beside it. */}
      <div className="flex flex-col gap-2 lg:mt-1.5 lg:w-72 lg:shrink-0">
        {/* Only a picture, so screen readers skip it: the dates and the length
            under it say the same in words. The three parts grow by their
            month counts, and that is what draws them to scale. The counts
            change every month, so they are inline styles and not classes. */}
        <div
          aria-hidden="true"
          className={cn(tokens.overrides["career-track"], "flex h-2")}
        >
          <span style={{ flexGrow: place.before }} />
          <span
            className={tokens.overrides["career-fill"]}
            style={{ flexGrow: place.during }}
          />
          <span style={{ flexGrow: place.after }} />
        </div>

        {/* Built from formatMonth pieces, not formatRange: that returns one flat
            string with nowhere to attach <time> elements. "Present" stays a bare
            word — HTML has no datetime value for "still ongoing", and writing
            today's date would claim the role ended today. */}
        <p
          className={cn(
            tokens.overrides["date-range"],
            "flex items-baseline justify-between gap-4",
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
    </Card>
  );
}
