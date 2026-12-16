import type { FooterContent } from "./types";

export const FOOTER = {
  landmarkLabel: "Site footer",
  brand: {
    wordmark: "sagarshah.dev",
    tagline: "Full Stack AI Engineer. React on top, Node underneath.",
    location: "Ahmedabad, India · IST\u00A0(UTC+5:30)",
  },
  columns: [
    {
      id: "sections",
      heading: "Sections",
      // This column holds the only links to #stack and #faq anywhere on
      // the site — remove a row and that section becomes unreachable
      // (check-anchors fails).
      links: [
        { label: "Services", href: "#services" },
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Experience", href: "#experience" },
        { label: "Stack", href: "#stack" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      id: "connect",
      heading: "Connect",
      // No LinkedIn on purpose — no known profile URL exists, and guessing one
      // is out of bounds.
      links: [
        { label: "Email", href: "mailto:reachsagarshah@gmail.com" },
        { label: "Phone", href: "tel:+918980500565" },
        { label: "GitHub", href: "https://github.com/shahsagarm" },
        { label: "X", href: "https://x.com/shahsagarm" },
      ],
    },
    {
      id: "resources",
      heading: "Resources",
      links: [
        {
          label: "Download resume",
          href: "/files/sagar-shah-full-stack-ai-engineer.pdf",
        },
        {
          label: "Source code",
          href: "https://github.com/shahsagarm/sagarshah.dev",
        },
        // No-break spaces: on phones under 330px the label takes two lines,
        // and "tools)" must not sit alone on the second.
        { label: "llms.txt (for\u00A0AI\u00A0tools)", href: "/llms.txt" },
      ],
    },
  ],
  copyright: {
    symbol: "©",
    owner: "Sagar Shah",
    separator: "·",
    // Renders as "© {year} Sagar Shah · Designed and coded in Ahmedabad,
    // India." The year comes from src/lib/now.ts, never stored here.
    segments: [
      "Designed and ",
      { text: "coded", href: "https://github.com/shahsagarm/sagarshah.dev" },
      " in Ahmedabad, India.",
    ],
  },
} as const satisfies FooterContent;
