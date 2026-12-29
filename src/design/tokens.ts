/**
 * The `typography` and `components` key names must stay exactly in sync with
 * DESIGN.md's front matter — scripts/check-tokens.mjs compares the two lists
 * and fails the build on any added, missing or renamed key. Values may differ.
 *
 * To restyle the site: paste new values here, change the typefaces in
 * src/app/fonts.ts, run `npm run verify`.
 */

// text-hero and tracking-display are custom values from @theme in globals.css.
// src/lib/cn.ts names them for tailwind-merge, which would otherwise read
// text-hero as a text colour and drop it next to one.
export const typography = {
  "display-xl":
    "font-display text-hero font-semibold leading-none tracking-display",
  "display-lg":
    "font-display text-5xl font-semibold leading-tight tracking-tight",
  "display-md":
    "font-display text-2xl font-semibold leading-tight tracking-tight",
  "display-sm":
    "font-display text-xl font-semibold leading-tight tracking-tight",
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
  // Every step keeps "I build web products" on one line inside the page's side
  // padding: 30px below 352px wide (xs), where 36px is 10px too wide.
  "display-xl":
    "font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-hero font-semibold leading-none tracking-display",
  "display-lg":
    "font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight",
  "display-md":
    "font-display text-xl md:text-2xl font-semibold leading-tight tracking-tight",
  "display-sm":
    "font-display text-lg md:text-xl font-semibold leading-tight tracking-tight",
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
    "bg-ink text-white text-sm font-semibold leading-none px-5 py-3 h-11 rounded-full",
  "button-secondary":
    "bg-white text-ink border border-gray-200 text-sm font-semibold leading-none px-5 py-3 h-11 rounded-full",
  "button-icon-circular": "bg-transparent text-ink size-9 rounded-full",
  "button-text-link":
    "bg-transparent text-ink text-sm font-semibold leading-none",
  "text-link":
    "bg-transparent text-ink text-base font-normal leading-normal",
  "top-nav": "bg-gray-100 text-ink text-sm font-medium leading-snug h-16",
  "feature-card": "bg-neutral-100 text-ink rounded-2xl p-8",
  "feature-icon-card":
    "bg-white text-ink border border-gray-200 rounded-2xl p-6 shadow-xs",
  "category-tab":
    "bg-transparent text-gray-600 text-sm font-medium leading-snug px-3.5 py-2 rounded-full",
  "avatar-circle": "bg-gray-100 text-ink size-9 rounded-full",
  // Measured on this ink: gray-400 is 6.89:1 and white 17.92:1; gray-500 is
  // 3.7:1 and fails. The selection colours are swapped, because the page's own
  // is ink and would not show here.
  footer:
    "bg-ink text-gray-400 text-sm font-normal leading-normal pt-12 pb-10 md:pt-16 selection:bg-white selection:text-ink",
} as const;

/** Keys beyond the machine-checked front-matter maps. They stand only here:
 *  check-tokens does not diff this map. */
