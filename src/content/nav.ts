import type { NavContent } from "./types";

export const NAV = {
  // "/#hero", not "/": next/link ignores a click on the route you are already
  // on, so "/" would never scroll. The leading slash also keeps the link
  // working from the 404 page.
  wordmark: { label: "sagarshah.dev", href: "/#hero" },
  landmarkLabel: "Main",
  // Five links is the ceiling — at 768px a sixth leaves only 15px on each
  // side, so name, links and button run together. Stack, FAQ and Contact are
  // left out here but stay in the footer, which keeps every section linked
  // (check-anchors verifies this).
  links: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  resume: {
    label: "Download resume",
    href: "/files/sagar-shah-full-stack-ai-engineer.pdf",
  },
  cta: { label: "Let's talk", href: "#contact" },
  menuOpenLabel: "Open menu",
  menuCloseLabel: "Close menu",
  menuTitle: "Navigation menu",
} as const satisfies NavContent;
