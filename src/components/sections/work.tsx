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

function Words({ project }: { readonly project: Project }) {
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
      <Text className="work-role text-balance">{project.role}</Text>
      <ul
        role="list"
        className={cn(
          "work-tools flex flex-wrap gap-x-2",
          tokens.overrides["tool-line"],
        )}
      >
        {project.stack.map((item, index) => (
          <li key={item} className="flex gap-2">
            {item}
            {index < project.stack.length - 1 ? (
              <span aria-hidden="true">·</span>
            ) : null}
          </li>
        ))}
      </ul>
      <Button variant="secondary" asChild className="work-link self-start">
        <Link href={project.href} variant="unstyled">
          {project.linkLabel}
          <Icon icon={ArrowUpRight} />
        </Link>
      </Button>
      {project.pictureNote ? (
        <Text variant="body-sm" className="work-note text-balance">
          {project.pictureNote}
        </Text>
      ) : null}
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
            style={
              {
                "--i": index,
                "--after": WORK.projects.length - 1 - index,
              } as CSSProperties
            }
            className="work-stage scene"
          >
            <div className="work-stage-body scene-window">
              <Words project={project} />
              <div className="work-stage-scene">{WORK_SCENES[project.id]}</div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
