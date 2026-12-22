import { ProjectCard } from "@/components/data-display/project-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { WORK } from "@/content/work";

// Measured slots, not guesses: a size that is too big makes every visitor
// download a wider file than the card can show. A picture is as wide as its
// card minus 2px of borders.
// From 1280px wide the cards are three to a row and grow with the root font
// size in globals.css: a card is 22.17rem and the root there is 12px +
// 0.3125vw, so 266px + 6.93vw. The height limit and the 24px cap only make it
// smaller. Below that the cards share the window minus the page's side padding
// (64px from 640px wide, 40px on phones): two to a row with a 24px gap from
// 768px, one to a row under it.
const SIZES =
  "(min-width: 1280px) calc(264px + 6.93vw), (min-width: 768px) calc(50vw - 46px), (min-width: 640px) calc(100vw - 66px), calc(100vw - 42px)";

export function Work() {
  // Three to a row would leave the last of four alone on a row, so it takes the
  // whole row and lies on its side.
  const lastAlone = WORK.projects.length % 3 === 1;

  return (
    // The top padding and the hero's bottom padding are set together: on a
    // desktop the first screen has to end with this heading and the top of the
    // cards. On a phone it ends with the heading and its sentence, and the
    // first card starts under it: a screenshot on a phone's first screen would
    // be its largest picture, and the page's largest paint would wait for it.
    <Section
      id="work"
      surface="canvas"
      labelledBy={headingId("work")}
      className="pt-8 md:pt-6"
    >
      <Container>
        <BandHeader
          id="work"
          heading={WORK.header.heading}
          subhead={WORK.header.subhead}
        />

        <ul
          role="list"
          className="mt-6 grid grid-cols-1 gap-6 md:mt-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {WORK.projects.map((project, index) => {
            const wide = lastAlone && index === WORK.projects.length - 1;
            return (
              <li
                key={project.id}
                className={wide ? "xl:col-span-3" : undefined}
              >
                <ProjectCard project={project} sizes={SIZES} wide={wide} />
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
