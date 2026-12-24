---
version: "1.0"
name: sagarshah.dev
target: Tailwind CSS v4
description: The design system of sagarshah.dev — a single-page portfolio in the "Quiet globe" look. A very light cool-grey page, near-black ink and actions, Bricolage Grotesque display type at semi-bold, pill controls, an emerald-only accent, a dotted globe at both ends of the page, and one dark surface (the footer). The redesign is in progress; the Overview says what is left of it. Every value is a stock Tailwind v4 class or a named custom value from globals.css; the executable copy is src/design/tokens.ts, and the typography/components key sets below are machine-checked against it by scripts/check-tokens.mjs.

colors:
  primary: ink
  primary-hover: gray-800
  primary-press: gray-700
  ink: ink
  body: gray-600
  muted: gray-500
  hairline: gray-200
  hairline-strong: gray-300
  canvas: gray-50
  surface-soft: gray-50
  surface-card: white
  surface-dark: ink
  surface-dark-elevated: white/10
  disabled-surface: gray-200
  disabled-text: gray-500
  on-primary: white
  on-dark: white
  on-dark-soft: gray-400
  on-dark-hover: white
  accent: emerald-500
  dot-muted: gray-400

typography:
  display-xl: "font-display text-hero font-semibold leading-none tracking-display"
  display-lg: "font-display text-3xl font-semibold leading-tight tracking-tight"
  display-md: "font-display text-2xl font-semibold leading-tight tracking-tight"
  display-sm: "font-display text-xl font-semibold leading-tight tracking-tight"
  title-lg: "text-2xl font-semibold leading-tight tracking-tight"
  title-md: "text-lg font-semibold leading-snug"
  title-sm: "text-base font-semibold leading-snug"
  body-md: "text-base font-normal leading-normal"
  body-sm: "text-sm font-normal leading-normal"
  caption: "text-xs font-medium leading-snug"
  code: "font-mono text-sm font-normal leading-normal"
  button: "text-sm font-semibold leading-none"
  nav-link: "text-sm font-medium leading-snug"

rounded:
  focus-inline: rounded-sm
  control: rounded-full
  card: rounded-2xl
  frame: rounded-lg
  tile: rounded-xl
  pill: rounded-full
  avatar: rounded-full

spacing:
  band: 24
  band-compact: 12
  card-lg: 8
  card-sm: 6
  gutter: 6

components:
  button-primary: "bg-ink text-white text-sm font-semibold leading-none px-5 py-3 h-11 rounded-full"
  button-secondary: "bg-white text-ink border border-gray-200 text-sm font-semibold leading-none px-5 py-3 h-11 rounded-full"
  button-icon-circular: "bg-transparent text-ink size-9 rounded-full"
  button-text-link: "bg-transparent text-ink text-sm font-semibold leading-none"
  text-link: "bg-transparent text-ink text-base font-normal leading-normal"
  top-nav: "bg-gray-50 text-ink text-sm font-medium leading-snug h-16"
  feature-card: "bg-neutral-100 text-ink rounded-2xl p-8"
  feature-icon-card: "bg-white text-ink border border-gray-200 rounded-2xl p-6 shadow-xs"
  category-tab: "bg-transparent text-gray-600 text-sm font-medium leading-snug px-3.5 py-2 rounded-full"
  avatar-circle: "bg-gray-100 text-ink size-9 rounded-full"
  badge-pill: "bg-gray-100 text-ink text-xs font-medium leading-snug px-3 py-1 rounded-full"
  footer: "bg-ink text-gray-400 text-sm font-normal leading-normal pt-12 pb-10 md:pt-16 selection:bg-white selection:text-ink"
---

## Overview

