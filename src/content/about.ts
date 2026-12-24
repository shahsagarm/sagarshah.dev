import familyPrint from "@/assets/images/sagar-family-print.jpg";
import posePrint from "@/assets/images/sagar-pose-print.jpg";

import type { AboutContent } from "./types";

export const ABOUT = {
  header: {
    id: "about",
    heading: "A decade of building for the web. Still not bored.",
  },
  // Cropped copies of sagar-family.jpg and sagar-full-pose.jpg. Those show the
  // whole scene, and at the size of a print a face in them is about 40px wide.
  photos: {
    large: {
      src: familyPrint,
      alt: "Sagar Shah, on the right, standing outdoors in the evening with his family in front of a floodlit stone wall, wearing a brown-striped shirt and white trousers.",
    },
    small: {
      src: posePrint,
      alt: "Sagar Shah standing outdoors under trees, smiling, in a red shirt with white dots and sunglasses.",
    },
  },
  paragraphs: [
    [
      "I'm a full stack AI engineer who takes the whole product — the architecture underneath and the pixels on top. I don't hand the interface to someone else and hope it comes back right. User experience, accessible markup, and code the next person can actually read all matter to me equally.",
    ],
    [
      "I shipped my first production code in December 2015 and haven't stopped since. A decade later the tools have changed. These days it's Next.js, TypeScript, Node.js and Tailwind CSS, plus Claude and OpenAI when a product needs AI. The part I like most hasn't changed: watching something go from a rough sketch to a URL that real people use.",
    ],
    [
      "I've worked both sides of the table. Over four years leading teams at an agency — architecture, sprint planning, enterprise clients — and since 2021, independent, working directly with founders and product teams who need one person who can hold the whole picture.",
    ],
    [
      "I like owning a product end to end: ideation, design, build, ship. Small teams suit me best — fewer handoffs, faster decisions, and no ambiguity about who is responsible for the thing working.",
    ],
    [
      "When I'm not in developer mode, you'll find me on ",
      { text: "X", href: "https://x.com/shahsagarm" },
      " or Indie Hackers, watching early-stage founders build in public. I rarely post there myself. If you'd like to see how I work, the code behind this page is ",
      {
        text: "on GitHub",
        href: "https://github.com/shahsagarm/sagarshah.dev",
      },
      ".",
    ],
  ],
  quickBitsLead: "The short version, if you're hiring:",
  quickBits: [
    [
      "AI that's already live. Ask the assistant in ",
      { text: "Fiskil's docs", href: "https://docs.fiskil.com" },
      " a question. I built it.",
    ],
    [
      "Building since 2015, long before ChatGPT. So I notice when AI gets it wrong.",
    ],
    [
      "Unfinished apps are welcome. Also when an AI tool wrote the first version.",
    ],
    [
      "You talk to the person who writes the code. And see something new every week.",
    ],
    [
      "Shared hours, agreed before the start. I'm in India and work with teams in Europe, Australia and North America.",
    ],
    ["The code is yours from day one. It sits in your account, not in mine."],
  ],
  closing:
    "One last thing: I'm taking on freelance work right now. Say hello — I don't bite.",
} as const satisfies AboutContent;
