import { Text } from "@/components/primitives/text";
import type { SectionId } from "@/content/types";
import * as tokens from "@/design/tokens";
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

export function BandHeader({
  id,
  heading,
  subhead,
  className,
}: BandHeaderProps) {
  return (
    // text-balance, because on a phone most headings and sentences take two or
    // three lines, and unbalanced the last one is often a single word.
    <div
      className={cn(
        "mb-10 flex max-w-4xl flex-col gap-3 text-balance md:mb-14 md:gap-4 lg:mb-16",
        className,
      )}
    >
      <Text as="h2" id={headingId(id)} variant="display-lg">
        {heading}
      </Text>
      {subhead ? (
        <p className={tokens.overrides["hero-subhead"]}>{subhead}</p>
      ) : null}
    </div>
  );
}
