---
version: "1.0"
name: sagarshah.dev
target: Tailwind CSS v4
description: The design system of sagarshah.dev — a single-page portfolio in the "Quiet globe" look. Full-width bands in light cool grey and white by turns, near-black ink and actions, Bricolage Grotesque display type at semi-bold, pill controls, an emerald-only accent, a dotted globe at both ends of the page, and one dark surface (the footer). The redesign is in progress; the Overview says what is left of it. Every value is a stock Tailwind v4 class or a named custom value from globals.css; the executable copy is src/design/tokens.ts, and the typography/components key sets below are machine-checked against it by scripts/check-tokens.mjs.

colors:
  primary: ink
  primary-hover: gray-800
  primary-press: gray-700
  ink: ink
  body: gray-600
  muted: gray-500
  hairline: gray-200
  hairline-strong: gray-300
  canvas: gray-100
  canvas-white: white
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
  display-lg: "font-display text-5xl font-semibold leading-tight tracking-tight"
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
  band: 32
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
  top-nav: "bg-gray-100 text-ink text-sm font-medium leading-snug h-16"
  feature-card: "bg-neutral-100 text-ink rounded-2xl p-8"
  feature-icon-card: "bg-white text-ink border border-gray-200 rounded-2xl p-6 shadow-xs"
  category-tab: "bg-transparent text-gray-600 text-sm font-medium leading-snug px-3.5 py-2 rounded-full"
  avatar-circle: "bg-gray-100 text-ink size-9 rounded-full"
  footer: "bg-ink text-gray-400 text-sm font-normal leading-normal pt-12 pb-10 md:pt-16 selection:bg-white selection:text-ink"
---

## Overview

