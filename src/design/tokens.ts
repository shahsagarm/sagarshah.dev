/**
 * The `typography` and `components` key names must stay exactly in sync with
 * DESIGN.md's front matter — scripts/check-tokens.mjs compares the two lists
 * and fails the build on any added, missing or renamed key. Values may differ.
 *
 * To restyle the site: paste new values here, update the three font lines in
 * globals.css, run `npm run verify`.
 */

export const typography = {
  "display-xl": "font-display text-6xl font-bold leading-none tracking-tight",
  "display-lg": "font-display text-5xl font-bold leading-none tracking-tight",
  "display-md": "font-display text-4xl font-bold leading-tight tracking-tight",
  "display-sm": "font-display text-3xl font-bold leading-tight tracking-normal",
  "title-lg": "text-2xl font-semibold leading-tight tracking-tight",
  "title-md": "text-lg font-semibold leading-snug",
  "title-sm": "text-base font-semibold leading-snug",
  "body-md": "text-base font-normal leading-normal",
  "body-sm": "text-sm font-normal leading-normal",
  caption: "text-xs font-medium leading-snug",
  code: "font-mono text-sm font-normal leading-normal",
  button: "text-sm font-semibold leading-none",
  "nav-link": "text-sm font-medium leading-snug",
} as const;

/** The set components actually use. Same keys as `typography`, but the four
 *  display sizes already include their mobile-to-desktop steps, so components
 *  never write breakpoint prefixes like `md:text-5xl` themselves. */
export const typographyResponsive = {
  // sm:text-4xl because the hero takes its tablet layout from 640px wide. At
  // 30px the headline there was narrower than its own 18px subhead.
  "display-xl":
    "font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-none tracking-tight",
  "display-lg":
    "font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-none tracking-tight",
  "display-md":
    "font-display text-2xl md:text-4xl font-bold leading-tight tracking-tight",
  "display-sm":
    "font-display text-2xl md:text-3xl font-bold leading-tight tracking-normal",
  "title-lg": "text-2xl font-semibold leading-tight tracking-tight",
  "title-md": "text-lg font-semibold leading-snug",
  "title-sm": "text-base font-semibold leading-snug",
  "body-md": "text-base font-normal leading-normal",
  "body-sm": "text-sm font-normal leading-normal",
  caption: "text-xs font-medium leading-snug",
  code: "font-mono text-sm font-normal leading-normal",
  button: "text-sm font-semibold leading-none",
  "nav-link": "text-sm font-medium leading-snug",
} as const;

/** The component tokens the site renders, mirrored key-for-key in DESIGN.md's
 *  front matter. Interactive states are not separate entries — they are the
 *  prefixed delta keys in `overrides` (hover/press/disabled). */
export const components = {
  "button-primary":
    "bg-neutral-900 text-white text-sm font-semibold leading-none px-5 py-3 h-11 rounded-lg",
  "button-secondary":
    "bg-white text-neutral-900 border border-gray-200 text-sm font-semibold leading-none px-5 py-3 h-11 rounded-lg",
  "button-icon-circular":
    "bg-white text-neutral-900 border border-gray-200 size-9 rounded-full",
  "button-text-link":
    "bg-transparent text-neutral-900 text-sm font-semibold leading-none",
  "text-link":
    "bg-transparent text-neutral-900 text-base font-normal leading-normal",
  "top-nav": "bg-white text-neutral-900 text-sm font-medium leading-snug h-16",
  "feature-card": "bg-neutral-100 text-neutral-900 rounded-xl p-8",
  "feature-icon-card":
    "bg-white text-neutral-900 border border-gray-200 rounded-xl p-6",
  "category-tab":
    "bg-transparent text-gray-500 text-sm font-medium leading-snug px-3.5 py-2 rounded-lg",
  "avatar-circle": "bg-neutral-100 text-neutral-900 size-9 rounded-full",
  "badge-pill":
    "bg-neutral-100 text-neutral-900 text-xs font-medium leading-snug px-3 py-1 rounded-full",
  footer:
    "bg-neutral-950 text-zinc-400 text-sm font-normal leading-normal py-16",
} as const;

/** Keys beyond the machine-checked front-matter maps. DESIGN.md's appendix
 *  indexes them by purpose, but this file is the source of truth for the
 *  class strings — check-tokens does not diff this map. */
