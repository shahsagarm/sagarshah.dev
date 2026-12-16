import { Container } from "@/components/primitives/container";
import { Text } from "@/components/primitives/text";
import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { TRUST_BAR } from "@/content/trust-bar";
import * as tokens from "@/design/tokens";

// A band of its own between the hero and Services, and the page's third dark
// surface. Not a Section: that needs a SectionId, and nothing links here.
// It has no margin of its own on purpose. The hero's bottom padding above it
// and Services' top padding below it are the same 96px (48px each on a short
// laptop window, see short: in globals.css), so the white space over the band
// and the grey space under it always match.
export function TrustBar() {
  return (
    <div className={tokens.overrides["band-dark"]}>
      {/* From xl the label sits left of one row of logos; below that it sits
          above them.
          pb-6 below xl, not 8: the last row of links is 44px tall for touch,
          but the logos in it are 20 to 28px, so 8 to 12px of that row is
          already empty under them. With 6 the space over the label and the
          space under the last logo measure the same. */}
      <Container className="flex flex-col gap-4 pt-8 pb-6 xl:flex-row xl:items-center xl:gap-16 xl:py-8">
        <Text variant="body-sm" tone="on-dark-soft" className="xl:shrink-0">
          {TRUST_BAR.intro}
        </Text>
        {/* Two to a row on phones, three from sm, one row from lg. While they
            wrap, each mark takes an equal share of the row and sits centred in
            it, so they still line up in columns, and a short last row is
            centred whatever the count. No gap-x: the widest mark (134px) fits
            in half of a 320px row.
            role="list" is not redundant: Tailwind's preflight strips list
            markers and Safari/VoiceOver then drops list semantics without it. */}
        <ul
          role="list"
          className="flex flex-wrap justify-center gap-y-2 *:flex *:basis-1/2 *:justify-center sm:*:basis-1/3 lg:flex-nowrap lg:items-center lg:justify-between lg:*:basis-auto xl:flex-1"
        >
          {TRUST_BAR.marks.map((mark) => (
            <TrustMarkItem key={mark.name} mark={mark} />
          ))}
        </ul>
      </Container>
    </div>
  );
}
