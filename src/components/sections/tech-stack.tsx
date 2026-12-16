import { TechItem } from "@/components/data-display/tech-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { TECH } from "@/content/tech";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// With an odd number of groups the two-column grid ends one cell short; the
// first card stretches to full width to absorb it. Computed, so it switches
// itself off at an even count.
const leadSpansFullRow = TECH.groups.length % 2 === 1;

// Section id is `stack`, not `tech`: the footer links to #stack.
export function TechStack() {
  return (
    <Section id="stack" surface="canvas" labelledBy={headingId("stack")}>
      <Container>
        <BandHeader
          id="stack"
          eyebrow={TECH.header.eyebrow}
          heading={TECH.header.heading}
          subhead={TECH.header.subhead}
        />

        {/* No boxes: each group sits under a hairline, like Testimonials.
            gap-y-8 matches each group's pt-8, so every line has the same 32px
            above and below it; gap-x-12 because no box separates the two
            columns. */}
        <ul
          role="list"
          className={cn(
            tokens.layout["feature-grid-2"],
            "mt-16 gap-x-12 gap-y-8",
          )}
        >
          {TECH.groups.map((group, index) => (
            <li
              key={group.id}
              className={cn(
                "flex flex-col gap-5 pt-8",
                tokens.overrides["hairline-top"],
                leadSpansFullRow && index === 0 && "md:col-span-2",
              )}
            >
              <div className="flex flex-col gap-1">
                <Text as="h3" variant="title-sm">
                  {group.title}
                </Text>
                {/* No tone prop: the default gray-700 on the white band. */}
                <Text variant="body-sm" className="text-pretty">
                  {group.descriptor}
                </Text>
              </div>

              <ul role="list" className="flex flex-wrap gap-x-6 gap-y-4">
                {group.items.map((item) => (
                  <TechItem key={item.name} item={item} />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
