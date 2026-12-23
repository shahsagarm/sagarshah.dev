import Image from "next/image";

import type { AvatarSource } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type AvatarProps = {
  source: AvatarSource;
  loading?: "eager" | "lazy";
  sizes?: string;
  className?: string;
};

export function Avatar({
  source,
  loading = "lazy",
  // size-9 is 36px, and from 1280px wide it grows with the root font size in
  // globals.css, up to 54px; ask for a file that covers that.
  sizes = "(min-width: 1280px) 54px, 36px",
  className,
}: AvatarProps) {
  if ("src" in source) {
    return (
      <Image
        src={source.src}
        // The person's name is always adjacent visible text; a matching alt
        // makes a screen reader announce it twice.
        alt=""
        sizes={sizes}
        loading={loading}
        className={cn("size-9 rounded-full object-cover", className)}
      />
    );
  }

  // No colour of its own: the page has one accent, green, and green means
  // live. Ink on the circle's gray-100 measures 16.28:1.
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex items-center justify-center",
        tokens.components["avatar-circle"],
        tokens.typographyResponsive["caption"],
        className,
      )}
    >
      {source.initials}
    </span>
  );
}
