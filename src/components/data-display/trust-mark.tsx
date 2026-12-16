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

// How a mark sits in the band, with a link around it or not. h-11 makes every
// link a 44px touch target; the marks themselves are only 20 to 28px tall.
const BOX = "inline-flex h-11 items-center";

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
      className={cn(
        SIZE[mark.size ?? "md"],
        tokens.overrides["client-logo-on-dark"],
      )}
    />
  ) : (
    <span className={tokens.overrides["trust-wordmark"]}>{mark.name}</span>
  );

  return (
    <li>
      {mark.href ? (
        // An in-page link, so Link renders a plain <a> with no target. Its own
        // focus ring is ink, which would not show on the black band, so the
        // white one replaces it.
        <Link
          href={mark.href}
          variant="unstyled"
          className={cn(
            BOX,
            tokens.overrides["client-logo-hover"],
            tokens.overrides["focus-ring-dark"],
          )}
        >
          {body}
        </Link>
      ) : (
        <span className={BOX}>{body}</span>
      )}
    </li>
  );
}
