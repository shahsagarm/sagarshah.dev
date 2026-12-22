import { ExperienceCard } from "@/components/data-display/experience-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { VisuallyHidden } from "@/components/primitives/visually-hidden";
import { EXPERIENCE } from "@/content/experience";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import type { IsoMonth } from "@/lib/duration";

// The line in every card runs from this month to today. Found by comparing,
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
      surface="soft"
      labelledBy={headingId("experience")}
    >
      <Container>
        <BandHeader
          id="experience"
          eyebrow={EXPERIENCE.header.eyebrow}
          heading={EXPERIENCE.header.heading}
          subhead={EXPERIENCE.header.subhead}
        />

        {/* max-w-4xl inside the wider container: at full width the words and
            their dates end up at the two far edges of a card that is mostly
            empty. At 896px each summary wraps to two or three short lines
            next to its dates. */}
        <ul role="list" className="mx-auto mt-16 flex max-w-4xl flex-col gap-6">
          {EXPERIENCE.roles.map((role) => (
            <ExperienceCard
              key={role.id}
              role={role}
              careerStartISO={careerStartISO}
            />
          ))}
        </ul>

        <Text variant="body-md" className="mt-12 text-center">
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
      </Container>
    </Section>
  );
}
