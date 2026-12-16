import { Avatar } from "@/components/primitives/avatar";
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
    // No card surface: a thin line, the person, then the quote. With no box
    // around it, a quote can end at any height and leave no empty box space;
    // the names still line up, because they come first.
    <figure
      className={cn(
        "flex flex-col gap-6 pt-8",
        tokens.overrides["hairline-top"],
      )}
    >
      {/* figcaption may legally be the first or last child; first puts the
          name row on top. Sitting inside the <figure> is what ties the name
          to the quote for screen readers, not just visually. */}
      <figcaption className="flex items-center gap-3">
        <Avatar source={avatar} />
        <span className="flex flex-col">
          {/* span, not title-sm's default h4 — a person's name is not a heading. */}
          <Text as="span" variant="title-sm">
            {name}
          </Text>
          {/* muted (gray-500) measures 4.84:1 on the white band, over the 4.5:1
              minimum. Never on a grey surface, where it falls under it (see
              card-meta in tokens.ts). */}
          <Text as="span" variant="body-sm" tone="muted">
            {title}
          </Text>
        </span>
      </figcaption>
      {/* The curly marks come from the layout and never go into the content:
          /llms.txt already puts its own marks around each quote. */}
      <Text
        as="blockquote"
        variant="body-md"
        className={cn(tokens.overrides["testimonial-quote"], "text-pretty")}
      >
        “{quote}”
      </Text>
    </figure>
  );
}
