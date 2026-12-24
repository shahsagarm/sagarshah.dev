import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import landFile from "@/assets/images/globe.svg";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Next.js types every "*.svg" import as `any`; this is where it gets a type.
const LAND: StaticImageData = landFile;

// CSSProperties has no index signature for --* keys; the intersection adds
// the one this component sets.
type GlobeVars = CSSProperties & { readonly "--globe-land": string };

const GLOBE_VARS: GlobeVars = { "--globe-land": `url(${LAND.src})` };

export type GlobeProps = {
  // "turn" is the hero's opening moment, the page's one big one. "sink" is
  // Contact's small scroll-linked move. Without either the globe stands still.
  motion?: "turn" | "sink";
  className?: string;
};

// The Earth in dots, rising over its parent's bottom edge with a pin on
// Ahmedabad: in the hero, at the end of the page and in the phone menu.
// Decoration only: the place is written out next to it each time, so all of
// this is hidden from screen readers.
// The land is one file used as a stencil, not elements: inline, its dots would
// be sent twice, in the HTML and in the React payload. Size and place are the
// globe-* rules in globals.css. The parent must be positioned and carry
// globe-frame with globe-hero, globe-horizon or globe-menu.
export function Globe({ motion, className }: GlobeProps) {
  const turns = motion === "turn";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-clip",
        className,
      )}
    >
      <div
        style={GLOBE_VARS}
        className={cn(
          "globe-body",
          motion === "sink" && "motion-safe:globe-sink",
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            tokens.overrides["globe-ball"],
            turns && "motion-safe:animate-globe-dawn",
          )}
        />
        <div
          className={cn("globe-land", turns && "motion-safe:animate-globe-turn")}
        />
        <svg
          viewBox="0 0 26 32"
          className={cn("globe-pin", turns && "motion-safe:animate-pin-drop")}
        >
          <path
            d="M13 30.5C10.6 27.4 3 19.6 3 12.5a10 10 0 0 1 20 0c0 7.1-7.6 14.9-10 18Z"
            className={tokens.overrides["globe-pin"]}
          />
          <circle
            cx="13"
            cy="12.5"
            r="3.5"
            className={tokens.overrides["globe-pin-eye"]}
          />
        </svg>
      </div>
    </div>
  );
}

export type GlobeLabelProps = {
  place: string;
  zone: string;
  className?: string;
};

export function GlobeLabel({ place, zone, className }: GlobeLabelProps) {
  return (
    <p
      className={cn(
        "globe-label text-right",
        tokens.overrides["globe-place"],
        className,
      )}
    >
      <span className={tokens.overrides["text-ink"]}>{place}</span>
      <br />
      {zone}
    </p>
  );
}
