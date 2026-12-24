import { ABOUT } from "@/content/about";
import { CAPABILITIES } from "@/content/capabilities";
import { EXPERIENCE } from "@/content/experience";
import { FAQ } from "@/content/faq";
import { SITE } from "@/content/site";
import { TECH } from "@/content/tech";
import { TESTIMONIALS } from "@/content/testimonials";
import { WORK } from "@/content/work";
import { formatRange } from "@/lib/duration";
import { NOW } from "@/lib/now";

import type { RichParagraph } from "@/content/types";

const absolute = (path: string): string => new URL(path, SITE.url).toString();

const flattenRich = (paragraph: RichParagraph): string =>
  paragraph
    .map((segment) =>
      typeof segment === "string"
        ? segment
        : `[${segment.text}](${segment.href})`,
    )
    .join("");

// Everything here derives from src/content/* — same single-source rule as
// json-ld.ts and sitemap.ts — so a content edit updates /llms.txt on the next
// build with no second place to keep in sync.
export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${SITE.name} — ${SITE.jobTitle}`,
    "",
    `> ${SITE.description}`,
    "",
    `- Website: ${SITE.url}`,
    `- Email: ${SITE.email}`,
    `- Phone: ${SITE.phoneLabel}`,
    `- Location: ${SITE.locationLabel}`,
    `- Availability: ${SITE.availability.label}`,
    "",
    "## Services",
    "",
  ];

  for (const item of CAPABILITIES.items) {
    lines.push(`- **${item.title}** — ${item.body}`);
  }

  lines.push("", "## Selected work", "", `${WORK.header.subhead}`, "");
  for (const project of WORK.projects) {
    lines.push(
      `- **${project.name}** (${project.href}): ${project.description} Role: ${project.role} Stack: ${project.stack.join(", ")}.`,
    );
  }

  lines.push("", "## Experience", "");
  for (const role of EXPERIENCE.roles) {
    lines.push(
      `### ${role.company} — ${role.position} (${formatRange(role.startISO, role.endISO, NOW)})`,
      "",
    );
    for (const bullet of role.bullets) {
      lines.push(`- ${bullet}`);
    }
    lines.push("");
  }

  lines.push("## Tech stack", "");
  for (const group of TECH.groups) {
    lines.push(
      `- **${group.title}**: ${group.items.map((item) => item.name).join(", ")}`,
    );
  }

  lines.push("", "## About", "");
  for (const paragraph of ABOUT.paragraphs) {
    lines.push(flattenRich(paragraph), "");
  }
  lines.push(
    ABOUT.quickBitsLead,
    "",
    ...ABOUT.quickBits.map((bit) => `- ${flattenRich(bit)}`),
  );

  lines.push("", "## Testimonials", "");
  for (const item of TESTIMONIALS.items) {
    lines.push(`- "${item.quote}" — ${item.name}, ${item.title}`);
  }

  lines.push("", "## FAQ");
  for (const item of FAQ.items) {
    lines.push(
      "",
      `### ${item.question}`,
      "",
      typeof item.answer === "string" ? item.answer : flattenRich(item.answer),
    );
  }

  lines.push(
    "",
    "## Links",
    "",
    `- [Resume (PDF)](${absolute(SITE.resume.href)})`,
    ...SITE.social.map((link) => `- [${link.label}](${link.href})`),
    `- [Site source code](${SITE.repoUrl})`,
    `- [Sitemap](${absolute("/sitemap.xml")})`,
    "",
  );

  return lines.join("\n");
}
