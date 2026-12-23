import { TechItem } from "@/components/data-display/tech-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { TECH } from "@/content/tech";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// One column of the page holds three squares. A group with more tools than
// that takes two columns, so from md every group is a single row of squares.
// By count, not by name, so the layout follows the content.
const SQUARES_PER_COLUMN = 3;

// Section id is `stack`, not `tech`: the footer links to #stack.
export function TechStack() {
  return (
    // Experience ends with a full band padding of its own, so this top is all
    // that is added to it: 96px between the two bands on phones, 128px from md.
    <Section
      id="stack"
      surface="canvas"
      labelledBy={headingId("stack")}
      className="pt-0 md:pt-8"
    >
      <Container>
        {/* The sentence is two sentences. Held to 25rem and balanced
            (text-balance reaches it by inheritance), each takes one line from
            md; on a 390px phone the two share three lines. From lg it stands
            beside the heading with its lines set to the right, so both end on
            the column's edge like the other bands' sentences.
            flex-col below lg: left to wrap by itself, the sentence stood
            beside the heading on the widest phones, under it at md (where the
            heading grows) and beside it again from 782px. Stacked until lg,
            the header changes once. */}
        <BandHeader
          id="stack"
          heading={TECH.header.heading}
          subhead={TECH.header.subhead}
          className="flex-col text-balance lg:flex-row *:last:max-w-100 lg:*:last:text-right"
        />

        {/* No card: this list is an opinion, not a record, so each group sits
            under a hairline; the tools themselves are real things and get
            the white square (tech-tile).
            gap-x-6 here and on the squares from md: with one gap for both,
            every square stands on one of nine shared column lines. */}
        <ul
          role="list"
          className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {TECH.groups.map((group, index) => {
            const lead = index === 0;
            const wide = lead || group.items.length > SQUARES_PER_COLUMN;
            return (
              // The first group leads across the whole row. From xl it lies on
              // its side, like the wide card that closes Work: its words in
              // the first column, its squares across the other two. Upright,
              // the last third of its row would be empty.
              <li
                key={group.id}
                className={cn(
                  "flex flex-col pt-6",
                  tokens.overrides["hairline-top"],
                  wide && "md:col-span-2",
                  lead && "xl:col-span-3 xl:grid xl:grid-cols-3 xl:gap-x-6",
                )}
              >
                <div>
                  <Text as="h3" variant="display-sm">
                    {group.title}
                  </Text>
                  {/* Balanced: in one column of the page the longest one-liner
                      takes two lines, and unbalanced the second is one word. */}
                  <Text variant="body-md" className="mt-1 text-balance">
                    {group.descriptor}
                  </Text>
                </div>

                {/* mt-auto holds the squares to the bottom of the group, so
                    two groups that share a row have their squares on one line
                    when one one-liner takes two lines and the other one. */}
                <ul
                  role="list"
                  className={cn(
                    "mt-auto grid grid-cols-3 gap-x-4 gap-y-6 pt-6 md:gap-x-6",
                    wide && "md:grid-cols-6",
                    lead && "xl:col-span-2 xl:mt-0 xl:pt-0",
                  )}
                >
                  {group.items.map((item) => (
                    <TechItem key={item.name} item={item} />
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