sagarshah.dev is one page: nine in-page bands composed in fixed order in `src/app/page.tsx`, a header above them, and a dark footer that closes the scroll. The look is "Quiet globe": a very light cool-grey page, near-black ink, grey support text, white cards with a hairline and a soft shadow, pill controls, and **emerald as the only accent**, kept for "live" signals (availability, Ahmedabad on the globe, and the dot before each product's address). Display type is **Bricolage Grotesque** at `font-semibold`; everything else is **Geist**; addresses and measurements (the email address and the phone number, the location label, the product addresses, the dates and lengths in Experience) are **Geist Mono**.

> **Redesign in progress (22 Dec 2026).** The whole page follows this look, from the header to the footer, and so does the phone menu. The 404 and error pages still carry their old layouts on top of the new settings, and the social image and the icons their old artwork; they get their own sessions. The black band of client logos that sat under Work was removed with Work's redesign: with the products right under the hero, four of its five logos repeated the cards above it.

The page is light-only: `colorScheme` is hard-set to light, there is no dark mode and no `dark:` utility anywhere in `src/`. **One dark surface** exists — the footer, which closes the page. Adding a second needs a reason as strong as that.

This file is the spec; the executable copy is `src/design/tokens.ts`. The `typography:` and `components:` maps in the front matter are mirrored key-for-key against that file by `scripts/check-tokens.mjs`, which fails `npm run verify` on any added, missing or renamed key. The rationale comments inside `tokens.ts` (contrast measurements, calibration notes) are part of this spec, not decoration.

## Colour

Every colour is a stock Tailwind v4 palette entry, used via `bg-`, `text-`, `border-`, `fill-` or `stroke-`. The light surfaces use one family, the cool-tinted `gray-*` scale: a `gray-50` page and `gray-600` support text. Headlines and actions use the system's one custom colour, `ink` (#14171f, named in `@theme` in `globals.css`): the approved sketch's near-black. The stock `gray-900` has twice the blue and read as navy at headline size. The footer is `ink` too, with `gray-400` text. One token still takes its colour from the pure `neutral-*` scale: `feature-card`, the grey card, which nothing on the page renders.

### Roles

- **Action ladder** — `ink` rest, `gray-800` hover, `gray-700` press. Press sits one step past hover because a press state that matches hover is invisible while the pointer is on the button.
- **Ink / body / muted** — `ink` headlines, `gray-600` running and support text, `gray-500` secondary text (usage rules below).
- **Surfaces** — `gray-50` the page, under every band, and with it the handover area of a service card and the dashed sheets on that area; `white` cards, the hero's email pill, Contact's two pills, the square under each tool's logo in Stack and the circle round an FAQ row's arrow; `gray-100` pills, avatars, the Services chat bubble and the tint behind a product screenshot until its file arrives; `gray-200` the words marked on the Services resume and in its answer; `neutral-100` the grey card (none renders today); `ink` the footer, and `white/10` over it the footer's availability pill.
- **Hairlines** — `gray-200` borders on light surfaces; `gray-300` for the hero's short rule and divider, the hover border of the secondary button and of an FAQ row's circle, the section line of the header and the phone menu, the filler lines drawn on the Services sheets and the ticks of the ruler in Experience; `gray-400`, dashed, for the Services sheets (decoration only — 2.49:1 on `gray-50`); `gray-500` for the lines that join a Services sheet to what it became (they carry meaning, so they clear the 3:1 a drawing needs: 4.63:1 on `gray-50`); `white/10` for dividers on dark surfaces (a solid grey line on near-black reads as a gap between panels, not a divider).
- **Accent** — `emerald-500`: the availability dot (in the hero, on the header photo and in the footer), Ahmedabad's marker and ring on the globe, and the same dot before each product's address in Work. Green has one meaning on the page: live right now. Nothing else is allowed to carry accent colour; the action layer stays monochrome. An initials circle is `gray-100` with ink letters, never a colour of its own. The company logos in Experience keep their brand colours (Sagar's choice, 23 Dec 2026): Upwork's green and the green in GreenApex's mark belong to real logos and are not the page's accent, so Experience uses no emerald of its own. The tool logos in Stack keep theirs for the same reason, the green of Node.js and MongoDB among them, and Stack uses no emerald of its own either.

### Measured contrast rules (hard rules, not guidance)

Measured in the browser on the `gray-50` page: `ink` **17.14:1**, `gray-600` **7.23:1** (7.56:1 on a white card), `gray-500` **4.63:1**.

`gray-500` is the tightest tone in the system and carries three bans, all from measurement:

1. **The page and white surfaces only.** `gray-500` measures 4.84:1 on `white` and 4.63:1 on `gray-50` (both pass WCAG AA's 4.5:1 with almost no margin) but **4.43:1 on `neutral-100` — fail**. On grey cards, meta text takes the body grey instead. `card-meta` is therefore a white-surface key.
2. **Never below `text-sm`.** At 12px that margin is the difference between readable and strained — `caption-muted` uses `gray-700` (10.3:1 on white), and the globe's 12px location label uses `gray-600`. The `Text` primitive makes `caption` + `tone="muted"` a compile error.
3. **Never on dark surfaces.** On the footer's `ink`, `gray-500` measures **3.7:1 — fail**. Muted tones inside the footer come from `gray-400`.

On the footer's `ink`, measured: `gray-400` **6.89:1** (AA at any size), `white` **17.92:1**. On its availability pill (`white/10` over that ink): `gray-400` **5.21:1**, and `emerald-500`, the dot, 5.48:1.

## Typography

### Faces

| Role | Face | Loader | Notes |
|---|---|---|---|
| `font-display` | **Bricolage Grotesque** | `next/font/google`, variable `--font-bricolage`, axis `opsz` 12–96 | Optical sizing lets one file render correctly at 84px and 20px with no per-size hacks |
| `font-sans` | **Geist** | `next/font/google`, variable `--font-geist` | Body default on `<body>` |
| `font-mono` | **Geist Mono** | `next/font/google`, variable `--font-geist-mono`, `preload: false` | The hero's email address and location label (the phone menu shows the label too), Contact's email address and phone number, the product addresses in Work, the dates, the lengths and the ruler's two ends in Experience; not preloaded to keep mobile to two font fetches |

Loaders live in `src/app/fonts.ts`; `globals.css` maps them with `@theme inline`. The `inline` keyword is required — plain `@theme` emits a var-to-var indirection that resolves to nothing once the font classes move off `<html>`. Geist and Geist Mono share a cap height of 0.710em and x-height of 0.530em exactly, so inline `<code>` sits on the same optical line as body text with no size compensation.

### Display weight is `font-semibold`

One weight across all four display sizes: 600. The page is quiet, and the headline carries by size (84px on a desktop) and tight tracking, not by weight. `font-bold` and heavier are not used for display type, and **`font-black` is banned outright** — Bricolage's `wght` axis stops at 800, so 900 produces synthetic (fake) bolding. When in doubt about emphasis: bigger before bolder.

### Tracking

| Size | Tracking |
|---|---|
| `display-xl` (the hero headline) | `tracking-display` (−0.04em, a custom value in `@theme`) |
| `display-lg` / `display-md` / `display-sm` | `tracking-tight` (−0.025em) |

−0.04em is the floor. `tracking-tighter` (−0.05em) is banned at every size.

### The ladder

The 13 `typography` tokens in the front matter are the complete type system. Sizes: 84 · 30 · 24 · 20 for display, then 24 · 18 · 16 · 14 · 12, at the 16px base: from a 1280px-wide window up, every one of them grows with the window (§Layout & band rhythm). 84px is `text-hero`, a custom size in `@theme` between Tailwind's 72 and 96. `src/lib/cn.ts` names it, `tracking-display` and `shadow-float` for tailwind-merge, which would otherwise read `text-hero` as a text colour and drop it when a real colour class follows. Three overrides step off this ladder: `testimonial-quote` is 18px at normal weight, at every width (see §Testimonials); the hero's `hero-greeting` and `hero-subhead` are 18px, and 20px from `md:`. Tailwind's `text-*` classes carry their own default line-height, so every token writes `leading-*` after `text-*` — keep that order when editing values. The boundary is strict: display headlines are always `font-display`; body, buttons, nav and captions are always `font-sans`; never blur it. The greeting is the one place it shows: it sits inside the `<h1>`, so `hero-greeting` sets it back to `font-sans`.

Components consume `typographyResponsive`, not `typography` — same 13 keys (a hard gate in `check-tokens.mjs`), but the four display sizes carry their mobile-to-desktop steps inside the class string, so **no call site ever writes a breakpoint prefix for type size**:

| Token | Responsive string |
|---|---|
| `display-xl` | `font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-hero font-semibold leading-none tracking-display` |
| `display-lg` | `font-display text-2xl md:text-3xl font-semibold leading-tight tracking-tight` |
| `display-md` | `font-display text-xl md:text-2xl font-semibold leading-tight tracking-tight` |
| `display-sm` | `font-display text-lg md:text-xl font-semibold leading-tight tracking-tight` |

Every step of `display-xl` keeps "I build web products" on one line inside the page's side padding.

## Layout & band rhythm

- **Container:** `max-w-6xl` (72rem: 1152px at the 16px base) with `px-5 sm:px-8 xl:px-5`, via the `container` override: a 1112px column on a desktop, as in the approved sketch. Inner text caps (`max-w-xs`–`max-w-2xl`) keep line lengths readable; FAQ answers stop at 32rem below `lg:` and take six of twelve columns from there, at most 79 characters a line, and Stack holds its header sentence to `max-w-100` (25rem), so from `md:` each of its two sentences takes one line. The header is the one row outside the column: it spans the window, 40px from each edge from `lg:`.
- **Big screens:** from a 1280px-wide window up, the whole page grows with the window instead of sitting in a strip between wide empty margins. `globals.css` sets the root font size: 16px up to 1280px wide, then 18px at 1920, 20px at 2560 and at most 24px (3840 and up). Every Tailwind size, space and max-width is in rem, so type, spacing, the page column and the header grow as one: the page at 2560 is the page at 1280, bigger. A height limit (`1.8vh`, about 55.6rem of page on the first screen) makes the page grow less on wide but short windows, so wherever it grows (from about 890px tall) the first screen still shows the whole hero, which with the header measures 41.6rem, Work's heading, the address lines of its cards (they end at 49.2rem) and the first 6rem of its screenshots. Phones, tablets and laptops up to 1280px wide do not change. Every pixel value in this file is at the 16px base.
- **Base unit:** Tailwind's 4px.
- **Band padding:** `py-24` (`band-padding`); `py-12` (`band-padding-compact`) where a band needs to sit tighter. The hero sets its own: 48px above and 40px below on phones, 64px and 32px from `md:`. 48px above is the least on phones: the header starts to fill in 48px before the hero's photo reaches it, so with less it would be part-filled at the top of the page. Work sets its own top: 32px on phones, 24px from `md:`. The hero's bottom and Work's top are one decision: together they put Work's heading on the first screen (§Work). Services sets its own top too: none on phones, 32px from `md:`. Work's 96px bottom is the rest of that join, so the two bands sit 96px apart on phones and 128px from `md:`. Two full paddings, 192px, was the gap the logo band used to fill. About joins Services the same way: no top on phones, 32px from `md:`. Testimonials joins About the same way, Experience joins Testimonials the same way, Stack joins Experience the same way, FAQ joins Stack the same way, and Contact joins FAQ the same way. Contact's bottom is 96px too, but 224px on phones: there the globe stands on it, under the two pills (§Contact).

### Band order and surfaces

| # | Band | id | Surface |
|---|---|---|---|
| — | Header | — | the page colour, sticky, `h-16`; no background while the hero is in view |
| 1 | Hero | `hero` | page |
| 2 | Work | `work` | page |
| 3 | Services | `services` | page |
| 4 | About | `about` | page |
| 5 | Testimonials | `testimonials` | page |
| 6 | Experience | `experience` | page |
| 7 | Stack | `stack` | page |
| 8 | FAQ | `faq` | page |
| 9 | Contact | `contact` | page |
| — | Footer | — | dark (`ink`) |

**One page colour.** Every band sits on `gray-50`. `band-canvas` and `band-soft` are the same colour, so the `surface` prop every band still sets on `Section` changes nothing on the page. Bands are told apart by their white cards and their spacing, not by alternating greys. The order of the bands is also the order of the header's links: a menu that promises a different sequence than the scroll delivers reads as broken.

### The layout token

One responsive collapse is tokenised, in the `layout` export: `feature-grid-3` (1 → 2 → 3 columns), used today only by the `/tokens` gallery. Work and Stack write their own grids: their third column waits for `xl:`, where `feature-grid-3` opens it at `lg:`. Every other grid, flex and gap utility is hand-written in section files on purpose — layout beyond this one is **outside the token contract**, and a future change to the band grid system will require section edits.

## Radius & elevation

| Role | Class | Use |
|---|---|---|
| Focus inline | `rounded-sm` | Default radius on `focus-ring-inline` so inline-link outlines aren't hard rectangles; an FAQ row's outline has the same corner |
| Card | `rounded-2xl` | All cards; the white edge of About's two prints |
| Print picture | `rounded-lg` | The picture inside a print: the print's 16px corner less its 8px edge |
| Tile | `rounded-xl` | The 64px square under a tool's logo in Stack: an app icon's corner, a step under the card's. The dashed sheets and the chat bubble in Services use the same step |
| Pill card | `rounded-4xl` | The hero's email pill on phones, where it is a card with two rows |
| Pill / control / avatar | `rounded-full` | Buttons, header links, badges, avatars, dots, icon buttons, the circle round an FAQ row's arrow, the hero's email pill from `sm:`, Contact's two pills, and through `control-radius` the header's resume link, the hero's "See my work" link and the links inside Contact's pills |

Elevation is nearly flat. White cards carry a hairline and `shadow-xs`, and so does the square under a tool's logo in Stack; grey cards carry neither. One surface is lifted at rest: the hero's email pill, with `shadow-float`, a custom two-layer shadow in `@theme` tinted with the ink, not black. Contact's two pills hold the same address and the phone number, and lie flat. A product card takes the same shadow only while it is pointed at or holds keyboard focus (§Work). Nothing else may use it; no neumorphism, no glassmorphism. Two structural rules:

- **A card is either grey with no border, or white with a `gray-200` border — never a grey surface with a border on top.**
- **Dark surfaces are borderless.** On near-black, contrast does the elevation work and a border reads as a seam; separation inside them comes from `white/10` hairlines.

## Components

Class strings live in the front matter above and in `src/design/tokens.ts` — the body of this spec references keys and never re-quotes strings, so there is exactly one copy to drift.

### Header

Sticky `top-nav` (`h-16`), spanning the window. Left: the wordmark (`wordmark`, display face at `font-semibold`). Right, from `md:`: five `category-tab` links (Work, Services, About, Testimonials, Experience), each 44px tall; then the resume link (from `lg:`), a raw `<a download>` that wears the same `category-tab` classes, so it reads as the last of them; then the CTA (from `xs:`).

**The header takes over what the hero leaves behind.** It never shows something the hero is still showing:

| | While the hero is in view | Once it has scrolled behind the header |
|---|---|---|
| Background and edge | None: the globe's dots run behind the header | The page colour and `hairline-bottom` |
| Photo | Not shown; the wordmark sits at the left edge | The header's copy of the photo rises in beside the wordmark, which has moved aside for it |
| Availability | Not shown | `presence-dot` on the photo, only while available |
| CTA | Outlined (`header-cta`); not shown at all on phones | `button-primary` |

So there is one dark button to press at a time: the hero's, then this one. The switch follows the hero's email pill (`hero-status`), which holds that button. Browsers without scroll timelines and the 404 page get the background, the line and the dark button from the start, and no photo. Reduced motion gets no photo, but the background and line still fade in with the scroll, and the button still waits for the hero's own button to leave: a colour change and a switch (`hero-in-view`) move nothing, so they run for everyone. A header with its background from the start would cut the top off the globe.

The "current section" highlight is not a class: each band publishes a CSS view timeline and the matching label runs the `nav-current` colour animation in `globals.css` (with a `:target` fallback for engines without scroll timelines). Under the label, on the header's bottom edge, a 2px line shows how far through the section the page is: `nav-track` is the whole section, `nav-fill` the part already passed. The label's ink carries the meaning; the line only adds to it. Hover ink comes from `category-tab-hover`.

### Hero

One centred column over the globe, in six rows:

1. The `<h1>`. Its first line is the greeting in `hero-greeting`: the photo, "Hi, I'm Sagar" and the waving 👋 (see Motion). Its second is the claim in `display-xl`, held to two lines, "I build web products" and "end to end.", by `measure-claim` (9em).
2. `hero-subhead`, balanced so no line ends on one or two words. It never repeats the role or the city: the facts row and the globe's label say them.
3. `hero-rule`, a 64px line.
4. The email pill (`reach-pill`): the address in `reach-email` as a real `mailto:` link, the copy button, and the primary button. From `sm:` it is one pill; on phones the address and the button do not fit on one line, so it is a card with two rows. It is the page's one lifted surface.
5. Facts, as `nav-link` text in the body grey: availability (`availability-dot`, emerald with a still halo, or `availability-dot-muted` grey), the role line, and below `xl:` the location with a pin.
6. Links: "See my work" as a text link with a down arrow, a `hero-divider`, and the two social icons.

**Keep the rows in this order and count.** `rise-stagger` in `globals.css` numbers them, and treats the first two differently (see Motion).

**The globe** (the `Globe` primitive) is decoration and hidden from screen readers; the location is always written out as text. Its 2,688 dots are one file, `src/assets/images/globe.svg`, used as a CSS mask over a plain `globe-ink` box. As elements they would be 148 KB of markup, sent twice (the HTML and the React payload); as an `<img>` the browser would count the globe as the page's largest picture and wait for it. The dots are the approved sketch's own (22 Dec 2026), grouped by opacity into 17 paths. The orbit line (`globe-orbit`) and Ahmedabad's marker and ring (`globe-marker`, `globe-ring`) are three inline shapes on the same 1040-unit grid, so they can animate. A second mask clears an oval behind the text and fades the globe out over the hero's last 96px, so it never ends on a hard line. Size and place hang on one custom property, `--globe-size` (520px on phones, 736px from `sm:`, 896px from `lg:`, 1040px from `xl:`), set on the hero by `globe-frame`. The phone menu wears `globe-frame` too, and Contact has a frame of its own, `globe-horizon` (§Phone menu, §Contact). From `xl:` the location is a label under the marker (`globe-pin`), placed from the same property; below that it is a row in the facts. Only one of the two is ever displayed.

Small text that sits on the dots carries `dot-shield`, a feathered patch of the page colour: the hero's facts and links rows, and the header's labels while the header has no background. A dot beside a word reads as punctuation.

### Work

The heading sits at the left edge of the page column, with its sentence at the right edge of the same line; where the two do not fit on one line (below about 990px wide) the sentence sits under the heading. This is `BandHeader`, the one header form of the page; no band has a label above its heading. Stack, FAQ and Contact each set where their sentence goes (their sections below).

Four products, three columns. From `xl:` the first three cards share a row and the fourth, alone on its row, lies on its side across all three columns: its screenshot in the first column (closed by `project-window-wide`), its words across the other two, at less than half the height of the cards above it. Two to a row from `md:`, one to a row on phones. `work.tsx` decides the wide card by count (`% 3 === 1`), not by name. The content's `featured` flag is no longer read: every card on the first row is the same size, because that row has to show three kinds of proof at once.

A card is the outlined `Card` with `p-0`, top to bottom:

1. **The address line** (`address-strip`): the green `availability-dot` and the live address in `address-text`. It replaced the fake browser frame. Screen readers skip it (`aria-hidden`); the link below names the site.
2. **The screenshot**, edge to edge, on `shot-tint` until its file arrives. No frame inside the card.
3. **The words**: name in `display-sm`, description in `body-md`, role in `card-meta`, tools as `badge-pill`, then the link.

**The whole card is the link.** The link's `::after` covers the card, so a click anywhere opens the live site, and the keyboard still meets one link per card, named "Visit … (opens in a new tab)". Hover and keyboard focus answer the same way (`project-card-hover`, §Interaction states).

**The first screen.** On a desktop it ends with the heading, the address lines and the top of the screenshots, as in the approved picture; the hero's bottom padding and Work's top padding are set together for that. On a phone it ends with the heading and its sentence, and the first card starts under the fold on purpose: a screenshot on a phone's first screen would be its largest picture, and the page's largest paint would wait for that file.

**Screenshots must not load with the first screen.** The picture's box carries `shot-defer` (`globals.css`): for the page's first four seconds the box is skipped (`content-visibility: auto`, so not drawn and not fetched) unless it reaches the screen; then `shot-wake` switches it to an ordinary lazy picture, fetched ahead of the reader. Both halves are measured: lazy loading alone fetched all four screenshots with the first screen in Lighthouse's phone profile (63 KB competing with the fonts), and `content-visibility: auto` alone only fetched a picture about 30px before it scrolled in. The box keeps its 16:9 shape from `aspect-video`, never from the picture, so nothing moves when the file arrives. Nothing in Work fades in.

### Buttons & links

Four button variants, all from the `Button` primitive: `button-primary`, `button-secondary`, `button-icon-circular`, `button-text-link`. Interactive states are **prefixed delta keys**, not separate full recipes: `button-primary-hover` (`gray-800` and a 1px lift), `button-primary-press` (`gray-700`), `button-secondary-hover` (`gray-100` fill + `gray-300` border), `button-disabled`. The primary ladder exists because hover occupies the old press colour — see §Interaction states.

Touch targets: `button-icon-circular` is 36px, borderless, and reserved for non-tappable/compact contexts; anything actually tappable uses `button-icon-touch` (`size-11`, 44px). 44px is the house rule (WCAG 2.5.5, AAA); AA (2.5.8) asks for 24px. It is on the copy buttons in the hero's email pill and in Contact, the buttons that open and close the phone menu, and the social icons.

Inline links: `text-link` (via the `Link` primitive) for prose links; `contact-link` adds a **permanent** `underline underline-offset-4` — a link distinguished from surrounding body copy by colour alone fails WCAG 1.4.1 (Use of Colour), so the underline never moves to hover-only. Hover adds a colour shift on top (`link-hover`); it never carries the distinction by itself.

### Cards

Two card surfaces, one primitive (`Card`):

- **muted** = `feature-card` — `neutral-100`, no border, `p-8`. No consumer on the page today: Stack and Contact dropped their boxes (each Stack group sits under a `hairline-top`).
- **outlined** = `feature-icon-card` — white, `gray-200` border, `shadow-xs`, `p-6`. Project cards, service cards and the finished thing inside each of them, testimonial cards, the one card that holds the experience rows.

Padding variants ride `className` and win via `twMerge`: **project cards set `p-0`**, because their address line and screenshot run edge to edge; the words below carry their own padding (20px, 24px from `md:`). Service cards set `p-0` for the same reason: their handover area runs to the card's edge (§Services). Testimonial cards take 20px on phones and the card's own 24px from `md:`. The experience card sets `p-0` too: the lines between its rows run from edge to edge, and each row carries its own padding (§Experience). White outlined cards signal artifacts (real screenshots, real dates, a client's own words); editorial groups (Stack) sit under a `hairline-top` instead of in a box. Inside a Stack group each tool's logo sits on `tech-tile`, a small white square with the card's hairline and shadow: the tool is a real thing, the list is an opinion (§Stack).

Meta text on cards follows the §Colour rule: `card-meta` (`gray-500`) only on white cards; on `neutral-100` use `body-sm` with its body-grey default.

### Services

The heading and its sentence follow Work's form (`BandHeader`). Under them, three services, one wide card each, in the order of that sentence. A service card is the outlined `Card` with `p-0`, in two parts:

1. **The words**: the title in `display-sm` and its one sentence in `body-md`.
2. **The handover area** (`service-stage`): the page colour under a grid of fine dots, closed off from the words by one hairline. It is a part of the white card, not a card of its own. On it sit what the client hands over, on the left, and what they get back, on the right, each under its own label (`nav-link`, in ink).

From `xl:` the card takes the three columns of Work's wide card: the words in the first, the handover area across the other two, so the area starts on the line of Work's second column. Below `xl:` the words sit on top. The two sides of the handover have the same width; they sit next to each other from `md:` and stack on phones.

**The dots** are `dot-grid` (`globals.css`): drawn by the browser, so there is no file to fetch, and decoration only (the ink at 15%). No dot sits under text: a sheet is filled with the page colour, and the small text that lies on the dots (the two labels, the "live at" line) wears `dot-shield`, as on the globe.

**The two sides never swap surfaces.** What is handed over is a `rough-sheet` — a dashed outline, filled with the page colour — drawn with `wireframe-line`, `wireframe-box` and `wireframe-photo` and split by `rough-divider`. What comes back is an outlined white card.

**A line joins each thing to what it became** (`handover-line`): a dot where it leaves the sheet, an arrowhead where it reaches the card. From `md:` it runs across the gap between the two sides, which is exactly its length (`gap-x-12`). On phones one line points down from the sheet. Each pair also shows its own link:

- **Documents to answers.** The two phrases marked on the resume (`source-mark`) are marked again in the answer. The question sits in a `chat-bubble`.
- **Wish list to product.** One white card with three rows, each level with the wish it grew from, and a line from each wish to its row.
- **Wireframe to the real thing.** The same layout at the same width. Each box of the wireframe is as wide as the button it stands for, so the two wrap onto two rows at the same window width.

Every example is real — the resume, MokoBoko, the owner's own contact card — so a white card keeps meaning "artifact" here too. The wireframe and the finished card share one layout; change them together. A service card is not a link and does not answer the pointer; the links inside it do.

**The card clips with `overflow-clip`, never `overflow-hidden`.** Hidden would make the card a scroll container, and `hand-back` (§Motion) would then follow the card instead of the page and never run.

Measured: `ink` is 16.28:1 on the `gray-100` bubble and 14.49:1 on the `gray-200` marks; the `gray-500` lines are 4.63:1 on the area.

### About

The page's quiet stretch, after two bands of cards: no card around the text, no dots, no green. The heading follows Work's form and has no sentence beside it. Every word of the content is on the page, in its order.

1. **Two prints.** The family photo, large, and a solo photo, smaller, each a `photo-print` (a white edge with a hairline, the surface the page keeps for real things) around a 4:5 picture in `photo-frame`. The large one leans 2° left, the small one 3° right, and the small one lies on the large one's lower corner. **They are the only two things on the page that are not square to it**; that is the point, so nothing else gets a tilt. Both files are cropped copies (`sagar-family-print.jpg`, `sagar-pose-print.jpg`): the originals show the whole scene, and a face in them would be about 40px wide at this size.
2. **The first paragraph** in `about-lead`: the hero subhead's size, in ink. It is the statement, so it leads.
3. **Paragraphs 2 to 5** in `body-md`. Links inside them are underlined, like every link inside a sentence.
4. **The quick bits**: the lead-in in `title-sm` (a `<p>`, not a heading), then the six facts in ink, each under a `hairline-top`, with no bullets. Three to a row from `lg:`, on the column lines of Work's cards.
5. **The closing line**, in `about-lead` again, so the band opens and closes in the same voice.

From `lg:` the prints take the first third of the page column and the text the other two thirds, as in a service card; from `xl:` paragraphs 2 to 5 run in two columns, about 50 characters a line, and end about level with the prints. Between `md:` and `lg:` the first paragraph sits beside the prints, centred to their height, and the rest run under both in two columns: in one column beside the prints they would end about 450px below them. On phones the prints sit side by side, the small one a step lower, and the text is one column. Wherever paragraphs 2 to 5 are one column (below `md:`, and from `lg:` to `xl:`) they stop at `max-w-lg`, about 70 characters a line; the first paragraph, at its larger size, keeps the full width. Until `md:` the pair is never wider than 448px: the small picture's file is 400px wide, and any larger it would be soft on a 2x screen.

**The photo does not stay in place while the text scrolls**, as it did before the redesign: the text no longer runs past it.

**The photos must not load with the first screen.** Each picture's box carries `shot-defer`, as in Work, and keeps its 4:5 shape from `aspect-4/5`, never from the picture.

### Experience

The heading and its sentence follow Work's form (`BandHeader`). On a phone the sentence takes two lines, and the band balances them (`text-balance` on its header): unbalanced, the second line is "independent." alone.

Under them, **one outlined `Card` for all three roles**, newest first, across the full page column: a white card is the surface the page keeps for real things, and this is the career record. One card with rows is also what tells the band apart from Testimonials right above it, which has one card a quote. The card sets `p-0`, and a `hairline-bottom` under each row runs from edge to edge. Every role is on the page, with every word, in the content's order.

A row has three parts:

1. **The company logo** in `company-logo`, a 112×28 box, in its brand colours (§Colour). It is the only place the company is named, so the name is its alt text.
2. **The role** in `display-sm`, like a product's or a service's title, with **one line** about it in `body-md`, never wider than `max-w-lg` (about 70 characters a line). The long version of each role is not on the page: it is in the resume and in `/llms.txt`.
3. **The line of time**, and under it the dates (`date-range`) with the length at the far end of the same line (`date-length`), both in Geist Mono.

**The three lines are one picture of the decade.** Each runs from the first month of the career to today. `career-track` is that whole span: a row of fine dots (`dot-rule` in `globals.css`, the dot of the Services ground set 8px apart and darker, so that a single row reads as a line). `career-fill` is the role: a solid ink line, drawn to scale. The dots are set on each of a line's three parts (before the role, under it, after it), never on the line as a whole: each part spaces whole dots between its own ends, so the last dot before the ink always stands clear of it. Laid out along the whole line, a dot ran into the ink's round end. All rows share that scale and that column, so the ink parts step from the right (today) down to the left (the first role). The three parts of a line get their widths from month counts set inline, because those counts change every month. **The line is only a picture** (`aria-hidden`): the dates and the length under it say the same in words. No dot sits under text.

**The last row of the card** holds the sentence that links to the resume, underlined like every link inside a sentence. From `lg:` it also holds the ruler of years, in the column of the lines and at their scale: a tick where each calendar year begins (`career-tick`), hanging from the row's top edge, and the month at each of its two ends (`career-end`: the career's first month at the left, the current month at the right) on the baseline of the sentence. The ends are named by month, never by year alone: the first tick is January of the career's second year, 3px from the left end, and a bare year under it made every tick read one year early. Its parts come from `yearsInSpan` in `src/lib/duration.ts`. It is a picture too. **No date or length is typed by hand.**

From `lg:` a row is one grid of two lines: the logo, the role and the line of time on the first, centred on one line; the role's sentence and the dates on the second, on one baseline. Between `md:` and `lg:` the logo sits at the left and the words, the line and the dates share one column beside it. On phones everything stacks: logo, role, its sentence, the line, the dates. The dates and the length stand on one line from 360px wide, and the current role's still do at the longest length it will reach ("10 yrs 11 mos"); on a 320px phone the length goes under the dates.

**One thing moves:** the ink part of each line draws from its first month to its last as the row scrolls in (`span-draw`, §Motion). It says which way time runs. No green of the page's own, no tilt, and the card is not a link and does not answer the pointer; the resume link does.

### Testimonials

The heading and its sentence follow Work's form (`BandHeader`). Under them, three quotes, one outlined `Card` each: a white card is the surface the page keeps for real things, and these are clients' own words. It is also what tells the band apart from About's lined facts right above it. Every quote is on the page in full, in the content's order, at one size; nothing in a quote is marked.

A card holds two things, in this order:

1. **The quote** in `testimonial-quote`: 18px, in ink, a step above body text. The curly marks come from the layout; the content keeps the authors' exact words and nothing else. The opening mark hangs outside the text edge, so the first letter stands in line with the letters under it.
2. **The person**: the avatar, the name in `title-sm` (a `<span>`, not a heading) and the title in `body-sm` in `gray-500`, which a white card allows. It is held to the bottom of the card, so the three names stand in one line.

**Each card is as wide as its words need.** From `xl:` the three share one row split in ten parts: four for the longest quote, three for each of the others. `testimonials.tsx` finds the longest by length, not by name. Measured at 1280px and up: 5, 6 and 5 lines, so all three cards have one height and at most one spare line above the name. Three equal cards measure 7, 5 and 5 lines and leave two of them half empty. An exact match is not possible at this size (the row is about 18px too narrow for 5, 5 and 5), which is why the person is held to the bottom.

The row waits for `xl:`, like Work's third column and the Services split: any earlier and a narrow card holds about 27 characters a line. Between `md:` and `xl:` the cards stack and each lies on its side, the quote across two thirds (never wider than `max-w-xl`, about 70 characters a line) and the person in the last third; upright at that width, the right half of every card would be empty. There the person row sits 4px lower, so the name and the quote's first line stand on one baseline (the name's line is 22px tall, the quote's 27px). On phones the cards stack upright, the quote above the person.

**No dots, no green, no tilt, and nothing moves.** A dot may never sit under text, and this band is all text. The cards are not links and do not answer the pointer.

**The two photos are 64px files.** An avatar is 36px up to 1280px wide and grows with the page to at most 54px (41px at 1920). On a 2x or 3x screen the file is already smaller than the screen asks for, so the photos are slightly soft until larger originals exist; that is why the band draws them no larger than the shared `Avatar` size. The person without a photo gets the initials circle (§Badges, avatars, logos, dates), never a stock silhouette.

### Stack

The heading and its sentence use `BandHeader`, with two settings of the band's own. The sentence is two sentences: it is held to `max-w-100` (25rem) and the band balances its lines (`text-balance` on its header), so from `md:` each sentence takes one line. Below `lg:` the heading and the sentence stack; from `lg:` the sentence stands beside the heading, on its baseline, with its two lines set to the right, so both end on the column's right edge, where the other bands' sentences end. The header changes once, at `lg:`: left to wrap by itself, the sentence stood beside the heading on the widest phones, under it at `md:` (where the heading grows) and beside it again from 782px. On a phone the sentence takes three lines.

Under them, **five groups and no card**: each group sits under a `hairline-top`, as About's facts do. A white card is the surface the page keeps for real things, and this list is an opinion ("the ones I'd be happy to be judged on"), not a record. **Each tool is a real thing**, so its logo sits on `tech-tile`: a 64px white square with the card's hairline and shadow, the size of an app icon. That is also what tells the band apart from the two card bands above it and from About's bare lines. Every group, tool, title and one-liner of the content is on the page, in the content's order.

A group holds, top to bottom: its title in `display-sm`, its one-liner in `body-md`, and its tools, three squares to one column of the page. The one-liner is balanced: in one column the longest takes two lines, and unbalanced the second is one word. A tool is its square with its name under it in `body-sm`, in ink. The logo's alt text is empty, because the name is printed with it.

**The groups share the page's three columns.** A group with more than three tools takes two columns, a smaller one takes one, and the first group leads across the whole row; `tech-stack.tsx` decides the widths by count and the lead by position, never by name. From `xl:` that gives three rows: AI & Agents; Frontend (two columns) and Backend (one); Data (one) and Design & Tooling (two). From `md:` every group is one row of squares. The gap between squares is the gap between groups from `md:`, so every square stands on one of nine shared column lines from `xl:`, and of six between `md:` and `xl:`.

**The first group lies on its side from `xl:`**, as the wide card that closes Work does: its title and one-liner in the first column, its squares across the other two. Standing upright it would leave the last third of its row empty. Between `md:` and `xl:` the groups share two columns: AI & Agents, Frontend and Design & Tooling take a full row each, Backend and Data sit side by side. On phones the groups stack, three squares to a row.

**The squares are held to the bottom of their group** (`mt-auto`), so two groups that share a row have their squares on one line when one one-liner takes two lines and the other takes one.

**Logos.** `tech-logo`, `tech-logo-wide` and `tech-logo-narrow` set one of three heights by the logo's shape (§Badges, avatars, logos, dates). The marks keep their brand colours (§Colour). Measured in the square: every logo keeps at least 12px clear of its edge.

**No dots, no green of the page's own, no tilt, and nothing moves.** The tools are not links and the squares do not answer the pointer: twenty links would be twenty ways out of the page right before Contact, and twenty more stops for the keyboard. Measured: every name stands on one line from 360px wide; on a 320px phone "Vercel AI SDK" and "Tailwind CSS" take two.

### FAQ

The heading and its sentence use `BandHeader`. The sentence sits under the heading up to about 924px wide and beside it from there; the heading is balanced (`text-balance` on the band's header) and takes two lines on a phone.

Under them, **seven rows and no card**: each row sits under a `hairline-top`, as Stack's groups do, with no line under the last. A white card is the surface the page keeps for real things, and these are answers in Sagar's own words, not a record. Every question and every answer of the content is on the page, word for word, in the content's order.

**A closed row shows the first line of its answer** in `gray-500` (4.63:1 on the page), cut with "…" after a whole word. The answers are written with the answer up front ("Three kinds: …", "No. …"), so a visitor who only scrolls past still gets the short version of all seven. **Opening a row unrolls the answer from that same line**: the words already on show stay where they are and turn to the body grey, and the rest comes in under them. Measured at six widths from 390px to 1920px: they move 0px.

It takes no script. A row is the browser's own `<details>`; the rows share a `name`, so opening one closes the other, and the first is open when the page loads. `faq-row` in `globals.css` lays `::details-content`, the box the browser keeps the answer in, over the grey line. Both take their column, width and offset from the same rules there, and **neither may use `text-pretty` or `text-balance`**: their first lines have to break at the same place. The price is that an open answer can end on a single word. The grey line is generated content and hidden from screen readers, so they, find-in-page and copying meet each answer once. A browser that does not know `::details-content` gets a plain accordion without the grey line.

**From `lg:` a row is twelve columns on one line**: the question in the first five, in `display-sm`; the answer in the next six, at most 79 characters a line; the arrow in the last. Below `lg:` the answer stands under its question, at most 32rem wide, and the arrow keeps the row's right edge. A question that wraps is balanced: one does at 1024px, two on a 390px phone.

**The whole row is the control, except an open answer**: a click there does not close the row, so its text can be selected. The control is at least 67px tall, and the focus outline runs round the whole row, an open answer included. The arrow sits in `faq-toggle`: a 32px white circle with the light button's hairline, and no shadow. It turns over when the row opens, and the circle takes the light button's hover while a pointer is anywhere on the control.

**Only the answer and the arrow move**, and only when a visitor opens or closes a row (§Motion). No dots, no green, no tilt, no scroll effect.

### Contact

**The page closes as it opens.** The globe of the first screen stands at the right of the band, its lower part hidden behind the footer. On a 1440×900 window the band and the whole footer fit on one screen under the header.

The heading and its sentence use `BandHeader`, with the sentence **under** the heading at every width (`flex-col` on the band's header): the right half belongs to the globe. Both are held to `max-w-lg` (32rem) and balanced. Under them, in the content's order: the primary button, 48px tall like the hero's, and as wide as the column on phones; the line about copying, in `body-sm`; the email address and the phone number. Every word of the content is on the page.

**The two pills.** Each value sits in a `contact-pill`, the white surface with a hairline that the page uses for its light controls. The letters are `reach-email`, as in the hero, and so is the copy button. The link fills the pill up to that button, so the whole value is the target; a pill is 56px tall. The links carry no underline: each stands alone in a control, not in a sentence. The pills stand side by side from `sm:` and stack on phones. On a 320px phone the address keeps to one line, and the copy button may not shrink under its 44px (`shrink-0` in `CopyButton`).

**The globe** is the file the hero already loaded, so nothing new is fetched. `globe-horizon` (`globals.css`) sets its size (416px on phones, 544px from `sm:`, 768px from `xl:`) and hangs it from Ahmedabad's marker, which stands 64, 80 and 72px above the footer. It has no label: the footer says the place in words right below. **No dot sits under a word**, and each width gets there in its own way:

- On phones the globe rises under the pills, on the band's own bottom padding.
- From `sm:` it stands at the right and dissolves toward the text. On tablets the phone number's pill covers part of it, as the email pill does in the hero.
- From `xl:` it stands clear of the text. Only its top fades, so it never reaches into the space under FAQ.

**One thing moves:** the globe sinks its last 32px behind the footer as the page comes to its end (`globe-sink`, §Motion). It does not settle in, draw its orbit or beat: that moment belongs to the first screen.

### Badges, avatars, logos, dates

- `badge-pill` — stack chips on project cards and in the Services product card. No band has a label above its heading.
- `avatar-circle` — `size-9` circle: a photo, or initials in ink on the circle's own `gray-100` (16.28:1, the pair the Services chat bubble uses). The initials circle takes no colour: violet, the last one in use, went with the Testimonials redesign, because the page has one accent and green means live.
- `tech-logo*` — three height tiers (24/32/40px, inside the 64px `tech-tile`) assigned by aspect ratio, because a single height makes wide marks read ~85% larger than tall ones (apparent size ≈ √(width × height)). The tiers and the square were measured together — **change one and re-measure all four.**
- `company-logo` — experience wordmarks in a fixed 112×28 `object-contain object-left` box, so a 4.4:1 wordmark doesn't render at twice the width of its neighbours. It carries no colour: the marks keep their own.
- `date-range` — the dates under each role's line in Experience: Geist Mono, so the three rows line up letter for letter; `gray-700` because a tenure is information, not fine print (10.3:1 on the white card). `date-length` lifts the length beside them to ink and medium weight.

### Footer family

`footer` is the page's full stop: `ink` with `gray-400` text. Inside it: `wordmark-dark`, `footer-heading` (white), `footer-link` + `footer-link-hover` (white), `footer-divider` (`white/10`) above the copyright line, and `availability-pill-dark` — `white/10` over the ink; it deliberately sets no text colour, inheriting the footer's `gray-400` so its label can set its own tone. Selected text is ink on white here: the page's own selection colour is ink and would not show.

**Six equal columns from `lg:`**: the name block takes two, Sections two, Connect and Resources one each, with the first line of every part on one baseline. Between `md:` and `lg:` the name block lies on its side above the other four columns, the name and tagline at the left, the place and the availability pill at the right. On phones there are two columns: the name block, then Sections, each across both, then Connect beside Resources. A list of more than four links runs on in a second column; `site-footer.tsx` decides that by count, never by name, and it stays one list in the content's order.

**Every link in the columns is 44px tall and at least 44px wide.** The rows touch: the text stays 14px, and each link owns the space around it. The one link in the copyright sentence is underlined and as tall as its text, like every link inside a sentence.

### Phone menu

Below `md:` the links live in a native `<dialog>` (no React open state) that covers the whole screen. Its top row repeats the header's wordmark and photo at exactly the same place, so they seem to stay while the rest changes — which is also why the menu only fades and never moves. The name has the dots behind it, as in the header on the first screen.

**The globe fills the space above the links.** It is the hero's globe in the hero's place (`globe-frame`, with `globe-menu` on top), standing still: opened at the top of the page, only the words seem to change. The hero's location label stands under the marker at every width (`globe-pin`, placed by `globe-menu-label`). Where the hero lets the marker run off the screen or close to its edge (under 360px wide, and from `sm:` up), the menu's globe stops with the marker straight above the label's right end. Where there is no room for both (`short:`), the globe and the label are left out and the links come first: in a window under 544px tall, under 640px tall from `sm:`, or narrower than 20rem, as a phone with a bigger default font is.

The links are `title-lg` in the header's body grey, in 56px rows with a hairline between them. The section in view is in ink, and the header's section line (`nav-track`, `nav-fill`) runs along the bottom of its row. The secondary and the primary button share the last row, and stack when a bigger default font in the browser makes them too wide for it. Everything to tap sits at the bottom, near the thumb, on `menu-ground`, the page colour that covers the dots, and scrolls together on a short screen.

### Focus & skip

The spec documents focus states because keyboard users need them: `focus-ring` (2px `ink` outline, offset 2) on light surfaces, `focus-ring-dark` (white) on dark, `focus-ring-inline` (adds `rounded-sm`; a caller's own radius wins via `twMerge`) on inline links. A link inside a sentence adds `focus-ring-prose`, which sets the offset to 0: at offset 2 the outline reaches 4px out, the width of a word space, and touched the word before the link. Measured at 16px text: 2px of clear space on each side. A full stop right after a link still meets the outline. An FAQ row and a phone menu row wear the same pair: at offset 2 their hairlines would show inside the outline. So do the links in Contact's pills: their outline then runs along the pill's edge. `skip-link` is the sr-only-until-focused jump to `#main`. `skip-target` takes the browser outline off `<main>` once the skip link focuses it: it is not a control, and the default blue ring would frame the whole page.

## Motion

All motion is CSS — keyframes and utilities in `globals.css`, applied behind `motion-safe:`; a global reduced-motion kill switch zeroes durations. It cannot stop a scroll-driven animation, which has no duration, it does not zero delays, and it does not reach `::details-content` (an engine that does not know that name would drop the whole rule) — those must sit behind `motion-safe:` or a media query themselves, as an FAQ answer's unrolling does. The one exception is `hero-in-view`, which moves nothing (see Header).

**The first screen has one authored moment**, in this order: the hero's rows rise, the globe settles, its orbit line draws, and Ahmedabad's ring beats three times as its label rises. Then everything rests: endless motion would break WCAG 2.2.2. With reduced motion nobody gets these classes, and everything is in place at first paint.

| Animation | Consumer | Notes |
|---|---|---|
| `rise`, `rise-solid` (through `rise-stagger`) | The hero's six rows | Each row rises 14px, 80ms after the one before. Rows 3 to 6 also fade in. The headline and the subhead do not: a row that starts invisible is not counted as painted until its fade begins, and measured, the largest paint (LCP) then came 134ms after the first paint instead of with it |
| `globe-settle` | The hero's globe | Fades in and settles from 96% to full size over 1.6s |
| `orbit-trace` | The hero's orbit line | Draws the 46% of the orbit in front of the globe, from 0.5s |
| `marker-ping` | Ahmedabad's ring in the hero | Three beats from 1.5s, then still. The beat is a second ring (`globe-ping`), invisible at rest, so the still ring never jumps when it ends. It animates the radius, not the scale, so the stroke stays thin |
| `rise` (through `animate-rise-late`) | The location label, from `xl:` | Rises in at 1.5s, with the first beat |
| `wave` | Hero 👋 | Runs 3× on load, replays on hover; `wave-origin` pivots at the wrist (70%/70%), not the glyph centre |
| `icon-pop` | Copy button ✓ | Overshoots to 1.15 before settling; a plain scale-to-1 reads as a fade, not a confirmation |
| `::details-content` transition (in `faq-row`) | An FAQ answer | The answer's box grows from its first line to its full height in 0.3s; closing, the grey line comes back once the answer has rolled up. `interpolate-size: allow-keywords`; Chromium animates, elsewhere it snaps — acceptable degradation. With reduced motion it snaps too |
| `hand-back` | The finished card on the right of each service card's handover area, from `md:` | Scroll-driven by each card's own `view()`: slides 24px in from the left, uncovering the line that joins it to its sheet, and is at rest once fully on screen; static where unsupported. The lines sit outside the card and stay still. It needs the service card to clip with `overflow-clip` (§Services) |
| `print-settle` | About's two prints | Scroll-driven by each print's own `view()`: it turns into its tilt and rises its last 16px as it scrolls in, and is at rest once fully on screen; at rest from the start with reduced motion and where unsupported. No ancestor of a print may clip with `overflow-hidden` |
| `span-draw` | The ink part of each role's line in Experience | Scroll-driven by the line's own `view()`: it draws from its first month to its last as the row scrolls in, and is whole once the line is a quarter of the way up the window; whole from the start with reduced motion and where unsupported. The range is not `entry`: the line is 6px tall, so its whole entry is over in 6px of scrolling. No ancestor of a line may clip with `overflow-hidden` |
| `globe-sink` | Contact's globe | Scroll-driven by the globe's own `view()`: it sinks its last 32px as it scrolls in. Its lower part lies under the footer, which is taller than that part at every width, so it is at rest before the page ends; at rest from the start with reduced motion and where unsupported. No ancestor of the globe may clip with `overflow-hidden` |
| `<dialog>` transition | Phone menu | Fades in and out in 0.2s (`transition-discrete`, `starting:`); nothing in it moves |
| `shot-wake` (through `shot-defer`) | Product screenshot boxes in Work, the two pictures in About | Moves nothing. Four seconds after the page opens it switches a skipped box to an ordinary lazy picture (§Work). It is a delay, so the reduced-motion rule leaves it alone |
| `nav-current`, `nav-track`, `nav-fill` | The section links of the header and the phone menu, and the line under them | Scroll-driven view-timeline scroll-spy; `:target` fallback for Firefox / reduced motion |
| `header-line`, `brand-name`, `brand-photo` | Header | Scroll-driven by the hero photo: the background and line fade in, the wordmark moves 48px aside, then the header's copy of the photo rises at scroll speed and arrives as the hero's copy leaves |
| `hero-in-view` | Header row | Moves nothing; it sets a flag. While the hero's email pill is in view, the `hero-in-view:` variant keeps the CTA outlined and the dot hidden |

**Work has no entrance animation.** Its cards answer the pointer and the keyboard and are otherwise still: the first screen already has its moment, and anything that fades in from nothing is counted as painted late.

**Testimonials does not move at all.** It is a band for reading and its cards are not links. The hero, Services and About already move, and one more scroll effect with nothing to say would be decoration.

**Stack does not move either.** It is a list to scan, between a band that draws its lines and one that opens and closes. Its squares are not links and do not answer the pointer.

## Interaction states

Hover feedback follows three hard rules:

1. **Colour (or opacity) shifts, and two lifts.** No `hover:scale-*`. The dark button lifts 1px (`button-primary-hover`), and a product card lifts 4px and takes `shadow-float` (`project-card-hover`); both lifts sit behind `motion-safe:`, and nothing else moves or grows. A card never takes the pointer itself: a still wrapper around it does, so a card cannot slide out from under a pointer resting on its edge. With reduced motion the card keeps its shadow and colour change and loses only the lift. The hero 👋 replays its wave on hover — it is decoration, not feedback on a control.
2. **Every hover token carries its own transition** — `transition-colors`, or the matching one where something other than a colour changes (`button-primary-hover`, `wordmark-hover`, `project-card-hover`, and `faq-toggle`, whose arrow also turns). The reduced-motion kill switch zeroes the transition; Tailwind v4 gates `hover:` behind `@media (hover: hover)`, so touch devices never see a stuck state.
3. **Hover never carries meaning alone.** Underlines that distinguish links stay permanent; hover only reinforces.

| Key | Consumers |
|---|---|
| `button-primary-hover` | Primary buttons |
| `button-secondary-hover` | Secondary + icon buttons |
| `link-hover` | Nav/inline links, text-link buttons, social icons (light) |
| `category-tab-hover` | Header nav links and the resume link |
| `header-cta` | Header CTA while it is outlined — the secondary button's hover; once dark it uses the primary ladder |
| `footer-link-hover` | Footer links, social icons (dark) |
| `wordmark-hover` | Header wordmark — opacity, not colour: it is already ink, and a grey step would read as a weight change |
| `project-card-hover` | Product cards — the 4px lift and `shadow-float`, for the pointer and for keyboard focus. `has-focus-visible`, not `focus-within`: a mouse click focuses the link too, and the card would still be lifted when the visitor came back from the new tab. The address turns from `gray-700` to ink (`address-text`) and the link's arrow nudges on the same trigger |
| `faq-toggle` | The circle round an FAQ row's arrow — the secondary button's hover, while a pointer is anywhere on the row's control |
| `project-link-hover` | The link on a product card — it stays ink: its click area is the whole card, so `link-hover`'s grey would dim it whenever the pointer is anywhere on the card |

Because hover took `gray-800`, press moved one step further down the ladder: rest `ink` → hover `gray-800` → press `gray-700`. The copy button's `icon-pop` is a state-change confirmation, not a hover — same feedback budget, different trigger.

## Accessibility rules

The consolidated hard rules, each grounded in a measurement or WCAG criterion above:

- `gray-500` only on the page and on white, never below `text-sm`, never on dark surfaces (§Colour).
- Muted text in the footer is `gray-400`.
- Tappable targets are ≥ 44px (primary and secondary buttons, `button-icon-touch`, social links, product cards (the whole card is the link), FAQ rows (the whole row is the control, except an open answer), the header's resume link, the hero's "See my work" link, the links in Contact's pills, the links in the footer's columns, the phone menu's links); the 36px `button-icon-circular` is for non-tappable/compact contexts only.
- Links inside body copy carry a permanent underline (WCAG 1.4.1).
- Every focusable element gets a visible `focus-visible` outline from the `focus-ring` family; the page starts with `skip-link`.
- `colorScheme` stays `light` — the dark footer is content, not a theme.
- The big-screen root size is in %, so a bigger browser default font still wins, and browser zoom still enlarges text: on big screens text reaches 2× by 250–300% zoom, inside every browser's range. Check Safari's zoom by hand after changing that rule.

## Do / Don't

**Do**

- Keep the action layer monochrome: `ink` buttons, `ink` headlines.
- Put every display headline in `font-display font-semibold`; body in `font-sans`. Bigger before bolder.
- Keep every band on the one page colour; end with the dark footer.
- Show real artifacts — screenshots under their live address, real dates, real logos — instead of decoration.
- Measure contrast before introducing any new tone/surface pair; record the ratio in `tokens.ts`.
- Let motion come to rest: the first screen's moment plays once.

**Don't**

- Don't add a second dark surface, or accent colour on any CTA.
- Don't use `font-bold` or heavier for display type, or `tracking-tighter` anywhere.
- Don't use `shadow-float` on anything but the hero's email pill and a product card that is pointed at or focused.
- Don't put a small label above a band's heading.
- Don't move or grow anything on hover, apart from the dark button's 1px lift, a product card's 4px lift and the hero 👋's wave.
- Don't fade Work in, and don't let a product screenshot load with the first screen or sit on a phone's first screen: each one delays the page's largest paint.
- Don't bring back a frame around a screenshot or a band of client logos.
- Don't let a dot sit under text: fill the surface, or give the text `dot-shield`. The one exception is the name in the header and in the phone menu, which is large and heavy enough.
- Don't clip a service card with `overflow-hidden`: its scroll slide stops (§Services).
- Don't tilt anything but About's two prints, and don't give About dots, green or a card around its text (§About).
- Don't give an initials circle a colour, and don't mark, shorten, reorder or correct a testimonial's words (§Testimonials).
- Don't recolour a company logo, don't type a date or a length by hand, and don't name an end of the ruler by year alone (§Experience).
- Don't put a Stack group in a card, don't recolour a tool logo, and don't make a tool a link or let its square answer the pointer (§Stack).
- Don't put an FAQ row in a card, don't write a separate short answer for its grey line (it is the start of the answer), and don't set `text-pretty` or `text-balance` on either (§FAQ).
- Don't give Contact's globe the hero's moment (settling, orbit, beats) or a label, and don't let its dots reach the words beside it (§Contact).
- Don't let the hero's headline or subhead start invisible: it delays the page's largest paint.
- Don't hand-write colour/type/radius/shadow/border utilities in sections or data-display files, and never write hex, `oklch()`, or arbitrary values (`p-[13px]`) anywhere in `src/` — `check-tokens` fails the build. Custom values get a name in `@theme` in `globals.css`.

## Responsive behavior

Tailwind's default breakpoints, plus `xs` (352px), which the header's CTA and the hero headline use.

| Range | What changes |
|---|---|
| < `md` | Header links move into the phone menu; all grids 1-up, product cards included; the two sides of a service card's handover stack, with one line pointing down between them; About's prints sit side by side over one column of text; testimonial cards stack upright, the quote above the person; an experience row stacks its logo, role, line of time and dates; Stack's groups stack, three squares to a row; the footer has two columns, with its name block and Sections across both |
| < `sm` | The hero's email pill is a card with two rows, and its facts stack; Contact's button takes the full width, its pills stack, and its globe rises under them |
| ≥ `xs` | The header's CTA shows once the hero has passed; on narrower phones it stays in the menu only, because photo, wordmark, button and menu icon do not fit on one line. The hero headline steps from 30px to 36px |
| ≥ `sm` | Hero headline 48px; its email pill is one pill and its facts share a line; the globe grows from 520px to 736px; About's quick bits go two to a row; Contact's pills stand side by side, with its globe at their right |
| ≥ `md` | Header links appear and the CTA is always there; hero headline 60px; product cards two to a row; Stack's groups share two columns, a group with more than three tools across both, and every group is one row of squares; testimonial cards lie on their side, the quote across two thirds and the person in the last; service cards put the two sides of the handover next to each other, joined by lines; Services, About, Testimonials, Experience, Stack, FAQ and Contact get their 32px top; About puts its first paragraph beside the prints and the rest under both, in two columns; an experience row puts its logo beside one column of words, line of time and dates; the footer's name block lies on its side above four link columns |
| ≥ `lg` | Hero headline 72px and the globe 896px; the resume link appears and the header takes 40px side margins; an experience row takes its three parts on one line, and the ruler of years appears in the card's last row; Stack's sentence moves beside its heading, set to the right; an FAQ row puts its answer beside its question instead of under it; About's text moves beside the prints in one column and its quick bits go three to a row; the footer's name block stands beside its link columns |
| ≥ `xl` | Hero headline 84px, the globe 1040px, and the location becomes a label on the globe; service cards move their words beside the handover area (one of three columns, as in Work's wide card — any earlier and the two sides of the handover get too narrow); product cards go three to a row, with the fourth wide on a row of its own; About's paragraphs 2 to 5 take two columns; testimonial cards share one row, four parts of ten for the longest quote and three for each of the others; Stack's groups share three columns, and the first lies on its side across all three; Contact's globe grows to 768px and stands clear of the words; header links get more space; and the whole page grows with the window: root font size 16px at 1280, 18px at 1920, 20px at 2560, at most 24px from 3840, less on wide but short windows (§Layout) |

Display type never changes at call sites — the ladder lives inside `typographyResponsive`. Images are static imports; `ProjectCard` requires an explicit `sizes` (only the layout knows the slot, and the numbers in `work.tsx` are measured); screenshots keep 16:9 (the wide card's box may grow a little taller than that beside long text, and then crops the right edge); About's prints keep 4:5, with measured `sizes` of their own in `about.tsx`; avatars stay circles.

## Iteration guide

1. **Restyle** = edit class strings in `tokens.ts`. **Typeface change** = edit the loaders in `src/app/fonts.ts` (the three `--font-*` lines in `globals.css` are aliases of them). Then `npm run verify`.
2. **The check-tokens contract:** the front matter's `typography:` and `components:` blocks must open this file and mirror the `tokens.ts` exports key-for-key — keys exactly 2-space indented, block headers at column 0. Values aren't diffed, but keep them byte-identical to `tokens.ts`: the script detects renames by matching values, and a drifted copy disarms that. `typographyResponsive` must expose exactly the `typography` key set. `overrides` and `layout` are not machine-checked.
3. **Adding or removing a key** = edit `tokens.ts` and this front matter in the same change.
4. The body of this spec references token keys and never repeats class strings — keep it that way; a second copy is a copy that drifts.
5. When a value needs a why (a ratio, a calibration, a browser quirk), the why lives as a comment next to the value in `tokens.ts`.

## Appendix — overrides & layout index

Purpose index for the keys outside the machine-checked maps. Class strings and their rationale comments live in `src/design/tokens.ts`.

### `overrides` (89)

**Bands & shell** — `band-canvas` / `band-soft` / `band-dark` band surfaces · `band-padding` / `band-padding-compact` band rhythm · `container` the page column (72rem: 1152px at the 16px base, larger on big screens).

**Text roles** — `text-ink` / `text-body` / `text-muted` / `text-on-dark` / `text-on-dark-soft` the colour roles as classes (so `Text` never hard-codes one) · `wordmark` / `wordmark-dark` header/footer brand marks · `caption-muted` 12px meta at the `gray-700` floor · `card-meta` white-card meta (see §Colour) · `testimonial-quote` the testimonials' quotes, a step above body text and in ink · `about-lead` About's first paragraph and closing line · `date-range` / `date-length` tenure dates and the length beside them · `contact-link` the permanently underlined link.

**Hero & globe** — `hero-greeting` / `hero-subhead` the greeting line of the `<h1>` and the subhead · `hero-rule` / `hero-divider` the short rule and the divider in the links row · `reach-pill` / `reach-email` the email pill and the address in it, the second also in Contact · `globe-ink` / `globe-orbit` / `globe-ring` / `globe-marker` the globe's dots, its orbit line and Ahmedabad's ring and marker · `globe-ping` the ring's three beats · `globe-pin` the location label on the globe · `dot-shield` the page-coloured patch behind small text on dots, the globe's and a service card's.

**Contact** — `contact-pill` the pill around the email address and the phone number.

**Interaction deltas** — `button-primary-hover` / `button-primary-press` / `button-secondary-hover` / `button-disabled` button states · `link-hover` / `category-tab-hover` / `footer-link-hover` / `wordmark-hover` link states · `project-card-hover` / `project-link-hover` a product card's answer to the pointer and the keyboard · `control-radius` the control radius as a standalone key (the header's resume link, the hero's "See my work" link, the links in Contact's pills).

**Focus & touch** — `focus-ring` / `focus-ring-dark` / `focus-ring-inline` visible focus · `focus-ring-prose` the closer outline of a link inside a sentence, of a row in FAQ or the phone menu, and of a link in one of Contact's pills · `skip-link` skip to content · `skip-target` no outline on `<main>` after the skip · `button-icon-touch` the 44px tappable icon button.

**Hairlines & chrome** — `hairline-top` / `hairline-bottom` light dividers · `address-strip` / `address-text` the address line on top of a product card · `shot-tint` the tint behind a screenshot until its file arrives · `project-window-wide` the line that closes the wide card's screenshot column · `photo-print` / `photo-frame` the white edge of an About print and the clip of the picture inside it.

**Header** — `header-cta` the CTA's outlined look while the hero is in view · `nav-track` / `nav-fill` the line under the section in view · `presence-dot` the availability dot on the photo.

**Footer & availability** — `footer-divider` / `footer-heading` / `footer-link` footer internals · `availability-pill-dark` the footer pill · `availability-dot` / `availability-dot-muted` status dots.

**Logos** — `tech-logo` / `tech-logo-wide` / `tech-logo-narrow` the three heights of a stack logo · `tech-tile` the white square it sits on · `company-logo` experience wordmark box.

**Experience** — `career-track` / `career-fill` a role's place in the whole career, to scale: a row of dots and the ink line on it · `career-tick` / `career-end` the ruler of years under the rows: its ticks and the month at each end.

**FAQ** — `faq-toggle` the arrow at the end of a row, in its circle.

**Services** — `service-stage` the dotted handover area of a service card · `rough-sheet` / `rough-divider` the dashed handed-over side · `wireframe-line` / `wireframe-box` / `wireframe-photo` the parts drawn on it · `handover-line` the line from a sheet to what it became · `source-mark` words an answer was built from, marked on the sheet and in the answer · `chat-bubble` the question.

### `layout` (1)

`feature-grid-3` — the collapse from one to three columns, used today only by the `/tokens` gallery.
