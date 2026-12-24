import { ArrowDown, MapPin } from "lucide-react";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { CopyButton } from "@/components/islands/copy-button";
import { Avatar } from "@/components/primitives/avatar";
import { headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Globe } from "@/components/primitives/globe";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { SocialList } from "@/components/primitives/social-list";
import { Text } from "@/components/primitives/text";
import { CTA } from "@/content/cta";
import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Content stores each social icon as a plain string; this map is the only
// place that string becomes a component, which keeps src/content/ free of
// component imports. Brand-prefixed because lucide-react already exports X
// for the close glyph.
const GLYPHS = {
  github: BrandGitHub,
  x: BrandX,
} as const;

// The Contact band's email row, so the address and the copy button's two
// labels are written once.
const EMAIL = CTA.contacts[0];

// The one band that does not use BandHeader: it owns the page's single <h1>.
export function Hero() {
  const socials = SITE.social.map((social) => ({
    label: social.label,
    href: social.href,
    Glyph: GLYPHS[social.icon],
  }));

  return (
    // relative and globe-frame are for the globe and the location label; see
    // the globe-* rules in globals.css. pt-12 is the least on phones: the
    // header starts to fill in 3rem before the photo reaches it, so with less
    // it would already be part-filled at the top of the page.
    <Section
      id="hero"
      surface="canvas"
      labelledBy={headingId("hero")}
      className="globe-frame relative pt-12 pb-10 md:pt-16 md:pb-8"
    >
      {/* -top-16: the dots run up behind the header, which is 4rem tall and has
          no background until the page scrolls. */}
      <Globe motion="settle" className="-top-16" />
      {/* relative: the globe is positioned, so without it the dots would paint
          over the text. */}
      <Container className="relative">
        {/* Six rows, and rise-stagger counts them: add a row and its
            nth-child list in globals.css needs one more line. It also treats
            the first two rows differently, so the headline and the subhead
            must stay first. */}
        <div className="flex flex-col items-center text-center motion-safe:rise-stagger">
          <Text
            as="h1"
            id={headingId("hero")}
            variant="display-xl"
            className="flex flex-col items-center gap-3.5"
          >
            <span
              className={cn(
                tokens.overrides["hero-greeting"],
                "flex items-center gap-3",
              )}
            >
              {/* hero-photo here and hero-status below are hooks for
                  globals.css: the header takes over the photo, the green dot
                  and the dark button once each has scrolled behind it. */}
              <Avatar
                source={HERO.portrait}
                loading="eager"
                className="hero-photo"
              />
              <span>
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
              "mt-5 max-w-xl text-balance md:max-w-2xl",
            )}
          >
            {HERO.subhead}
          </Text>

          <span
            aria-hidden="true"
            className={cn(tokens.overrides["hero-rule"], "mt-7")}
          />

          {/* One pill from sm. On phones the address and the button do not
              fit on one line, so it is a card with two rows. */}
          <div
            className={cn(
              tokens.overrides["reach-pill"],
              "hero-status mt-7 flex w-full max-w-lg flex-col gap-1.5 p-1.5 sm:flex-row sm:items-center sm:pl-6",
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

          {/* role="list" is not redundant: preflight sets list-style:none and
              Safari with VoiceOver then drops list semantics entirely.
              dot-shield, here and on the row below: these two rows sit on the
              globe's dots, and a dot between two facts read as a separator. */}
          <ul
            role="list"
            className={cn(
              tokens.overrides["dot-shield"],
              "mt-5 flex flex-col items-center gap-x-7 gap-y-2 sm:flex-row sm:flex-wrap sm:justify-center",
            )}
          >
            <Text
              as="li"
              variant="nav-link"
              tone="body"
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
            <Text as="li" variant="nav-link" tone="body">
              {HERO.eyebrow}
            </Text>
            {/* Below xl there is no room for the label on the globe, so the
                location is a row here. Only one of the two is ever displayed. */}
            <Text
              as="li"
              variant="nav-link"
              tone="body"
              className="flex items-center gap-2 xl:hidden"
            >
              <Icon icon={MapPin} />
              {HERO.location}
            </Text>
          </ul>

          <div
            className={cn(
              tokens.overrides["dot-shield"],
              "mt-1 flex items-center",
            )}
          >
            <Button
              variant="text-link"
              asChild
              className={cn(tokens.overrides["control-radius"], "h-11 px-2.5")}
            >
              <Link href={HERO.secondary.href} variant="unstyled">
                {HERO.secondary.label}
                <Icon icon={ArrowDown} />
              </Link>
            </Button>
            <span
              aria-hidden="true"
              className={cn(tokens.overrides["hero-divider"], "mx-2")}
            />
            <SocialList items={socials} />
          </div>
        </div>
      </Container>

      {/* Outside the rows above on purpose: while a row rises it is the
          positioning box for anything absolute inside it, and the label would
          jump when the animation ends. */}
      <p
        className={cn(
          tokens.overrides["globe-pin"],
          "globe-label hidden xl:flex motion-safe:animate-rise-late",
        )}
      >
        {HERO.location}
      </p>
    </Section>
  );
}
