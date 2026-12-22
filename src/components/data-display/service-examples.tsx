import { Check, FileText, Square } from "lucide-react";
import type { ReactNode } from "react";

import { Avatar } from "@/components/primitives/avatar";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Text } from "@/components/primitives/text";
import { VisuallyHidden } from "@/components/primitives/visually-hidden";
import { CAPABILITIES } from "@/content/capabilities";
import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import type { CapabilityId } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

const { ai, product, design } = CAPABILITIES.examples;

// Only where the two sides sit next to each other: on phones they stack, and a
// card sliding in from the left would come from nowhere.
const SLIDE = "md:motion-safe:hand-back";

// The wireframe draws one box per button, so it always matches the card.
const CARD_ACTIONS = [
  // Outlined, not dark: the header's dark button is on screen here too, so
  // this card does not add a second one.
  { ...HERO.primary, variant: "secondary" },
  { ...HERO.secondary, variant: "secondary" },
] as const;

// The words the resume page marks, to mark them again in the answer. Matched
// without regard to case: the answer starts a sentence with one of them.
const literal = (words: string) =>
  words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const FOUND = new RegExp(`(${ai.found.map(literal).join("|")})`, "gi");

// A dot where the line leaves the sheet, an arrowhead where it reaches what
// the sheet became. overflow-visible: the dot is centred on the sheet's edge,
// so half of it lies outside the drawing.
export function HandoverLine() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "h-3 w-12 shrink-0 overflow-visible",
        tokens.overrides["handover-line"],
      )}
    >
      <circle cx="0" cy="6" r="3.25" fill="currentColor" stroke="none" />
      <path d="M0 6h47M42 1.5 47 6l-5 4.5" />
    </svg>
  );
}

// The lines sit outside the card, so they stay put while the card slides in.
// Equal rows keep each line level with the row of the sheet it starts from.
function Handover({
  lines = 1,
  children,
}: {
  readonly lines?: number;
  readonly children: ReactNode;
}) {
  return (
    <div className="relative flex flex-1 flex-col">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-full hidden w-12 auto-rows-fr items-center md:grid"
      >
        {Array.from({ length: lines }, (_, index) => (
          <HandoverLine key={index} />
        ))}
      </div>
      {children}
    </div>
  );
}

// Stands in for text nobody needs to read.
function GreyLine({ className }: { readonly className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block h-2", tokens.overrides["wireframe-line"], className)}
    />
  );
}

// A resume page where only the words the answer uses can be read.
function ResumePage() {
  const mark = cn("shrink-0 px-1.5 py-0.5", tokens.overrides["source-mark"]);
  return (
    <div
      className={cn(
        tokens.overrides["rough-sheet"],
        "flex flex-col justify-between gap-4 md:flex-1",
      )}
    >
      <Text variant="body-sm" tone="ink" className="flex items-center gap-2">
        <Icon icon={FileText} />
        {ai.document}
      </Text>
      <div className="flex flex-col gap-2.5">
        <GreyLine className="w-full" />
        <GreyLine className="w-4/5" />
      </div>
      <div className="flex flex-col gap-2.5">
        <Text variant="body-sm" tone="ink" className="flex items-center gap-2">
          <GreyLine className="w-1/5" />
          <mark className={mark}>{ai.found[0]}</mark>
          <GreyLine className="flex-1" />
        </Text>
        <Text variant="body-sm" tone="ink" className="flex items-center gap-2">
          <GreyLine className="flex-1" />
          <mark className={mark}>{ai.found[1]}</mark>
          <GreyLine className="w-1/6" />
        </Text>
      </div>
      {/* Two groups of lines are enough to read as a page on a phone. */}
      <div className="hidden flex-col gap-2.5 md:flex">
        <GreyLine className="w-11/12" />
        <GreyLine className="w-3/5" />
      </div>
    </div>
  );
}

function ChatAnswer() {
  return (
    <Handover>
      <Card
        surface="outlined"
        className={cn("flex flex-col gap-4 p-5 md:flex-1", SLIDE)}
      >
        {/* text-balance: on phones under 344px the question takes two even
            lines instead of leaving "features?" alone on the second. */}
        <p
          className={cn(
            "self-end text-balance",
            tokens.overrides["chat-bubble"],
          )}
        >
          <VisuallyHidden>{ai.questionLabel} </VisuallyHidden>
          {ai.question}
        </p>
        <Text variant="body-sm" className="flex items-center gap-2">
          <Icon icon={Check} />
          {ai.step}
        </Text>
        <Text variant="body-md" tone="ink" className="text-pretty">
          <VisuallyHidden>{ai.answerLabel} </VisuallyHidden>
          {/* split() with a capturing group puts every match at an odd
              place in the list. */}
          {ai.answer.split(FOUND).map((part, index) =>
            index % 2 === 1 ? (
              <mark
                key={part}
                className={cn(
                  "box-decoration-clone px-1 py-px",
                  tokens.overrides["source-mark"],
                )}
              >
                {part}
              </mark>
            ) : (
              part
            ),
          )}
        </Text>
        <Text variant="body-sm" className="mt-auto">
          {ai.sourceLead}{" "}
          {/* Raw <a>, not Link: Link hands "/files/…" to next/link, which treats
              the PDF as a page. The hidden note is the one Link adds itself. */}
          <a
            href={ai.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              tokens.overrides["contact-link"],
              tokens.overrides["link-hover"],
              tokens.overrides["focus-ring-inline"],
              tokens.overrides["focus-ring-prose"],
              tokens.typographyResponsive["body-sm"],
            )}
          >
            {ai.source.label}
            <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
          </a>
        </Text>
      </Card>
    </Handover>
  );
}

