---
version: "1.0"
name: sagarshah.dev
target: Tailwind CSS v4
description: The as-built design system of sagarshah.dev — a single-page portfolio on a white canvas with near-black actions, Bricolage Grotesque display type, an emerald-only accent, and exactly three dark surfaces (hero terminal, client logo band, footer). Every value is a stock Tailwind v4 class; the executable copy is src/design/tokens.ts, and the typography/components key sets below are machine-checked against it by scripts/check-tokens.mjs.

colors:
  primary: neutral-900
  primary-hover: neutral-800
  primary-press: neutral-700
  ink: neutral-900
  body: gray-700
  muted: gray-500
  hairline: gray-200
  hairline-strong: gray-300
  canvas: white
  surface-soft: gray-50
  surface-card: neutral-100
  surface-dark: neutral-950
  surface-dark-elevated: neutral-900
  disabled-surface: gray-200
  disabled-text: gray-500
  on-primary: white
  on-dark: white
  on-dark-soft: zinc-400
  on-dark-hover: zinc-100
  accent: emerald-500
  accent-on-dark: emerald-400
  dot-muted: gray-400
  avatar-orange: orange-400
  avatar-pink: pink-500
  avatar-violet: violet-600
  avatar-emerald: emerald-400

typography:
  display-xl: "font-display text-6xl font-bold leading-none tracking-tight"
  display-lg: "font-display text-5xl font-bold leading-none tracking-tight"
  display-md: "font-display text-4xl font-bold leading-tight tracking-tight"
  display-sm: "font-display text-3xl font-bold leading-tight tracking-normal"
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
  inline: rounded-md
  control: rounded-lg
  card: rounded-xl
  frame: rounded-2xl
  pill: rounded-full
  avatar: rounded-full

spacing:
  band: 24
  band-compact: 12
  card-lg: 8
  card-sm: 6
  gutter: 6
  footer-gap: 10

components:
  button-primary: "bg-neutral-900 text-white text-sm font-semibold leading-none px-5 py-3 h-11 rounded-lg"
  button-secondary: "bg-white text-neutral-900 border border-gray-200 text-sm font-semibold leading-none px-5 py-3 h-11 rounded-lg"
  button-icon-circular: "bg-white text-neutral-900 border border-gray-200 size-9 rounded-full"
  button-text-link: "bg-transparent text-neutral-900 text-sm font-semibold leading-none"
  text-link: "bg-transparent text-neutral-900 text-base font-normal leading-normal"
  top-nav: "bg-white text-neutral-900 text-sm font-medium leading-snug h-16"
  feature-card: "bg-neutral-100 text-neutral-900 rounded-xl p-8"
  feature-icon-card: "bg-white text-neutral-900 border border-gray-200 rounded-xl p-6"
  category-tab: "bg-transparent text-gray-500 text-sm font-medium leading-snug px-3.5 py-2 rounded-lg"
  avatar-circle: "bg-neutral-100 text-neutral-900 size-9 rounded-full"
  badge-pill: "bg-neutral-100 text-neutral-900 text-xs font-medium leading-snug px-3 py-1 rounded-full"
  footer: "bg-neutral-950 text-zinc-400 text-sm font-normal leading-normal py-16"
---

## Overview