sagarshah.dev is one page: nine in-page bands composed in fixed order in `src/app/page.tsx`, a header above them, and a dark footer that closes the scroll. The look is "Quiet globe": full-width bands in light cool grey and white by turns, near-black ink, grey support text, white cards with a hairline and a soft shadow, pill controls, and **emerald as the only accent**, kept for "live" signals (availability, and the dot before each product's address). Display type is **Bricolage Grotesque** at `font-semibold`; everything else is **Geist**; addresses and measurements (the email address and the phone number, the location label, the product addresses, the dates and lengths in Experience) are **Geist Mono**.

> **Redesign in progress (22 Dec 2026).** The whole page follows this look, from the header to the footer, and so does the phone menu. The 404 and error pages still carry their old layouts on top of the new settings, and the social image and the icons their old artwork; they get their own sessions. The black band of client logos that sat under Work was removed with Work's redesign: with the products right under the hero, four of its five logos repeated the cards above it.

> **Room to read (24 Dec 2026).** Sagar found the new page too crowded and asked for a spacious one, on which it is easy to see where a section ends and the next begins. More space alone would not have done it, so four things changed together: the bands take turns in grey and white, the space between them doubled, every heading grew and took its sentence right under it, and a box stayed only where it holds a real thing. A white first screen was tried as well and turned down: the first screen stays grey.

> **The first screen, drawn again (24 Dec 2026).** Sagar found that the dotted globe looked off and that the rows under the email pill did too. He approved a new first screen from a demo, after one round of changes. The Earth now stands under the words and not behind them, drawn so that a visitor knows India at a glance, with a dark map pin on Ahmedabad. "See my work" is a real button beside the email pill, one line of facts is left under them, and the GitHub and X icons moved into the header. The same globe stands in Contact and in the phone menu.

> **Services, made again (24 Dec 2026).** Sagar found that a visitor who is not technical could not tell from the section what he offers, least of all from the dashed sheets in its middle. He turned down a first demo, in which a pencil sketch became the real page, as too playful, and approved a second one. Each service now starts with the reader's own situation and holds one everyday thing to press: a message to send, a big button, a question to ask.

The page is light-only: `colorScheme` is hard-set to light, there is no dark mode and no `dark:` utility anywhere in `src/`. **One dark surface** exists — the footer, which closes the page. Adding a second needs a reason as strong as that.

This file is the spec; the executable copy is `src/design/tokens.ts`. The `typography:` and `components:` maps in the front matter are mirrored key-for-key against that file by `scripts/check-tokens.mjs`, which fails `npm run verify` on any added, missing or renamed key. The rationale comments inside `tokens.ts` (contrast measurements, calibration notes) are part of this spec, not decoration.

## Colour

Every colour is a stock Tailwind v4 palette entry, used via `bg-`, `text-`, `border-`, `fill-` or `stroke-`. The light surfaces are white and one family of grey, the cool-tinted `gray-*` scale: `gray-100` for the grey bands, `gray-600` for support text. Headlines and actions use the system's one custom colour, `ink` (#14171f, named in `@theme` in `globals.css`): the approved sketch's near-black. The stock `gray-900` has twice the blue and read as navy at headline size. The footer is `ink` too, with `gray-400` text. One more colour has a name in `@theme`, `studio-red` (#f0645a), but it is MokoBoko's and not the system's: only the big button in Services wears it. One token still takes its colour from the pure `neutral-*` scale: `feature-card`, the grey card, which nothing on the page renders.

### Roles

- **Action ladder** — `ink` rest, `gray-800` hover, `gray-700` press. Press sits one step past hover because a press state that matches hover is invisible while the pointer is on the button.
- **Ink / body / muted** — `ink` headlines, `gray-600` running and support text, `gray-500` secondary text (usage rules below).
- **Surfaces** — `gray-100` the grey bands, the header and the phone menu; `white` the bands between them. On a grey band, `white` is also what stands out from it: cards, the hero's email pill and the light button beside it, the steps, the message and the questions in Services, Contact's two pills, the square under each tool's logo in Stack, and the top of the globe, which melts into the grey further down. On a white band a product's window, About's prints and the circle round an FAQ row's arrow are white too, and their hairline holds them. `gray-100` also fills avatars and the tint behind a product screenshot until its file arrives; `gray-200` the words marked in a Services answer and in the FAQ entry it rests on; `neutral-100` the grey card (none renders today); `ink` the footer, and `white/10` over it the footer's availability pill.
- **Hairlines** — `gray-200` borders on light surfaces, and the line on both edges of a white band; `gray-300` for the hero's short rule and divider, the globe's edge, the hover border of the secondary button and of an FAQ row's circle, the section line of the header and the phone menu, the line between two services, the line between the steps in Services (decoration only: the numbers and the words under them carry the order) and the ticks of the ruler in Experience; `white/10` for dividers on dark surfaces (a solid grey line on near-black reads as a gap between panels, not a divider).
- **Accent** — `emerald-500`: the availability dot (in the hero, on the header photo and in the footer), the same dot before each product's address in Work, and before the address in Services once the page there is finished. Green has one meaning on the page: live right now. Nothing else is allowed to carry accent colour; the action layer stays monochrome. That is why the pin on the globe is ink: Ahmedabad once had a green marker, and with two green dots on one screen neither said clearly what it meant. An initials circle is `gray-100` with ink letters, never a colour of its own. The company logos in Experience keep their brand colours (Sagar's choice, 23 Dec 2026): Upwork's green and the green in GreenApex's mark belong to real logos and are not the page's accent, so Experience uses no emerald of its own. The tool logos in Stack keep theirs for the same reason, the green of Node.js and MongoDB among them, and Stack uses no emerald of its own either. The big button in Services is red because the real one on MokoBoko's site is: that is a product's own colour too, and no control of the page may take it.

### Measured contrast rules (hard rules, not guidance)

On a grey band (`gray-100`): `ink` **16.28:1**, `gray-600` **6.87:1**, `gray-500` **4.39:1 — fail**. On white: `ink` **17.92:1**, `gray-600` **7.56:1**, `gray-500` **4.84:1**.

`gray-500` is the tightest tone in the system and carries three bans, all from measurement:

1. **White surfaces only.** `gray-500` measures 4.84:1 on `white` (it passes WCAG AA's 4.5:1 with almost no margin) but **4.39:1 on a grey band — fail**. On grey, secondary text takes the body grey. That is why FAQ, whose closed rows show a line in this grey, has to stay a white band.
2. **Never below `text-sm`.** At 12px that margin is the difference between readable and strained — `caption-muted` uses `gray-700` (10.3:1 on white), and the globe's 12px location label uses `ink` and `gray-600`. The `Text` primitive makes `caption` + `tone="muted"` a compile error.
3. **Never on dark surfaces.** On the footer's `ink`, `gray-500` measures **3.7:1 — fail**. Muted tones inside the footer come from `gray-400`.

On the footer's `ink`, measured: `gray-400` **6.89:1** (AA at any size), `white` **17.92:1**. On its availability pill (`white/10` over that ink): `gray-400` **5.21:1**, and `emerald-500`, the dot, 5.48:1.

On `studio-red`: `white` **3.15:1**, for letters of 24px and up only.

## Typography

### Faces

| Role | Face | Loader | Notes |
|---|---|---|---|
| `font-display` | **Bricolage Grotesque** | `next/font/google`, variable `--font-bricolage`, axis `opsz` 12–96 | Optical sizing lets one file render correctly at 84px and 20px with no per-size hacks |
| `font-sans` | **Geist** | `next/font/google`, variable `--font-geist` | Body default on `<body>` |
| `font-mono` | **Geist Mono** | `next/font/google`, variable `--font-geist-mono`, `preload: false` | The hero's email address and location label (the phone menu shows the label too), Contact's email address and phone number, the product addresses in Work, the dates, the lengths and the ruler's two ends in Experience; not preloaded to keep mobile to two font fetches |

Loaders live in `src/app/fonts.ts`; `globals.css` maps them with `@theme inline`. The `inline` keyword is required — plain `@theme` emits a var-to-var indirection that resolves to nothing once the font classes move off `<html>`. Geist and Geist Mono share a cap height of 0.710em and x-height of 0.530em exactly, so inline `<code>` sits on the same optical line as body text with no size compensation.

### Display weight is `font-semibold`

One weight across all four display sizes: 600. The page is quiet, and the headline carries by size (84px on a desktop) and tight tracking, not by weight. `font-bold` and heavier are not used for display type, and **`font-black` is banned outright** — Bricolage's `wght` axis stops at 800, so 900 produces synthetic (fake) bolding. The one exception is the big name in the footer, in `font-bold`: thicker letters hold more of its dots (§Footer family). When in doubt about emphasis: bigger before bolder.

### Tracking

| Size | Tracking |
|---|---|
| `display-xl` (the hero headline), `footer-signature` (the big name in the footer) | `tracking-display` (−0.04em, a custom value in `@theme`) |
| `display-lg` / `display-md` / `display-sm` | `tracking-tight` (−0.025em) |

−0.04em is the floor. `tracking-tighter` (−0.05em) is banned at every size.

### The ladder

The 13 `typography` tokens in the front matter are the complete type system. Sizes: 84 · 48 · 24 · 20 for display, then 24 · 18 · 16 · 14 · 12, at the 16px base: from a 1280px-wide window up, every one of them grows with the window (§Layout & band rhythm). 84px is `text-hero`, a custom size in `@theme` between Tailwind's 72 and 96. `src/lib/cn.ts` names it, `tracking-display` and `shadow-float` for tailwind-merge, which would otherwise read `text-hero` as a text colour and drop it when a real colour class follows. Some overrides step off this ladder, all at normal weight or the greeting's medium: `testimonial-quote` is 18px, and `testimonial-lead` grows from there to 24px at `lg:` (§Testimonials); `about-text-size` is 16px, and 18px from `lg:`, and `about-lead` is 18, 20 and 24px (§About); `hero-greeting` and `hero-subhead` are 18px, and 20px from `md:`. The sentence under every band's heading wears `hero-subhead` too. `footer-signature` names no size: the name is as wide as the page column, and `signature` (`globals.css`) works its size out from that width. Tailwind's `text-*` classes carry their own default line-height, so every token writes `leading-*` after `text-*` — keep that order when editing values. The boundary is strict: display headlines are always `font-display`; body, buttons, nav and captions are always `font-sans`; never blur it. The greeting is the one place it shows: it sits inside the `<h1>`, so `hero-greeting` sets it back to `font-sans`.

Components consume `typographyResponsive`, not `typography` — same 13 keys (a hard gate in `check-tokens.mjs`), but the four display sizes carry their mobile-to-desktop steps inside the class string, so **no call site ever writes a breakpoint prefix for type size**:

| Token | Responsive string |
|---|---|
| `display-xl` | `font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-hero font-semibold leading-none tracking-display` |
| `display-lg` | `font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight` |
| `display-md` | `font-display text-xl md:text-2xl font-semibold leading-tight tracking-tight` |
| `display-sm` | `font-display text-lg md:text-xl font-semibold leading-tight tracking-tight` |

Every step of `display-xl` keeps "I build web products" on one line inside the page's side padding.

**A band's heading is about twice the size of a title inside the band** (48 against 24px on a desktop). At 30 against 20, as it was, the heading read as part of the first card under it.

## Layout & band rhythm

- **Container:** `max-w-6xl` (72rem: 1152px at the 16px base) with `px-5 sm:px-8 xl:px-5`, via the `container` override: a 1112px column on a desktop, as in the approved sketch. Column widths and inner text caps keep line lengths readable: on a desktop a product's text runs to about 70 characters a line, About's to about 76, the large quote's to about 81; FAQ answers stop at 32rem below `lg:` and take six of twelve columns from there, at most 79 characters a line. The header is the one row outside the column: it spans the window, 40px from each edge from `lg:`.
- **Big screens:** from a 1280px-wide window up, the whole page grows with the window instead of sitting in a strip between wide empty margins. `globals.css` sets the root font size: 16px up to 1280px wide, then 18px at 1920, 20px at 2560 and at most 24px (3840 and up). Every Tailwind size, space and max-width is in rem, so type, spacing, the page column and the header grow as one: the page at 2560 is the page at 1280, bigger. A height limit (`1.8vh`, about 55.6rem of page on the first screen) makes the page grow less on wide but short windows, so wherever it grows (from about 890px tall) the first screen shows all of the hero's words, down to the place name on the globe, which ends at 54.2rem there. The window's lower edge cuts the globe itself. Phones, tablets and laptops up to 1280px wide do not change. Every pixel value in this file is at the 16px base.
- **Base unit:** Tailwind's 4px.
- **Band padding:** `band-padding`, one setting for the whole page: 80px above and below on phones, 112px from `md:`, 128px from `lg:`. Bands meet edge to edge, so the last thing in one and the heading of the next stand 160, 224 or 256px apart, half of it in each colour. **No band trims it to sit closer to its neighbour.** Until 24 Dec 2026 every band did (96px on phones, 128px from `md:`), and nothing told a reader that a new one had begun. Two bands set a side of their own, both for the globe: the hero (next point), and Contact, whose bottom is 224px, because the globe stands on it there, and 144px from `lg:`, where the globe stands beside the words (§Contact). `band-padding-compact` (48px) is used by the `/tokens` gallery only.
- **The hero's padding** stands on the text's own box: `hero-drop` above and `globe-ground` below (`globals.css`). Above, 64px, and from an 800px-tall window up a third of every further pixel, to at most 128px: the taller the window, the more. 48px is the least it may ever be: the header's line starts to show 48px before the hero's photo reaches it, so with less it would be half there at the top of the page. Below the last row come 56px of air and then the 272px of the globe that show.
- **Inside the hero** the rows stand well apart: 24px from the claim to the subhead, 32px on each side of the rule, and 28px from the two actions to the facts. A first version of this layout was tighter, and Sagar found it congested. This makes the hero a little taller than most windows. **Do not take space from the words to show more of the globe.**
- **Band header:** every band after the hero opens the same way, with `BandHeader`: the heading in `display-lg`, its sentence right under it, 16px apart, then 64px to the content (12 and 40px on phones, 16 and 56px from `md:`). One place to look, nine times. The sentence used to stand at the far right of the heading's line, 240 to 480px away, and was easy to miss. `BandHeader` balances the lines of both, so no phone leaves one word alone on the last line. No band has a small label above its heading.
- **Near means together.** Space inside a group is always smaller than the space around it: on a desktop 16px from heading to sentence, 64px from header to content, 256px from band to band.

### Band order and surfaces

| # | Band | id | Surface |
|---|---|---|---|
| — | Header | — | grey, sticky, `h-16`; no line under it while the hero is in view |
| 1 | Hero | `hero` | grey |
| 2 | Work | `work` | white |
| 3 | Services | `services` | grey |
| 4 | About | `about` | white |
| 5 | Testimonials | `testimonials` | grey |
| 6 | Experience | `experience` | white |
| 7 | Stack | `stack` | grey |
| 8 | FAQ | `faq` | white |
| 9 | Contact | `contact` | grey |
| — | Footer | — | dark (`ink`) |

**The bands take turns:** grey (`band-canvas`), then white (`band-white`), and at the end the dark footer. A reader sees where a band ends without reading anything, even in the middle of a long one. Only the white bands carry lines, one on each edge, so every change of colour has exactly one line and still shows on a weak screen.

**White bands hold plain content, grey bands hold white cards.** A white card on white adds nothing, so Experience and FAQ are plain rows; on grey it is the first thing the eye finds. Three things follow:

- The first screen stays grey. On it the white email pill, the page's most important control, stands out, and Work opens with a real change of colour like every other band. A white first screen was tried on 24 Dec 2026, and Sagar turned it down.
- FAQ stays white: its grey preview lines are too weak on grey (§Measured contrast rules).
- A band can only be added or removed together with a second one, or two neighbours share a colour.

**A jump lands on the band's edge.** A menu link brings the change of colour right under the header, not 16px below it: `main > section` in `globals.css` takes back the air that `scroll-padding-top` keeps there for keyboard focus. Without that, a strip of the band before stays in view.

The order of the bands is also the order of the header's links: a menu that promises a different sequence than the scroll delivers reads as broken.

### The layout token

One responsive collapse is tokenised, in the `layout` export: `feature-grid-3` (1 → 2 → 3 columns), used today only by the `/tokens` gallery. Every other grid, flex and gap utility is hand-written in section files on purpose — layout beyond this one is **outside the token contract**, and a future change to the band grid system will require section edits.

## Radius & elevation

| Role | Class | Use |
|---|---|---|
| Focus inline | `rounded-sm` | Default radius on `focus-ring-inline` so inline-link outlines aren't hard rectangles; an FAQ row's outline has the same corner |
| Card | `rounded-2xl` | All cards, a product's window and the browser window in Services among them; the white edge of About's two prints |
| Soft block | `rounded-3xl` | The message, the big button, the questions and the answer in Services; the answer's top left corner is smaller, as in a chat |
| Print picture | `rounded-lg` | The picture inside a print: the print's 16px corner less its 8px edge |
| Sign | `rounded-lg` | The small dark signs in Services: never the full pill, because the page's dark pills are buttons and a sign only points at one |
| Tile | `rounded-xl` | The 64px square under a tool's logo in Stack: an app icon's corner, a step under the card's |
| Pill card | `rounded-4xl` | The hero's email pill on phones, where it is a card with two rows |
| Pill / control / avatar | `rounded-full` | Buttons, header links, avatars, dots, icon buttons, the step circles and the round arrows in Services, the circle round an FAQ row's arrow, the hero's email pill from `sm:`, Contact's two pills, and through `control-radius` the header's resume link and the links inside Contact's pills |

Elevation is nearly flat. White cards carry a hairline and `shadow-xs`, and so does the square under a tool's logo in Stack; grey cards carry neither. What is lifted at rest takes `shadow-float`, a custom two-layer shadow in `@theme` tinted with the ink, not black: the hero's email pill, and in Services the message, the questions and the answer, which lie on top of something or ask to be pressed. The big button there stands on an edge of its own red instead, like a key. Contact's two pills hold the same address and the phone number, and lie flat. A product's window takes the same shadow only while the product is pointed at or holds keyboard focus (§Work). Nothing else may use it; no neumorphism, no glassmorphism. Two structural rules:

- **A card is either grey with no border, or white with a `gray-200` border — never a grey surface with a border on top.**
- **Dark surfaces are borderless.** On near-black, contrast does the elevation work and a border reads as a seam; separation inside them comes from `white/10` hairlines.

## Components

Class strings live in the front matter above and in `src/design/tokens.ts` — the body of this spec references keys and never re-quotes strings, so there is exactly one copy to drift.

### Header

Sticky `top-nav` (`h-16`), spanning the window, in the grey of the grey bands. Left: the wordmark (`wordmark`, display face at `font-semibold`). From `md:` five `category-tab` links (Work, Services, About, Testimonials, Experience), each 44px tall: next to the controls at the right, and from `lg:` in the middle of the window. Right: everything that leaves the page or saves a file. That is the GitHub and X icons, the resume link (from `lg:`) and the CTA (from `xs:`).

**The resume link does not look like the five links beside it, because it does something else:** they move the page, it saves a file. It is a raw `<a download>` in the look of a text action (`button-text-link`): ink, a step heavier, with a download icon after the words. It gets no outline and no fill: the header asks for one thing only, and that is the CTA.

**Up to `xl:` the icons and the CTA take turns in one place:** the icons while the hero still shows its own dark button, then the CTA. From `xl:` there is room for both. Without scroll timelines the CTA stands there from the start; the icons are in the footer as well.

**The header takes over what the hero leaves behind.** It never shows something the hero is still showing:

| | While the hero is in view | Once it has scrolled behind the header |
|---|---|---|
| Edge | None: the header and the hero are one grey | `hairline-bottom`, over every band |
| Photo | Not shown; the wordmark sits at the left edge | The header's copy of the photo rises in beside the wordmark, which has moved aside for it |
| Availability | Not shown | `presence-dot` on the photo, only while available |
| CTA | Outlined (`header-cta`) from `xl:`; under that not shown, with the two icons in its place | `button-primary` |

So there is one dark button to press at a time: the hero's, then this one. The switch follows the hero's email pill (`hero-status`), which holds that button. Browsers without scroll timelines and the 404 page get the line and the dark button from the start, and no photo. Reduced motion gets no photo, but the line still fades in with the scroll, and the button still waits for the hero's own button to leave: a colour change and a switch (`hero-in-view`) move nothing, so they run for everyone.

The "current section" highlight is not a class: each band publishes a CSS view timeline and the matching label runs the `nav-current` colour animation in `globals.css` (with a `:target` fallback for engines without scroll timelines). Under the label, on the header's bottom edge, a 2px line shows how far through the section the page is: `nav-track` is the whole section, `nav-fill` the part already passed. The label's ink carries the meaning; the line only adds to it. Hover ink comes from `category-tab-hover`.

### Hero

One centred column with the globe under it, in five rows:

1. The `<h1>`. Its first line is the greeting in `hero-greeting`: the photo (36px, 44px from `md:`), "Hi, I'm Sagar" and the waving 👋 (see Motion). Nothing else belongs there: with the role written under the name, the greeting looked off. Its second is the claim in `display-xl`, held to two lines, "I build web products" and "end to end.", by `measure-claim` (9em).
2. `hero-subhead`, balanced so no line ends on one or two words. It never repeats the role or the city: the facts line and the globe's label say them.
3. `hero-rule`, a 64px line between what Sagar says and what a visitor can do. One demo left it out, and he asked for it back.
4. The two actions. First the email pill (`reach-pill`): the address in `reach-email` as a real `mailto:` link, the copy button, and the primary button. From `sm:` it is one pill; on phones the address and the button do not fit on one line, so it is a card with two rows. It is the page's one lifted surface. Then "See my work" with a down arrow, as the secondary button: flat, and as tall as the pill. The two stand side by side from `md:`, and from `lg:` they are together exactly as wide as the headline's first line. On phones the button stands under the card.
5. One line of facts, in `nav-link` text: availability in ink after its dot (`availability-dot`, emerald with a still halo, or `availability-dot-muted` grey), a `hero-divider`, and the role in the body grey. On phones they take two lines, without the divider.

**Keep the rows in this order and count.** `rise-stagger` in `globals.css` numbers them, and treats the first two differently (see Motion).

**The globe** (the `Globe` primitive) is the Earth seen from above India, rising over the hero's lower edge. It stands under the words, never behind them. It is decoration and hidden from screen readers; the place is written out as text beside the pin (`GlobeLabel`, `globe-place`). It has three parts: a ball (`globe-ball`), white at the top and melting into the band's grey; the land in dots (`globe-land` in `globals.css`); and a map pin (`globe-pin`, `globe-pin-eye`), whose tip stands on Ahmedabad.

**A visitor has to know the map at a glance.** Two earlier drawings failed at that: they were too flat, and their dots stood too wide apart. Three things make this one easy to read, and none of them may go:

- **The Earth is seen from high enough.** Ahmedabad lies a fifth of the globe's radius under its top. Seen flatter, India comes out twice as wide as tall, and nobody knows it.
- **The dots are fine and stand in one even grid, on a pale tone of land.** So every coast is a clean edge, and land never looks like sea.
- **India's dots are darker than everything around them.**

The land is one file, `src/assets/images/globe.svg`, used as a CSS mask over a plain box, and the colour of that box is the colour of the dots: ink around India, `gray-500` far away. As elements, its 5,872 dots would be sent twice, in the HTML and in the React payload; as an `<img>` the browser would count the globe as the page's largest picture and wait for it. The dots are drawn as dashed lines, not one by one, so the file is 6.5 KB (2 KB sent). The outlines come from Natural Earth (public domain), and India is drawn with all of Jammu, Kashmir and Ladakh.

Size and place hang on a few custom properties on the parent, set by `globe-frame` and one of `globe-hero`, `globe-horizon` (§Contact) and `globe-menu` (§Phone menu). The radius is 448px at every width, so India never shrinks; of the globe, 272px show over the hero's lower edge. The label stands in two lines at the left of the pin, on the Arabian Sea, the only ground beside it without dots. **No dot sits under a word anywhere on the page:** a dot beside a word reads as punctuation.

### Work

Four products, **two by two** from `md:`, one to a row on phones, in the content's order and all the same size. From `lg:` the columns stand 64px apart and the rows 96px (40 and 64px below that). They were three narrow cards and a fourth lying on its side under them; with two wide columns (24 Dec 2026) each picture has about twice the area, and a line of text went from about 37 characters to about 70. The content's `featured` flag is not read.

**Only the window is a box.** A product holds, top to bottom:

1. **The window**, an outlined `Card` with `p-0`. On top the address line (`address-strip`): the green `availability-dot` and the live address in `address-text`. It replaced the fake browser frame. Screen readers skip it (`aria-hidden`); the link below names the site. Under it the screenshot, edge to edge, on `shot-tint` until its file arrives.
2. **The words**, straight on the band, 32px under the window (24px on phones): the name in `display-md`; the description in `body-md`, with its first sentence dark (§First sentences); what Sagar did, in `body-md`, because for the reader this page is written for it is the point and not a footnote; the tools as one line with dots between them (`tool-line`), instead of five pills; and the link.

**The whole product is the link.** The link's `::after` covers it, so a click anywhere opens the live site, and the keyboard still meets one link per product, named "Visit … (opens in a new tab)". Hover and keyboard focus answer the same way, on the window (`project-card-hover`, §Interaction states).

**The first screen shows the hero and no product.** The hero is a little taller than most windows, so the window's lower edge cuts the globe, and that is enough to say that the page goes on. In a taller window, a tablet's for one, the white edge of Work shows under it. Until 24 Dec 2026 the tops of the cards peeked in; now the first screen says one thing: who Sagar is and how to reach him. On a phone it is a rule: a screenshot there would be the first screen's largest picture, and the page's largest paint would wait for that file.

**Screenshots must not load with the first screen.** The picture's box carries `shot-defer` (`globals.css`): for the page's first four seconds the box is skipped (`content-visibility: auto`, so not drawn and not fetched) unless it reaches the screen; then `shot-wake` switches it to an ordinary lazy picture, fetched ahead of the reader. Both halves are measured: lazy loading alone fetched all four screenshots with the first screen in Lighthouse's phone profile (63 KB competing with the fonts), and `content-visibility: auto` alone only fetched a picture about 30px before it scrolled in. The box keeps its 16:9 shape from `aspect-video`, never from the picture, so nothing moves when the file arrives. Nothing in Work fades in.

### First sentences

In every product, in About's paragraphs 2 to 5 and in its quick bits the first sentence is dark and a step heavier (`first-sentence`); the rest stays in the body grey. **Read alone, the dark sentences tell the whole story**, so a visitor in a hurry can skip the grey. No word is marked by hand and none changes: `cutFirstSentence` (`src/lib/first-sentence.ts`) finds the cut. A stop counts only before a space, so "Next.js" does not end a sentence; `scripts/check-first-sentence.mjs` guards that as part of `npm run verify`. Whoever writes a new product or paragraph makes its first sentence one that can stand alone.

### Buttons & links

Four button variants, all from the `Button` primitive: `button-primary`, `button-secondary`, `button-icon-circular`, `button-text-link`. Interactive states are **prefixed delta keys**, not separate full recipes: `button-primary-hover` (`gray-800` and a 1px lift), `button-primary-press` (`gray-700`), `button-secondary-hover` (`gray-100` fill + `gray-300` border), `button-disabled`. The primary ladder exists because hover occupies the old press colour — see §Interaction states.

Touch targets: `button-icon-circular` is 36px, borderless, and reserved for non-tappable/compact contexts; anything actually tappable uses `button-icon-touch` (`size-11`, 44px). 44px is the house rule (WCAG 2.5.5, AAA); AA (2.5.8) asks for 24px. It is on the copy buttons in the hero's email pill and in Contact, the buttons that open and close the phone menu, and the social icons.

Inline links: `text-link` (via the `Link` primitive) for prose links; `contact-link` adds a **permanent** `underline underline-offset-4` — a link distinguished from surrounding body copy by colour alone fails WCAG 1.4.1 (Use of Colour), so the underline never moves to hover-only. Hover adds a colour shift on top (`link-hover`); it never carries the distinction by itself.

### Cards

Two card surfaces, one primitive (`Card`):

- **muted** = `feature-card` — `neutral-100`, no border, `p-8`. No consumer on the page today.
- **outlined** = `feature-icon-card` — white, `gray-200` border, `shadow-xs`, `p-6`. A product's window, the button's three results and the source of an answer in Services, testimonial cards.

**A box is only for a real thing:** a product's window, a finished result, a client's own words, and in the same spirit About's prints (`photo-print`) and the small square under a tool's logo (`tech-tile`). Everything else, Sagar's own words and his lists, stands straight on the band. **Never a box inside a box:** those were the main reason the page felt crowded before 24 Dec 2026. The message in Services lies over a window, but it floats there like a dialog and goes once it is sent.

Padding variants ride `className` and win via `twMerge`: a product's window sets `p-0`, because its address line and screenshot run edge to edge. Testimonial cards keep the card's own 24px on phones and take 40px from `md:`.

Secondary text on a card follows the §Colour rule: `gray-500` on white only; on grey use `body-sm` with its body-grey default.

### Services

Three services under each other, straight on the grey band, with a thin line between two of them (`service-divider`) and 64px on each side of it, 80px from `md:`. The line is needed: a service is tall and has gaps of up to 80px of its own, so space alone did not show where the next one starts. They are written for somebody who has never hired a developer: no trade words, and each one starts with the reader's own situation.

1. **The title** (`service-title`) says two things in one size: the reader's situation in the body grey, then the offer in ink, which starts a line of its own from `md:`. The ink half is what somebody skims for.
2. **The sentences under it** (`service-summary`) never run wider than `max-w-2xl`.
3. **One everyday thing to press** takes the full width. The line under it says what in it is real (`body-sm`, its first sentence in ink).

**From a message to a website.** Four steps stand over a browser window: You write to me, Within a day, Every week, Live. At rest the window shows an example message with a Send button, over a faint draft (`stage-veil`). Send walks through the steps in about four seconds: a grey draft, then the first class finished, then the whole page, with the green dot and the address. Each step can be picked by hand too. The page is MokoBoko's real booking page, and the two earlier stages are the same page with its colours and photos taken away. The pictures are in `src/assets/images/services/`, three stages for wide windows and three for phones. The three of a set share one crop, so nothing shifts from stage to stage: **replace a set together.** They must not load with the first screen, so each stage's box carries `shot-defer`, as in Work.

**The big button.** MokoBoko's own "Book class", drawn as a key that stands on an edge and goes down (`push-key`), and three cards that wait for it: €0, no new email, 0 bookings. Once it is pressed, each card comes out from behind it with its news and a tick, one after the other. From `md:` the cards stand round the button, on phones under it.

**The assistant.** Three questions as buttons with a send arrow, one large answer (`ask-answer`), and half behind it the FAQ entry it rests on, with the same words marked in both (`source-mark`). The build stops when an answer quotes words the FAQ no longer has. The last question is answered from the start, so the idea is there without a press. The printer question shows what the assistant does when it does not know.

**Everything that can be pressed says so, in three ways:** it looks like a button; a small dark sign with a hand stands beside it (`try-sign`: "Press send", "Press it", "Ask it something"); and when its scene is in the middle of the window, the sign taps it three times (§Motion). Sagar asked for this on 24 Dec 2026: in an earlier demo he did not see that the button and the chat could be used, although a sentence said so. A sign goes once its thing has been used.

**All of it is radio buttons, one checkbox and CSS, without a script.** The inputs are `sr-only`, their labels are what people see, and `:has()` does the rest, so the arrow keys walk through the steps and the questions. Send is a fifth radio button in the steps' group. It has no place of its own among them, so with the keyboard its ring goes round the last step (`sent-focus`), where it leads.

**Nothing around a scene may clip with `overflow-hidden`.** That would make it a scroll container, and `invite` (§Motion) would then follow it instead of the page: the signs would never tap. The browser window uses `overflow-clip`.

**The examples stay honest.** Class, day, time and price come from MokoBoko's timetable, the line under each scene says what is an example, and no AI answers here.

Measured: white on the button's red is 3.15:1, enough from 24px up, and the label is 36px; `gray-500` on the white cards is 4.84:1; `ink` on the marks is 14.49:1.

### About

The page's quiet stretch: no card around the text, no dots, no green. It is the one band without a sentence under its heading. Every word of the content is on the page, in its order.

1. **Two prints.** The family photo, large, and a solo photo, smaller, each a `photo-print` (a white edge with a hairline, the surface the page keeps for real things) around a 4:5 picture in `photo-frame`. The large one leans 2° left, the small one 3° right, and the small one lies on the large one's lower corner. **They are the only two things on the page that are not square to it**; that is the point, so nothing else gets a tilt. Both files (`sagar-family-print.jpg`, `sagar-pose-print.jpg`) are 1360x1700, already 4:5, so nothing is cut off. A new photo needs people who fill the frame: in a wide scene a face would be about 40px wide at this size.
2. **The first paragraph** in `about-lead`: 18, 20 and 24px (phones, `md:`, `lg:`), in ink. It is the statement, so it leads.
3. **Paragraphs 2 to 5** in `about-text`, a step larger and looser than body text from `lg:`, because this is the longest read on the page. Each opens with its first sentence dark (§First sentences). Links inside them are underlined, like every link inside a sentence.
4. **The quick bits**: the lead-in in `title-sm` (a `<p>`, not a heading), then six short lines in `body-md`, each under a `hairline-top`, with no bullets. Each opens with a fact in the dark first sentence and says in grey what it means for somebody who is hiring (§First sentences). Three to a row from `lg:`. The first line carries the list's one link, to a product a visitor can try. A line stays only if it is true for every client and answers a buyer's question: a soft one pulls the others down.
5. **The closing line**, in `about-lead` again, so the band opens and closes in the same voice.

From `md:` the prints take five of twelve columns and the text the other seven, **as one column at every width**: no jump from the foot of one column to the top of the next. A line holds about 76 characters at most. On phones the prints sit side by side above the text, the small one a step lower. Until `md:` the pair is never wider than 448px. The small picture's file is 400px wide: on a 2x laptop screen it is drawn at about 466, which still looks sharp, so do not show it any larger without a larger file.

**The photo does not stay in place while the text scrolls**, as it did before the redesign. From `xl:` prints and text end within about 75px of each other; on a tablet the text runs on below the prints.

**The photos must not load with the first screen.** Each picture's box carries `shot-defer`, as in Work, and keeps its 4:5 shape from `aspect-4/5`, never from the picture.

### Experience

**Three plain rows, one for each role**, newest first, across the full page column, with a `hairline-bottom` under each. They stood in one white card until the band itself became white (24 Dec 2026): on white, a white card adds nothing. Every role is on the page, with every word, in the content's order.

A row has three parts:

1. **The company logo** in `company-logo`, a 112×28 box, in its brand colours (§Colour). It is the only place the company is named, so the name is its alt text.
2. **The role** in `display-sm`, like a product's or a service's title, with **one line** about it in `body-md`, never wider than `max-w-lg` (about 70 characters a line). The long version of each role is not on the page: it is in the resume and in `/llms.txt`.
3. **The line of time**, and under it the dates (`date-range`) with the length at the far end of the same line (`date-length`), both in Geist Mono.

**The three lines are one picture of the decade.** Each runs from the first month of the career to today. `career-track` is that whole span: a row of fine dots (`dot-rule` in `globals.css`), 8px apart and dark enough that a single row reads as a line. `career-fill` is the role: a solid ink line, drawn to scale. The dots are set on each of a line's three parts (before the role, under it, after it), never on the line as a whole: each part spaces whole dots between its own ends, so the last dot before the ink always stands clear of it. Laid out along the whole line, a dot ran into the ink's round end. All rows share that scale and that column, so the ink parts step from the right (today) down to the left (the first role). The three parts of a line get their widths from month counts set inline, because those counts change every month. **The line is only a picture** (`aria-hidden`): the dates and the length under it say the same in words. No dot sits under text.

**Under the last row** stands the sentence that links to the resume, underlined like every link inside a sentence. From `lg:` the ruler of years stands beside it, in the column of the lines and at their scale: a tick where each calendar year begins (`career-tick`), hanging from the last row's line, and the month at each of its two ends (`career-end`: the career's first month at the left, the current month at the right) on the baseline of the sentence. The ends are named by month, never by year alone: the first tick is January of the career's second year, 3px from the left end, and a bare year under it made every tick read one year early. Its parts come from `yearsInSpan` in `src/lib/duration.ts`. It is a picture too. **No date or length is typed by hand.**

From `lg:` a row is one grid of two lines: the logo, the role and the line of time on the first, centred on one line; the role's sentence and the dates on the second, on one baseline. Between `md:` and `lg:` the logo sits at the left and the words, the line and the dates share one column beside it. On phones everything stacks: logo, role, its sentence, the line, the dates. The dates and the length stand on one line from 360px wide, and the current role's still do at the longest length it will reach ("10 yrs 11 mos"); on a 320px phone the length goes under the dates.

**One thing moves:** the ink part of each line draws from its first month to its last as the row scrolls in (`span-draw`, §Motion). It says which way time runs. No green of the page's own, no tilt, and the rows are not links and do not answer the pointer; the resume link does.

### Testimonials

Three quotes, one outlined `Card` each: a white card is the surface the page keeps for real things, and these are clients' own words. Every quote is on the page in full, in the content's order; nothing in a quote is marked.

A card holds two things, in this order:

1. **The quote** in `testimonial-quote`: 18px, in ink, a step above body text. The curly marks come from the layout; the content keeps the authors' exact words and nothing else. The opening mark hangs outside the text edge, so the first letter stands in line with the letters under it.
2. **The person**: the avatar, the name in `title-sm` (a `<span>`, not a heading) and the title in `body-sm` in `gray-500`, which a white card allows. It is held to the bottom of the card, so names side by side stand in one line.

**One large quote on top, two below it**, from `lg:`. `testimonials.tsx` finds the longest quote by length, not by name, and gives it the whole column. In `testimonial-lead` (24px) its lines hold at most 81 characters; at 18px they would run past 100. The other two share the second row, at most 55 characters a line. The longest quote is also the first in the content: if a new quote changes that, the large card would leave a hole in the row before it.

Below `lg:` the three cards stack, each as wide as the column: about 70 characters a line on a tablet.

**No dots, no green, no tilt, and nothing moves.** A dot may never sit under text, and this band is all text. The cards are not links and do not answer the pointer.

**The two photos are 64px files.** An avatar is 36px up to 1280px wide and grows with the page to at most 54px (41px at 1920). On a 2x or 3x screen the file is already smaller than the screen asks for, so the photos are slightly soft until larger originals exist; that is why the band draws them no larger than the shared `Avatar` size. The person without a photo gets the initials circle (§Avatars, logos, dates), never a stock silhouette.

### Stack

**Five rows, one for each group, and no card around them.** A white card is the surface the page keeps for real things, and this list is an opinion ("the ones I'd be happy to be judged on"), not a record. **Each tool is a real thing**, so its logo sits on `tech-tile`: a 64px white square with the card's hairline and shadow, the size of an app icon. Every group, tool, title and one-liner of the content is on the page, in the content's order.

**The eye reads straight down.** From `lg:` a group is one row: its title in `display-sm` with its one-liner in `body-md` in the first third, its tools in the other two thirds, so every group starts on the same two lines. Until 24 Dec 2026 the groups took one, two or three columns each, by their number of tools, and the eye had to jump. The rows stand 64px apart (56px below `lg:`) with no line between them. Below `lg:` the words stand above their squares.

**The squares** stand six to a row from `sm:`, three to a row on phones. A tool is its square with its name under it in `body-sm`, in ink. The logo's alt text is empty, because the name is printed with it.

**Logos.** `tech-logo`, `tech-logo-wide` and `tech-logo-narrow` set one of three heights by the logo's shape (§Avatars, logos, dates). The marks keep their brand colours (§Colour). Measured in the square: every logo keeps at least 12px clear of its edge.

**No dots, no green of the page's own, no tilt, and nothing moves.** The tools are not links and the squares do not answer the pointer: twenty links would be twenty ways out of the page right before Contact, and twenty more stops for the keyboard. Measured: every name stands on one line on phones from 360px, on tablets and from 1280px; on a 320px phone and at 1024px "Claude Code", "Vercel AI SDK" and "Tailwind CSS" take two.

### FAQ

**Seven rows and no card**: each row sits under a `hairline-top`, with no line under the last. A white card is the surface the page keeps for real things, and these are answers in Sagar's own words, not a record. Every question and every answer of the content is on the page, word for word, in the content's order.

**A closed row shows the first line of its answer** in `gray-500` (4.84:1 on white, and too weak on grey: this band has to stay white), cut with "…" after a whole word. The answers are written with the answer up front ("Three kinds: …", "No. …"), so a visitor who only scrolls past still gets the short version of all seven. **Opening a row unrolls the answer from that same line**: the words already on show stay where they are and turn to the body grey, and the rest comes in under them. Measured at six widths from 390px to 1920px: they move 0px.

It takes no script. A row is the browser's own `<details>`; the rows share a `name`, so opening one closes the other, and the first is open when the page loads. `faq-row` in `globals.css` lays `::details-content`, the box the browser keeps the answer in, over the grey line. Both take their column, width and offset from the same rules there, and **neither may use `text-pretty` or `text-balance`**: their first lines have to break at the same place. The price is that an open answer can end on a single word. The grey line is generated content and hidden from screen readers, so they, find-in-page and copying meet each answer once. A browser that does not know `::details-content` gets a plain accordion without the grey line.

**From `lg:` a row is twelve columns on one line**: the question in the first five, in `display-sm`; the answer in the next six, at most 79 characters a line; the arrow in the last. Below `lg:` the answer stands under its question, at most 32rem wide, and the arrow keeps the row's right edge. A question that wraps is balanced: one does at 1024px, two on a 390px phone.

**The whole row is the control, except an open answer**: a click there does not close the row, so its text can be selected. A closed row is 91px tall on a desktop and 101px on a phone, and the control is all of it; and the focus outline runs round the whole row, an open answer included. The arrow sits in `faq-toggle`: a 32px white circle with the light button's hairline, and no shadow. It turns over when the row opens, and the circle takes the light button's hover while a pointer is anywhere on the control.

**Only the answer and the arrow move**, and only when a visitor opens or closes a row (§Motion). No dots, no green, no tilt, no scroll effect.

### Contact

**The page closes as it opens.** The globe of the first screen stands at the right of the band, or under the pills up to `lg:`, its lower part hidden behind the footer. On a 1440×900 window the band takes about 700px: it has the screen to itself, with the top of the footer under it.

The heading and its sentence are held to `max-w-xl` (36rem): the right half belongs to the globe. Under them, in the content's order: the primary button, 48px tall like the hero's, and as wide as the column on phones; the line about copying, in `body-sm`; the email address and the phone number. Every word of the content is on the page.

**The two pills.** Each value sits in a `contact-pill`, the white surface with a hairline that the page uses for its light controls. The letters are `reach-email`, as in the hero, and so is the copy button. The link fills the pill up to that button, so the whole value is the target; a pill is 56px tall. The links carry no underline: each stands alone in a control, not in a sentence. The pills stand side by side from `sm:` and stack on phones. On a 320px phone the address keeps to one line, and the copy button may not shrink under its 44px (`shrink-0` in `CopyButton`).

**The globe** is the one the hero already loaded, at the same size, so nothing new is fetched. `globe-horizon` (`globals.css`) sets where it stands and how much of it shows over the footer: 176px in the middle of the band, and from `lg:` 240px in the empty half at the right. The pin's tip stands 86 and 150px above the footer. It has no label: the footer says the place in words right below. **No dot sits under a word:** up to `lg:` the globe stands below the pills, on the band's own bottom padding, and from `lg:` its edge curves away from them.

**One thing moves:** the globe sinks its last 32px behind the footer as the page comes to its end (`globe-sink`, §Motion). It does not turn, and its pin does not land: that moment belongs to the first screen.

### Avatars, logos, dates

- `tool-line` — a product's tools in Work, in one line with dots between them: five pills under every product were five more boxes.
- `avatar-circle` — `size-9` circle: a photo, or initials in ink on the circle's own `gray-100` (16.28:1). The initials circle takes no colour: violet, the last one in use, went with the Testimonials redesign, because the page has one accent and green means live.
- `tech-logo*` — three height tiers (24/32/40px, inside the 64px `tech-tile`) assigned by aspect ratio, because a single height makes wide marks read ~85% larger than tall ones (apparent size ≈ √(width × height)). The tiers and the square were measured together — **change one and re-measure all four.**
- `company-logo` — experience wordmarks in a fixed 112×28 `object-contain object-left` box, so a 4.4:1 wordmark doesn't render at twice the width of its neighbours. It carries no colour: the marks keep their own.
- `date-range` — the dates under each role's line in Experience: Geist Mono, so the three rows line up letter for letter; `gray-700` because a tenure is information, not fine print (10.3:1 on white). `date-length` lifts the length beside them to ink and medium weight.

### Footer family

`footer` is the page's full stop: `ink` with `gray-400` text. Inside it: `wordmark-dark`, `footer-heading` (white), `footer-link` + `footer-link-hover` (white), `footer-divider` (`white/10`) above the copyright line, and `availability-pill-dark` — `white/10` over the ink; it deliberately sets no text colour, inheriting the footer's `gray-400` so its label can set its own tone. Selected text is ink on white here: the page's own selection colour is ink and would not show.

**Six equal columns from `lg:`**: the name block takes two, Sections two, Connect and Resources one each, with the first line of every part on one baseline. Between `md:` and `lg:` the name block lies on its side above the other four columns, the name and tagline at the left, the place and the availability pill at the right. On phones there are two columns: the name block, then Sections, each across both, then Connect beside Resources. A list of more than four links runs on in a second column; `site-footer.tsx` decides that by count, never by name, and it stays one list in the content's order.

**Every link in the columns is 44px tall and at least 44px wide.** The rows touch: the text stays 14px, and each link owns the space around it. The one link in the copyright sentence is underlined and as tall as its text, like every link inside a sentence.

**The big name closes the page.** "Sagar Shah" stands under the copyright line, as wide as the page column at every width. It is `copyright.owner` from the content, so the name is typed once. It is drawn like the land on the globe that stands right above the footer, a pale tone with dots on it (`signature` in `globals.css`): solid at the top of the letters, smaller dots towards their feet. It is white on ink and never green. It is the name and not the address, which the header and the top of the footer already show. Decoration only: the copyright line has just said the name, so screen readers skip it.

**One light moves over it** (§Motion). The name waits in the dark until the page ends; then the light crosses it from left to right. After that it goes to the letter under the pointer. The width of the name in em and the places of its letters are numbers in `signature`: measure them again after any change to the name, its weight or its tracking.

### Phone menu

Below `md:` the links live in a native `<dialog>` (no React open state) that covers the whole screen. Its top row repeats the header's wordmark and photo at exactly the same place, so they seem to stay while the rest changes — which is also why the menu only fades and never moves.

**The globe fills the space above the links.** It is the hero's globe with its pin and its label, standing still (`globe-frame`, with `globe-menu`). Its top is 176px under the top of the screen; on a shorter phone it moves up, so the label stays clear of the links. Where there is no room for both (`short:`, a window under 640px tall, or narrower than 20rem, as a phone with a bigger default font is) the globe and the label are left out and the links come first.

The links are `title-lg` in the header's body grey, in 56px rows with a hairline between them. The section in view is in ink, and the header's section line (`nav-track`, `nav-fill`) runs along the bottom of its row. The secondary and the primary button share the last row, and stack when a bigger default font in the browser makes them too wide for it. Everything to tap sits at the bottom, near the thumb, on `menu-ground`, the menu's own grey, which covers the dots, and scrolls together on a short screen.

### Focus & skip

The spec documents focus states because keyboard users need them: `focus-ring` (2px `ink` outline, offset 2) on light surfaces, `focus-ring-dark` (white) on dark, `focus-ring-inline` (adds `rounded-sm`; a caller's own radius wins via `twMerge`) on inline links. A link inside a sentence adds `focus-ring-prose`, which sets the offset to 0: at offset 2 the outline reaches 4px out, the width of a word space, and touched the word before the link. Measured at 16px text: 2px of clear space on each side. A full stop right after a link still meets the outline. An FAQ row and a phone menu row wear the same pair: at offset 2 their hairlines would show inside the outline. So do the links in Contact's pills: their outline then runs along the pill's edge. The inputs in Services are `sr-only`, so their outline goes round what people see: the step's circle, the big button, the question. `skip-link` is the sr-only-until-focused jump to `#main`. `skip-target` takes the browser outline off `<main>` once the skip link focuses it: it is not a control, and the default blue ring would frame the whole page.

## Motion

All motion is CSS — keyframes and utilities in `globals.css`, applied behind `motion-safe:`; a global reduced-motion kill switch zeroes durations. It cannot stop a scroll-driven animation, which has no duration, it does not zero delays, and it does not reach `::details-content` (an engine that does not know that name would drop the whole rule) — those must sit behind `motion-safe:` or a media query themselves, as an FAQ answer's unrolling does. The two exceptions, `hero-in-view` (see Header) and `invite` (see Services), only set a flag and move nothing.

**The first screen has one authored moment**, in this order: the hero's rows rise while the Earth turns its last nine degrees, west to east, and stops with India in the middle; the pin lands on Ahmedabad; the place name comes up beside it. The globe is at rest after 3.2s and the waving hand after 4s: motion that runs longer than five seconds, with no way to pause it, breaks WCAG 2.2.2. With reduced motion nobody gets these classes, and everything is in place at first paint.

| Animation | Consumer | Notes |
|---|---|---|
| `rise`, `rise-solid` (through `rise-stagger`) | The hero's five rows | Each row rises 14px, 80ms after the one before. Rows 3 to 5 also fade in. The headline and the subhead do not: a row that starts invisible is not counted as painted until its fade begins, and measured, the largest paint (LCP) then came 134ms after the first paint instead of with it |
| `globe-dawn` | The hero's globe | The ball fades in over 0.9s and the land over 0.7s |
| `globe-turn` | The land on the hero's globe | Turns its last 9 degrees about the globe's middle in 3.2s, slowing to a stop. A turn that ends and never a spin: Sagar asked for subtle motion |
| `pin-drop` | The pin in the hero | Falls its last 16px onto Ahmedabad in 0.5s, from 2.0s |
| `rise` (through `animate-rise-late`) | The place name in the hero | Rises in at 2.3s, as the pin lands |
| `wave` | Hero 👋 | Runs twice on load, replays on hover; `wave-origin` pivots at the wrist (70%/70%), not the glyph centre |
| `icon-pop` | Copy button ✓ | Overshoots to 1.15 before settling; a plain scale-to-1 reads as a fade, not a confirmation |
| `::details-content` transition (in `faq-row`) | An FAQ answer | The answer's box grows from its first line to its full height in 0.3s; closing, the grey line comes back once the answer has rolled up. `interpolate-size: allow-keywords`; Chromium animates, elsewhere it snaps — acceptable degradation. With reduced motion it snaps too |
| `invite` | The three scenes in Services | Moves nothing; it sets a flag. While a scene is in the middle of the window, the `invited:` variant lets its sign tap. The range (`cover 40%` to `cover 80%`) is short, so two scenes never have it at once. No ancestor of a scene may clip with `overflow-hidden` |
| `tap-sign`, `tap-ring`, `tap-key` | A sign in Services and the thing it points at | The sign taps three times in 4.5s, a soft ring spreads round the thing, and the big button gives way a little. They run on time and not on scroll, because they are for somebody who has stopped to look. With reduced motion and without scroll timelines the sign is there and stands still |
| `--at` (in `stages`) | The project in Services | A registered number from 0 to 3 that the steps, the line between them, the address and the pictures all read. Send runs it to 3, 1.6s a stage; a step picked by hand sets it at once. With reduced motion, and where it cannot be animated, Send goes straight to the finished page |
| `push-key`, `come-out` | The big button in Services and its three results | The button goes down 8px in 0.1s. Then the results come out from behind it, 0.5s each and 0.25s apart |
| `typing`, `typing-dot`, `typed`, `mark-sweep` | An answer in Services | Three dots for 0.8s, then the answer fades in, and a marker runs over the words it rests on, first in the source and then in the answer. Each time a question is picked |
| `print-settle` | About's two prints | Scroll-driven by each print's own `view()`: it turns into its tilt and rises its last 16px as it scrolls in, and is at rest once fully on screen; at rest from the start with reduced motion and where unsupported. No ancestor of a print may clip with `overflow-hidden` |
| `span-draw` | The ink part of each role's line in Experience | Scroll-driven by the line's own `view()`: it draws from its first month to its last as the row scrolls in, and is whole once the line is a quarter of the way up the window; whole from the start with reduced motion and where unsupported. The range is not `entry`: the line is 6px tall, so its whole entry is over in 6px of scrolling. No ancestor of a line may clip with `overflow-hidden` |
| `globe-sink` | Contact's globe | Scroll-driven by the globe's own `view()`: it sinks its last 32px in the first 24rem of scrolling after it comes into view, so it is at rest before the page ends; at rest from the start with reduced motion and where unsupported. No ancestor of the globe may clip with `overflow-hidden` |
| `dawn` (with `--dawn-x` in `signature`) | The big name in the footer | Scroll-driven by the `view()` of the box around the name. The name follows 2.8s behind, so one turn of a mouse wheel is still a slow pass: about 1.3s from the first letter to the last, at rest after 3s. The dots swell in the light and shrink behind it. Lit from the start with reduced motion and where unsupported. No ancestor of the name may clip with `overflow-hidden` |
| `--lamp`, `--lamp-x` (in `signature`) | The same name | The light on the letter under the pointer: in over 0.4s, on to the next letter in 0.9s, out over 0.6s. Only where there is a real pointer (`hover: hover`). With reduced motion the letter is lit at once and nothing glides |
| `<dialog>` transition | Phone menu | Fades in and out in 0.2s (`transition-discrete`, `starting:`); nothing in it moves |
| `shot-wake` (through `shot-defer`) | Product screenshot boxes in Work, the two pictures in About, the three stages in Services | Moves nothing. Four seconds after the page opens it switches a skipped box to an ordinary lazy picture (§Work). It is a delay, so the reduced-motion rule leaves it alone |
| `nav-current`, `nav-track`, `nav-fill` | The section links of the header and the phone menu, and the line under them | Scroll-driven view-timeline scroll-spy; `:target` fallback for Firefox / reduced motion |
| `header-line`, `brand-name`, `brand-photo` | Header | Scroll-driven by the hero photo: the line fades in, the wordmark moves 48px aside, then the header's copy of the photo rises at scroll speed and arrives as the hero's copy leaves |
| `hero-in-view` | Header row | Moves nothing; it sets a flag. While the hero's email pill is in view, the `hero-in-view:` variant keeps the dot hidden and the CTA outlined (under `xl:` hidden, with the two icons in its place) |

**Work has no entrance animation.** Its products answer the pointer and the keyboard and are otherwise still: the first screen already has its moment, and anything that fades in from nothing is counted as painted late.

**Testimonials does not move at all.** It is a band for reading and its cards are not links. The hero, Services and About already move, and one more scroll effect with nothing to say would be decoration.

**Stack does not move either.** It is a list to scan, between a band that draws its lines and one that opens and closes. Its squares are not links and do not answer the pointer.

## Interaction states

Hover feedback follows three hard rules:

1. **Colour (or opacity) shifts, and three lifts.** No `hover:scale-*`. The dark button lifts 1px (`button-primary-hover`), the big button in Services 2px (`push-lift`), and a product's window lifts 4px and takes `shadow-float` (`project-card-hover`); all three sit behind `motion-safe:`, and nothing else moves or grows. The window never takes the pointer itself: the product around it does and stays still, so a window cannot slide out from under a pointer resting on its edge. With reduced motion it keeps its shadow and colour change and loses only the lift. The hero 👋 replays its wave on hover, and a light goes to the letter under the pointer in the footer's big name — both are decoration, not feedback on a control.
2. **Every hover token carries its own transition** — `transition-colors`, or the matching one where something other than a colour changes (`button-primary-hover`, `wordmark-hover`, `project-card-hover`, and `faq-toggle`, whose arrow also turns). The reduced-motion kill switch zeroes the transition; Tailwind v4 gates `hover:` behind `@media (hover: hover)`, so touch devices never see a stuck state.
3. **Hover never carries meaning alone.** Underlines that distinguish links stay permanent; hover only reinforces.

| Key | Consumers |
|---|---|
| `button-primary-hover` | Primary buttons |
| `button-secondary-hover` | Secondary + icon buttons |
| `link-hover` | Inline links and text-link buttons, the header's resume link among them |
| `category-tab-hover` | Header nav links, social icons (light) |
| `header-cta` | Header CTA while it is outlined — the secondary button's hover; once dark it uses the primary ladder |
| `footer-link-hover` | Footer links, social icons (dark) |
| `wordmark-hover` | Header wordmark — opacity, not colour: it is already ink, and a grey step would read as a weight change |
| `project-card-hover` | A product's window — the 4px lift and `shadow-float`, for the pointer and for keyboard focus. `has-focus-visible`, not `focus-within`: a mouse click focuses the link too, and the window would still be lifted when the visitor came back from the new tab. The address turns from `gray-700` to ink (`address-text`) and the link's arrow nudges on the same trigger |
| `step-circle` | The circle of a step in Services — its hairline darkens while a pointer is anywhere on the step |
| `ask-question` | A question in Services — the secondary button's hover; once it is picked it is ink |
| `faq-toggle` | The circle round an FAQ row's arrow — the secondary button's hover, while a pointer is anywhere on the row's control |
| `project-link-hover` | A product's link — it stays ink: its click area is the whole product, so `link-hover`'s grey would dim it whenever the pointer is anywhere on the product |

Because hover took `gray-800`, press moved one step further down the ladder: rest `ink` → hover `gray-800` → press `gray-700`. The copy button's `icon-pop` is a state-change confirmation, not a hover — same feedback budget, different trigger.

## Accessibility rules

The consolidated hard rules, each grounded in a measurement or WCAG criterion above:

- `gray-500` only on white, never on a grey band, never below `text-sm`, never on dark surfaces (§Colour).
- Muted text in the footer is `gray-400`.
- Tappable targets are ≥ 44px (primary and secondary buttons, `button-icon-touch`, social links, products (the whole product is the link), the steps, the big button and the questions in Services, FAQ rows (the whole row is the control, except an open answer), the header's resume link, the links in Contact's pills, the links in the footer's columns, the phone menu's links); the 36px `button-icon-circular` is for non-tappable/compact contexts only.
- Links inside body copy carry a permanent underline (WCAG 1.4.1).
- Every focusable element gets a visible `focus-visible` outline from the `focus-ring` family; the page starts with `skip-link`.
- `colorScheme` stays `light` — the dark footer is content, not a theme.
- The big-screen root size is in %, so a bigger browser default font still wins, and browser zoom still enlarges text: on big screens text reaches 2× by 250–300% zoom, inside every browser's range. Check Safari's zoom by hand after changing that rule.

## Do / Don't

**Do**

- Keep the action layer monochrome: `ink` buttons, `ink` headlines.
- Put every display headline in `font-display font-semibold`; body in `font-sans`. Bigger before bolder.
- Let the bands take turns, grey and white, from the grey first screen to the dark footer, and give each one the same padding (§Layout).
- Give a box only to a real thing, and put everything else straight on the band (§Cards).
- Make a thing that can be pressed look like a button, and in Services say so beside it too (§Services).
- Show real artifacts — screenshots under their live address, real dates, real logos — instead of decoration.
- Measure contrast before introducing any new tone/surface pair; record the ratio in `tokens.ts`.
- Let motion come to rest: the first screen's moment plays once.

**Don't**

- Don't add a second dark surface, or accent colour on any CTA.
- Don't use `font-bold` or heavier for display type, apart from the big name in the footer, or `tracking-tighter` anywhere.
- Don't use `shadow-float` on anything but the hero's email pill, the message, the questions and the answer in Services, and a product's window while the product is pointed at or focused.
- Don't give two neighbouring bands one colour, don't trim a band's padding to pull its neighbour closer, and don't make the first screen white (§Band order and surfaces).
- Don't put a box inside a box.
- Don't move a heading's sentence away from it, to the far end of its line or anywhere else.
- Don't put a small label above a band's heading.
- Don't move or grow anything on hover, apart from the dark button's 1px lift, the 2px lift of the big button in Services, a product window's 4px lift, the hero 👋's wave and the light on the footer's big name.
- Don't fade Work in, and don't let a product screenshot load with the first screen or sit on a phone's first screen: each one delays the page's largest paint.
- Don't bring back a frame around a screenshot or a band of client logos.
- Don't let a dot sit under text: move the globe, or fill the surface under the words.
- Don't draw the globe flatter, its dots wider apart, or India in the grey of its neighbours: nobody knows the map then (§Hero).
- Don't mark a place in green: green says "live right now", and the pin is ink (§Colour).
- Don't put anything beside the greeting, and don't take space from the hero's words to show more of the globe (§Layout).
- Don't clip anything around a scene in Services with `overflow-hidden`: its sign never taps (§Services).
- Don't explain a service with trade words, an empty outline or a playful drawing (§Services).
- Don't tilt anything but About's two prints, and don't give About dots, green or a card around its text (§About).
- Don't give an initials circle a colour, and don't mark, shorten, reorder or correct a testimonial's words (§Testimonials).
- Don't recolour a company logo, don't type a date or a length by hand, and don't name an end of the ruler by year alone (§Experience).
- Don't put a Stack group in a card, don't recolour a tool logo, and don't make a tool a link or let its square answer the pointer (§Stack).
- Don't put an FAQ row in a card, don't write a separate short answer for its grey line (it is the start of the answer), and don't set `text-pretty` or `text-balance` on either (§FAQ).
- Don't give Contact's globe the hero's moment (the turn, the landing pin) or a label, and don't let its dots reach the words beside it (§Contact).
- Don't let the hero's headline or subhead start invisible: it delays the page's largest paint.
- Don't hand-write colour/type/radius/shadow/border utilities in sections or data-display files, and never write hex, `oklch()`, or arbitrary values (`p-[13px]`) anywhere in `src/` — `check-tokens` fails the build. Custom values get a name in `@theme` in `globals.css`.

## Responsive behavior

Tailwind's default breakpoints, plus `xs` (352px), which the header's CTA and the hero headline use.

| Range | What changes |
|---|---|
| < `md` | Header links move into the phone menu; bands take 80px above and below; the hero's "See my work" button stands under the email card, and its facts take two lines; all grids 1-up, products included; in Services only the words of the current step show, its window stands upright with pictures of its own, and the results stand under the big button; About's prints sit side by side over its text; an experience row stacks its logo, role, line of time and dates; the footer has two columns, with its name block and Sections across both |
| < `sm` | The hero's email pill is a card with two rows; Stack's squares stand three to a row; Contact's button takes the full width, and its pills stack |
| ≥ `xs` | The header's CTA takes the place of the GitHub and X icons once the hero has passed; on narrower phones it stays in the menu only, because photo, wordmark, button and menu icon do not fit on one line. The hero headline steps from 30px to 36px |
| ≥ `sm` | Hero headline 48px; its email pill is one pill; About's quick bits go two to a row; Stack's squares go six to a row; Contact's pills stand side by side |
| ≥ `md` | Header links appear; hero headline 60px and band headings 36px; the hero's two actions stand side by side, and its facts on one line; bands take 112px above and below; products two to a row; in Services all four steps show their words, its window lies on its side, the results stand round the big button and the questions side by side; About puts its text beside the prints; an experience row puts its logo beside one column of words, line of time and dates; the footer's name block lies on its side above four link columns, and the dots of its big name stand 6px apart instead of 3 |
| ≥ `lg` | Hero headline 72px; band headings 48px; bands take 128px above and below; the header's links move to its middle, the resume link appears, and the header takes 40px side margins; Contact's globe moves from under the pills to the right of the words; in Services the source of an answer moves to the right, half behind it; About's text grows a step and its quick bits go three to a row; the longest quote takes the whole column, with the other two side by side under it; an experience row takes its three parts on one line, and the ruler of years appears under the last; a Stack group puts its words beside its squares; an FAQ row puts its answer beside its question instead of under it; the footer's name block stands beside its link columns |
| ≥ `xl` | Hero headline 84px; the header shows its icons and its CTA side by side, and its links get more space; and the whole page grows with the window: root font size 16px at 1280, 18px at 1920, 20px at 2560, at most 24px from 3840, less on wide but short windows (§Layout) |

Display type never changes at call sites — the ladder lives inside `typographyResponsive`. Images are static imports; `ProjectCard` requires an explicit `sizes` (only the layout knows the slot, and the numbers in `work.tsx` are measured); screenshots keep 16:9; About's prints keep 4:5, with measured `sizes` of their own in `about.tsx`; avatars stay circles.

## Iteration guide

1. **Restyle** = edit class strings in `tokens.ts`. **Typeface change** = edit the loaders in `src/app/fonts.ts` (the three `--font-*` lines in `globals.css` are aliases of them). Then `npm run verify`.
2. **The check-tokens contract:** the front matter's `typography:` and `components:` blocks must open this file and mirror the `tokens.ts` exports key-for-key — keys exactly 2-space indented, block headers at column 0. Values aren't diffed, but keep them byte-identical to `tokens.ts`: the script detects renames by matching values, and a drifted copy disarms that. `typographyResponsive` must expose exactly the `typography` key set. `overrides` and `layout` are not machine-checked.
3. **Adding or removing a key** = edit `tokens.ts` and this front matter in the same change.
4. The body of this spec references token keys and never repeats class strings — keep it that way; a second copy is a copy that drifts.
5. When a value needs a why (a ratio, a calibration, a browser quirk), the why lives as a comment next to the value in `tokens.ts`.

## Appendix — overrides & layout index

Purpose index for the keys outside the machine-checked maps. Class strings and their rationale comments live in `src/design/tokens.ts`.

### `overrides` (101)

**Bands & shell** — `band-canvas` / `band-white` the two colours the bands take turns in · `band-dark` the footer's colour behind its keys in the `/tokens` gallery · `band-padding` / `band-padding-compact` band rhythm · `container` the page column (72rem: 1152px at the 16px base, larger on big screens).

**Text roles** — `text-ink` / `text-body` / `text-muted` / `text-on-dark` / `text-on-dark-soft` the colour roles as classes (so `Text` never hard-codes one) · `wordmark` / `wordmark-dark` header/footer brand marks · `caption-muted` 12px meta at the `gray-700` floor · `first-sentence` the dark opening sentence of a product, of a note in Services, of an About paragraph and of a quick bit · `tool-line` a product's tools in one line · `testimonial-quote` / `testimonial-lead` the testimonials' quotes, a step above body text and in ink, and the large one · `about-lead` About's first paragraph and closing line · `about-text` / `about-text-size` About's other paragraphs; their size is a key of its own because the links inside need it too · `date-range` / `date-length` tenure dates and the length beside them · `contact-link` the permanently underlined link.

**Hero & globe** — `hero-greeting` / `hero-subhead` the greeting line of the `<h1>` and the subhead · `hero-rule` / `hero-divider` the short rule, and the divider in the facts line · `reach-pill` / `reach-email` the email pill and the address in it, the second also in Contact · `globe-ball` the Earth under the dots, white into the band's grey · `globe-pin` / `globe-pin-eye` the map pin on Ahmedabad · `globe-place` the place name beside it.

**Contact** — `contact-pill` the pill around the email address and the phone number.

**Interaction deltas** — `button-primary-hover` / `button-primary-press` / `button-secondary-hover` / `button-disabled` button states · `link-hover` / `category-tab-hover` / `footer-link-hover` / `wordmark-hover` link states · `project-card-hover` / `project-link-hover` a product's answer to the pointer and the keyboard · `control-radius` the control radius as a standalone key (the header's resume link, the links in Contact's pills).

**Focus & touch** — `focus-ring` / `focus-ring-dark` / `focus-ring-inline` visible focus · `focus-ring-prose` the closer outline of a link inside a sentence, of a row in FAQ or the phone menu, and of a link in one of Contact's pills · `skip-link` skip to content · `skip-target` no outline on `<main>` after the skip · `button-icon-touch` the 44px tappable icon button.

**Hairlines & chrome** — `hairline-top` / `hairline-bottom` light dividers · `address-strip` / `address-text` the address line on top of a product's window and of the one in Services · `shot-tint` the tint behind a screenshot until its file arrives · `photo-print` / `photo-frame` the white edge of an About print and the clip of the picture inside it.

**Header** — `header-cta` the CTA's outlined look while the hero is in view · `nav-track` / `nav-fill` the line under the section in view · `presence-dot` the availability dot on the photo.

**Footer & availability** — `footer-divider` / `footer-heading` / `footer-link` footer internals · `footer-signature` the type of the big name · `availability-pill-dark` the footer pill · `availability-dot` / `availability-dot-muted` status dots.

**Logos** — `tech-logo` / `tech-logo-wide` / `tech-logo-narrow` the three heights of a stack logo · `tech-tile` the white square it sits on · `company-logo` experience wordmark box.

**Experience** — `career-track` / `career-fill` a role's place in the whole career, to scale: a row of dots and the ink line on it · `career-tick` / `career-end` the ruler of years under the rows: its ticks and the month at each end.

**FAQ** — `faq-toggle` the arrow at the end of a row, in its circle.

**Services** — `service-title` / `service-summary` the title and the sentences under it · `service-divider` the thin line between two services · `try-sign` the small dark sign beside a thing that can be pressed · `step-circle` / `step-done` a step's number, and the same in ink once the project is there · `step-line` / `step-line-done` the line to the next step and its ink part · `sent-focus` the keyboard ring of Send, round the last step · `stage-window` / `stage-veil` / `stage-message` the browser window, the veil over its draft and the message on top · `book-button` / `book-focus` the big red button and its ring · `result-tick` the tick on a result · `ask-question` / `ask-send` / `ask-answer` a question, its round arrow and the answer · `typing-dot` one of the three dots before it · `source-mark` the words an answer rests on, marked in the answer and in its source.

### `layout` (1)

`feature-grid-3` — the collapse from one to three columns, used today only by the `/tokens` gallery.
