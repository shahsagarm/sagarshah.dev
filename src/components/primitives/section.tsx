import type { ReactNode } from "react";

import type { SectionId } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type SectionSurface = "canvas" | "white";

export type SectionProps = {
  id: SectionId;
  surface: SectionSurface;
  labelledBy: string;
  // Layout utilities only. Never a scroll margin: globals.css already sets one
  // for every section, and an own one would replace it.
  className?: string;
  children: ReactNode;
};

const SURFACE = {
  canvas: tokens.overrides["band-canvas"],
  white: tokens.overrides["band-white"],
} as const satisfies Record<SectionSurface, string>;

export function Section({
  id,
  surface,
  labelledBy,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        SURFACE[surface],
        tokens.overrides["band-padding"],
        className,
      )}
    >
      {children}
    </section>
  );
}