sagarshah.dev is one page: nine in-page bands composed in fixed order in `src/app/page.tsx`, a black band of client logos between the first two, a sticky white header above them, and a dark footer that closes the scroll. The system is near-monochrome — near-black actions and ink on a white canvas, grey support text, white outlined cards — with **emerald as the only accent** (availability signals and the terminal's status lines). Display type is **Bricolage Grotesque** at `font-bold`; everything else is **Geist**; the hero terminal and browser-frame chrome are **Geist Mono**.

The page is light-only: `colorScheme` is hard-set to light, there is no dark mode and no `dark:` utility anywhere in `src/`. Exactly **three dark surfaces** exist — the footer, the hero terminal card and the client logo band under the hero. All three are deliberate, scarce signals; adding a fourth needs a reason as strong as theirs.

This file is the spec; the executable copy is `src/design/tokens.ts`. The `typography:` and `components:` maps in the front matter are mirrored key-for-key against that file by `scripts/check-tokens.mjs`, which fails `npm run verify` on any added, missing or renamed key. The rationale comments inside `tokens.ts` (contrast measurements, calibration notes) are part of this spec, not decoration.

## Colour

Every colour is a stock Tailwind v4 palette entry, used via `bg-`, `text-`, or `border-`. The system deliberately mixes two grey families: text uses the cool-tinted `gray-*` scale (`gray-700` body, `gray-500` muted) while surfaces use the pure `neutral-*` scale (`neutral-100` pills and avatars, `neutral-900` actions, `neutral-950` dark surfaces). The faint blue cast of body text against pure-grey surfaces is part of the look — don't collapse the families.

### Roles

- **Action ladder** — `neutral-900` rest, `neutral-800` hover, `neutral-700` press. Press sits one step past hover because a press state that matches hover is invisible while the pointer is on the button.
- **Ink / body / muted** — `neutral-900` headlines, `gray-700` running text, `gray-500` secondary text (usage rules below).
- **Surfaces** — `white` canvas, `gray-50` soft bands, `neutral-100` pills, avatars and the Services chat bubble (no grey card renders today), `neutral-950` the three dark surfaces, `neutral-900` elevated-on-dark (the footer availability pill).
- **Hairlines** — `gray-200` borders on light surfaces; `gray-300` for the secondary button's hover border, the browser-frame dots, the header's section line, the Services connector and filler lines and the career line in the experience cards; `gray-400`, dashed, for the Services sheets (decoration only — 2.49:1 on `gray-50`); `white/10` for dividers on dark surfaces (a solid grey line on near-black reads as a gap between panels, not a divider).
- **Accent** — `emerald-500` on light (availability dot, in the hero and on the header photo), `emerald-400` on dark (terminal status/glyphs). Nothing else is allowed to carry accent colour; the action layer stays monochrome.
- **Avatar tones** — `orange-400`, `pink-500`, `violet-600`, `emerald-400` initial-chip fills, the only place pastels appear.

### Measured contrast rules (hard rules, not guidance)

`gray-500` is the tightest tone in the system and carries three bans, all from measurement:

1. **White surfaces only.** `gray-500` measures 4.83:1 on `white` (passes WCAG AA's 4.5:1 with almost no margin) but **4.43:1 on `neutral-100` — fail**. On grey cards, meta text takes `gray-700` (9.45:1 there) instead. `card-meta` is therefore a white-surface key.
2. **Never below `text-sm`.** At 12px, 4.84:1 is the difference between readable and strained — `caption-muted` uses `gray-700` (10.3:1 on white). The `Text` primitive makes `caption` + `tone="muted"` a compile error.
3. **Never on dark surfaces.** On `neutral-950`, `gray-500` measures **4.1:1 — fail**. Muted tones inside the terminal, the logo band or the footer come from `zinc-400`.

On `neutral-950`, measured: `zinc-400` **7.5:1** (AA and AAA at any size), `white` **19.8:1**, `emerald-400` **11.4:1**, `emerald-500` only 8.0:1 — which is why the accent steps from 500 (light surfaces) to 400 (dark) for margin at `text-sm`.

Avatar tone foregrounds are chosen by measurement, not taste. Dark ink beats white on three of four: `orange-400` 7.54:1 (white 2.38), `pink-500` 5.00:1 (white 3.58), `emerald-400` 9.25:1 (white 1.94). On `violet-500` neither ink (4.07) nor white (4.40) reaches AA, so the fill itself is `violet-600`, where white measures **5.89:1** — the one place the palette moved a step for legibility.

## Typography

### Faces

| Role | Face | Loader | Notes |
|---|---|---|---|
| `font-display` | **Bricolage Grotesque** | `next/font/google`, variable `--font-bricolage`, axis `opsz` 12–96 | Optical sizing lets one file render correctly at 60px and 30px with no per-size hacks |
| `font-sans` | **Geist** | `next/font/google`, variable `--font-geist` | Body default on `<body>` |
| `font-mono` | **Geist Mono** | `next/font/google`, variable `--font-geist-mono`, `preload: false` | Terminal + browser-frame URL; not preloaded to keep mobile to two font fetches |

Loaders live in `src/app/fonts.ts`; `globals.css` maps them with `@theme inline`. The `inline` keyword is required — plain `@theme` emits a var-to-var indirection that resolves to nothing once the font classes move off `<html>`. Geist and Geist Mono share a cap height of 0.710em and x-height of 0.530em exactly, so inline `<code>` sits on the same optical line as body text with no size compensation.

### Display weight is `font-bold` — never `font-semibold`, never heavier

Bricolage's cap height is 0.660em — at identical `font-size` its capitals render ~7–9% smaller than the humanist sans faces this layout was scaled around, so weight 600 reads measurably lighter than intended. 700 restores the presence; 800 tips into bombast; **`font-black` is banned outright** — Bricolage's `wght` axis stops at 800, so 900 produces synthetic (fake) bolding. One weight across all four display sizes. When in doubt about emphasis: bigger before bolder.

### Tracking is size-conditional

| Size | Tracking |
|---|---|
| `display-xl` / `display-lg` / `display-md` (60/48/36px) | `tracking-tight` |
| `display-sm` (30px) | `tracking-normal` |

At 30px the `opsz` axis has already widened the fitting and opened the counters; layering −0.025em on top undoes that compensation. At 36px and above the axis tightens the drawing, so negative tracking reinforces it. `tracking-tighter` is banned at every size.

### The ladder

The 13 `typography` tokens in the front matter are the complete type system. Sizes: 60 · 48 · 36 · 30 · 24 · 18 · 16 · 14 · 12, at the 16px base: from a 1280px-wide window up, every one of them grows with the window (§Layout & band rhythm). One override steps off this ladder: `testimonial-quote` is 18px, and 20px from `xl:` (see §Testimonials). Tailwind's `text-*` classes carry their own default line-height, so every token writes `leading-*` after `text-*` — keep that order when editing values. The boundary is strict: display headlines are always `font-display`; body, buttons, nav and captions are always `font-sans`; never blur it.

Components consume `typographyResponsive`, not `typography` — same 13 keys (a hard gate in `check-tokens.mjs`), but the four display sizes carry their mobile-to-desktop steps inside the class string, so **no call site ever writes a breakpoint prefix for type size**:

| Token | Responsive string |
|---|---|
| `display-xl` | `font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-none tracking-tight` |
| `display-lg` | `font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-none tracking-tight` |
| `display-md` | `font-display text-2xl md:text-4xl font-bold leading-tight tracking-tight` |
| `display-sm` | `font-display text-2xl md:text-3xl font-bold leading-tight tracking-normal` |

## Layout & band rhythm

- **Container:** `max-w-7xl` (80rem: 1280px at the 16px base) with `px-4 sm:px-6 lg:px-8`, via the `container` override. 7xl was chosen over 6xl so the hero terminal and project cards render larger; inner text caps (`max-w-lg`–`max-w-4xl`) keep line lengths readable; FAQ answers use `max-w-lg`, about 70 characters a line.
- **Big screens:** from a 1280px-wide window up, the whole page grows with the window instead of sitting in a 1280px strip between wide empty margins. `globals.css` sets the root font size: 16px up to 1280px wide, then 18px at 1920, 20px at 2560 and at most 24px (3840 and up). Every Tailwind size, space and max-width is in rem, so type, spacing, the page column and the header grow as one: the page at 2560 is the page at 1280, bigger. A height limit (`1.8vh`) makes the page grow less on wide but short windows, so wherever it grows (from about 890px tall) the first screen still shows the logo band with as much grey under it as white above it. Phones, tablets and laptops up to 1280px wide do not change. Every pixel value in this file is at the 16px base.
- **Base unit:** Tailwind's 4px. Steps in use: 1 · 1.5 · 2 · 3 · 4 · 6 · 8 · 10 · 12 · 16 · 24.
- **Band padding:** `py-24` (`band-padding`); `py-12` (`band-padding-compact`) where a band needs to sit tighter. The hero alone halves its top padding below `md:` (`pt-12`), so a phone's first screen reaches the terminal. From `lg:` on a short laptop or tablet window (the `short:` variant in `globals.css`: 672–843px tall from 1280 wide, 704–872px from 1052 to 1279, 736–899px from 1024 to 1051) the hero halves both its paddings and Services its top padding, so the whole logo row fits on the first screen and the spaces above and below the band still match. On shorter windows the hero keeps 96px and the band starts at or just under the bottom edge, never cut through its label or logos.

### Band order and surfaces

| # | Band | id | Surface |
|---|---|---|---|
| — | Header | — | white, sticky, `h-16` |
| 1 | Hero | `hero` | canvas |
| — | Trust bar | — | dark (`neutral-950`) |
| 2 | Services | `services` | soft |
| 3 | Work | `work` | canvas |
| 4 | About | `about` | soft |
| 5 | Testimonials | `testimonials` | canvas |
| 6 | Experience | `experience` | soft |
| 7 | Stack | `stack` | canvas |
| 8 | FAQ | `faq` | soft |
| 9 | Contact | `contact` | canvas |
| — | Footer | — | dark (`neutral-950`) |

**Rule: never two consecutive bands with the same surface colour.** The strict canvas/soft alternation is the page's pacing, and the dark footer is its full stop. The trust bar is the one extra band: the client logos on `neutral-950`, between the white hero and the grey Services. It is not a `Section` and has no id or nav link, so it takes no part in the alternation — and because it is dark, it never puts two bands of one colour next to each other.

### The six layout tokens

Only the responsive collapses this spec names are tokenised, in the `layout` export: `hero-grid` (12-col, 7/5 split via `hero-col-content` / `hero-col-mockup`), `feature-grid-3` (1 → 2 → 3 columns), `feature-grid-2` (1 → 2), `footer-grid` (2 → 3 → 4; the brand block spans the full row below `lg:`). Every other grid, flex and gap utility is hand-written in section files on purpose — layout beyond these six is **outside the token contract**, and a future change to the band grid system will require section edits.

## Radius & elevation

| Role | Class | Use |
|---|---|---|
| Focus inline | `rounded-sm` | Default radius on `focus-ring-inline` so inline-link outlines aren't hard rectangles |
| Inline | `rounded-md` | Browser-frame URL pill |
| Control | `rounded-lg` | Buttons, browser frame, FAQ summary outline and the header's resume link (`control-radius`) |
| Card | `rounded-xl` | All cards |
| Frame | `rounded-2xl` | Terminal frame, about-photo frame |
| Pill / avatar | `rounded-full` | Badges, avatars, dots, icon buttons |

Elevation is nearly flat: hairline borders on white cards, no shadow on grey cards, and a single `shadow-md` on the terminal frame. Never go above `shadow-md`; no neumorphism, no glassmorphism. Two structural rules:

- **A card is either grey with no border, or white with a `gray-200` border — never a grey surface with a border on top.**
- **Dark surfaces are borderless.** On near-black, contrast does the elevation work and a border reads as a seam; separation inside them comes from `white/10` hairlines.

## Components

Class strings live in the front matter above and in `src/design/tokens.ts` — the body of this spec references keys and never re-quotes strings, so there is exactly one copy to drift.

### Header

Sticky `top-nav` (white, `h-16`). Left: the wordmark (`wordmark` — display face at `font-semibold`, the one non-bold display use, because at 18px bold Bricolage reads clenched). Middle, from `md:`: five `category-tab` links straight on white (Services, Work, About, Testimonials, Experience), each 44px tall. Right: resume `button-text-link` (from `lg:`, in a 44px-tall box like the links) and the CTA (from `xs:`).

**The header takes over what the hero leaves behind.** It never shows something the hero is still showing:

| | While the hero is in view | Once it has scrolled behind the header |
|---|---|---|
| Edge | No line; header and hero are one white surface | `hairline-bottom` |
| Photo | Not shown; the wordmark sits at the left edge | The hero's photo stays in the header, and the wordmark has moved aside for it |
| Availability | Not shown | `presence-dot` on the photo, only while available |
| CTA | Outlined (`header-cta`); not shown at all on phones | `button-primary` |

So there is one dark button to press at a time: the hero's, then this one. Browsers without scroll timelines and the 404 page get the line and the dark button from the start, and no photo. Reduced motion also gets the line from the start and no photo, but the button still waits for the hero's own button to leave: that switch (`hero-in-view`) moves nothing, so it runs for everyone.

The "current section" highlight is not a class: each band publishes a CSS view timeline and the matching label runs the `nav-current` colour animation in `globals.css` (with a `:target` fallback for engines without scroll timelines). Under the label, on the header's bottom edge, a 2px line shows how far through the section the page is: `nav-track` is the whole section, `nav-fill` the part already passed. The label's ink carries the meaning; the line only adds to it. Hover ink comes from `category-tab-hover`.

### Hero & terminal

7/5 split (`hero-grid`). The content column is five rows on one left edge:

1. Avatar + `badge-pill` eyebrow.
2. The `display-xl` h1 (with the waving 👋, see Motion).
3. `hero-subhead` (the only 18px-normal text in the system — no ladder token is 18px + normal weight; `gray-700` body tone, like every other subhead), balanced so no line ends on one or two words. It never repeats the role or the city: the eyebrow and the location row already say them.
4. Actions: primary + secondary buttons and, from `sm:`, the two social icons.
5. Facts: availability (`availability-dot` emerald with an `animate-ping` ring while available, `availability-dot-muted` grey otherwise) and location — on one line from `sm:`, stacked below it. The dot sits in a box as wide as the location pin, so the two labels start at the same place when stacked.

On phones the social icons sit at the end of the availability line instead, because next to the buttons there is no room. **Keep the column to five rows:** it is then short enough that the terminal, centred beside it, starts level with the headline. A sixth row pushes the terminal down and the trust bar out of the first screen.

The mockup column is `terminal-frame` — the site's second dark surface and the hero's brand artifact: a CLI transcript typed out character by character. It reuses the footer's surface family: `neutral-950` ground, `zinc-400` soft text, `white/10` hairline bar, borderless. Line tones: commands `white`, status/glyphs `emerald-400`. The three bar dots are monochrome `white/15`, not traffic-light colours — decoration must not compete with the page's single accent. The §Colour dark-surface rules apply verbatim: no `gray-500`-based token may appear inside it. The typing animation cuts a line off rather than wrap it, so below `sm:` the terminal's sides are 16px instead of 24px and below `xs:` its text is 12px: every line fits from 320px up.

The trust bar follows the hero as a band of its own (`band-dark`) — the site's third dark surface, on the same `neutral-950` as the footer and the terminal. It holds a `body-sm` label in `zinc-400`, in sentence case like every other label on the page, and the five client logos in white. From `xl:` the label sits left of one row of logos; from `lg:` the logos are one row with the label above them; below that they wrap, three to a row from `sm:` and two on phones, centred in their columns. **The band has no margin of its own: the hero's bottom padding above it and Services' top padding below it are the same 96px (`band-padding`; 48px each on a short window, see §Layout), so the white space over the band and the grey space under it always match.** Never give the band a margin, and never shorten one of those two paddings without the other. Inside the band the space above the first line and under the last logo also measure the same; below `xl:` that takes `pb-6`, because the last row of links is 44px tall and the logos in it are only 20–28px. Each logo with a case study is one link to `#work` in a 44px-tall box: on hover it dims (`client-logo-hover`), on focus it gets the white ring (`focus-ring-dark`). Shosho has no case study, so it is plain, with no link and no hover. The logo files are drawn in grey; `client-logo-on-dark` turns them white with a filter that keeps any white parts inside a logo dark — read its comment in `tokens.ts` before changing it, and check any new logo file that has more than one tone. From `lg:` the whole logo row is on the first screen of any window from 672px tall (704px from 1052 to 1279 wide, 736px below that), because short windows halve the hero's padding; shorter windows end above the band. The three `client-logo*` heights (20/24/28px) were set by rendering every mark at a common height, measuring its wordmark ink, and scaling to a shared 70% cap — the step is stored per mark in `TRUST_BAR.marks`, not derived at render time. **Change one height and re-measure all three.**

### Buttons & links

Four button variants, all from the `Button` primitive: `button-primary`, `button-secondary`, `button-icon-circular`, `button-text-link`. Interactive states are **prefixed delta keys**, not separate full recipes: `button-primary-hover` (`neutral-800`), `button-primary-press` (`neutral-700`), `button-secondary-hover` (`gray-50` fill + `gray-300` border), `button-disabled`. The primary ladder exists because hover occupies the old press colour — see §Interaction states.

Touch targets: `button-icon-circular` is 36px and reserved for non-tappable/compact contexts; anything actually tappable uses `button-icon-touch` (`size-11`, 44px). 44px is the house rule (WCAG 2.5.5, AAA); AA (2.5.8) asks for 24px. The copy buttons in Contact are the live consumer.

Inline links: `text-link` (via the `Link` primitive) for prose links; `contact-link` adds a **permanent** `underline underline-offset-4` — a link distinguished from surrounding body copy by colour alone fails WCAG 1.4.1 (Use of Colour), so the underline never moves to hover-only. Hover adds a colour shift on top (`link-hover`); it never carries the distinction by itself.

### Cards

Two card surfaces, one primitive (`Card`):

- **muted** = `feature-card` — `neutral-100`, no border, `p-8`. No consumer on the page today: Stack and Contact dropped their boxes (each Stack group sits under a `hairline-top`, like Testimonials).
- **outlined** = `feature-icon-card` — white, `gray-200` border, `p-6`. Project cards, experience rows, the finished side of each Services row.

Padding variants ride `className` and win via `twMerge`: **project cards drop to `p-4` below `md:`**, so the screenshot keeps a little more width on a phone. White outlined cards signal artifacts (real screenshots, real dates); editorial groups (Stack, Testimonials) sit under a `hairline-top` instead of in a box.

Meta text on cards follows the §Colour rule: `card-meta` (`gray-500`) only on white cards; on `neutral-100` use `body-sm` with its `gray-700` default.

### Services rows

Each service is one row: its title and one line, what the client hands over, and what they get back. The two sides never swap surfaces. What is handed over is a `rough-sheet` — a dashed outline with no fill, drawn straight on the band — filled with `wireframe-line`, `wireframe-box` and `wireframe-photo`, split by `rough-divider`, with `source-mark` on the words an answer is built from. What comes back is an outlined white card; a question inside it sits in a `chat-bubble`. `connector` is the thin line that leads from one side to the other: across from `md:`, down on phones.

Every example is real — the resume, MokoBoko, the owner's own contact card — so a white card keeps meaning "artifact" here too. The wireframe and the finished card share one layout; change them together.

### Experience cards

One outlined card per role, newest first, in a `max-w-4xl` column. A card has three parts: the company logo, the role with **one line** about it, and the dates. The logo is the only place the company is named, so the name is its alt text. The long version of each role is not on the page: it is in the resume and in `/llms.txt`.

Above the dates sits the career line. `career-track` is the whole career, from the first role's first month to today; `career-fill` is this role, drawn to scale. All cards share that scale, so the ink parts step from right to left down the list. It is the header's `nav-track` / `nav-fill` pair, used for time. The three parts of the line get their widths from month counts set inline, because those counts change every month. **The line is only a picture** (`aria-hidden`): under it `date-range` gives the dates in words and `date-length` the length.

Three columns from `lg:`; between `md:` and `lg:` the line and its dates sit under the words; on phones everything stacks. The band ends with one sentence that links to the resume, underlined like every link inside a sentence.

### Testimonials

**Not cards.** Each testimonial sits under a `hairline-top`: the person first (avatar, `title-sm` name, `body-sm` title in `gray-500`, which the white band allows), then the quote in `testimonial-quote`, a step above body text and in ink. The names line up across the top, so a quote can end at any height without leaving empty box space. The curly quote marks come from the layout; the content keeps the authors' exact words and nothing else.

One column capped at `max-w-2xl` until `lg:` (across a tablet's full width a line runs past 100 characters), then three columns with `gap-x-12`, twice the card grids' gap, because no box separates them. There is no two-up step: it would leave one person alone on a row. On phones `gap-y-8` matches each item's `pt-8`, so every line has the same 32px above and below it.

### Browser frame

Project screenshots sit inside `browser-frame` — fake, `aria-hidden` browser chrome: `rounded-lg` `gray-200` border, `h-9` `gray-50` bar with three `gray-300` dots, and a mono URL pill (`browser-frame-url`, `gray-700` per the 12px floor). The frame is the "this is a real shipped product" signal; screenshots stay 16:9.

### Badges, avatars, logos, dates

- `badge-pill` — the hero eyebrow, and stack chips on project cards and the Services product row. Band eyebrows are plain `body-sm` text, not pills.
- `avatar-circle` — `size-9` circle: photo, or initials over one of the four measured `avatar-tone-*` fills.
- `tech-logo*` — three height tiers (24/32/40px against the fixed 40px `tech-logo-slot`) assigned by aspect ratio, because a single height makes wide marks read ~85% larger than tall ones (apparent size ≈ √(width × height)). The tiers were measured together — **change one and re-measure all four.**
- `company-logo` — experience wordmarks in a fixed 128×40 `object-contain object-left` box, so a 4.4:1 wordmark doesn't render at twice the width of its neighbours.
- `date-range` — the dates under each experience card's line: `tabular-nums` so the three line up digit-for-digit; `gray-700` because a tenure is information, not fine print. `date-length` lifts the length beside them to ink and semibold.

### Footer family

`footer` is the page's full stop: `neutral-950`, `zinc-400` body, `py-16`, on the `footer-grid` (2 → 3 → 4 columns). Inside it: `wordmark-dark`, `footer-heading` (white), `footer-link` + `footer-link-hover` (`zinc-100`), `footer-divider` (`white/10`) above the copyright line, and `availability-pill-dark` — a `neutral-900` pill that deliberately sets no text colour, inheriting the footer's `zinc-400` so its label can set its own tone.

### Phone menu

Below `md:` the links live in a native `<dialog>` (no React open state) that covers the whole screen. Its top row repeats the header's wordmark and photo at exactly the same place, so they seem to stay while the rest changes — which is also why the menu only fades and never moves. Links are `title-lg` in `text-muted`, with the section in view in ink, in 56px rows; the standard secondary and primary buttons follow. Everything to tap sits at the bottom, near the thumb, and scrolls together on a short screen.

### Focus & skip

The spec documents focus states because keyboard users need them: `focus-ring` (2px `neutral-900` outline, offset 2) on light surfaces, `focus-ring-dark` (white) on dark, `focus-ring-inline` (adds `rounded-sm`; a caller's own radius wins via `twMerge`) on inline links. `skip-link` is the sr-only-until-focused jump to `#main`. `skip-target` takes the browser outline off `<main>` once the skip link focuses it: it is not a control, and the default blue ring would frame the whole page.

## Motion

All motion is CSS — keyframes and utilities in `globals.css`, applied behind `motion-safe:`; a global reduced-motion kill switch zeroes durations (including the FAQ's `::details-content` slide). It cannot stop a scroll-driven animation, which has no duration — those must sit behind `motion-safe:` or a media query themselves. The one exception is `hero-in-view`, which moves nothing (see Header).

| Animation | Consumer | Notes |
|---|---|---|
| `wave` | Hero 👋 | Runs 3× on load, replays on hover; `wave-origin` pivots at the wrist (70%/70%), not the glyph centre |
| `typewriter-*` | Terminal lines | Per-line reveal: width animates 0 → `chars × 1ch` with `steps(chars)`, driven by `--typewriter-delay/duration/steps` custom properties `TerminalFrame` sets inline. `backwards` fill (not `both`) on purpose: Geist Mono loads `preload: false`, and a persisted end width would freeze a `ch` value snapshotted against the fallback font |
| `terminal-blink` | Terminal cursor | `step-end` — the hard on/off is what reads as a cursor. Blinks 4 times, then stays solid: endless blinking would break WCAG 2.2.2 |
| `icon-pop` | Copy button ✓ | Overshoots to 1.15 before settling; a plain scale-to-1 reads as a fade, not a confirmation |
| `animate-ping` (built-in) | Availability dot | Only while available |
| `::details-content` transition | FAQ accordion | `interpolate-size: allow-keywords`; Chromium animates, elsewhere it snaps — acceptable degradation |
| `hand-back` | Finished cards in the Services rows, from `md:` | Scroll-driven by each card's own `view()`: slides 24px in from the left and is at rest once fully on screen; static where unsupported |
| `nav-current`, `nav-track`, `nav-fill` | Header labels and the line under them | Scroll-driven view-timeline scroll-spy; `:target` fallback for Firefox / reduced motion |
| `header-line`, `brand-name`, `brand-photo` | Header | Scroll-driven by the hero photo: the line fades in, the wordmark moves 48px aside, then the header's copy of the photo rises at exactly scroll speed, so it and the hero's copy look like one photo that stays |
| `hero-in-view` | Header row | Moves nothing; it sets a flag. While the hero's "available" row is in view, the `hero-in-view:` variant keeps the CTA outlined and the dot hidden |

Reserve keyframes — defined in `@theme`, unreferenced by any TSX: `sheet-in`, `sheet-out`, `fade-out`, `marquee` (the phone menu uses a discrete transition instead; there is no marquee). `fade-in` looks unreferenced too but is consumed inside the typewriter utilities.

## Interaction states

Hover feedback follows three hard rules:

1. **Colour (or opacity) shifts only.** No `hover:scale-*`, no `hover:-translate-*`, no `hover:shadow-*`. Nothing moves, lifts, or grows. One exception: the hero 👋 replays its wave on hover — it is decoration, not feedback on a control.
2. **Every hover token carries its own transition** — `transition-colors`, or the matching one where the shift is not a colour property (`wordmark-hover`, `client-logo-hover`). The reduced-motion kill switch zeroes the transition; Tailwind v4 gates `hover:` behind `@media (hover: hover)`, so touch devices never see a stuck state.
3. **Hover never carries meaning alone.** Underlines that distinguish links stay permanent; hover only reinforces.

| Key | Consumers |
|---|---|
| `button-primary-hover` | Primary buttons |
| `button-secondary-hover` | Secondary + icon buttons |
| `link-hover` | Nav/inline links, text-link buttons, social icons (light) |
| `category-tab-hover` | Header nav links |
| `header-cta` | Header CTA while it is outlined — the secondary button's hover; once dark it uses the primary ladder |
| `footer-link-hover` | Footer links, social icons (dark) |
| `wordmark-hover` | Header wordmark — opacity, not colour: it is already ink-black, and a grey step would read as a weight change |
| `client-logo-hover` | Trust-bar logos — opacity, the same step as `wordmark-hover`: the marks are image files that a filter has already turned white, so there is no colour left to step |

Because hover took `neutral-800`, press moved one step further down the ladder: rest `900` → hover `800` → press `700`. The copy button's `icon-pop` is a state-change confirmation, not a hover — same feedback budget, different trigger.

## Accessibility rules

The consolidated hard rules, each grounded in a measurement or WCAG criterion above:

- `gray-500` only on white, never below `text-sm`, never on dark surfaces (§Colour).
- Muted terminal/footer text is `zinc-400`; the accent on dark is `emerald-400`, not 500.
- Tappable targets are ≥ 44px (primary and secondary buttons, `button-icon-touch`, social links, trust-bar links, the header's resume link); the 36px `button-icon-circular` is for non-tappable/compact contexts only.
- Links inside body copy carry a permanent underline (WCAG 1.4.1).
- Every focusable element gets a visible `focus-visible` outline from the `focus-ring` family; the page starts with `skip-link`.
- `colorScheme` stays `light` — the three dark surfaces are content, not a theme.
- The big-screen root size is in %, so a bigger browser default font still wins, and browser zoom still enlarges text: on big screens text reaches 2× by 250–300% zoom, inside every browser's range. Check Safari's zoom by hand after changing that rule.

## Do / Don't

**Do**

- Keep the action layer monochrome: `neutral-900` buttons, `neutral-900` ink.
- Put every display headline in `font-display font-bold`; body in `font-sans`. Bigger before bolder.
- Alternate band surfaces; end with the dark footer.
- Show real artifacts — screenshots in browser frames, real dates, real logos — instead of decoration.
- Measure contrast before introducing any new tone/surface pair; record the ratio in `tokens.ts`.

**Don't**

- Don't add a fourth dark surface, or accent colour on any CTA.
- Don't use `font-extrabold`/`font-black` or `tracking-tighter` anywhere.
- Don't exceed `rounded-2xl` or `shadow-md`.
- Don't put two same-surface bands in a row.
- Don't move, lift, or grow anything on hover (the hero 👋's wave is the one named exception).
- Don't hand-write colour/type/radius/shadow/border utilities in sections or data-display files, and never write hex, `oklch()`, or arbitrary values (`p-[13px]`) anywhere in `src/` — `check-tokens` fails the build.

## Responsive behavior

Tailwind's default breakpoints, plus `xs` (352px), which the header's CTA and the hero terminal use.

| Range | What changes |
|---|---|
| < `md` | Header links move into the phone menu; hero stacks (content first, terminal below) with half the top padding, and below `sm:` its two facts stack and its social icons sit at the end of the availability line; trust-bar logos two to a row, three from `sm:`; all grids 1-up; footer two columns under a full-width brand block |
| ≥ `xs` | The header's CTA shows once the hero has passed; on narrower phones it stays in the menu only, because photo, wordmark, button and menu icon do not fit on one line. The terminal's text steps from 12px to 14px |
| ≥ `sm` | Hero headline 36px; its social icons join the buttons and its two facts share a line; the terminal gets 24px sides |
| ≥ `md` | Header links appear and the CTA is always there; `feature-grid-2` → 2-up; testimonials stay one column, capped at `max-w-2xl`; Services rows put their two sides next to each other; experience cards put the logo beside the words; hero still stacked; footer brand on top of three link columns |
| ≥ `lg` | Hero 7/5 split; trust-bar logos in one row; experience cards get their dates column; testimonials go three-up; resume link appears and the header links sit on the page's centre; footer 4-col; on a short window the hero halves its padding and Services its top padding (`short:`) |
| ≥ `xl` | Services rows move the title beside the two sides (3/4/5 of 12 columns — any earlier and the titles take three lines); the trust bar's label moves beside its logos; header links get more space; and the whole page grows with the window: root font size 16px at 1280, 18px at 1920, 20px at 2560, at most 24px from 3840, less on wide but short windows (§Layout) |

Display type never changes at call sites — the ladder lives inside `typographyResponsive`. Images are static imports; `ProjectCard` requires an explicit `sizes` (only the layout knows the slot); screenshots keep 16:9; avatars stay circles.

## Iteration guide

1. **Restyle** = edit class strings in `tokens.ts`. **Typeface change** = edit the loaders in `src/app/fonts.ts` (the three `--font-*` lines in `globals.css` are aliases of them). Then `npm run verify`.
2. **The check-tokens contract:** the front matter's `typography:` and `components:` blocks must open this file and mirror the `tokens.ts` exports key-for-key — keys exactly 2-space indented, block headers at column 0. Values aren't diffed, but keep them byte-identical to `tokens.ts`: the script detects renames by matching values, and a drifted copy disarms that. `typographyResponsive` must expose exactly the `typography` key set. `overrides` and `layout` are not machine-checked.
3. **Adding or removing a key** = edit `tokens.ts` and this front matter in the same change.
4. The body of this spec references token keys and never repeats class strings — keep it that way; a second copy is a copy that drifts.
5. When a value needs a why (a ratio, a calibration, a browser quirk), the why lives as a comment next to the value in `tokens.ts`.

## Appendix — overrides & layout index

Purpose index for the keys outside the machine-checked maps. Class strings and their rationale comments live in `src/design/tokens.ts`.

### `overrides` (86)

**Bands & shell** — `band-canvas` / `band-soft` / `band-dark` band surfaces · `band-padding` / `band-padding-compact` band rhythm · `container` the page column (80rem: 1280px at the 16px base, larger on big screens).

**Text roles** — `text-ink` / `text-body` / `text-muted` / `text-on-dark` / `text-on-dark-soft` the colour roles as classes (so `Text` never hard-codes one) · `wordmark` / `wordmark-dark` header/footer brand marks · `caption-muted` 12px meta at the `gray-700` floor · `trust-wordmark` the trust bar's stand-in for a mark without a logo file · `hero-subhead` the 18px subhead · `card-meta` white-card meta (see §Colour) · `testimonial-quote` the testimonials' quotes, a step above body text and in ink · `date-range` / `date-length` tenure dates and the length beside them · `contact-link` permanently underlined contact links.

**Interaction deltas** — `button-primary-hover` / `button-primary-press` / `button-secondary-hover` / `button-disabled` button states · `link-hover` / `category-tab-hover` / `footer-link-hover` / `wordmark-hover` / `client-logo-hover` link states · `control-radius` the control radius as a standalone key (FAQ summary outline, the header's resume link).

**Focus & touch** — `focus-ring` / `focus-ring-dark` / `focus-ring-inline` visible focus · `skip-link` skip to content · `skip-target` no outline on `<main>` after the skip · `button-icon-touch` the 44px tappable icon button.

**Hairlines & chrome** — `hairline-top` / `hairline-bottom` light dividers · `browser-frame` / `browser-frame-bar` / `browser-frame-dot` / `browser-frame-url` project-card chrome · `photo-frame` rounded-2xl clip for the about photo.

**Header** — `header-cta` the CTA's outlined look while the hero is in view · `nav-track` / `nav-fill` the line under the section in view · `presence-dot` the availability dot on the photo.

**Footer & availability** — `footer-divider` / `footer-heading` / `footer-link` footer internals · `availability-pill-dark` the footer pill · `availability-dot` / `availability-dot-muted` status dots.

**Avatars & logos** — `avatar-tone-orange` / `-pink` / `-violet` / `-emerald` measured initial-chip fills · `tech-logo` / `tech-logo-wide` / `tech-logo-narrow` / `tech-logo-slot` the stack-logo calibration set · `client-logo` / `client-logo-sm` / `client-logo-lg` the trust-bar calibration set · `client-logo-on-dark` the filter that turns the grey logo files white on the band · `company-logo` experience wordmark box.

**Experience cards** — `career-track` / `career-fill` a role's place in the whole career, to scale.

**Services rows** — `rough-sheet` / `rough-divider` the dashed handed-over side · `wireframe-line` / `wireframe-box` / `wireframe-photo` the parts drawn on it · `connector` the line between the two sides · `source-mark` words an answer was built from · `chat-bubble` the question.

**Terminal** — `terminal-frame` / `terminal-bar` / `terminal-dot` / `terminal-title` / `terminal-body` / `terminal-line-command` / `terminal-line-status` / `terminal-glyph` / `terminal-cursor` the hero terminal family.

### `layout` (6)

`hero-grid` + `hero-col-content` + `hero-col-mockup` — the hero's 12-column 7/5 split · `feature-grid-2` — the Work card grid and the Stack groups · `feature-grid-3` — the same collapse to three columns, used today only by the `/tokens` gallery · `footer-grid` — the footer's 2→3→4 columns.
