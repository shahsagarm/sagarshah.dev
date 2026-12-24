import { MobileNav } from "@/components/islands/mobile-nav";
import { Avatar } from "@/components/primitives/avatar";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Globe } from "@/components/primitives/globe";
import { Link } from "@/components/primitives/link";
import { HERO } from "@/content/hero";
import { NAV } from "@/content/nav";
import { SITE } from "@/content/site";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Rendered twice: in the header, and in the phone menu that covers it, so the
// two line up exactly. The photo is hidden until the hero's own photo scrolls
// behind the header; globals.css then brings it in (brand-photo) and moves the
// name aside (brand-name). Those rules count on this photo being the hero
// photo's size, sitting at top-3.5, and pr-12 keeping its space.
function Brand() {
  return (
    // overflow-y-clip hides the photo while it is still below the header. Not
    // overflow-hidden, which would also cut the focus ring off at the sides.
    <div className="relative flex h-full min-w-0 items-center overflow-y-clip">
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

// Fills the empty upper part of the phone menu. The dialog carries globe-frame
// like the hero, so this globe stands where the hero's does: on opening the menu
// at the top of the page, only the words seem to change. z-10 keeps the label
// clear of the menu's ground, which fades in over it on a short phone.
function MenuGlobe() {
  return (
    <>
      <Globe className="short:hidden" />
      <p
        className={cn(
          tokens.overrides["globe-pin"],
          "globe-menu-label absolute right-5 z-10 flex sm:right-8 short:hidden",
        )}
      >
        {HERO.location}
      </p>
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
          className="ml-auto hidden h-full md:block"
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
                      the anchor's hover ink. dot-shield: at the top of the page
                      the globe's dots run behind the header, and a dot beside a
                      label read as an apostrophe. */}
                  <span
                    className={cn("nav-label", tokens.overrides["dot-shield"])}
                  >
                    {link.label}
                  </span>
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

        <div className="flex items-center justify-end md:ml-3 lg:ml-0">
          {/* Raw <a download>, not Link: the resume must download, not
              navigate, and Link has no download prop. It wears the nav links'
              classes, so it reads as the last of them. control-radius comes
              last: focus-ring-inline brings a small radius of its own. */}
          <a
            href={NAV.resume.href}
            download
            className={cn(
              tokens.components["category-tab"],
              tokens.overrides["category-tab-hover"],
              tokens.overrides["focus-ring-inline"],
              tokens.overrides["control-radius"],
              "mr-4 hidden h-11 items-center px-2 lg:flex xl:px-3.5",
            )}
          >
            <span className={tokens.overrides["dot-shield"]}>
              {NAV.resume.label}
            </span>
          </a>
          {/* On phones it waits until the hero's own button is gone. invisible,
              not only opacity-0, so it cannot be reached by keyboard meanwhile. */}
          <Button
            variant="primary"
            asChild
            className={cn(
              tokens.overrides["header-cta"],
              "hidden transition duration-200 xs:inline-flex max-md:hero-in-view:invisible max-md:hero-in-view:opacity-0",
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
            className="-mr-3 ml-1 md:hidden"
          />
        </div>
      </Container>
    </header>
  );
}
