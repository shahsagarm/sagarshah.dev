import { CopyButton } from "@/components/islands/copy-button";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Globe } from "@/components/primitives/globe";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { CTA } from "@/content/cta";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Section id is `contact`, not `cta`: the hero, nav and footer all link to
// #contact. mailto:/tel: render as raw <a> elements, never Link, which would
// falsely announce "(opens in a new tab)" for a mail or dialer handoff.
export function CtaBand() {
  return (
    // pb-56 is the globe's ground up to lg: the first globe-horizon number in
    // globals.css is measured against it.
    <Section
      id="contact"
      surface="canvas"
      labelledBy={headingId("contact")}
      className="globe-frame globe-horizon relative pb-56 md:pb-56 lg:pb-36"
    >
      <Globe motion="sink" />
      {/* relative: the globe is positioned, so without it the globe would paint
          over the text. */}
      <Container className="relative">
        {/* max-w-xl: the right half of the band belongs to the globe. */}
        <BandHeader
          id="contact"
          heading={CTA.heading}
          subhead={CTA.subhead}
          className="mb-0 max-w-xl md:mb-0 lg:mb-0"
        />

        <Button
          variant="primary"
          asChild
          className="mt-9 h-12 w-full sm:w-auto"
        >
          <a href={CTA.primary.href}>{CTA.primary.label}</a>
        </Button>

        <Text variant="body-sm" className="mt-12 text-balance">
          {CTA.contactsLead}
        </Text>

        {/* Explicit role: preflight strips list markers and VoiceOver drops
            list semantics without it. */}
        <ul role="list" className="mt-3 flex flex-col gap-3 sm:flex-row">
          {CTA.contacts.map((row) => (
            <li
              key={row.id}
              className={cn(
                tokens.overrides["contact-pill"],
                "flex min-h-14 items-center pr-1.5",
              )}
            >
              {/* The link fills the pill up to the copy button, so the whole
                  value is the target. focus-ring-prose keeps its outline on
                  the pill's edge; control-radius comes last, because
                  focus-ring-inline brings a small radius of its own. */}
              <a
                href={row.href}
                className={cn(
                  tokens.overrides["reach-email"],
                  tokens.overrides["focus-ring-inline"],
                  tokens.overrides["focus-ring-prose"],
                  tokens.overrides["control-radius"],
                  "flex flex-1 items-center self-stretch pr-1 pl-5",
                )}
              >
                {row.value}
              </a>
              <CopyButton
                value={row.value}
                label={row.copyLabel}
                copiedLabel={row.copiedLabel}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
