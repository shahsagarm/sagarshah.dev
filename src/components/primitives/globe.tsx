import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import dotsFile from "@/assets/images/globe.svg";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Next.js types every "*.svg" import as `any`; this is where it gets a type.
const DOTS: StaticImageData = dotsFile;

// CSSProperties has no index signature for --* keys; the intersection adds
// the one this component sets.
type GlobeVars = CSSProperties & { readonly "--globe-dots": string };

const GLOBE_VARS: GlobeVars = { "--globe-dots": `url(${DOTS.src})` };

export type GlobeProps = {
  // "settle" is the hero's opening moment, the page's one big one. "sink" is
  // Contact's small scroll-linked move. Without either the globe stands still.
  motion?: "settle" | "sink";
  className?: string;
};

// The dotted globe with Ahmedabad marked: in the hero, at the end of the page
// and in the phone menu. Decoration only: the location is written out beside
// it each time, so all of this is hidden from screen readers.
// The 2,688 dots are one file used as a stencil, not elements: inline they
// would be 148 KB of markup, sent twice (HTML and the React payload). Size,
// place and stencils are the globe-* rules in globals.css. The parent must be
// positioned and carry globe-frame or globe-horizon.
export function Globe({ motion, className }: GlobeProps) {
  const settles = motion === "settle";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "globe-field pointer-events-none absolute inset-0 overflow-clip",
        className,
      )}
    >
      <div
        className={cn(
          "globe-body",
          settles && "motion-safe:animate-globe-settle",
          motion === "sink" && "motion-safe:globe-sink",
        )}
        style={GLOBE_VARS}
      >
        <div
          className={cn(
            "globe-stencil size-full",
            tokens.overrides["globe-ink"],
          )}
        />
        {/* The same 1040 units as globe.svg, so the orbit and the marker sit
            exactly on the dots. pathLength 100 with a 46/54 dash shows the
            46% of the orbit in front of the globe; orbit-trace in globals.css
            draws that dash, so the two numbers change together. */}
        <svg
          viewBox="0 0 1040 1040"
          fill="none"
          className="absolute inset-0 size-full"
        >
          <ellipse
            cx="520"
            cy="520"
            rx="542.4"
            ry="144"
            transform="rotate(-18 520 520)"
            strokeWidth="1.2"
            pathLength="100"
            strokeDasharray="46 54"
            strokeDashoffset="-4"
            className={cn(
              settles && "motion-safe:animate-orbit-trace",
              tokens.overrides["globe-orbit"],
            )}
          />
          <g transform="translate(818.9 487.3)">
            <circle
              r="15"
              strokeWidth="1.5"
              className={tokens.overrides["globe-ring"]}
            />
            {/* The beat is its own ring, invisible at rest (strokeOpacity 0),
                so the still ring above never jumps when the beats end. */}
            {settles ? (
              <circle
                r="15"
                strokeWidth="1.5"
                strokeOpacity="0"
                className={cn(
                  "motion-safe:animate-marker-ping",
                  tokens.overrides["globe-ping"],
                )}
              />
            ) : null}
            <circle r="6" className={tokens.overrides["globe-marker"]} />
          </g>
        </svg>
      </div>
    </div>
  );
}
