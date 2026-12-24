import { ChevronDown } from "lucide-react";

import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import type { FaqItem as FaqItemData } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type FaqItemProps = {
  item: FaqItemData;
  groupName: string;
  open?: boolean;
};

// The grey line under a closed question. A soft hyphen after each word and
// no-break spaces between words leave it one place to break, and faq-row
// (globals.css) prints that hyphen as "…", so the line ends on a whole word.
// 20 words are more than its one line can hold.
const firstWords = (answer: FaqItemData["answer"]) =>
  (typeof answer === "string" ? [answer] : answer)
    .map((segment) => (typeof segment === "string" ? segment : segment.text))
    .join("")
    .split(" ")
    .slice(0, 20)
    .join("\u00AD\u00A0");

export function FaqItem({ item, groupName, open }: FaqItemProps) {
  return (
    // The shared name attribute IS the accordion: the browser itself closes
    // the open sibling. Browsers that do not know the attribute simply allow
    // several open at once — a downgrade, not a break. The grid, the grey line
    // and the unrolling answer live in globals.css (faq-row), not here.
    <details
      name={groupName}
      open={open}
      className={cn(
        "group faq-row gap-x-4 py-6 lg:gap-x-6 lg:py-8",
        tokens.overrides["hairline-top"],
      )}
    >
      {/* The negative margins stretch the summary over the row's own padding,
          so the click area and the focus outline reach the row's edges.
          cursor-pointer because browsers give summary a text cursor. */}
      <summary
        className={cn(
          "group/question -mx-2 -my-6 flex cursor-pointer list-none items-start justify-between px-2 py-6 lg:-my-8 lg:py-8",
          tokens.overrides["focus-ring-inline"],
          tokens.overrides["focus-ring-prose"],
        )}
      >
        {/* span, not a heading: a heading inside summary makes screen readers
            announce "heading" and "button" back to back and report the open
            state unreliably. */}
        <Text
          as="span"
          variant="display-sm"
          className="text-balance lg:col-span-5"
        >
          {item.question}
        </Text>
        <span
          aria-hidden="true"
          data-peek={firstWords(item.answer)}
          className={cn(
            "faq-peek",
            tokens.typographyResponsive["body-md"],
            tokens.overrides["text-muted"],
          )}
        />
        <span
          className={cn(
            "-my-1 shrink-0 lg:col-start-12 lg:justify-self-end",
            tokens.overrides["faq-toggle"],
          )}
        >
          <Icon icon={ChevronDown} />
        </span>
      </summary>
      {/* max-w-xl only counts where faq-row has no grid (older browsers);
          everywhere else faq-row sets the answer's width.
          A link is a raw <a>, never Link: Link would announce "(opens in a new
          tab)" for a mail handoff. */}
      <Text variant="body-md" className="max-w-xl">
        {typeof item.answer === "string"
          ? item.answer
          : item.answer.map((segment) =>
              typeof segment === "string" ? (
                segment
              ) : (
                <a
                  key={segment.href}
                  href={segment.href}
                  className={cn(
                    tokens.overrides["contact-link"],
                    tokens.overrides["link-hover"],
                    tokens.overrides["focus-ring-inline"],
                    tokens.overrides["focus-ring-prose"],
                  )}
                >
                  {segment.text}
                </a>
              ),
            )}
      </Text>
    </details>
  );
}
