import { Text } from "@/components/primitives/text";
import type { SectionId } from "@/content/types";
import { cn } from "@/lib/cn";

// The <h2> id and the <section> aria-labelledby both come from this one
// function, so a heading and its section can never drift apart.
export const headingId = (id: SectionId): `${SectionId}-heading` =>
  `${id}-heading`;

export type BandHeaderProps = {
  id: SectionId;
  heading: string;
  subhead?: string;
  className?: string;
};

// The sentence stands at the right edge of the heading's line, or under the
// heading where the two do not fit.
export function BandHeader({
  id,
  heading,
  subhead,
  className,
}: BandHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-12 gap-y-2",
        className,
      )}
    >
      <Text as="h2" id={headingId(id)} variant="display-lg">
        {heading}
      </Text>
      {subhead ? <Text variant="body-md">{subhead}</Text> : null}
    </div>
  );
}
