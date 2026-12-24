import {
  CareerRuler,
  ExperienceRow,
} from "@/components/data-display/experience-row";
import { BandHeader, headingId } from "@/components/primitives/band-header";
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
    <Section
      id="experience"
      surface="white"
      labelledBy={headingId("experience")}
    >
      <Container>
        <BandHeader
          id={EXPERIENCE.header.id}
          heading={EXPERIENCE.header.heading}
          subhead={EXPERIENCE.header.subhead}
        />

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
        <div className="relative grid pt-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-6">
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
      </Container>
    </Section>
  );
}
