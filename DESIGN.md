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

One page in full-width sections, light grey and white by turns. Near-black text and buttons, one green, a dotted globe at both ends, a dark footer. The look is called "Quiet globe": calm, roomy, and nothing on it without a job.

The page is light only. There is no dark mode, and no dark area besides the footer.

**Still in the old look:** the 404 and error pages, the social image and the icons.

**To change something:**

1. Edit `src/design/tokens.ts`. Typefaces are in `src/app/fonts.ts`.
2. A new or renamed key in `typography` or `components` also goes into the block at the top of this file.
3. Write the reason next to the value, as a comment. The measured limits live there, so never delete such a comment to tidy up.
4. Run `npm run verify`.

This file names tokens but never copies their classes: a second copy goes out of date. Pixel numbers are for windows up to 1280px wide. On bigger ones the whole page grows with the window.

## Colors

| Colour | Class | Job |
|---|---|---|
| Near-black | `ink` | Headlines, buttons, the footer |
| Dark grey | `gray-600` | Running text |
| Pale grey | `gray-500` | Small extras, on white only |
| Light grey | `gray-100` | Grey sections, header, phone menu |
| White | `white` | White sections, cards, light buttons |
| Lines | `gray-200` | Edges and dividers; `gray-300` for a divider on grey |
| Green | `emerald-500` | "Live right now" |

- **Green means "live right now" and nothing else:** free for work, or a product that is online. Never a place, a button or a headline, and never in Experience or Stack, where the logos bring a green of their own. That is why the map pin is near-black.
- Real logos keep their own colours. Nothing else may use those colours. Circles with initials stay grey.
- Use only Tailwind's `gray-*` greys. For near-black take `ink`: `gray-900` looks navy at headline size.

**What can be read on what.** Text needs 4.5:1.

| Text | On white | On a grey section | On the footer |
|---|---|---|---|
| `ink` | 17.92 | 16.28 | |
| `gray-600` | 7.56 | 6.87 | |
| `gray-500` | 4.84, from 14px up | **4.39, fails** | **3.7, fails** |
| `gray-400` | | | 6.89 |
| `white` | | | 17.92 |

Measure every new pair before you use it, and note the number in `tokens.ts`.

## Typography

- **Bricolage Grotesque** for headlines, in weight 600. **Geist** for all other text. **Geist Mono** for addresses, dates and measurements.
- For more stress go bigger, not bolder. Above 800 the font is faked. Only the big name in the footer is bold.
- A section's heading is about twice the size of the titles inside it: 48 to 24px on a desktop. At 30 to 20 it looked like part of the first card.
- A line of text holds about 80 characters at most.
- In `tokens.ts`, write `leading-*` after `text-*`. The other way round the line height is dropped without an error.
- Keep the word `inline` on the font block in `globals.css`, or the page can lose all three fonts.

## Layout

Hero (grey), Work (white), Services (grey), About (white), Testimonials (grey), Experience (white), Stack (grey), FAQ (white), Contact (grey), footer (dark). The header's links follow this order.

- **Sections take turns.** The change of colour shows where one ends. Add or remove them in pairs, so two neighbours never match.
- The first screen stays grey, so its white email pill stands out. FAQ stays white, because its pale preview lines fail on grey.
- **Never trim the space above and below a section:** 80px on phones, 112px on tablets, 128px on desktops. Only the first screen and Contact differ, because the globe stands there.
- **Near means together.** Space inside a group is smaller than the space around it: 16px, then 64px, then 256px between sections.
- Every section after the first opens with `BandHeader`: the heading, its sentence right under it, no small label above.

## Elevation & Depth

- Almost everything is flat. White cards have a thin line and a small shadow. Nothing dark has a border: there it looks like a seam.
- The big shadow (`shadow-float`) lifts something off its ground. Only these have it: the email pill on the first screen, and in Work the window in front, the one that lies on another window or on the globe. All other windows lie flat, in Work as in Services.
- Light comes from above: a shadow falls down, never up. Where two greys lie on each other, a white line parts them.
- No frosted glass, no embossed look.

## Shapes

| Corner | For |
|---|---|
| `rounded-full` | Buttons, header links, faces, dots. A dark pill is always a button |
| `rounded-2xl` | Cards, product windows, Work's stages, photo prints, the windows and the question in Services |
| `rounded-xl` | The square under a tool's logo |
| `rounded-4xl` | The email pill on phones, where it has two rows |
| `rounded-sm` | The keyboard outline around a text link, the grey marker in Services |
| `rounded-lg` | The photo inside a print |

## Components

### Boxes

A box is only for a real thing: a product's window, an example in Services, a client's words, a photo, a logo. Everything else stands straight on the section, with thin lines between services, roles and questions. Never put a box inside a box. Work is the one exception: its windows stand on a stage.

### Header

It never repeats what the first screen still shows: the photo, the green dot, the dark button. So there is one dark button to press at a time. The resume link stays plain text. After changing a link, update the section lists in `globals.css` too, or its highlight never lights up.

### First screen

- Five rows in this order: headline, sentence, short grey line, buttons, facts. The opening animation counts them.
- The greeting is the photo, "Hi, I'm Sagar" and the hand. Add nothing to it.
- If the headline's words change, keep two lines and measure `measure-claim` and the buttons' width in `hero.tsx` again.
- No product shows here, above all no screenshot on a phone: the page would count as loaded later.

### Globe

