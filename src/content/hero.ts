import headshot from "@/assets/images/sagar-headshot.jpg";

import type { HeroContent } from "./types";

export const HERO = {
  id: "hero",
  // The no-break space keeps the dot with "Engineer" when the line wraps on a
  // narrow phone, so the second line does not start with it.
  eyebrow: "Full Stack AI Engineer\u00A0· 10+ years shipping",
  headlineLead: "Hi, I'm Sagar",
  // Separate from headlineLead so it can sit in its own span — animated by
  // CSS, hidden from screen readers.
  wave: "👋",
  headlineClaim: "I build web products end to end.",
  // Neither the role nor the city belongs in here: the line under the email
  // pill says the first, and the globe says the second.
  subhead:
    "React on top, Node underneath, and a decade of caring about both. One person with AI in the loop, moving at the speed of a team.",
  primary: { label: "Let's talk", href: "#contact" },
  secondary: { label: "See my work", href: "#work" },
  location: { place: "Ahmedabad, India", zone: "IST (UTC+5:30)" },
  // Empty alt on purpose: the photo sits right beside the name in the <h1>,
  // and describing it would make a screen reader say the name twice.
  portrait: { src: headshot, alt: "" },
} as const satisfies HeroContent;
