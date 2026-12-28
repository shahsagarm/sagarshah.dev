import fiskilConsole from "@/assets/images/work/fiskil-console.png";
import fiskilPhone from "@/assets/images/work/fiskil-phone-banks.png";
import lanternAutomation from "@/assets/images/work/lantern-automation.png";
import lanternChat from "@/assets/images/work/lantern-chat.png";
import timitomiMokoboko from "@/assets/images/work/timitomi-mokoboko.png";
import timitomiOnda from "@/assets/images/work/timitomi-onda.png";
import timitomiReset from "@/assets/images/work/timitomi-reset.png";
import timitomiStrong from "@/assets/images/work/timitomi-strong.png";
import wingieResults from "@/assets/images/work/wingie-results.png";

import type { WorkContent } from "./types";

// Alt text never repeats the product's name: the stage's heading comes right
// before the pictures, and a screen reader would say the name twice.
export const WORK = {
  header: {
    id: "work",
    // No-break space after "I": on phones under 351px the heading takes two
    // lines, and "I" must not end the first one alone.
    heading: "Products I\u00A0helped build.",
    subhead:
      "All four are live, in production, with real users. Click through and poke around.",
  },
  // Pictures never show a real person's name, face or account, and no year: a
  // client gets no dates on this page.
  projects: [
    {
      id: "timitomi",
      name: "TimiTomi",
      href: "https://www.timitomi.com",
      headline: "One booking system. Every studio in its own colours.",
      description:
        "Booking software for class studios. Each studio gets its own name, colours and web address. Its customers book classes, buy packs and memberships, and pay online.",
      role: "Full stack, in a small team. I\u00A0started every part of it, and most of the server behind memberships, schedule and payments is my work.",
      stack: ["Next.js", "Express", "PostgreSQL", "Supabase", "Stripe"],
      pictures: [
        {
          address: "mokoboko.xyz",
          href: "https://mokoboko.xyz",
          image: {
            src: timitomiMokoboko,
            alt: "Booking page of a studio in Lisbon, in coral: a week to choose from, then a class with time, price in euros and a Book class button.",
          },
        },
        {
          address: "ondawellnessmiami.com",
          href: "https://ondawellnessmiami.com",
          image: {
            src: timitomiOnda,
            alt: "The same booking page for a studio in Miami, in deep blue, with prices in dollars.",
          },
        },
        {
          address: "strongspiritstudio.co.uk",
          href: "https://www.strongspiritstudio.co.uk",
          image: {
            src: timitomiStrong,
            alt: "The same booking page for a studio in Wales, in brown, with prices in pounds.",
          },
        },
        {
          address: "resetstudio.timitomi.com",
          href: "https://resetstudio.timitomi.com",
          image: {
            src: timitomiReset,
            alt: "Start page of a fourth studio, in cream and brown: classes, packs and memberships to choose from.",
          },
        },
      ],
      linkLabel: "Visit timitomi.com",
    },
    {
      id: "fiskil",
      name: "Fiskil",
      href: "https://docs.fiskil.com",
      headline: "Lets people share their bank data with the apps they choose.",
      description:
        "Lets people share their bank and energy data with the apps they choose. Companies get the data through one API, and only after the customer says yes.",
      role: "Mostly front end, with the team. I\u00A0started the screens where people connect their bank, the console for companies and the docs platform. Some back end too, for docs and support.",
      stack: ["React", "Next.js", "TypeScript", "Go", "MCP"],
      pictures: [
        {
          address: "console.fiskil.com",
          image: {
            src: fiskilConsole,
            alt: "Settings with a blue button colour, and next to them the page a company's customers will see: 'Acme Money uses Fiskil to connect your bank', with a Continue button in the same blue.",
          },
        },
        {
          address: "auth.fiskil.com",
          image: {
            src: fiskilPhone,
            alt: "The customer's next step on a phone: 'Connect your bank', a search field and a list of Australian banks with their logos.",
          },
        },
      ],
      linkLabel: "Visit docs.fiskil.com",
    },
    {
      id: "lantern",
      name: "Lantern",
      href: "https://withlantern.com",
      headline: "One signal, and the next steps run by themselves.",
      description:
        "An AI platform for sales and marketing teams. It watches for signals, for example a customer who changes jobs, and then takes the next steps by itself: it updates the CRM, tells the team on Slack and sends the email.",
      role: "Full stack, with the team. Mostly my work: the signal settings, the Slack step, the chat for trying out an AI skill and the meeting scheduler.",
      stack: ["React Flow", "Next.js", "Supabase", "Vercel AI SDK", "OpenAI"],
      pictures: [
        {
          address: "withlantern.com",
          image: {
            src: lanternAutomation,
            alt: "An automation drawn as a chart: a job change is detected, the path splits into three kinds of accounts, and each branch updates the CRM, then sends a Slack message or an email.",
          },
        },
        {
          address: "withlantern.com",
          image: {
            src: lanternChat,
            alt: "A chat with an AI skill. The user names a company, Acme Corp, and the AI answers with three people to talk to, each with a job title.",
          },
        },
      ],
      pictureNote:
        "Pictures from the design files, made by Lantern's designers.",
      linkLabel: "Visit withlantern.com",
    },
    {
      id: "wingie",
      name: "Wingie",
      href: "https://www.wingie.com",
      headline: "A flight comparison and booking marketplace.",
      description:
        "A flight comparison and booking marketplace. Search fares across airlines, compare what's actually worth flying, and check out in a few clicks.",
      role: "Full stack: a React and TypeScript interface on an Express and PostgreSQL API, with Redux holding the search and booking state together.",
      stack: ["React", "Redux", "Express", "PostgreSQL"],
      pictures: [
        {
          address: "wingie.com",
          href: "https://www.wingie.com",
          image: {
            src: wingieResults,
            alt: "Flights from New York to Istanbul, the cheapest first, each with times, stops, price and a green Select button.",
          },
        },
      ],
      route: { from: "New York", to: "Istanbul" },
      linkLabel: "Visit wingie.com",
    },
  ],
} as const satisfies WorkContent;
