import { Container } from "@/components/primitives/container";
import { Text } from "@/components/primitives/text";
import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { TRUST_BAR } from "@/content/trust-bar";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Not its own band: it renders inside the hero section, split off by a
// hairline, because two white bands in a row would break DESIGN.md's rule
// against consecutive same-colour surfaces.
export function TrustBar() {
  return (
    <Container className="mt-16">
      {/* The line is on this inner box, not on the Container: there it would
          run on through the side padding and stick out past the content. */}
      <div
        className={cn(
          tokens.overrides["hairline-top"],
          "pt-10 xl:flex xl:items-center xl:gap-16",
        )}
      >
        <Text variant="body-sm" tone="muted" className="xl:shrink-0">
          {TRUST_BAR.intro}
        </Text>
        {/* An even grid while the marks need more than one row, then one row
            across the full width, so the last mark ends on the right edge.
            role="list" is not redundant: Tailwind's preflight strips list
            markers and Safari/VoiceOver then drops list semantics without it. */}
        <ul
          role="list"
          className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between xl:mt-0 xl:flex-1"
        >
          {TRUST_BAR.marks.map((mark) => (
            <TrustMarkItem key={mark.name} mark={mark} />
          ))}
        </ul>
      </div>
    </Container>
  );
}