export const overrides = {
  wordmark:
    "font-display text-xl font-semibold tracking-tight text-ink",
  "wordmark-dark":
    "font-display text-2xl font-semibold tracking-tight text-white",
  // gray-500 on white measures 4.84:1 — it only just passes the WCAG AA
  // contrast minimum (4.5:1). For text smaller than 14px use gray-700 (10.3:1).
  "caption-muted": "text-xs font-medium leading-snug text-gray-700",
  // The greeting is the first line of the <h1>, so it has to undo every part of
  // display-xl it sits inside: face, size, weight and tracking.
  "hero-greeting":
    "font-sans text-xl md:text-2xl font-medium leading-snug tracking-normal text-ink",
  // No other token is 18px + normal weight (title-md is 18px but bold). Body
  // tone, like every other subhead: it is the sentence that says what I do.
  "hero-subhead": "text-lg md:text-xl font-normal leading-normal text-gray-600",
  // About opens and closes in this: its first paragraph and its last line. In
  // ink (17.92:1 on white), because it is the statement.
  "about-lead":
    "text-lg md:text-xl lg:text-2xl font-normal leading-normal text-ink",
  // About is the longest read on the page, so from lg its text is a step bigger
  // and looser than body-md. The size has a key of its own because the links
  // inside need it too: Link sets body size on itself.
  "about-text": "font-normal leading-normal lg:leading-relaxed text-gray-600",
  "about-text-size": "text-base lg:text-lg",
  // The opening sentence of a product, of an About paragraph and of its quick
  // bits. Read alone, these tell the whole story; the grey text after them is
  // the detail.
  "first-sentence": "font-medium text-ink",
  "tool-line": "text-sm font-medium leading-normal text-gray-600",
  "hero-rule": "h-0.5 w-16 rounded-full bg-gray-300",
  "hero-divider": "h-4 w-px bg-gray-300",
  // Lifted at rest. On phones it is a two-row card, so the corner is 32px there
  // and a full pill from sm.
  "reach-pill":
    "rounded-4xl sm:rounded-full border border-gray-200 bg-white shadow-float",
  // wrap-anywhere: with a bigger default font in the browser the address is
  // wider than a 320px phone; it then breaks instead of pushing the page wide.
  "reach-email":
    "font-mono text-sm font-normal leading-snug text-ink wrap-anywhere",
  // Contact's email and phone: the look of the light controls. They lie flat, so
  // no shadow-float.
  "contact-pill": "rounded-full border border-gray-200 bg-white",
  // The globe is decoration: a ball that is white at its top and melts into the
  // grey of the band it stands in. The pin is ink, never green: green on this
  // page says "available", and nothing else.
  "globe-ball":
    "rounded-full border border-gray-300 bg-linear-to-b from-white to-gray-100 to-40%",
  "globe-pin": "fill-ink stroke-white stroke-2",
  "globe-pin-eye": "fill-white",
  // 12px, so gray-600 and not the muted grey: at least 6.87:1 anywhere on the
  // globe's white to grey.
  "globe-place":
    "font-mono text-xs font-normal leading-snug whitespace-nowrap text-gray-600",
  // The testimonials' quotes: a step above body text, and ink instead of the
  // body grey, because the words are what that band is for. From lg the lead
  // quote has the whole page column, so it is set larger, or its lines would
  // run too long to read.
  "testimonial-quote": "text-lg font-normal leading-normal text-ink",
  "testimonial-lead":
    "text-lg lg:text-2xl font-normal leading-normal text-ink",
  // DESIGN.md names text colours as roles. These five carry those roles so the
  // Text component never hard-codes a colour.
  // ink is a custom colour from @theme in globals.css. Measured on the grey
  // bands (gray-100): ink is 16.28:1 and gray-600 6.87:1. On white: 17.92:1 and
  // 7.56:1.
  "text-ink": "text-ink",
  "text-body": "text-gray-600",
  // WHITE BACKGROUNDS ONLY: 4.84:1 there, but 4.39:1 on the grey bands, under
  // the 4.5:1 minimum. Also banned below 14px text; the Text component's props
  // make that combination a compile error.
  "text-muted": "text-gray-500",
  "text-on-dark": "text-white",
  "text-on-dark-soft": "text-gray-400",
  // The page's bands take turns, grey and white: that is how a reader sees
  // where a section ends. Only the white ones carry lines, so every edge has
  // exactly one.
  "band-canvas": "bg-gray-100",
  "band-white": "border-y border-gray-200 bg-white",
  "band-dark": "bg-ink",
  "band-padding": "py-20 md:py-28 lg:py-32",
  "band-padding-compact": "py-12",
  container: "mx-auto w-full max-w-6xl px-5 sm:px-8 xl:px-5",
  "focus-ring":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  "focus-ring-dark":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  // Has a radius because a focus outline on a square inline element draws a
  // hard rectangle. A caller can pass its own radius; twMerge keeps the last.
  "focus-ring-inline":
    "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  // On top of focus-ring-inline, for a link inside a sentence. At offset 2 the
  // outline reaches 4px out, and a word space is about 4px wide, so it touched
  // the word before the link. An FAQ row, a phone menu row and the links in
  // Contact's pills wear it too: at offset 2 a row's hairline would show inside
  // the outline, and a pill's outline would leave the pill.
  "focus-ring-prose": "focus-visible:outline-offset-0",
  // The control radius as its own key, because section files are banned from
  // writing rounded classes directly.
  "control-radius": "rounded-full",
  // Press is gray-700, one step past hover's gray-800 — a press that
  // matches hover would be invisible while the pointer is on the button.
  "button-primary-press": "active:bg-gray-700",
  // Hovers change colour. The dark button also lifts 1px, and only for people
  // who have not asked for reduced motion; globals.css switches the transition
  // off for those who have.
  "button-primary-hover":
    "transition hover:bg-gray-800 motion-safe:hover:-translate-y-px",
  "button-secondary-hover":
    "transition-colors hover:bg-gray-100 hover:border-gray-300",
  "link-hover": "transition-colors hover:text-gray-600",
  "category-tab-hover": "transition-colors hover:text-ink",
  "footer-link-hover": "transition-colors hover:text-white",
  "wordmark-hover": "transition-opacity hover:opacity-75",
  // pointer-events-none only stops the cursor changing over the padding; a
  // disabled <button> already ignores clicks.
  "button-disabled":
    "disabled:bg-gray-200 disabled:text-gray-500 disabled:pointer-events-none",
  // DESIGN.md's circular icon button is 36px — under the house 44px
  // touch-target rule (WCAG 2.5.5). Anything tappable uses this 44px version.
  "button-icon-touch":
    "inline-flex items-center justify-center size-11 rounded-full text-ink",
  // The slim line on top of a product's window: a green dot and the live
  // address.
  "address-strip": "h-10 border-b border-gray-200 px-4",
  // 12px, so gray-700 and not the body grey (10.3:1 on white). Ink while the
  // product is pointed at or holds keyboard focus.
  "address-text":
    "font-mono text-xs font-normal text-gray-700 transition-colors group-hover:text-ink group-has-focus-visible:text-ink",
  // The product's name and what it is, on its stage in Work.
  "work-title":
    "font-display text-2xl xl:text-3xl font-semibold leading-tight tracking-tight",
  "work-role": "text-base xl:text-lg font-normal leading-normal text-gray-600",
  "work-ground": "rounded-2xl bg-gray-100",
  // Only for a window that lies on another one or on the globe. The others lie
  // flat, like the windows in Services.
  "work-window-front": "shadow-float",
  // A window that is a link answers the pointer and the keyboard the same way:
  // it lifts 4px. has-focus-visible and not focus-within: a mouse click focuses
  // the link too, and the window would still be lifted when the visitor came
  // back from the new tab. Only for people who have not asked for reduced
  // motion.
  "work-window-hover":
    "transition duration-300 ease-out-expo motion-safe:group-hover:-translate-y-1 motion-safe:group-has-focus-visible:-translate-y-1",
  // A finger on the customer's phone in Fiskil's scene.
  "work-tap": "rounded-full border-2 border-white bg-white/30",
  // A city on Wingie's globe. A white pill, because no dot may lie under a word.
  "work-city":
    "rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium leading-none whitespace-nowrap text-ink",
  // Behind a screenshot until its file arrives.
  "shot-tint": "bg-gray-100",
  // The header's button on top of button-primary. While the hero still shows
  // its own dark button this one is only outlined, and up to xl not there at all
  // (site-header.tsx), so the first screen has one dark button, not two with the
  // same target. hero-in-view is defined in globals.css. The border is always
  // there, transparent when dark, so the button keeps its width when it changes.
  "header-cta":
    "border border-transparent hero-in-view:bg-white hero-in-view:text-ink hero-in-view:border-gray-200 hero-in-view:hover:bg-gray-200 hero-in-view:hover:border-gray-300 hero-in-view:active:bg-gray-300",
  // The line under the nav label of the section in view. The grey part is the
  // whole section, the ink part is how far through it the page is. Without the
  // grey, a half-filled line looks like an underline in the wrong place.
  "nav-track": "bg-gray-300",
  "nav-fill": "bg-ink",
  "hairline-top": "border-t border-gray-200",
  "hairline-bottom": "border-b border-gray-200",
  // 10% white, never solid grey: a grey line on near-black looks like a gap
  // between two panels instead of a divider.
  "footer-divider": "border-t border-white/10",
  "footer-heading": "text-sm font-semibold leading-snug text-white",
  "footer-link": "text-sm font-normal leading-normal text-gray-400",
  // Bold, unlike all other display type: thicker letters hold more of the dots
  // that the signature rule in globals.css paints them with.
  "footer-signature": "font-display font-bold leading-none tracking-display",
  // <main> takes focus from the skip link (tabIndex -1) but is not a control,
  // so it draws no ring. Without this the browser's blue outline frames the
  // whole page — the only blue anywhere on it.
  "skip-target": "focus:outline-none",
  "skip-link":
    "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white",
  // A still halo, not a pulse: a pulse that never stops breaks WCAG 2.2.2. Also
  // the dot before a product's address: green means live right now, wherever it
  // appears.
  "availability-dot":
    "size-2 rounded-full bg-emerald-500 ring-3 ring-emerald-500/20",
  "availability-dot-muted": "size-2 rounded-full bg-gray-400",
  // The same green on the header photo. One step bigger than availability-dot
  // and ringed in the header's grey, or it disappears into the picture behind
  // it.
  "presence-dot": "size-2.5 rounded-full bg-emerald-500 ring-2 ring-gray-100",
  // About's photos are prints: a white edge around the picture. A white
  // surface with a hairline is how the page shows a real thing.
  "photo-print": "bg-white border border-gray-200 rounded-2xl p-2 shadow-xs",
  // The clip and the radius must travel together: without overflow-hidden the
  // image's square corners sit on top of the rounded frame. 8px is the print's
  // 16px corner less its 8px edge.
  "photo-frame": "overflow-hidden rounded-lg",
  // Brand logos come in wildly different shapes, so one shared height would
  // make some read much bigger than others. These three heights were measured
  // together, and against the 64px square they sit in — change one, re-check
  // all four. Measured there: every logo keeps at least 12px clear of the
  // square's edge.
  "tech-logo": "h-8 w-auto",
  "tech-logo-wide": "h-6 w-auto",
  "tech-logo-narrow": "h-10 w-auto",
  // The square under a tool's logo in Stack: the white surface with a
  // hairline that the page keeps for real things, at the size of an app icon.
  // No colour for the logo on purpose: the marks keep their brand colours.
  // The green of Node.js and MongoDB belongs to real logos; it is not the
  // page's accent.
  "tech-tile":
    "flex size-16 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-xs",
  // These are wide wordmarks, so height alone is not enough — greenapex would
  // render 124px wide next to an 80px dotnpixel. object-left keeps each one
  // flush with the row's left edge. No colour class on purpose: the marks
  // keep their brand colours (Sagar, 23 Dec 2026). Upwork's green and
  // GreenApex's belong to real logos; they are not the page's accent.
  "company-logo": "h-7 w-28 object-contain object-left",
  // Geist Mono, like every address and measurement on the page: in it the
  // three rows of dates line up letter for letter. gray-700 because tenure is
  // real information, not fine print (10.3:1 on white).
  "date-range": "font-mono text-sm font-normal leading-normal text-gray-700",
  // The length at the end of that line of dates. Ink and a step heavier,
  // because it is the one figure the line above it draws. Medium, not
  // semibold: semibold Geist Mono at 14px looked heavy beside the dates.
  "date-length": "font-medium text-ink",
  // A role's place in the whole career, to scale: the row of dots is the
  // career (dot-rule, globals.css), the ink part is this role. career-track
  // goes on each of the line's three parts, never on the line as a whole (see
  // experience-row.tsx). The dots are decoration and only have to be there;
  // ink measures 17.92:1 on white. Never the only place a date is given: the
  // dates and the length are written out right under the line.
  "career-track": "dot-rule",
  "career-fill": "rounded-full bg-ink",
  // The ruler under the last role: a tick where each year begins, and the
  // month at each of its two ends in Geist Mono. 12px, so gray-700 and not
  // the body grey. The ticks are decoration: the dates are written in every
  // row.
  "career-tick": "border-l border-gray-300",
  "career-end": "font-mono text-xs font-normal leading-snug text-gray-700",
  // The arrow at the end of an FAQ row: the light button's look, at 32px. The
  // control is the whole row except an open answer (well over 44px tall), so
  // the circle answers a pointer anywhere on it.
  "faq-toggle":
    "flex size-8 items-center justify-center rounded-full border border-gray-200 bg-white text-ink transition duration-200 group-open:rotate-180 group-hover/question:border-gray-300 group-hover/question:bg-gray-100",
  // Underlined on purpose: a link told apart from body text by colour alone
  // fails WCAG 1.4.1 — some people cannot see the colour difference.
  // wrap-anywhere: with a bigger default font in the browser, an email address
  // on a 320px phone is wider than the screen and pushed the page sideways.
  // Now it breaks instead. Nothing changes while it fits.
  "contact-link":
    "bg-transparent text-ink text-base font-normal leading-normal underline underline-offset-4 wrap-anywhere",
  // Carries no text colour on purpose: it inherits the footer's gray-400,
  // which measures 5.21:1 on this lighter ground.
  "availability-pill-dark":
    "inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1",
  // The reader's situation and the offer share one size; only the colour tells
  // them apart. The offer is the darker one: it is what somebody skims for.
  "service-title":
    "font-display text-2xl lg:text-3xl font-semibold leading-tight tracking-tight",
  "service-summary":
    "text-base md:text-lg font-normal leading-normal text-gray-600",
  // A step darker than hairline-top, which all but disappears on a grey band.
  "service-divider": "border-t border-gray-300",
  // What the claim beside it rests on. Smaller than the summary, and its first
  // sentence is dark (first-sentence), so it reads as the small print that counts.
  "service-proof": "text-sm font-normal leading-normal text-gray-600",
  // On a 320px phone the longest address takes two lines.
  "service-link": "leading-snug wrap-anywhere whitespace-normal",
  "service-closing":
    "font-display text-2xl lg:text-3xl font-semibold leading-tight tracking-tight text-gray-600",
  // An example in Services stands in a white window of its own, so my words
  // beside it and the example can be told apart at a glance.
  stage: "rounded-2xl border border-gray-200 bg-white shadow-xs",
  "stage-label":
    "border-b border-gray-200 text-sm font-normal leading-normal text-gray-600",
  "stage-name": "font-medium text-ink",
  // The live page inside a window: its address on top, then the page itself.
  "page-edge": "border-l border-gray-200",
  "page-strip": "border-b border-gray-200",
  "page-top": "border-t border-gray-200",
  "page-address": "bg-white",
  "page-heading": "text-base font-semibold leading-snug text-ink",
  "page-text": "text-base font-normal leading-normal text-gray-600",
  "launch-step":
    "text-base md:text-xl font-semibold leading-snug tracking-tight text-ink",
  "launch-open": "rounded-full border-2 border-gray-300 bg-white",
  "launch-done": "rounded-full bg-ink",
  // The last step, the one that is not over.
  "launch-now": "ring-4 ring-ink/10",
  "launch-line": "bg-gray-200",
  "launch-line-done": "bg-ink",
  "chat-question":
    "rounded-2xl rounded-br-md bg-gray-100 text-base font-normal leading-normal text-ink",
  "chat-answer":
    "text-xl md:text-2xl font-semibold leading-snug tracking-tight text-ink",
  "chat-detail": "text-base font-normal leading-normal text-gray-600",
  "typing-dot": "rounded-full bg-gray-400",
  // Clears the browser's own yellow; marked in globals.css paints the grey.
  "source-mark": "rounded-sm bg-transparent text-inherit",
  "note-name": "text-sm font-normal leading-normal text-gray-600",
  "note-text": "text-base md:text-lg font-medium leading-snug text-ink",
  "code-block":
    "border-y border-gray-200 bg-gray-50 font-mono text-xs md:text-sm font-normal leading-loose text-gray-600",
  "code-new": "font-medium text-ink",
  "state-strip": "text-sm md:text-base font-medium leading-snug text-ink",
  "tick-open": "rounded-full border-2 border-gray-300",
  "tick-done": "rounded-full bg-ink text-white",
} as const;

/** The one collapse kept as a token, for the /tokens gallery. Every other grid,
 *  flex and gap class is written directly in section files, on purpose. */
export const layout = {
  "feature-grid-3": "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
} as const;
