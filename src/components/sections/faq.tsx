import { FaqItem } from "@/components/data-display/faq-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { FAQ } from "@/content/faq";

export function Faq() {
  return (
    // Stack ends with a full band padding of its own, so this top is all that
    // is added to it: 96px between the two bands on phones, 128px from md.
    <Section
      id="faq"
      surface="soft"
      labelledBy={headingId("faq")}
      className="pt-0 md:pt-8"
    >
      <Container>
        {/* text-balance reaches the heading by inheritance: on a phone it
            takes two lines. */}
        <BandHeader
          id="faq"
          heading={FAQ.header.heading}
          subhead={FAQ.header.subhead}
          className="text-balance"
        />
        {/* No card: a white card means a real thing, and these are answers in
            Sagar's own words, not a record. */}
        <ul role="list" className="mt-6 md:mt-5">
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
