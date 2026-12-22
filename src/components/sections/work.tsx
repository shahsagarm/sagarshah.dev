import { ProjectCard } from "@/components/data-display/project-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { WORK } from "@/content/work";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Measured slots, not guesses: a size that is too big makes every visitor
// download a wider file than the card can show.
// From 1280px wide the card grows with the root font size in globals.css. Its
// picture is 66.25rem and the root there is 12px + 0.3125vw, so 795px + 20.7vw;
// two to a row it is 31rem minus 4px of borders, so 368px + 9.7vw. The height
// limit and the 24px cap only make them smaller. Below that, the picture is the
// window minus the page's side padding, the card's padding and its borders:
// 76px on phones, 116px from 640px wide.
const FLAGSHIP_SIZES =
  "(min-width: 1280px) calc(795px + 20.7vw), (min-width: 640px) calc(100vw - 116px), calc(100vw - 76px)";
const TWO_UP_SIZES =
  "(min-width: 1280px) calc(368px + 9.7vw), (min-width: 768px) calc(50vw - 96px), (min-width: 640px) calc(100vw - 116px), calc(100vw - 76px)";

export function Work() {
  const flagship = WORK.projects.find((project) => project.featured);
  // The flagship is chosen by data, not array position — a missing featured
  // flag must fail the build loudly, not quietly promote the first project.
  if (!flagship) {
    throw new Error("work: WORK.projects has no entry with featured: true");
  }
  const rest = WORK.projects.filter((project) => project !== flagship);

  return (
    <Section id="work" surface="canvas" labelledBy={headingId("work")}>
      <Container>
        <BandHeader
          id="work"
          eyebrow={WORK.header.eyebrow}
          heading={WORK.header.heading}
          subhead={WORK.header.subhead}
        />

        <ul
          role="list"
          className={cn(tokens.layout["feature-grid-2"], "mt-16")}
        >
          <li className="md:col-span-2">
            <ProjectCard project={flagship} sizes={FLAGSHIP_SIZES} />
          </li>
          {rest.map((project, index) => {
            // With an odd count the last card would sit alone on half a row,
            // so it takes the full row like the flagship.
            const fullRow = rest.length % 2 === 1 && index === rest.length - 1;
            return (
              <li
                key={project.id}
                className={fullRow ? "md:col-span-2" : undefined}
              >
                <ProjectCard
                  project={project}
                  sizes={fullRow ? FLAGSHIP_SIZES : TWO_UP_SIZES}
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
