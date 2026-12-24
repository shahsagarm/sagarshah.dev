import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Text } from "@/components/primitives/text";
import type { Project } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { cutFirstSentence } from "@/lib/first-sentence";

type ProjectCardProps = {
  project: Project;
  // Required on purpose: sizes describes the slot the card sits in, and only
  // the layout placing the card knows it.
  sizes: string;
};

export function ProjectCard({ project, sizes }: ProjectCardProps) {
  const [first, rest] = cutFirstSentence<never>([project.description]);

  return (
    // The wrapper takes the pointer and stays still; the window inside it
    // lifts. A window that lifted itself would slide out from under a pointer
    // resting on its bottom edge, and flicker.
    <div className="group relative flex h-full flex-col">
      <Card
        surface="outlined"
        className={cn(
          "flex flex-col overflow-hidden p-0",
          tokens.overrides["project-card-hover"],
        )}
      >
        {/* Hidden from screen readers: the link below already names the
            site. */}
        <div
          aria-hidden="true"
          className={cn(
            "flex shrink-0 items-center gap-2.5",
            tokens.overrides["address-strip"],
          )}
        >
          <span
            className={cn("shrink-0", tokens.overrides["availability-dot"])}
          />
          <span className={cn("truncate", tokens.overrides["address-text"])}>
            {project.domain}
          </span>
        </div>
        {/* shot-defer (globals.css) needs this box to have a size of its own,
            so aspect-video stays on it. No eager-load prop belongs on the
            picture: it is below the first screen. */}
        <div
          className={cn(
            "shot-defer aspect-video",
            tokens.overrides["shot-tint"],
          )}
        >
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            sizes={sizes}
            placeholder="blur"
            className="size-full object-cover object-top-left"
          />
        </div>
      </Card>

      <div className="mt-6 flex flex-1 flex-col gap-4 md:mt-8">
        <div className="flex flex-col gap-2.5">
          <Text as="h3" variant="display-md">
            {project.name}
          </Text>
          <Text variant="body-md" className="text-pretty">
            <span className={tokens.overrides["first-sentence"]}>{first}</span>
            {rest}
          </Text>
        </div>

        <Text variant="body-md" className="text-pretty">
          {project.role}
        </Text>

        <ul
          role="list"
          className={cn(
            tokens.overrides["tool-line"],
            "mt-2 flex flex-wrap gap-x-2",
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

        {/* The link's ::after covers the whole product, so a click anywhere on
            it opens the site while the keyboard still meets one link. */}
        <Button
          variant="text-link"
          asChild
          className={cn(
            "mt-auto inline-flex items-center gap-1.5 self-start py-2 after:absolute after:inset-0",
            tokens.overrides["project-link-hover"],
          )}
        >
          <Link href={project.href} variant="unstyled">
            {project.linkLabel}
            <span className="transition-transform duration-300 ease-out-expo motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-has-focus-visible:translate-x-0.5 motion-safe:group-has-focus-visible:-translate-y-0.5">
              <Icon icon={ArrowUpRight} />
            </span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