export const overrides = {
  wordmark:
    "font-display text-lg font-semibold tracking-tight text-neutral-900",
  "wordmark-dark":
    "font-display text-2xl font-semibold tracking-tight text-white",
  // gray-500 on white measures 4.84:1 — it only just passes the WCAG AA
  // contrast minimum (4.5:1). For text smaller than 14px use gray-700 (10.3:1).
  "caption-muted": "text-xs font-medium leading-snug text-gray-700",
  // Stands in for a client logo that has no file. White like the logos next
  // to it: the band it sits on is black, where gray-500 is 4.1:1 and fails.
  "trust-wordmark":
    "font-display text-lg font-semibold tracking-tight text-white",
  // No other token is 18px + normal weight (title-md is 18px but bold). Body
  // tone, like every other subhead: it is the sentence that says what I do.
  "hero-subhead": "text-lg font-normal leading-normal text-gray-700",
  // WHITE BACKGROUNDS ONLY: gray-500 is 4.83:1 on white (passes AA) but 4.43:1
  // on neutral-100 (fails). On grey cards use the default gray-700 instead.
  "card-meta": "text-sm font-normal leading-normal text-gray-500",
  // The testimonials' quotes: a step above body text, and ink instead of
  // gray-700, because the words are what that band is for. 20px from xl is the
  // one size off DESIGN.md's ladder: 24px in a column a third of the page wide
  // would leave about 30 characters to a line.
  "testimonial-quote":
    "text-lg font-normal leading-normal text-neutral-900 xl:text-xl",
  // DESIGN.md names text colours as roles. These five carry those roles so the
  // Text component never hard-codes a colour.
  "text-ink": "text-neutral-900",
  "text-body": "text-gray-700",
  // Banned below 14px text (same 4.84:1 measurement as caption-muted). The
  // Text component's props make that combination a compile error.
  "text-muted": "text-gray-500",
  "text-on-dark": "text-white",
  "text-on-dark-soft": "text-zinc-400",
  "band-canvas": "bg-white",
  "band-soft": "bg-gray-50",
  "band-dark": "bg-neutral-950",
  "band-padding": "py-24",
  "band-padding-compact": "py-12",
  container: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
  "focus-ring":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900",
  "focus-ring-dark":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  // Has a radius because a focus outline on a square inline element draws a
  // hard rectangle. A caller can pass its own radius; twMerge keeps the last.
  "focus-ring-inline":
    "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900",
  // The control radius as its own key, because section files are banned from
  // writing rounded classes directly.
  "control-radius": "rounded-lg",
  // Press is neutral-700, one step past hover's neutral-800 — a press that
  // matches hover would be invisible while the pointer is on the button.
  "button-primary-press": "active:bg-neutral-700",
  // Hovers change colour only — no movement, no shadow. globals.css switches
  // the transition off for people who prefer reduced motion.
  "button-primary-hover": "transition-colors hover:bg-neutral-800",
  "button-secondary-hover":
    "transition-colors hover:bg-gray-50 hover:border-gray-300",
  "link-hover": "transition-colors hover:text-neutral-600",
  "category-tab-hover": "transition-colors hover:text-neutral-900",
  "footer-link-hover": "transition-colors hover:text-zinc-100",
  "wordmark-hover": "transition-opacity hover:opacity-75",
  // pointer-events-none only stops the cursor changing over the padding; a
  // disabled <button> already ignores clicks.
  "button-disabled":
    "disabled:bg-gray-200 disabled:text-gray-500 disabled:pointer-events-none",
  // DESIGN.md's circular icon button is 36px — under the house 44px
  // touch-target rule (WCAG 2.5.5). Anything tappable uses this 44px version.
  "button-icon-touch":
    "inline-flex items-center justify-center size-11 rounded-full text-neutral-900",
  "browser-frame": "rounded-lg border border-gray-200 overflow-hidden",
  "browser-frame-bar": "h-9 bg-gray-50 border-b border-gray-200 px-3",
  "browser-frame-dot": "size-2.5 rounded-full bg-gray-300",
  "browser-frame-url":
    "h-5 rounded-md bg-white border border-gray-200 font-mono text-xs text-gray-700",
  // The header's button on top of button-primary. While the hero still shows
  // its own dark button this one is only outlined, so the first screen has one
  // dark button, not two with the same target. hero-in-view is defined in
  // globals.css. The border is always there, transparent when dark, so the
  // button keeps its width when it changes.
  "header-cta":
    "border border-transparent hero-in-view:bg-white hero-in-view:text-neutral-900 hero-in-view:border-gray-200 hero-in-view:hover:bg-gray-50 hero-in-view:hover:border-gray-300 hero-in-view:active:bg-gray-100",
  // The line under the nav label of the section in view. The grey part is the
  // whole section, the ink part is how far through it the page is. Without the
  // grey, a half-filled line looks like an underline in the wrong place.
  "nav-track": "bg-gray-300",
  "nav-fill": "bg-neutral-900",
  "hairline-top": "border-t border-gray-200",
  "hairline-bottom": "border-b border-gray-200",
  // 10% white, never solid grey: a grey line on near-black looks like a gap
  // between two panels instead of a divider.
  "footer-divider": "border-t border-white/10",
  "footer-heading": "text-sm font-semibold leading-snug text-white",
  "footer-link": "text-sm font-normal leading-normal text-zinc-400",
  // <main> takes focus from the skip link (tabIndex -1) but is not a control,
  // so it draws no ring. Without this the browser's blue outline frames the
  // whole page — the only blue anywhere on it.
  "skip-target": "focus:outline-none",
  "skip-link":
    "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-lg focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white",
  // Text colour picked by measurement, not taste: dark ink beats white on
  // orange-400 (7.54:1 vs 2.38), pink-500 (5.00 vs 3.58) and emerald-400
  // (9.25 vs 1.94). On violet-500 neither passes AA, so the background itself
  // steps to violet-600, where white reads 5.89:1.
  "avatar-tone-orange": "bg-orange-400 text-neutral-900",
  "avatar-tone-pink": "bg-pink-500 text-neutral-900",
  "avatar-tone-violet": "bg-violet-600 text-white",
  "avatar-tone-emerald": "bg-emerald-400 text-neutral-900",
  "availability-dot": "size-2 rounded-full bg-emerald-500",
  "availability-dot-muted": "size-2 rounded-full bg-gray-400",
  // The same green on the header photo. One step bigger than availability-dot
  // and ringed in white, or it disappears into the picture behind it.
  "presence-dot": "size-2.5 rounded-full bg-emerald-500 ring-2 ring-white",
  // The clip and the radius must travel together: without overflow-hidden the
  // image's square corners sit on top of the rounded frame.
  "photo-frame": "overflow-hidden rounded-2xl",
  // Brand logos come in wildly different shapes, so one shared height would
  // make some read much bigger than others. These four heights were measured
  // together against the 40px slot — change one, re-check all four.
  "tech-logo": "h-8 w-auto",
  "tech-logo-wide": "h-6 w-auto",
  "tech-logo-narrow": "h-10 w-auto",
  "tech-logo-slot": "flex size-10 shrink-0 items-center justify-center",
  // Trust-bar logos are sized per logo, not by shape — see TrustMarkSize in
  // content/types.ts. 24px is the base; 20px pulls back the two tight crops,
  // 28px lifts the padded one. Change one, re-measure all three.
  "client-logo": "h-6 w-auto object-contain",
  "client-logo-sm": "h-5 w-auto object-contain",
  "client-logo-lg": "h-7 w-auto object-contain",
  // Turns the logo files white for the black band they sit on. The files are
  // drawn in one grey (106,114,130). brightness and contrast stretch that grey
  // down to black while white stays white, grayscale drops the blue tint, and
  // invert swaps the two ends: the grey comes out white, and any white or
  // light grey part inside a logo comes out black. Measured on the band: the
  // grey lands at 252 of 255, which is 19.3:1 against neutral-950.
  // brightness-0 invert would be shorter, but it paints those inner white
  // parts white as well, so a two-tone icon would become one solid shape.
  // Tailwind applies the four in this order whatever order they are written.
  "client-logo-on-dark": "brightness-70 contrast-265 grayscale invert",
  // White at rest, dimmed on hover, the same step as wordmark-hover. Opacity
  // and not a second filter: the filter above already ends at white.
  "client-logo-hover": "transition-opacity hover:opacity-75",
  // These are wide wordmarks, so height alone is not enough — greenapex would
  // render 142px wide next to a 91px dotnpixel. object-left keeps each one
  // flush with the card edge.
  "company-logo": "h-10 w-32 object-contain object-left",
  // tabular-nums gives every digit the same width, so the three date columns
  // line up. gray-700 because tenure is real information, not fine print.
  "date-range": "text-sm font-normal leading-normal tabular-nums text-gray-700",
  // The length at the end of that line of dates. Ink and semibold, because it
  // is the one figure the career line above it draws.
  "date-length": "font-semibold text-neutral-900",
  // A role's place in the whole career, to scale: the grey line is the career,
  // the ink part is this role. The same pair as the header's nav-track and
  // nav-fill. Measured on the white card: gray-300 is 1.47:1, so the grey is
  // decoration and only has to be there; neutral-900 is 17.93:1, and 12.18:1
  // against the grey. Never the only place a date is given: the dates and the
  // length are written out right under the line.
  "career-track": "rounded-full bg-gray-300",
  "career-fill": "rounded-full bg-neutral-900",
  // Underlined on purpose: a link told apart from body text by colour alone
  // fails WCAG 1.4.1 — some people cannot see the colour difference.
  // wrap-anywhere: with a bigger default font in the browser, an email address
  // on a 320px phone is wider than the screen and pushed the page sideways.
  // Now it breaks instead. Nothing changes while it fits.
  "contact-link":
    "bg-transparent text-neutral-900 text-base font-normal leading-normal underline underline-offset-4 wrap-anywhere",
  // Carries no text colour on purpose — it inherits the footer's zinc-400.
  "availability-pill-dark":
    "inline-flex items-center gap-2 rounded-full bg-neutral-900 px-3 py-1",
  // The site's second dark surface (after the footer). Measured on
  // neutral-950: zinc-400 is 7.5:1, white 19.8:1, emerald-400 11.4:1
  // (emerald-500 is only 8.0:1 — that is why the accent steps to 400 here).
  // gray-500 measures 4.1:1 and FAILS — never use text-muted or card-meta
  // tones inside the terminal. No border: on near-black it reads as a seam.
  "terminal-frame": "bg-neutral-950 rounded-2xl shadow-md",
  // The same sides as terminal-body (px-4 sm:px-6), so the dots line up with
  // the text below at every width. 10% white line for the same reason as
  // footer-divider.
  "terminal-bar": "h-9 border-b border-white/10 px-4 sm:px-6",
  // Monochrome on purpose, not red/yellow/green traffic lights — emerald is
  // the page's only accent and decoration must not compete with it.
  "terminal-dot": "size-2.5 rounded-full bg-white/15",
  "terminal-title": "font-mono text-xs font-medium leading-snug text-zinc-400",
  // The typing animation cuts a line off rather than wrap it, and at 360px wide
  // the longest line lost its last letter. So the sides are 16px below 640px
  // and the text is 12px below 352px (xs): every line fits from 320px up.
  // wrap-anywhere only matters when the lines do wrap (reduced motion) and the
  // browser's default font is bigger than usual.
  "terminal-body":
    "px-4 py-6 sm:px-6 font-mono text-xs xs:text-sm font-normal leading-normal text-zinc-400 wrap-anywhere",
  "terminal-line-command": "text-white",
  "terminal-line-status": "text-emerald-400",
  "terminal-glyph": "text-emerald-400",
  "terminal-cursor": "select-none text-white",
  // Services rows: what a client hands over is a dashed sheet drawn straight
  // on the band, what they get back is a white card. Never swap the two.
  // The grey parts are decoration — gray-400 measures only 2.49:1 on gray-50 —
  // so every sheet needs the text label above it to say what it is.
  "rough-sheet": "border border-dashed border-gray-400 rounded-xl p-6",
  "rough-divider": "border-t border-dashed border-gray-400",
  "wireframe-line": "bg-gray-300 rounded-sm",
  "wireframe-box": "border border-gray-400 rounded-lg",
  "wireframe-photo": "size-14 text-gray-400",
  connector: "bg-gray-300",
  // Both measured with neutral-900 text: 14.48:1 on gray-200, 16.44:1 on
  // neutral-100.
  "source-mark": "bg-gray-200 text-neutral-900 rounded-sm",
  "chat-bubble":
    "bg-neutral-100 text-neutral-900 text-base font-normal leading-normal rounded-xl px-4 py-2",
} as const;

/** Only the six responsive collapses DESIGN.md itself names. Every other grid,
 *  flex and gap class is written directly in section files, on purpose. */
export const layout = {
  "hero-grid": "grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16",
  "hero-col-content": "lg:col-span-7",
  "hero-col-mockup": "lg:col-span-5",
  "feature-grid-3": "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
  "feature-grid-2": "grid grid-cols-1 gap-6 md:grid-cols-2",
  "footer-grid": "grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-4",
} as const;
