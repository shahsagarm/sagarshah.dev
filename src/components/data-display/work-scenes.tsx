import type { StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";

import atlanticFile from "@/assets/images/work/atlantic.svg";
import orangeButton from "@/assets/images/work/fiskil-console-orange-button.png";
import orangeField from "@/assets/images/work/fiskil-console-orange-field.png";
import pickerBlue from "@/assets/images/work/fiskil-console-picker-blue.png";
import pickerOrange from "@/assets/images/work/fiskil-console-picker-orange.png";
import phoneConsent from "@/assets/images/work/fiskil-phone-consent.png";
import phoneOrangeButton from "@/assets/images/work/fiskil-phone-orange-button.png";
import {
  EarlierPart,
  placeIn,
  ProjectWindow,
} from "@/components/data-display/project-window";
import { WORK } from "@/content/work";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

const [timitomi, fiskil, lantern, wingie] = WORK.projects;

// From 1280px a stage is as wide as the page's column, and the root size grows by
// 0.3125vw: globals.css, on html.
const LARGE =
  "(min-width: 1280px) calc(480px + 12.5vw), (min-width: 1024px) 54vw, 90vw";
const PART =
  "(min-width: 1280px) calc(237px + 6.2vw), (min-width: 1024px) 27vw, 62vw";
const SMALL =
  "(min-width: 1280px) calc(174px + 4.6vw), (min-width: 1024px) 19vw, 43vw";

const vars = (values: Record<`--${string}`, number | string>) =>
  values as CSSProperties;

// One phone, and the others slide out from behind it.
function StudiosScene() {
  return (
    <ul role="list" className="studios">
      {timitomi.pictures.map((picture, index) => (
        <li
          key={picture.address}
          style={vars({ "--n": index })}
          className={cn("studio", index > 0 && "beat beat-deal")}
        >
          <ProjectWindow picture={picture} sizes={SMALL} />
        </li>
      ))}
    </ul>
  );
}

// A company picks its colour, and its own page and the customer's phone follow.
// One tap leads to the banks.
function ColourScene() {
  const [settings, customer] = fiskil.pictures;
  const inSettings = settings.image.src;
  return (
    <>
      <ProjectWindow
        picture={settings}
        sizes={LARGE}
        className="piece piece-console"
      >
        <EarlierPart
          src={orangeField}
          place={placeIn(inSettings, [72, 600, 552, 72])}
          sizes={PART}
          className="beat beat-hide at-17"
        />
        <EarlierPart
          src={orangeButton}
          place={placeIn(inSettings, [912, 1248, 960, 120])}
          sizes={PART}
          className="beat beat-hide at-17"
        />
        <EarlierPart
          src={pickerOrange}
          place={placeIn(inSettings, [360, 120, 456, 480])}
          sizes={SMALL}
          className="beat beat-flash at-9"
        />
        <EarlierPart
          src={pickerBlue}
          place={placeIn(inSettings, [360, 120, 456, 480])}
          sizes={SMALL}
          className="beat beat-flash at-17"
        />
        <span aria-hidden="true" className="pointer beat beat-point">
          <svg
            viewBox="0 0 26 30"
            className={cn("block w-full", tokens.overrides["globe-pin"])}
          >
            <path d="M3 2v21l5.4-5 3.6 8.4 4.2-1.8-3.6-8.2H20z" />
          </svg>
        </span>
      </ProjectWindow>
      <ProjectWindow
        picture={customer}
        sizes={SMALL}
        front
        className="piece piece-phone"
      >
        <EarlierPart
          src={phoneConsent}
          sizes={SMALL}
          className="beat beat-hide at-34"
        />
        <EarlierPart
          src={phoneOrangeButton}
          place={placeIn(customer.image.src, [78, 1950, 1014, 257])}
          sizes={SMALL}
          className="beat beat-hide at-19"
        />
        <span
          aria-hidden="true"
          className={cn(
            "finger beat at-29 beat-tap",
            tokens.overrides["work-tap"],
          )}
        />
      </ProjectWindow>
    </>
  );
}

// Places in lantern-automation.png, in its own pixels: x, y, width, height, and
// the tenth of a second in which the signal gets there.
const STEPS = [
  [963, 52, 194, 80, 1],
  [893, 239, 334, 56, 5],
  [140, 452, 276, 56, 12],
  [890, 452, 340, 56, 10],
  [1688, 452, 308, 56, 12],
  [27, 615, 502, 80, 15],
  [908, 615, 304, 80, 13],
  [1690, 615, 304, 80, 15],
  [68, 802, 420, 152, 18],
  [809, 802, 502, 80, 16],
  [1591, 802, 502, 80, 18],
  [68, 1061, 420, 152, 21],
  [850, 989, 420, 152, 19],
  [1632, 989, 420, 152, 21],
] as const;

const PATHS = ["beat-trunk", "beat-left", "beat-middle", "beat-right"] as const;

// A signal runs down the lines and switches on every step it reaches. Then the
// AI answers in front.
function SignalScene() {
  const [automation, chat] = lantern.pictures;
  return (
    <>
      <ProjectWindow
        picture={automation}
        sizes={LARGE}
        className="piece piece-automation"
      >
        <div aria-hidden="true">
          {STEPS.map(([x, y, width, height, moment]) => (
            <span
              key={`${x}-${y}`}
              style={{
                ...placeIn(automation.image.src, [
                  x - 6,
                  y - 6,
                  width + 12,
                  height + 12,
                ]),
                ...vars({ "--moment": moment }),
              }}
              className={cn(
                "signal-step beat beat-glow",
                height === 56 && "signal-pill",
              )}
            />
          ))}
          {PATHS.map((path) => (
            <span key={path} className={cn("signal beat", path)} />
          ))}
        </div>
      </ProjectWindow>
      <div className="piece piece-chat beat at-23 beat-rise">
        <ProjectWindow picture={chat} sizes={PART} front>
          <span
            aria-hidden="true"
            className="chat-cover beat beat-hide at-33"
          />
        </ProjectWindow>
      </div>
    </>
  );
}

const ATLANTIC: StaticImageData = atlanticFile;

// Parts of one circle with radius 100: from New York to Istanbul, and to where
// the plane comes to rest.
const FLIGHT = "M-81.86 -57.43A100 100 0 0 1 81.86 -57.43";
const FLOWN = "M-81.86 -57.43A100 100 0 0 1 79.23 -61.01";
const ARC = "-82 -100 164 43";

// The Earth of the first screen, turned to the Atlantic, and a plane on its way
// over it.
function FlightScene() {
  return (
    <>
      <div
        aria-hidden="true"
        style={vars({ "--land": `url(${ATLANTIC.src})` })}
        className="earth"
      >
        <div
          className={cn("absolute inset-0", tokens.overrides["globe-ball"])}
        />
        <div className="earth-land shot-defer" />
        <span className="city city-from">
          <span className={tokens.overrides["work-city"]}>
            {wingie.route.from}
          </span>
        </span>
        <span className="city city-to">
          <span className={tokens.overrides["work-city"]}>
            {wingie.route.to}
          </span>
        </span>
        <div className="route">
          <div className="route-track">
            <svg viewBox={ARC}>
              <path d={FLIGHT} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="route-clip">
            <div className="route-line beat beat-route">
              <svg viewBox={ARC}>
                <path d={FLOWN} vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>
          <div className="route-arm beat beat-fly">
            <svg viewBox="0 0 24 24" className="route-plane">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
            </svg>
          </div>
        </div>
      </div>
      <ProjectWindow
        picture={wingie.pictures[0]}
        sizes={LARGE}
        front
        className="piece piece-flights"
      />
    </>
  );
}

export const WORK_SCENES: Record<
  (typeof WORK.projects)[number]["id"],
  ReactNode
> = {
  timitomi: <StudiosScene />,
  fiskil: <ColourScene />,
  lantern: <SignalScene />,
  wingie: <FlightScene />,
};
