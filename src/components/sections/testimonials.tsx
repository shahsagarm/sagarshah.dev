import { TestimonialCard } from "@/components/data-display/testimonial-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { TESTIMONIALS } from "@/content/testimonials";

// Found by length, not by name, so the wide card follows the words if a quote
// is ever replaced.
const longest = TESTIMONIALS.items.reduce((a, b) =>
  b.quote.length > a.quote.length ? b : a,
);

export function Testimonials() {
  return (
    // About ends with a full band padding of its own, so this top is all that
    // is added to it: 96px between the two bands on phones, 128px from md.
    <Section
      id="testimonials"
      surface="canvas"
      labelledBy={headingId("testimonials")}
      className="pt-0 md:pt-8"
    >
      <Container>
        {/* text-balance reaches the heading by inheritance. On a 360px phone
            the heading is exactly as wide as the column (320px), and one
            pixel more would leave "me." alone on a second line. */}
        <BandHeader
          id={TESTIMONIALS.header.id}
          heading={TESTIMONIALS.header.heading}
          subhead={TESTIMONIALS.header.subhead}
          className="text-balance"
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed.
            One row from xl, in ten parts: four for the longest quote, three
            for each of the others. Measured, that gives 5, 6 and 5 lines;
            three equal cards give 7, 5 and 5 and leave two of them half
            empty. The row waits for xl, like Work's and Services': any
            earlier and a narrow card holds about 27 characters a line. */}
        <ul role="list" className="mt-6 grid gap-6 md:mt-5 xl:grid-cols-10">
          {TESTIMONIALS.items.map((testimonial) => (
            <li
              key={testimonial.id}
              className={
                testimonial === longest ? "xl:col-span-4" : "xl:col-span-3"
              }
            >
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
