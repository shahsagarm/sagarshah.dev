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
    <Section
      id="testimonials"
      surface="canvas"
      labelledBy={headingId("testimonials")}
    >
      <Container>
        <BandHeader
          id={TESTIMONIALS.header.id}
          heading={TESTIMONIALS.header.heading}
          subhead={TESTIMONIALS.header.subhead}
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul role="list" className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {TESTIMONIALS.items.map((testimonial) => (
            <li
              key={testimonial.id}
              className={testimonial === longest ? "lg:col-span-2" : undefined}
            >
              <TestimonialCard
                testimonial={testimonial}
                lead={testimonial === longest}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
