import { SITE } from "./site";
import type { CapabilitiesContent } from "./types";

export const CAPABILITIES = {
  header: {
    id: "services",
    eyebrow: "Services",
    heading: "What you can hand me.",
    subhead:
      "AI features, the product around them, or just the half you are missing. All three work.",
  },
  items: [
    {
      id: "ai",
      title: "AI features that survive users",
      summary:
        "Answers from your data instead of guessing, with spend limits in place before launch.",
      body: "Chat that streams, agents that call your tools, retrieval that answers from your data instead of guessing, and long jobs that keep running after the tab closes. Built on the Claude and OpenAI APIs, with evaluations and spend limits in place before launch, not after the first bill.",
      handLabel: "You hand me your documents",
      backLabel: "You get back answers, with sources",
    },
    {
      id: "product",
      title: "The whole product, front to back",
      summary:
        "One person owns both ends, so nothing falls through the gap between them.",
      body: "Typed React and Next.js on top; Node with Express or NestJS and PostgreSQL underneath, plus vector search when your data has to be found by meaning rather than by keyword. Fast on a mid-range phone, usable from the keyboard, accessible by default rather than by audit. One person owns both ends, so nothing falls through the gap between them.",
      handLabel: "You hand me a wish list",
      backLabel: "You get back a working product",
    },
    {
      id: "design",
      title: "Design to code, designer optional",
      summary:
        "Send a Figma file and it comes back as pixel-perfect, responsive, accessible code.",
      body: "Send a Figma file and it comes back as pixel-perfect, responsive, accessible code. No Figma file and no designer? I use AI to put a clickable wireframe in front of you within a day, then build the real interface from your existing components. Nothing waits on a hire.",
      handLabel: "You hand me a wireframe",
      backLabel: "You get back the real thing",
    },
  ],
  // Every example is real, and has to stay that way: no invented product, name
  // or number. The design row needs almost no copy here — its finished card
  // reuses the name, photo and buttons from site.ts and hero.ts.
  examples: {
    // A written example, not a live chat. The facts come from page 1 of the
    // resume PDF — when that file changes, check `found` and `answer` again.
    ai: {
      document: "My resume",
      found: ["tool-calling agents", "AI docs assistant"],
      questionLabel: "Question:",
      question: "Has Sagar shipped AI features?",
      step: "Searched the resume",
      answerLabel: "Answer:",
      answer:
        "Yes. Tool-calling agents and streaming chat for Lantern, and an AI docs assistant with an MCP server for Fiskil.",
      sourceLead: "Source:",
      source: { label: "resume, page 1", href: SITE.resume.href },
    },
    // MokoBoko, as described in work.ts. Keep the two in step.
    product: {
      layers: [
        {
          wish: "Book a class",
          name: "Interface",
          detail: "Booking app and admin console",
          stack: ["React", "Next.js"],
        },
        {
          wish: "Pay online",
          name: "API",
          detail: "Payments and automated emails",
          stack: ["Express", "Stripe"],
        },
        {
          wish: "Buy a class pack",
          name: "Database",
          detail: "Classes, packs and subscriptions",
          stack: ["PostgreSQL"],
        },
      ],
      liveLead: "This is MokoBoko, live at",
      live: { label: "mokoboko.xyz", href: "https://mokoboko.xyz" },
    },
    design: {
      wireframeAlt: "Wireframe of a contact card",
    },
  },
} as const satisfies CapabilitiesContent;
