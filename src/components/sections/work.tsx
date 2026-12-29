import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { WORK_SCENES } from "@/components/data-display/work-scenes";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import type { Project } from "@/content/types";
import { WORK } from "@/content/work";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { cutFirstSentence } from "@/lib/first-sentence";

function Words({ project }: { readonly project: Project }) {
  const [first, rest] = cutFirstSentence<never>([project.role]);
  return (
    <div className="work-words">
      <h3
        className={cn("text-balance *:block", tokens.overrides["work-title"])}
      >
        <span className={tokens.overrides["text-ink"]}>{project.name}</span>{" "}
        <span className={tokens.overrides["text-body"]}>
          {project.headline}
        </span>
      </h3>
      <Text
        className={cn("work-role text-balance", tokens.overrides["work-role"])}
      >
        <span className={tokens.overrides["first-sentence"]}>{first}</span>
        {rest}
      </Text>
      <ul
        role="list"
        className={cn("work-tools text-balance", tokens.overrides["tool-line"])}
      >
        {project.stack.map((item) => (
          <li key={item} className="inline-block">
            <span aria-hidden="true" className="inline-block w-4 text-center">
              ·
            </span>
            {item}
          </li>
        ))}
      </ul>
      <Button variant="secondary" asChild className="work-link self-start">
        <Link href={project.href} variant="unstyled">
          {project.linkLabel}
          <Icon icon={ArrowUpRight} />
        </Link>
      </Button>
    </div>
  );
}

export function Work() {
  return (
    <Section id="work" surface="white" labelledBy={headingId("work")}>
      <Container>
        <BandHeader
          id="work"
          heading={WORK.header.heading}
          subhead={WORK.header.subhead}
        />
      </Container>
      <ol role="list" className="work-deck">
        {WORK.projects.map((project, index) => (
          <li
            key={project.id}
            style={{ "--i": index } as CSSProperties}
            className="work-stage scene"
          >
            <div
              className={cn(
                "work-stage-body scene-window",
                tokens.overrides["work-ground"],
              )}
            >
              <Container className="work-grid">
                <Words project={project} />
                <div className="work-stage-scene">
                  {WORK_SCENES[project.id]}
                </div>
              </Container>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
