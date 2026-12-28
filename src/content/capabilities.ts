import headshot from "@/assets/images/sagar-headshot.jpg";
import fiskilLogo from "@/assets/images/clients/fiskil.svg";
import studioPage from "@/assets/images/services/studio-page.jpg";
import claudeLogo from "@/assets/images/tech/claude.svg";

import type { CapabilitiesContent } from "./types";

export const CAPABILITIES = {
  header: {
    id: "services",
    heading: "What I can do for you.",
    subhead: "Which one sounds like you?",
  },
  items: [
    {
      id: "product",
      situation:
        "You have an idea for a software product, and no developer yet.",
      offer: "I build it, from the first line to launch day and after.",
      summary:
        "Sign-up, teams, subscriptions, payments, emails and the admin behind them. Each of your customers gets their own space, and their data stays separate.",
      proof:
        "TimiTomi, booking software for class studios. I\u00A0wrote the first line and still build it, in a small team. MokoBoko, a studio in Lisbon, runs on it every day.",
      links: [
        { label: "timitomi.com", href: "https://www.timitomi.com" },
        { label: "mokoboko.xyz", href: "https://mokoboko.xyz" },
      ],
      title: "A new SaaS product, from zero to launch",
      body: "React, Next.js and TypeScript on top; Node with Express and PostgreSQL underneath. Sign-up, teams, subscriptions, Stripe payments, emails and the admin behind them, with every customer's data kept apart (multi-tenant). Example: TimiTomi, booking software for class studios. I wrote its first line and still build it in a small team. MokoBoko, a studio in Lisbon, runs on it every day.",
    },
    {
      id: "ai",
      situation: "Your product works. Now people want AI in it.",
      offer:
        "I connect it to your own data, and every answer shows where it came from.",
      summary:
        "An assistant that can do what your buttons do, and asks before it changes anything. Or a way for Claude, ChatGPT and Cursor to work with your product directly.",
      proof:
        "Claude can read Fiskil's docs through a server I built most of. No login needed, so you can try it. And in my own product, still in development, the assistant proposes and the owner says yes.",
      links: [
        {
          label: "docs.fiskil.com/data-api/guides/ai-tools/mcp",
          href: "https://docs.fiskil.com/data-api/guides/ai-tools/mcp",
        },
      ],
      title: "AI features and MCP servers for an existing product",
      body: "Assistants that stream their answers, call your product's own functions and ask before they change anything. Answers from your own data, each with its source. MCP servers, so Claude, ChatGPT and Cursor can use your product directly. Long jobs that keep running after the tab closes. Built on the Claude and OpenAI APIs, with spending limits and tests in place before launch. Example: the public MCP server of Fiskil's docs, which answers without a login. I built most of it.",
    },
    {
      id: "review",
      situation: "You build fast with AI, and nobody checks the code.",
      // No-break space: "it" must not start a line of its own.
      offer: "I check it, repair\u00A0it and release it.",
      summary:
        "Wrong charges, customer data that strangers can see, broken logins: I look for those first. I also write the rules your AI tools follow, so the same mistake doesn't come back.",
      proof:
        "For one product I've merged 1,293 changes. 874 came from a founder who builds with Claude. I repaired 284 of those on the way.",
      title: "Review and repair of AI-generated code",
      body: "For founders and small teams who build with Claude Code, Cursor or a similar tool and have nobody to check the result. I review each pull request, repair what's wrong and release it. Payments, logins and who can see whose data come first. I also write the rule files your AI tools follow (CLAUDE.md, AGENTS.md), so the same mistake doesn't come back. For one product I've merged 1,293 pull requests. 874 came from a founder who builds with Claude, and I repaired 284 of those on the way.",
    },
  ],
  closing:
    "Clients stay. Fiskil, Lantern and MokoBoko came with one project. None of them stopped at one.",
  demos: {
    product: {
      name: "TimiTomi,",
      about: "booking software for class studios",
      steps: [
        "First line of code",
        "First studio online",
        "Open to every studio",
        "Still building",
      ],
      offline: "Not online yet",
      online: "mokoboko.xyz",
      page: {
        src: studioPage,
        alt: "The studio's booking page: a week to choose from, and Friday's class at 12:00 for €30 with a photo and a red Book class button.",
      },
    },
    ai: {
      name: "Claude,",
      logo: claudeLogo,
      about: "connected to Fiskil's docs",
      questionLead: "Question:",
      // Asked and answered on 28 December 2026: Claude, with Fiskil's public
      // server as its only tool. Never edit the answer. Ask again and replace
      // both, and check that the page still says the same.
      question:
        "How long can our app read a customer's bank data? Check Fiskil's docs and keep it very short.",
      answerLead: "Claude's answer:",
      answer:
        "Up to 12 months per consent. You set the duration in the Fiskil Console, and the customer can renew it through a new consent flow. Access can end sooner if the customer withdraws consent or closes all their accounts, or if you revoke it.",
      sourcesLead: "Sources:",
      sources: [
        {
          text: "Renew Consents",
          // The part after # makes the browser mark the words on the real page.
          href: "https://docs.fiskil.com/data-api/guides/resources/renew-consents#:~:text=up%20to%2012%20months",
        },
        {
          text: "Consents",
          href: "https://docs.fiskil.com/data-api/guides/core-concepts/consents",
        },
      ],
      page: {
        logo: fiskilLogo,
        address: "docs.fiskil.com",
        heading: "How Consent Expiry Works",
        text: "A consent can last for up to 12 months.",
      },
      words: "up to 12 months",
    },
    review: {
      lead: "Example:",
      name: "a change written with AI",
      tool: "Your AI tool",
      claim: "Done! Customers can now pay with a saved card.",
      code: {
        before: "const total = cart.total();",
        wrong: "charge(card, total);",
        repaired: "charge(card, total, { once: order.id });",
        added: "{ once: order.id }",
        after: "sendReceipt(order);",
      },
      reviewer: "Sagar",
      photo: { src: headshot, alt: "" },
      finding: "Press Pay twice, and this charges twice.",
      repair: "Repaired: one order, one charge.",
      states: ["Checked", "Repaired", "Live"],
    },
  },
} as const satisfies CapabilitiesContent;