- People must know the map at a glance: seen from high above India, fine even dots on pale land, India darkest, the same size on phones.
- It stands under or beside the words, never behind them. No dot of any pattern touches a word, because it reads as punctuation. Never take space from the words to show more of it.
- A second one stands in Work, behind Wingie's flights: the same Earth in the same dots, turned to the Atlantic (`atlantic.svg`). It is drawn as `globe.svg` is, seen from 12° south and 22.2° west. The land that always lies behind the window is left out, so change the two together.
- When redrawing `globe.svg`, keep all of Jammu, Kashmir and Ladakh in India, and draw the dots as dashed lines, which keeps the file at 6.5 KB. The outlines come from Natural Earth (public domain).

### Work

- One product at a time, on a stage of its own. A stage stays in place while the next one slides over it. All are the same size, without a line or a shadow: a white line parts them in the stack.
- **A stage is the page's column and 4rem around it.** So its words start where every heading on the page starts, and its pictures end where the column ends. In windows under 1280px it goes from edge to edge, and the words still stand on the column.
- Words in the first four of twelve columns, the product's real screens in the other eight. As in Services, what it is and my part stand at the top, the small facts and the link at the bottom. On phones the words come first, and the line with the tools is left out.
- Windows side by side are the same size and stand in one line, so they can be compared. A window in front never cuts a word or a button of the one behind it.
- The ground is always the page's grey. Coloured stages were tried and turned down: colour comes from the products' own screens and from nothing else.
- Each window shows its live address, not a fake browser frame. A second window of the same address leaves it out. The tools stand in one line, never as pills. There is no band of client logos.
- Every stage plays one small scene that explains its product, and rests on a finished picture, like the windows in Services.
- No picture shows a real person or a year.

### Dark first sentences

Every About paragraph, quick bit, role in Work and proof in Services opens with a dark sentence that can stand alone. Read alone, they tell the whole story. A full stop before a space ends it, so "e.g." cuts it short.

### Services

- Written for founders and small teams who build software. No playful drawings, no metaphors.
- My words stand on the grey at the left, with the proof at the bottom. The example stands in a white window at the right, the same way three times. My words never stand inside a window. On phones the proof comes under it.
- Nobody has to press anything. A window plays by itself, once, within 5 seconds, and nothing in it looks like a button when it rests.
- Design the finished picture first. It must tell the whole story without the motion, because that is all that reduced motion and older browsers show.
- Real is better than invented. What is invented says "Example" and never names a client.
- No dates and no lengths of time beside a client's name.
- Never edit Claude's answer. Ask again, replace question and answer together, and check that the page still says the same.
- The studio's picture is its public page at phone size (390px wide), cut right under the first class.

### About

The two photos are the only tilted things on the page. They scroll with the text, which stays one column. New photos are 4:5 (1360x1700) with people filling the frame. A line in the short list stays only if it is true for every client.

### Testimonials

Quotes stay whole and word for word: never shorten, correct, reorder or highlight them. The longest one comes first in the content, because it gets the wide card. The faces are 64px files, so never show them larger.

### Experience and Stack

No boxes around the roles or the groups of tools. Dates and lengths are worked out from the content, never typed by hand. The tools are not links, although `tech.ts` holds an address for each: that would be twenty ways out right before Contact.

### FAQ

Start every answer with the answer itself, because a closed row shows its first line. Never write a separate short version.

### Contact, footer and phone menu

- Contact's globe has no label and stays clear of the words. The phone menu's globe stands still.
- The big name at the end is white, never green, and it is the name, not the web address. After changing it, its weight or its letter spacing, measure the numbers in `signature` again.
- The phone menu's top row sits exactly where the header's is, so the menu fades and never slides.

### Buttons and links

- Everything people tap is at least 44 by 44px. Enlarge the link's box, not its text. Only a link inside a sentence may be smaller, and the 36px icon button is for places nobody taps.
- A link inside a sentence is always underlined; one that stands alone needs no line. Hover never says something on its own: a touch screen has none.
- Hover changes colour, softly. Two things also lift: dark buttons 1px, product windows that are links 4px. Quotes and tools do not react.
- Hover rules written by hand in `globals.css` go behind `@media (hover: hover)`, or they stick after a tap.

### Keyboard

The page starts with "Skip to main content". Every control gets a 2px outline, near-black on light and white on dark, around the part people see.

### Motion

- Subtle, over within 5 seconds, never in a loop. No pulse, no spinning globe. Longer motion needs a pause button.
- The first screen has the one big moment, and it plays once. Testimonials and Stack have none. Elsewhere move only what says something.
- Only CSS, in `globals.css`, and Work's in `work.css`. No animation library, no scroll script.
- **It must stay smooth on a weak phone and on a computer without a graphics chip.** In Work nothing follows the scroll but `position: sticky`, and only `translate`, `scale`, `rotate` and `opacity` move, on boxes as small as what they show. Test a new effect on a slowed-down processor before you keep it.
- Everything that moves sits behind `motion-safe:`, and without motion the page looks finished at once. The general switch misses delays and motion tied to scrolling.
- The headline, the sentence under it and Work never fade in: the browser counts the page as painted later (134ms, measured).
- **Never put `overflow-hidden` around something that moves with the scroll.** Use `overflow-clip`. Otherwise the motion stops without an error. This is about Work's stages, About's prints, Experience's lines, the windows in Services, Contact's globe and the big name.
- A window in Services starts when 60% of it is on screen (`scene`), a stage in Work too. On phones a stage waits for 85%, because its pictures are in the lower half. Much earlier, two would play at once.

### Pictures

Pictures below the first screen never load with it (`shot-defer`), and their boxes have a fixed shape, so nothing jumps.

## Do's and Don'ts

**Do**

- Show real things: screenshots, dates, logos, a client's own words.
- Give the words their space first.
- After changing the base font size in `globals.css`, check in Safari by hand that zooming in still doubles the text.

**Don't**

- Don't squeeze sections together to fit more on a screen.
- Don't make the first screen white. It was tried and turned down.
