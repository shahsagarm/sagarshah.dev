import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Text } from "@/components/primitives/text";
import type { Project } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  // Required on purpose: sizes describes the slot the card sits in, and only
  // the layout placing the card knows it.
  sizes: string;
  // For a card alone on a three-column row. From xl it lies on its side: the
  // screenshot in the first column, the words across the other two.
  wide?: boolean;
};

export function ProjectCard({
  project,
  sizes,
  wide = false,
}: ProjectCardProps) {
  return (
    // The wrapper takes the pointer and stays still; the card inside it lifts.
    // A card that lifted itself would slide out from under a pointer resting on
    // its bottom edge, and flicker.
    <div className="group h-full">
      <Card
        surface="outlined"
        className={cn(
          "relative flex h-full flex-col overflow-hidden p-0",
          tokens.overrides["project-card-hover"],
          wide && "xl:grid xl:grid-cols-3 xl:gap-x-6",
        )}
      >
        <div
          className={cn(
            "flex flex-col",
            wide && tokens.overrides["project-window-wide"],
          )}
        >
          {/* Hidden from screen readers: the card's link below already names
              the site. */}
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
          {/* shot-defer (globals.css) needs this box to have a size of its
              own, so aspect-video stays on it even where flex-1 lets it grow
              to the height of the words beside it. No eager-load prop belongs
              on the picture: on a phone it is below the first screen. */}
          <div
            className={cn(
              "shot-defer aspect-video",
              tokens.overrides["shot-tint"],
              wide && "xl:flex-1",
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
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col gap-4 p-5 md:p-6",
            wide && "xl:col-span-2 xl:grid xl:grid-cols-2 xl:gap-x-6 xl:pl-0",
          )}
        >
          <div className="flex flex-col gap-2">
            <Text as="h3" variant="display-sm">
              {project.name}
            </Text>
            <Text variant="body-md" className="text-pretty">
              {project.description}
            </Text>
          </div>

          <div className="flex flex-1 flex-col gap-4">
            {/* Plain <p> with the card-meta token: Text would stack its own
                size and colour classes on top of card-meta and leave twMerge
                to pick between them. */}
            <p className={cn(tokens.overrides["card-meta"], "text-pretty")}>
              {project.role}
            </p>

            <ul role="list" className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>

            {/* The link's ::after covers the whole card, so a click anywhere
                on it opens the site while the keyboard still meets one link.
                mt-auto pins it to the bottom of equal-height cards. */}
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
      </Card>
    </div>
  );
}
