import Image from "next/image";

import { Link } from "@/components/primitives/link";
import type { TrustMark, TrustMarkSize } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

const SIZE = {
  sm: tokens.overrides["client-logo-sm"],
  md: tokens.overrides["client-logo"],
  lg: tokens.overrides["client-logo-lg"],
} as const satisfies Record<TrustMarkSize, string>;

// How a mark sits in its cell, with a link around it or not. px-4 keeps a wide
// logo off the cell's lines on the narrowest phones: preflight already caps an
// img at its container's width, and object-contain scales the mark to fit.
const FILL = "flex size-full items-center justify-center px-4";

type TrustMarkItemProps = {
  mark: TrustMark;
};

export function TrustMarkItem({ mark }: TrustMarkItemProps) {
  // Named alt, unlike tech-item's empty one: the logo is the link's only
  // child, so an empty alt would leave the link with no name at all.
  const body = mark.logo ? (
    <Image
      src={mark.logo}
      alt={mark.name}
      sizes="160px"
      className={SIZE[mark.size ?? "md"]}
    />
  ) : (
    <span className={tokens.overrides["trust-wordmark"]}>{mark.name}</span>
  );

  return (
    <li
      className={cn(
        tokens.overrides["client-logo-cell"],
        // Only a cell that is a link reacts to the pointer.
        mark.href && tokens.overrides["client-logo-cell-hover"],
      )}
    >
      {mark.href ? (
        // The link fills its cell, so the target is the whole 72px box and not
        // only a mark drawn at 20-28px. Link supplies target and rel itself.
        // The ring is the inset one: the box clips anything outside a cell.
        <Link
          href={mark.href}
          variant="unstyled"
          className={cn(
            FILL,
            tokens.overrides["client-logo-hover"],
            tokens.overrides["focus-ring-inset"],
          )}
        >
          {body}
        </Link>
      ) : (
        <span className={FILL}>{body}</span>
      )}
    </li>
  );
}
