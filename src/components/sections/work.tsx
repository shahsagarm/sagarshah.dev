import { ProjectCard } from "@/components/data-display/project-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { WORK } from "@/content/work";

// Measured slots, not guesses: a size that is too big makes every visitor
// download a wider file than the window can show. A picture is as wide as its
// product's window minus 2px of borders.
// From 1280px wide a window is 32.75rem and grows with the root font size in
// globals.css, 12px + 0.3125vw there, so 393px + 10.23vw. The height limit and
// the 24px cap only make it smaller. Below that the products share the page
// minus its side padding (64px from 640px wide, 40px on phones): two to a row
// from 768px, 40px apart and 64px from 1024px, and one to a row under it.
const SIZES =
  "(min-width: 1280px) calc(391px + 10.23vw), (min-width: 1024px) calc(50vw - 66px), (min-width: 768px) calc(50vw - 54px), (min-width: 640px) calc(100vw - 66px), calc(100vw - 42px)";

export function Work() {
  return (
    <Section id="work" surface="white" labelledBy={headingId("work")}>
      <Container>
        <BandHeader
          id="work"
          heading={WORK.header.heading}
          subhead={WORK.header.subhead}
        />

        <ul
          role="list"
          className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24"
        >
          {WORK.projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} sizes={SIZES} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
