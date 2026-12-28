import fiskilShot from "@/assets/images/work/fiskil.png";
import lanternShot from "@/assets/images/work/lantern.png";
import mokobokoShot from "@/assets/images/work/mokoboko.png";
import wingieShot from "@/assets/images/work/wingie.png";

import type { WorkContent } from "./types";

// Screenshot alt text never repeats the project name — the card's heading sits
// right below the image, and a screen reader would say the name twice.
export const WORK = {
  header: {
    id: "work",
    // No-break space after "I": on phones under 351px the heading takes two
    // lines, and "I" must not end the first one alone.
    heading: "Products I\u00A0helped build.",
    subhead:
      "All four are live, in production, with real users. Click through and poke around.",
  },
  // The page shows them in this order: MokoBoko first, the rest newest first.
  // The layout no longer reads `featured`: two to a row, every product is the
  // same size.
  projects: [
    {
      id: "mokoboko",
      name: "MokoBoko",
      domain: "mokoboko.xyz",
      href: "https://mokoboko.xyz",
      featured: true,
      description:
        "Class booking platform for a boutique fitness studio in Lisbon. Browse the live schedule, book classes, buy packs or subscriptions, and pay online.",
      role: "Full stack, in a small team. I started every part of it: booking app, admin console, a shared component library, and an Express API with Stripe payments and automated emails.",
      stack: ["Next.js", "Express", "PostgreSQL", "Supabase", "Stripe"],
      screenshot: {
        src: mokobokoShot,
        alt: "Class booking page with a week-strip date picker and timed class cards showing instructor, price and a Book class button.",
      },
      linkLabel: "Visit mokoboko.xyz",
    },
    {
      id: "fiskil",
      name: "Fiskil",
      domain: "fiskil.com",
      href: "https://www.fiskil.com",
      featured: false,
      description:
        "Consumer data sharing infrastructure for banks and energy providers. One API platform for secure, consumer-permissioned data access at scale.",
      role: "Full stack — the customer console, the screens where people connect their bank and give consent, and a docs platform with part of its Go service.",
      stack: ["React", "Go", "Google Cloud", "PostgreSQL", "MCP"],
      screenshot: {
        src: fiskilShot,
        alt: "Quick Start guide page with a section sidebar, AI Actions buttons and numbered setup steps beside an open Assistant panel offering three sample questions and an Ask a question box.",
      },
      linkLabel: "Visit fiskil.com",
    },
    {
      id: "lantern",
      name: "Lantern",
      domain: "withlantern.com",
      href: "https://withlantern.com",
      featured: false,
      description:
        "An AI marketing platform. It builds a model of your target customers, then specialized agents research, personalize, and launch campaigns across channels.",
      role: "Full stack — a meeting scheduler with its server, the workflow builder together with the team, and an AI step that writes and sums up text.",
      stack: ["React Flow", "Next.js", "Supabase", "Vercel AI SDK", "OpenAI"],
      screenshot: {
        src: lanternShot,
        alt: "Dark starfield hero reading 'Agentic Based Marketing' above a product panel pairing an AI chat with a company research table.",
      },
      linkLabel: "Visit withlantern.com",
    },
    {
      id: "wingie",
      name: "Wingie",
      domain: "wingie.com",
      href: "https://www.wingie.com",
      featured: false,
      description:
        "A flight comparison and booking marketplace. Search fares across airlines, compare what's actually worth flying, and check out in a few clicks.",
      role: "Full stack — a React and TypeScript interface on an Express and PostgreSQL API, with Redux holding the search and booking state together.",
      stack: ["React", "Redux", "Express", "PostgreSQL"],
      screenshot: {
        src: wingieShot,
        alt: "Flight search homepage with a 'Find Cheap Flights' form over a beach photo, above a grid of popular route cards with fares.",
      },
      linkLabel: "Visit wingie.com",
    },
  ],
} as const satisfies WorkContent;
