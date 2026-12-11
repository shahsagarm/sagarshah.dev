import { TestimonialCard } from "@/components/data-display/testimonial-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { TESTIMONIALS } from "@/content/testimonials";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      surface="canvas"
      labelledBy={headingId("testimonials")}
    >
      <Container>
        <BandHeader
          id="testimonials"
          eyebrow={TESTIMONIALS.header.eyebrow}
          heading={TESTIMONIALS.header.heading}
          subhead={TESTIMONIALS.header.subhead}
        />
        {/* role="list" restores the semantics Tailwind's list-style reset costs
            Safari/VoiceOver; the eslint config allowlists exactly this. */}
        {/* One column until lg, capped at the subhead's width: across a
            tablet's full width a line of a quote runs past 100 characters.
            No two-up step, which would leave the third person alone on a
            row. gap-y-8 matches each item's pt-8, so every line has 32px
            above and below it. gap-x-12 from lg, twice the card grids' gap,
            because no box separates the columns. */}
        <ul
          role="list"
          className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-y-8 lg:max-w-none lg:grid-cols-3 lg:gap-x-12"
        >
          {TESTIMONIALS.items.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
