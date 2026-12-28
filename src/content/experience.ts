import type { StaticImageData } from "next/image";

import dotnpixelLogo from "@/assets/images/companies/dotnpixel.svg";
import greenapexLogo from "@/assets/images/companies/greenapex.svg";
import upworkLogo from "@/assets/images/companies/upwork.svg";

import { SITE } from "./site";
import type { ExperienceContent } from "./types";

// Same "*.svg" typing fix as tech.ts.
const LOGOS: Readonly<Record<string, StaticImageData>> = {
  dotnpixel: dotnpixelLogo,
  greenapex: greenapexLogo,
  upwork: upworkLogo,
};

// No duration strings stored — they are computed from these dates on every
// build, so they never go stale.
// Each role has two texts: `summary` is the one line on the page, `bullets`
// is the long version that only /llms.txt lists. Change one, check the other.
export const EXPERIENCE = {
  header: {
    id: "experience",
    heading: "A decade, three chapters.",
    subhead: "Agency developer, then team lead, then independent.",
  },
  roles: [
    {
      id: "upwork",
      company: "Upwork",
      position: "Independent Freelancer",
      logo: LOGOS.upwork,
      startISO: "2021-11",
      endISO: "present",
      summary:
        "Ship front ends, APIs and AI features for MokoBoko, Fiskil, Lantern, Shosho and Crowe\u00A0MacKay\u00A0LLP.",
      bullets: [
        "Ship production front ends and APIs for clients including MokoBoko, Fiskil, Lantern, Shosho and Crowe\u00A0MacKay\u00A0LLP.",
        "Own features end to end — typed React and Next.js interfaces, the Node and Go services behind them, and the shared component libraries that keep them consistent.",
        "Build the AI layer alongside the product — AI steps and a skills chat for Lantern, the MCP server for Fiskil's docs, and a tool-calling assistant with streaming chat in my own product — on the Claude and OpenAI APIs.",
        "Turn Figma files into pixel-perfect, accessible interfaces, and build the interface anyway when there is no designer.",
        "Working stack: React, Next.js, TypeScript, Tailwind CSS, React Query, Node.js, Express, NestJS, Go, PostgreSQL, Firebase, Playwright.",
      ],
    },
    {
      id: "greenapex",
      company: "Greenapex",
      position: "Team Lead",
      logo: LOGOS.greenapex,
      startISO: "2017-07",
      endISO: "2021-10",
      summary:
        "Led delivery teams on enterprise client projects, from architecture and sprint planning to launch.",
      bullets: [
        "Led delivery teams across enterprise client projects.",
        "Designed front-end and back-end architecture from scratch.",
        "Ran sprint planning, estimation and task distribution.",
        "Took internal product ideas from requirements gathering through to launch.",
      ],
    },
    {
      id: "dotnpixel",
      company: "Dotnpixel",
      position: "Full Stack Developer",
      logo: LOGOS.dotnpixel,
      startISO: "2015-12",
      endISO: "2017-05",
      summary: "Built client web apps in React and Laravel.",
      bullets: [
        "First full-stack role: built and maintained client web apps — React on the front end, Laravel behind it.",
        "Where the habits started — read the ticket, ship the thing, own the bug.",
      ],
    },
  ],
  resumeLine: {
    before: "The full version is in ",
    link: { label: "my resume", href: SITE.resume.href },
    after: ".",
  },
} as const satisfies ExperienceContent;
