import type { CapabilitiesContent } from "./types";

export const CAPABILITIES = {
  header: {
    id: "services",
    heading: "What I can build for you.",
    subhead: "Which one sounds like you? You can try all three right here.",
  },
  items: [
    {
      id: "design",
      situation: "You have an idea, or an unfinished app.",
      offer: "I build the rest and put it online.",
      summary:
        "No design and no technical words needed. If you already have a design, or a first version made with an AI tool, I build on that.",
      title: "Design to code, designer optional",
      body: "Send a Figma file and it comes back as pixel-perfect, responsive, accessible code. No Figma file and no designer? I use AI to put a clickable wireframe in front of you within a day, then build the real interface from your existing components. Nothing waits on a hire.",
    },
    {
      id: "product",
      situation: "Your business runs on messages and a spreadsheet.",
      offer: "I build one website that does it all.",
      summary:
        "Your customer presses one button. The payment, the email and the booking on your side happen by themselves. I build every part, so there's one person to call.",
      title: "The whole product, front to back",
      body: "Typed React and Next.js on top; Node with Express or Fastify and PostgreSQL underneath, plus vector search when your data has to be found by meaning rather than by keyword. Fast on a mid-range phone, usable from the keyboard, accessible by default rather than by audit. One person owns both ends, so nothing falls through the gap between them.",
    },
    {
      id: "ai",
      situation: "You answer the same questions all day.",
      offer: "I build an AI assistant that answers them for you.",
      summary:
        "It sits on your website or in your app, reads your pages and documents, and shows where it found each answer. If it's not in there, it says so. Its running costs get a limit before anyone uses it.",
      title: "AI features built on your data",
      body: "Chat that streams, agents that call your tools, retrieval that answers from your data instead of guessing, and long jobs that keep running after the tab closes. Built on the Claude and OpenAI APIs, with evaluations and spend limits in place before launch, not after the first bill.",
    },
  ],
  demos: {
    design: {
      note: [
        "The finished page is real. A fitness studio in Lisbon takes its bookings on ",
        { text: "mokoboko.xyz", href: "https://mokoboko.xyz" },
        ". The message and the drafts are examples.",
      ],
      groupName: "project",
      label: "How a project goes, step by step",
      steps: [
        {
          title: "You write to me",
          detail: "A few sentences, then a short call.",
          address: "No address yet",
        },
        {
          title: "Within a day",
          detail: "A draft you can click through.",
          address: "Draft, only you can see it",
        },
        {
          title: "Every week",
          detail: "Something new that works.",
          address: "Test version, only you can see it",
        },
        {
          title: "Live",
          detail: "Online, at your own address.",
          address: "mokoboko.xyz",
        },
      ],
      message: {
        lead: "Example message",
        text: "Hi Sagar, we're opening a fitness studio in spring. I'd like a page where people see the week, pick a class and pay for it. There's no design yet, only a name and some photos.",
      },
      send: "Send",
      sendLabel: "Send the message and watch all four steps",
      sign: "Press send",
      pageAlt:
        "The finished booking page: a week, two classes with their prices and photos, and a red Book class button on each.",
    },
    product: {
      note: [
        "Nothing gets booked or paid from here. The real button is on the studio's page you just saw.",
      ],
      noteDone: ["Booked. And nobody at the studio lifted a finger."],
      sign: "Press it",
      action: "Book class",
      actionDone: "Booked",
      results: {
        payment: {
          where: "Payment",
          before: { title: "€0", detail: "nothing paid yet" },
          after: { title: "€30", detail: "paid by card" },
        },
        email: {
          where: "Your customer's inbox",
          before: { title: "No new email", detail: "nothing sent yet" },
          after: { title: "Class booked", detail: "MokoFlex, Friday at 12:00" },
        },
        list: {
          where: "Your calendar",
          before: { title: "0 bookings", detail: "MokoFlex, Friday at 12:00" },
          after: { title: "1 booking", detail: "MokoFlex, Friday at 12:00" },
        },
      },
    },
    ai: {
      note: [
        "This example knows three answers. Yours would know your whole website.",
      ],
      sign: "Ask it something",
      groupName: "ask",
      name: "Example assistant",
      sourceLead: "Where it looked:",
      sourceLink: { text: "the FAQ on this page", href: "#faq" },
      questions: [
        {
          question: "Will our working hours overlap?",
          answer: "Yes. You agree on shared hours before the start.",
          found: {
            id: "timezone",
            words: "agree on shared hours before the start",
          },
        },
        {
          question: "Can you fix my printer?",
          answer: "Nothing in here about printers, so I won't guess.",
          notFound: "answers, and none of them is about printers.",
          askInstead: { text: "Ask Sagar himself", href: "#contact" },
        },
        {
          question: "Is Sagar free for new work?",
          answer: "Yes, he's taking on new work right now.",
          found: {
            id: "getting-started",
            words: "taking on new work right now",
          },
        },
      ],
    },
  },
} as const satisfies CapabilitiesContent;
