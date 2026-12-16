import headshot from "@/assets/images/sagar-headshot.jpg";

import type { HeroContent } from "./types";

export const HERO = {
  id: "hero",
  // The no-break space keeps the dot with "Engineer" when the pill takes two
  // lines on a narrow phone, so the second line does not start with it.
  eyebrow: "Full Stack AI Engineer\u00A0· 10+ years shipping",
  headlineLead: "Hi, I'm Sagar",
  // Separate from headlineLead so it can sit in its own span — animated by
  // CSS, hidden from screen readers.
  wave: "👋",
  headlineClaim: "I build web products end to end.",
  // Neither the role nor the city belongs in here: the pill above the headline
  // already says the first, and the location row below says the second.
  subhead:
    "React on top, Node underneath, and a decade of caring about both. One person with AI in the loop, moving at the speed of a team.",
  primary: { label: "Let's talk", href: "#contact" },
  secondary: { label: "See my work", href: "#work" },
  location: "Ahmedabad, India · IST\u00A0(UTC+5:30)",
  // Empty alt on purpose: the photo sits right beside the name in the <h1>,
  // and describing it would make a screen reader say the name twice.
  portrait: { src: headshot, alt: "" },
  // Hard limit per visible line, measured from a 320px phone up: 32 characters
  // for prompt, result and status lines, 30 for branch lines, which are
  // indented. It holds because the terminal's text is 12px below 352px (see
  // terminal-body in tokens.ts). The typewriter clip is text-length × 1ch and
  // never wraps (white-space: pre), so a longer line clips at the card edge.
  // One code point per terminal cell: no emoji or wide glyphs here.
  terminal: {
    title: "sagar@dev",
    lines: [
      { kind: "prompt", text: "find a dev who ships end to end" },
      { kind: "result", text: "Found 1 match: Sagar Shah" },
      { kind: "branch", text: "10+ yrs · React · Node · TS" },
      { kind: "branch", text: "withlantern.com — AI agents" },
      { kind: "branch", text: "mokoboko.xyz — bookings" },
      { kind: "branch", text: "fiskil.com — console/auth/docs" },
      { kind: "status", text: "Clickable wireframe in a day" },
      { kind: "prompt", text: "hire him", cursor: true },
    ],
  },
} as const satisfies HeroContent;
