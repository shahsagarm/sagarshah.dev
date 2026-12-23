import { Avatar } from "@/components/primitives/avatar";
import { Card } from "@/components/primitives/card";
import { Text } from "@/components/primitives/text";
import type { Testimonial } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, title, quote, avatar } = testimonial;

  return (
    // A white card: the surface the page keeps for real things, and these are
    // a client's own words. Between md and xl the card lies on its side, the
    // quote across two thirds and the person in the last: upright at that
    // width, the right half of every card would be empty.
    <Card
      as="figure"
      surface="outlined"
      className="flex h-full flex-col gap-6 p-5 md:grid md:grid-cols-3 md:p-6 xl:flex"
    >
      {/* The curly marks come from the layout and never go into the content:
          /llms.txt already puts its own marks around each quote. The opening
          mark hangs outside the text edge, so the first letter stands in line
          with the letters under it. max-w-xl while the card lies on its side:
          any wider and a line runs past 75 characters. */}
      <Text
        as="blockquote"
        variant="body-md"
        className={cn(
          tokens.overrides["testimonial-quote"],
          "relative text-pretty md:col-span-2 md:max-w-xl xl:max-w-none",
        )}
      >
        <span className="absolute right-full">“</span>
        {quote}”
      </Text>
      {/* Sitting inside the <figure> is what ties the name to the quote for
          screen readers, not just visually. mt-auto holds it to the bottom of
          the card, so the three names stand in one line when a quote is a
          line shorter than its neighbour. pt-1 while the card lies on its
          side: the name's line is 22px tall and the quote's 27px, so without
          it the name stands 4px above the quote's first line (measured on
          the two baselines). */}
      <figcaption className="flex items-center gap-3 md:self-start md:pt-1 xl:mt-auto xl:self-auto xl:pt-0">
        <Avatar source={avatar} className="shrink-0" />
        <span className="flex flex-col">
          {/* span, not title-sm's default h4 — a person's name is not a heading. */}
          <Text as="span" variant="title-sm">
            {name}
          </Text>
          {/* muted (gray-500) measures 4.84:1 on the white card, over the 4.5:1
              minimum. Never on a grey surface, where it falls under it (see
              card-meta in tokens.ts). */}
          <Text as="span" variant="body-sm" tone="muted">
            {title}
          </Text>
        </span>
      </figcaption>
    </Card>
  );
}
