import { ArrowDown } from "lucide-react";

import { CopyButton } from "@/components/islands/copy-button";
import { Avatar } from "@/components/primitives/avatar";
import { headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Globe, GlobeLabel } from "@/components/primitives/globe";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { CTA } from "@/content/cta";
import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// The Contact band's email row, so the address and the copy button's two
// labels are written once.
const EMAIL = CTA.contacts[0];

// The one band that does not use BandHeader: it owns the page's single <h1>.
export function Hero() {
  return (
    // relative and the two globe-* rules are for the globe; see globals.css. No
    // padding here: the space above and below the text is hero-drop's and
    // globe-ground's, on the text's own box.
    <Section
      id="hero"
      surface="canvas"
      labelledBy={headingId("hero")}
      className="globe-frame globe-hero relative py-0 md:py-0 lg:py-0"
    >
      <Globe motion="turn" />
      {/* relative: the globe is positioned, so without it the globe would paint
          over the text. */}
      <Container className="hero-drop globe-ground relative">
        {/* Five rows, and rise-stagger counts them: add a row and its
            nth-child list in globals.css needs one more line. It also treats
            the first two rows differently, so the headline and the subhead
            must stay first. */}
        <div className="flex flex-col items-center text-center motion-safe:rise-stagger">
          <Text
            as="h1"
            id={headingId("hero")}
            variant="display-xl"
            className="flex flex-col items-center gap-5 md:gap-6"
          >
            <span className="flex items-center gap-3">
              {/* hero-photo here and hero-status below are hooks for
                  globals.css: the header takes over the photo, the green dot
                  and the dark button once each has scrolled behind it. */}
              <Avatar
                source={HERO.portrait}
                loading="eager"
                sizes="(min-width: 1280px) 66px, 44px"
                className="hero-photo md:size-11"
              />
              <span className={tokens.overrides["hero-greeting"]}>
                {HERO.headlineLead}{" "}
                <span
                  aria-hidden="true"
                  className="group inline-block wave-origin motion-safe:animate-wave"
                >
                  {/* Two spans, not one: an element cannot replay an animation
                      it has already run, so the page-load wave rides the outer
                      span and the hover wave the inner one. The hover trigger
                      is the outer box, which stays still — if the swinging
                      element were its own trigger, the emoji would lean out
                      from under the cursor mid-wave and stutter. */}
                  <span className="inline-block wave-origin group-hover:motion-safe:animate-wave">
                    {HERO.wave}
                  </span>
                </span>
              </span>
            </span>
            <span className="measure-claim">{HERO.headlineClaim}</span>
          </Text>

          <Text
            variant="body-md"
            className={cn(
              tokens.overrides["hero-subhead"],
              "mt-6 max-w-xl text-balance md:max-w-2xl",
            )}
          >
            {HERO.subhead}
          </Text>

          <span
            aria-hidden="true"
            className={cn(tokens.overrides["hero-rule"], "mt-8")}
          />

          {/* 148 and 170: as wide as the headline's first line, at its lg and
              its xl size. */}
          <div className="mt-8 flex w-full max-w-lg flex-col gap-4 md:max-w-xl md:flex-row md:gap-3 lg:max-w-148 xl:max-w-170">
            {/* One pill from sm. On phones the address and the button do not
                fit on one line, so it is a card with two rows. */}
            <div
              className={cn(
                tokens.overrides["reach-pill"],
                "hero-status flex min-w-0 flex-1 flex-col gap-1.5 p-1.5 sm:flex-row sm:items-center sm:pl-6",
              )}
            >
              <div className="flex min-h-12 min-w-0 flex-1 items-center justify-between pl-4 sm:justify-start sm:gap-1 sm:pl-0">
                {/* A raw <a>, never Link, which would announce "(opens in a new
                    tab)" for a mail handoff. */}
                <a
                  href={EMAIL.href}
                  className={cn(
                    tokens.overrides["reach-email"],
                    tokens.overrides["focus-ring-inline"],
                    "py-2",
                  )}
                >
                  {EMAIL.value}
                </a>
                <CopyButton
                  value={EMAIL.value}
                  label={EMAIL.copyLabel}
                  copiedLabel={EMAIL.copiedLabel}
                />
              </div>
              <Button variant="primary" asChild className="h-12">
                <Link href={HERO.primary.href} variant="unstyled">
                  {HERO.primary.label}
                </Link>
              </Button>
            </div>
            <Button
              variant="secondary"
              asChild
              className="h-12 px-6 md:h-auto"
            >
              <Link href={HERO.secondary.href} variant="unstyled">
                {HERO.secondary.label}
                <Icon icon={ArrowDown} />
              </Link>
            </Button>
          </div>

          <div className="mt-7 flex flex-col items-center gap-x-4 gap-y-2 md:flex-row">
            <Text
              variant="nav-link"
              tone="ink"
              className="flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className={
                  SITE.availability.available
                    ? tokens.overrides["availability-dot"]
                    : tokens.overrides["availability-dot-muted"]
                }
              />
              {SITE.availability.label}
            </Text>
            <span
              aria-hidden="true"
              className={cn(tokens.overrides["hero-divider"], "hidden md:block")}
            />
            <Text variant="nav-link" tone="body">
              {HERO.eyebrow}
            </Text>
          </div>
        </div>
      </Container>

      {/* Outside the rows above on purpose: while a row rises it is the
          positioning box for anything absolute inside it, and the place name
          would jump when the animation ends. */}
      <GlobeLabel
        {...HERO.location}
        className="motion-safe:animate-rise-late"
      />
    </Section>
  );
}
