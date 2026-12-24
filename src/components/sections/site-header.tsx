import { Download } from "lucide-react";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { MobileNav } from "@/components/islands/mobile-nav";
import { Avatar } from "@/components/primitives/avatar";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Globe, GlobeLabel } from "@/components/primitives/globe";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { SocialList } from "@/components/primitives/social-list";
import { HERO } from "@/content/hero";
import { NAV } from "@/content/nav";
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

const SOCIALS = SITE.social.map((social) => ({
  label: social.label,
  href: social.href,
  Glyph: GLYPHS[social.icon],
}));

// Rendered twice: in the header, and in the phone menu that covers it, so the
// two line up exactly. The photo is hidden until the hero's own photo scrolls
// behind the header; globals.css then brings it in (brand-photo) and moves the
// name aside (brand-name). Those rules count on this photo being 36px, sitting
// at top-3.5, and pr-12 keeping its space.
function Brand() {
  return (
    // overflow-y-clip hides the photo while it is still below the header. Not
    // overflow-hidden, which would also cut the focus ring off at the sides.
    <div className="relative flex h-full min-w-0 items-center overflow-y-clip lg:flex-1">
      <Link
        href={NAV.wordmark.href}
        variant="unstyled"
        className={cn(
          tokens.overrides["wordmark"],
          tokens.overrides["wordmark-hover"],
          "flex h-11 items-center pr-12",
        )}
      >
        {/* The dot is decoration: the hero and the footer say it in words. */}
        <span
          aria-hidden="true"
          className="brand-photo invisible absolute top-3.5 left-0"
        >
          <Avatar source={HERO.portrait} loading="eager" />
          {SITE.availability.available ? (
            <span
              className={cn(
                tokens.overrides["presence-dot"],
                "absolute right-0 bottom-0 transition-opacity duration-200 hero-in-view:opacity-0",
              )}
            />
          ) : null}
        </span>
        <span className="brand-name">{NAV.wordmark.label}</span>
      </Link>
    </div>
  );
}

// Fills the empty upper part of the phone menu. z-10 keeps the label clear of
// the menu's ground, which fades in over the globe on a short phone.
function MenuGlobe() {
  return (
    <>
      <Globe className="short:hidden" />
      <GlobeLabel {...HERO.location} className="z-10 short:hidden" />
    </>
  );
}

// site-header, site-header-row, nav-label, nav-track and nav-fill are hooks for
// the scroll-driven rules in globals.css. They carry no styles of their own.
export function SiteHeader() {
  return (
    <header
      className={cn(
        "site-header sticky top-0 z-40 w-full",
        tokens.components["top-nav"],
        tokens.overrides["hairline-bottom"],
      )}
    >
      {/* h-full, not a second h-16: the height comes from the top-nav token.
          max-w-none: the header spans the window, 40px from each edge from lg,
          while the page below it keeps its column. */}
      <Container className="site-header-row flex h-full max-w-none items-center justify-between lg:px-10 xl:px-10">
        <Brand />

        <nav
          aria-label={NAV.landmarkLabel}
          className="ml-auto hidden h-full md:block lg:ml-0"
        >
          <ul className="flex h-full">
            {NAV.links.map((link) => (
              // relative on the li, not the link: the line has to sit on the
              // header's bottom edge, below the 44px link and its focus ring.
              <li key={link.href} className="relative flex h-full items-center">
                <Link
                  href={link.href}
                  variant="unstyled"
                  className={cn(
                    tokens.components["category-tab"],
                    tokens.overrides["category-tab-hover"],
                    "flex h-11 items-center px-2 xl:px-3.5",
                  )}
                >
                  {/* globals.css highlights the nav label of the section in view
                      (:target in older browsers), and that one selector must
                      match these links and the mobile-nav dialog links alike. It
                      carries no text colour so it inherits the tab's grey and
                      the anchor's hover ink. */}
                  <span className="nav-label">{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      tokens.overrides["nav-track"],
                      "nav-track absolute inset-x-2 -bottom-px h-0.5 opacity-0 xl:inset-x-3.5",
                    )}
                  >
                    <span
                      className={cn(
                        tokens.overrides["nav-fill"],
                        "nav-fill block h-full origin-left",
                      )}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* From lg the page's own links stand in the middle, and everything that
            leaves the page or saves a file stands here. Up to xl the icons and
            the button take turns in one place: the icons while the hero still
            shows its own dark button, then the button. Without scroll timelines
            the button is always there, and the icons are in the footer. */}
        <div className="grid items-center justify-end justify-items-end md:ml-3 lg:ml-0 lg:flex-1">
          <SocialList
            items={SOCIALS}
            className="invisible col-start-2 row-start-1 opacity-0 transition duration-200 hero-in-view:visible hero-in-view:opacity-100 md:max-xl:-mr-3 xl:visible xl:col-start-1 xl:mr-1 xl:opacity-100"
          />
          {/* Raw <a download>, not Link: the resume must download, not
              navigate, and Link has no download prop. It has the look of a text
              action, dark with an icon, because it saves a file where the links
              beside it only move the page. */}
          <Button
            variant="text-link"
            asChild
            className={cn(
              tokens.overrides["control-radius"],
              "col-start-1 row-start-1 mr-3 hidden h-11 px-3 lg:inline-flex xl:col-start-2",
            )}
          >
            <a href={NAV.resume.href} download>
              {NAV.resume.label}
              <Icon icon={Download} />
            </a>
          </Button>
          {/* invisible, not only opacity-0, so it cannot be reached by keyboard
              while it waits. */}
          <Button
            variant="primary"
            asChild
            className={cn(
              tokens.overrides["header-cta"],
              "col-start-2 row-start-1 hidden transition duration-200 xs:inline-flex max-xl:hero-in-view:invisible max-xl:hero-in-view:opacity-0 xl:col-start-3",
            )}
          >
            <a href={NAV.cta.href}>{NAV.cta.label}</a>
          </Button>
          <MobileNav
            brand={<Brand />}
            globe={<MenuGlobe />}
            links={NAV.links}
            resume={NAV.resume}
            cta={NAV.cta}
            openLabel={NAV.menuOpenLabel}
            closeLabel={NAV.menuCloseLabel}
            title={NAV.menuTitle}
            className="col-start-3 row-start-1 -mr-3 ml-1 md:hidden"
          />
        </div>
      </Container>
    </header>
  );
}