function WishList() {
  return (
    <>
      {/* auto-rows-fr: equal rows keep each wish level with the row it turns
          into. */}
      <ul
        role="list"
        className={cn(
          tokens.overrides["rough-sheet"],
          "grid auto-rows-fr p-0 md:flex-1",
        )}
      >
        {product.layers.map((layer, index) => (
          <Text
            as="li"
            key={layer.wish}
            variant="body-md"
            tone="body"
            className={cn(
              "flex items-center gap-3 px-5 py-4",
              index > 0 && tokens.overrides["rough-divider"],
            )}
          >
            <Icon icon={Square} size="sm" />
            {layer.wish}
          </Text>
        ))}
      </ul>
      {/* An empty line as tall as the "live at" line across from it, so the
          sheet ends level with the card. */}
      <div aria-hidden="true" className="hidden md:block">
        <Text variant="body-sm">&nbsp;</Text>
      </div>
    </>
  );
}

function ProductLayers() {
  return (
    <>
      <Handover lines={product.layers.length}>
        <Card
          surface="outlined"
          className={cn("flex flex-col p-0 md:flex-1", SLIDE)}
        >
          <ul role="list" className="grid flex-1 auto-rows-fr">
            {product.layers.map((layer, index) => (
              <li
                key={layer.name}
                className={cn(
                  "flex flex-col justify-center gap-1 px-5 py-4",
                  index > 0 && tokens.overrides["hairline-top"],
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  {/* as="p": title-sm renders a heading by default, and these
                      names must not join the page's heading outline. */}
                  <Text as="p" variant="title-sm">
                    {layer.name}
                  </Text>
                  <ul role="list" className="flex flex-wrap gap-2">
                    {layer.stack.map((name) => (
                      <li key={name}>
                        <Badge>{name}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
                <Text variant="body-sm">{layer.detail}</Text>
              </li>
            ))}
          </ul>
        </Card>
      </Handover>
      <Text variant="body-sm">
        <span className={tokens.overrides["dot-shield"]}>
          {product.liveLead}{" "}
          <Link
            href={product.live.href}
            variant="inline"
            className={tokens.typographyResponsive["body-sm"]}
          >
            {product.live.label}
          </Link>
        </span>
      </Text>
    </>
  );
}

// Same layout as FinishedCard below. Change one, change the other.
function Wireframe() {
  return (
    <div
      role="img"
      aria-label={design.wireframeAlt}
      className={cn(
        tokens.overrides["rough-sheet"],
        "flex flex-col justify-center gap-5 py-6 md:flex-1",
      )}
    >
      <div className="flex items-center gap-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 56 56"
          fill="none"
          stroke="currentColor"
          className={cn("shrink-0", tokens.overrides["wireframe-photo"])}
        >
          <circle cx="28" cy="28" r="27.5" />
          <path d="M8.5 8.5l39 39M47.5 8.5l-39 39" />
        </svg>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <GreyLine className="h-3 w-3/5" />
          <GreyLine className="w-4/5" />
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {CARD_ACTIONS.map((action) => (
          <span
            key={action.href}
            className={cn(
              "relative flex h-11 min-w-fit flex-1 items-center justify-center px-5",
              tokens.overrides["wireframe-box"],
            )}
          >
            {/* The button's own words, unseen: they give the box the button's
                width, so the two boxes wrap onto two rows exactly where the
                two buttons do. */}
            <span
              className={cn(
                "invisible whitespace-nowrap",
                tokens.typographyResponsive.button,
              )}
            >
              {action.label}
            </span>
            <GreyLine className="absolute w-12" />
          </span>
        ))}
      </div>
    </div>
  );
}

function FinishedCard() {
  return (
    <Handover>
      <Card
        surface="outlined"
        className={cn(
          "flex flex-col justify-center gap-5 px-5 py-6 md:flex-1",
          SLIDE,
        )}
      >
        <div className="flex items-center gap-4">
          {/* size-14 grows with the root font size from 1280px wide, up to
              84px (see globals.css), so it asks for a file that big there. */}
          <Avatar
            source={HERO.portrait}
            sizes="(min-width: 1280px) 84px, 56px"
            className="size-14"
          />
          <div>
            <Text as="p" variant="title-md">
              {SITE.name}
            </Text>
            <Text variant="body-sm">{SITE.jobTitle}</Text>
          </div>
        </div>
        {/* min-w-fit with flex-1: the two buttons share a row in equal parts,
            and take a row each on a phone too narrow for both. */}
        <div className="flex flex-wrap gap-3">
          {CARD_ACTIONS.map((action) => (
            <Button
              key={action.href}
              variant={action.variant}
              asChild
              className="min-w-fit flex-1"
            >
              <Link href={action.href} variant="unstyled">
                {action.label}
              </Link>
            </Button>
          ))}
        </div>
      </Card>
    </Handover>
  );
}

// What sits on each side of a service card's handover area: the rough thing
// handed over, and the finished thing that comes back.
export const SERVICE_EXAMPLES: Record<
  CapabilityId,
  { readonly handed: ReactNode; readonly back: ReactNode }
> = {
  ai: { handed: <ResumePage />, back: <ChatAnswer /> },
  product: { handed: <WishList />, back: <ProductLayers /> },
  design: { handed: <Wireframe />, back: <FinishedCard /> },
};
