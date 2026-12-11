import { Container } from "@/components/primitives/container";
import { Text } from "@/components/primitives/text";
import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { TRUST_BAR } from "@/content/trust-bar";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Not its own band: it renders inside the hero section, set apart by its own
// outlined box, because two white bands in a row would break DESIGN.md's rule
// against consecutive same-colour surfaces.
export function TrustBar() {
  return (
    // mt-12, not the hero grid's 16: the box is taller than a bare row of
    // logos, and this keeps all of it inside the first screen on a laptop.
    <Container className="mt-12">
      <Text variant="body-sm" tone="muted">
        {TRUST_BAR.intro}
      </Text>
      {/* shortcut: 2, 3 and 6 columns all divide the six marks; with another
          count the last row ends in empty grey cells, so change the columns
          together with the list.
          role="list" is not redundant: Tailwind's preflight strips list
          markers and Safari/VoiceOver then drops list semantics without it. */}
      <ul
        role="list"
        className={cn(
          tokens.overrides["client-logo-grid"],
          "mt-4 grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-6",
        )}
      >
        {TRUST_BAR.marks.map((mark) => (
          <TrustMarkItem key={mark.name} mark={mark} />
        ))}
      </ul>
    </Container>
  );
}
