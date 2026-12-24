import { Avatar } from "@/components/primitives/avatar";
import { Card } from "@/components/primitives/card";
import { Text } from "@/components/primitives/text";
import type { Testimonial } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type TestimonialCardProps = {
  testimonial: Testimonial;
  lead?: boolean;
};

export function TestimonialCard({
  testimonial,
  lead = false,
}: TestimonialCardProps) {
  const { name, title, quote, avatar } = testimonial;

  return (
    // A white card: the surface the page keeps for real things, and these are
    // a client's own words.
    <Card
      as="figure"
      surface="outlined"
      className="flex h-full flex-col gap-8 p-6 md:p-10"
    >
      {/* The curly marks come from the layout and never go into the content:
          /llms.txt already puts its own marks around each quote. The opening
          mark hangs outside the text edge, so the first letter stands in line
          with the letters under it. */}
      <Text
        as="blockquote"
        variant="body-md"
        className={cn(
          tokens.overrides[lead ? "testimonial-lead" : "testimonial-quote"],
          "relative max-w-4xl text-pretty",
        )}
      >
        <span className="absolute right-full">“</span>
        {quote}”
      </Text>
      {/* Sitting inside the <figure> is what ties the name to the quote for
          screen readers, not just visually. mt-auto holds it to the bottom of
          the card, so names side by side stand in one line. */}
      <figcaption className="mt-auto flex items-center gap-3">
        <Avatar source={avatar} className="shrink-0" />
        <span className="flex flex-col">
          {/* span, not title-sm's default h4 — a person's name is not a heading. */}
          <Text as="span" variant="title-sm">
            {name}
          </Text>
          {/* muted (gray-500) measures 4.84:1 on the white card, over the 4.5:1
              minimum. Never on a grey surface, where it falls under it. */}
          <Text as="span" variant="body-sm" tone="muted">
            {title}
          </Text>
        </span>
      </figcaption>
    </Card>
  );
}
