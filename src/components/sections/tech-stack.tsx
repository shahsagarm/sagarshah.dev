import { TechItem } from "@/components/data-display/tech-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { TECH } from "@/content/tech";

// Section id is `stack`, not `tech`: the footer links to #stack.
export function TechStack() {
  return (
    <Section id="stack" surface="canvas" labelledBy={headingId("stack")}>
      <Container>
        <BandHeader
          id="stack"
          heading={TECH.header.heading}
          subhead={TECH.header.subhead}
        />

        <ul role="list" className="grid gap-14 lg:gap-16">
          {TECH.groups.map((group) => (
            <li
              key={group.id}
              className="grid gap-6 lg:grid-cols-12 lg:gap-x-16"
            >
              <div className="lg:col-span-4">
                <Text as="h3" variant="display-sm">
                  {group.title}
                </Text>
                <Text variant="body-md" className="mt-2 text-balance">
                  {group.descriptor}
                </Text>
              </div>

              <ul
                role="list"
                className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-6 md:gap-x-6 lg:col-span-8"
              >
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
