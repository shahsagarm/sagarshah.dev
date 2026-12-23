import {
  CareerRuler,
  ExperienceRow,
} from "@/components/data-display/experience-row";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { VisuallyHidden } from "@/components/primitives/visually-hidden";
import { EXPERIENCE } from "@/content/experience";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import type { IsoMonth } from "@/lib/duration";

// The line in every row runs from this month to today. Found by comparing,
// not by taking the last role: ISO months sort as text, so this stays right
// if the list is ever reordered.
const careerStartISO = EXPERIENCE.roles.reduce<IsoMonth>(
  (first, role) => (role.startISO < first ? role.startISO : first),
  EXPERIENCE.roles[0].startISO,
);

export function Experience() {
  return (
    // Testimonials ends with a full band padding of its own, so this top is
    // all that is added to it: 96px between the two bands on phones, 128px
    // from md.
    <Section
      id="experience"
      surface="soft"
      labelledBy={headingId("experience")}
      className="pt-0 md:pt-8"
    >
      <Container>
        {/* text-balance reaches the sentence by inheritance. On a phone it
            takes two lines, and unbalanced the second one is "independent."
            alone. */}
        <BandHeader
          id={EXPERIENCE.header.id}
          heading={EXPERIENCE.header.heading}
          subhead={EXPERIENCE.header.subhead}
          className="text-balance"
        />

        {/* One card for all three roles, where Testimonials right above has
            one card a quote: rows, so the two bands cannot be mistaken for
            each other. p-0, because the lines between the rows run from edge
            to edge of the card. No clipping: the lines of time are driven by
            the page's scroll (span-draw, globals.css). */}
        <Card surface="outlined" className="mt-6 p-0 md:mt-5">
          {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop
              list semantics from any list whose markers are removed. */}
          <ul role="list">
            {EXPERIENCE.roles.map((role) => (
              <ExperienceRow
                key={role.id}
                role={role}
                careerStartISO={careerStartISO}
              />
            ))}
          </ul>

          {/* relative: the ruler's ticks hang from this box's top edge, right
              under the last role's line. */}
          <div className="relative grid px-5 py-4 md:px-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-6 xl:px-8">
            <Text variant="body-md" className="lg:col-span-7">
              {EXPERIENCE.resumeLine.before}
              {/* Raw <a>, not Link: Link hands "/files/…" to next/link, which
                  treats the PDF as a page. The hidden note is the one Link adds
                  itself. */}
              <a
                href={EXPERIENCE.resumeLine.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  tokens.overrides["contact-link"],
                  tokens.overrides["link-hover"],
                  tokens.overrides["focus-ring-inline"],
                  tokens.overrides["focus-ring-prose"],
                )}
              >
                {EXPERIENCE.resumeLine.link.label}
                <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
              </a>
              {EXPERIENCE.resumeLine.after}
            </Text>
            <CareerRuler careerStartISO={careerStartISO} />
          </div>
        </Card>
      </Container>
    </Section>
  );
}
