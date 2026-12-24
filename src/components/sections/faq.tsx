import { FaqItem } from "@/components/data-display/faq-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { FAQ } from "@/content/faq";

export function Faq() {
  return (
    <Section id="faq" surface="white" labelledBy={headingId("faq")}>
      <Container>
        <BandHeader
          id="faq"
          heading={FAQ.header.heading}
          subhead={FAQ.header.subhead}
        />
        {/* No card: a white card means a real thing, and these are answers in
            Sagar's own words, not a record. */}
        <ul role="list">
          {/* The first answer starts open: it is the how-we-work promise, the
              one reassurance a visitor needs just before Contact. */}
          {FAQ.items.map((item, index) => (
            <li key={item.id}>
              <FaqItem
                item={item}
                groupName={FAQ.groupName}
                open={index === 0}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
