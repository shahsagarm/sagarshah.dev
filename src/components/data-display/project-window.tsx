import { ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import type { WorkPicture } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type Box = readonly [x: number, y: number, width: number, height: number];

/** A place in a picture, given in the picture's own pixels. */
export function placeIn(image: StaticImageData, box: Box): CSSProperties {
  const [x, y, width, height] = box;
  return {
    left: `${(100 * x) / image.width}%`,
    top: `${(100 * y) / image.height}%`,
    width: `${(100 * width) / image.width}%`,
    height: `${(100 * height) / image.height}%`,
  };
}

// How the picture looked a moment before. Only the part that changes, laid over
// the finished picture: a second full picture would double what a weak device
// has to decode and draw.
export function EarlierPart({
  src,
  place,
  sizes,
  className,
}: {
  readonly src: StaticImageData;
  readonly place?: CSSProperties;
  readonly sizes: string;
  readonly className: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      sizes={sizes}
      style={place}
      className={cn("absolute", !place && "inset-0 size-full", className)}
    />
  );
}

type ProjectWindowProps = {
  readonly picture: WorkPicture;
  // Required on purpose: sizes describes the slot the window sits in, and only
  // the scene placing it knows it.
  readonly sizes: string;
  readonly front?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
};

export function ProjectWindow({
  picture,
  sizes,
  front = false,
  className,
  children,
}: ProjectWindowProps) {
  const { address, href, image } = picture;

  return (
    // The wrapper takes the pointer and stays still; the window inside it
    // lifts. A window that lifted itself would slide out from under a pointer
    // resting on its bottom edge, and flicker.
    <div className={cn(href && "group", className)}>
      <Card
        as="figure"
        surface="outlined"
        className={cn(
          "overflow-clip p-0",
          front && tokens.overrides["work-window-front"],
          href && tokens.overrides["work-window-hover"],
        )}
      >
        {address ? (
          <div
            className={cn(
              "flex items-center gap-2.5",
              tokens.overrides["address-strip"],
              tokens.overrides["address-text"],
            )}
          >
            <span
              aria-hidden="true"
              className={cn("shrink-0", tokens.overrides["availability-dot"])}
            />
            {href ? (
              <>
                {/* The link's ::after covers the whole window. */}
                <Link
                  href={href}
                  variant="unstyled"
                  className="truncate after:absolute after:inset-0"
                >
                  {address}
                </Link>
                <span className="ml-auto hidden xl:block">
                  <Icon icon={ArrowUpRight} />
                </span>
              </>
            ) : (
              <span className="truncate">{address}</span>
            )}
          </div>
        ) : null}
        {/* The box takes the picture's own shape: shot-defer (globals.css) needs
            a size that is there before the file is. No eager-load prop belongs
            on these pictures, they are below the first screen. */}
        <div
          style={{ aspectRatio: `${image.src.width} / ${image.src.height}` }}
          className={cn(
            "page-box relative shot-defer",
            tokens.overrides["shot-tint"],
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            sizes={sizes}
            className="absolute inset-0 size-full"
          />
          {children}
        </div>
      </Card>
    </div>
  );
}
