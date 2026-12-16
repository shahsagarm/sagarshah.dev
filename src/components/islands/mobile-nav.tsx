"use client";

import { Menu, X } from "lucide-react";
import { type ReactNode, useRef } from "react";

import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { VisuallyHidden } from "@/components/primitives/visually-hidden";
import type { LinkItem } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type MobileNavProps = {
  // The header's own name and photo, rendered on the server and passed in, so
  // the copy in the menu can never differ from the one it covers.
  brand: ReactNode;
  links: readonly LinkItem[];
  resume: LinkItem;
  cta: LinkItem;
  openLabel: string;
  closeLabel: string;
  title: string;
  className?: string;
};

export function MobileNav({
  brand,
  links,
  resume,
  cta,
  openLabel,
  closeLabel,
  title,
  className,
}: MobileNavProps) {
  // No React open/closed state: the dialog's own `open` attribute is the
  // source of truth, and body:has(dialog[open]) reads it for the scroll lock.
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={openLabel}
        onClick={() => dialogRef.current?.showModal()}
        className={cn(
          tokens.overrides["button-icon-touch"],
          tokens.overrides["focus-ring"],
          className,
        )}
      >
        <Icon icon={Menu} size="md" />
      </button>

      {/* showModal() supplies the focus trap, Escape, top-layer paint, inert
          background and focus restore — nothing to hand-write. `transition`
          covers `display` and `overlay`, and transition-discrete lets those two
          animate; without both the menu disappears at once instead of fading.
          It only fades and never moves, so the name and photo at the top stay
          exactly where the header under it has them. */}
      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-nav-title"
        // One handler closes the menu for every link in it, including the one
        // inside `brand`. Safe to close here: it runs before the browser follows
        // the link, and closing does not remove the target.
        onClick={(event) => {
          if ((event.target as Element).closest("a"))
            dialogRef.current?.close();
        }}
        className={cn(
          // The max-* pair matters: the browser's built-in dialog styles cap
          // both sizes a little short of the screen.
          "fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none p-0",
          "opacity-0 transition transition-discrete duration-200 ease-out",
          "open:opacity-100 starting:open:opacity-0",
          // The menu covers the whole screen. Without this the browser's own
          // backdrop would darken the page for the length of the fade.
          "backdrop:hidden",
          tokens.overrides["band-canvas"],
        )}
      >
        <VisuallyHidden as="h2" id="mobile-nav-title">
          {title}
        </VisuallyHidden>

        <div className="flex h-full flex-col">
          {/* Container and h-16, as in the header, keep the brand in place. */}
          <Container
            className={cn(
              "flex h-16 shrink-0 items-center justify-between",
              tokens.overrides["hairline-bottom"],
            )}
          >
            {brand}

            {/* method="dialog" closes the containing dialog natively. */}
            <form method="dialog" className="-mr-3">
              <button
                type="submit"
                aria-label={closeLabel}
                className={cn(
                  tokens.overrides["button-icon-touch"],
                  tokens.overrides["focus-ring"],
                )}
              >
                <Icon icon={X} size="md" />
              </button>
            </form>
          </Container>

          {/* Links and buttons scroll together, so on a short screen the links
              come first and are never squeezed. overscroll-contain is the iOS
              fallback if page scroll leaks past body:has(dialog[open]). */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            {/* justify-end: everything to tap sits near the thumb. */}
            <Container className="flex min-h-full flex-col justify-end gap-6 py-6">
              {/* Its own <nav> and role="list": the page behind is inert while
                  the menu is open, and Safari/VoiceOver drops list semantics
                  from a styled <ul> without the role. */}
              <nav>
                <ul role="list">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={cn(
                          tokens.typographyResponsive["title-lg"],
                          tokens.overrides["text-muted"],
                          tokens.overrides["focus-ring-inline"],
                          "flex min-h-14 items-center",
                        )}
                      >
                        {/* Same .nav-label hook as the desktop nav: globals.css
                          highlights the label of the section in view. That
                          reaches into the dialog because it is still a child of
                          <body> even while painting in the top layer, and the
                          scroll lock freezes the highlight on the right
                          section. */}
                        <span className="nav-label">{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-3">
                <a
                  href={resume.href}
                  download
                  className={cn(
                    tokens.components["button-secondary"],
                    tokens.overrides["focus-ring"],
                    "inline-flex items-center justify-center",
                  )}
                >
                  {resume.label}
                </a>
                <a
                  href={cta.href}
                  className={cn(
                    tokens.components["button-primary"],
                    tokens.overrides["focus-ring"],
                    "inline-flex items-center justify-center",
                  )}
                >
                  {cta.label}
                </a>
              </div>
            </Container>
          </div>
        </div>
      </dialog>
    </>
  );
}
