import { Mail, Phone } from "lucide-react";

import { CopyButton } from "@/components/islands/copy-button";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { CTA } from "@/content/cta";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

const ROW_ICONS = { email: Mail, phone: Phone } as const;

// Section id is `contact`, not `cta`: the hero, nav and footer all link to
// #contact. mailto:/tel: render as raw <a> elements, never Link, which would
// falsely announce "(opens in a new tab)" for a mail or dialer handoff.
export function CtaBand() {
  return (
    <Section id="contact" surface="canvas" labelledBy={headingId("contact")}>
      <Container>
        {/* The same header as every other band, no box: the last band must
            not have the smallest heading on the page. */}
        <BandHeader
          id="contact"
          eyebrow={CTA.eyebrow}
          heading={CTA.heading}
          subhead={CTA.subhead}
        />

        <div className="mt-8 flex flex-col items-center text-center">
          <Button variant="primary" asChild>
            <a href={CTA.primary.href}>{CTA.primary.label}</a>
          </Button>

          <Text variant="body-sm" tone="body" className="mt-10 text-balance">
            {CTA.contactsLead}
          </Text>

          {/* Explicit role: preflight strips list markers and VoiceOver drops
                list semantics without it. items-start lines the icons up on one
                edge; the list itself stays centred as one block. */}
          <ul role="list" className="mt-4 flex flex-col items-start gap-3">
            {CTA.contacts.map((row) => (
              <li key={row.id} className="flex items-center gap-3">
                <Icon icon={ROW_ICONS[row.id as keyof typeof ROW_ICONS]} />
                <a
                  href={row.href}
                  className={cn(
                    tokens.overrides["contact-link"],
                    tokens.overrides["focus-ring-inline"],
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
        </div>
      </Container>
    </Section>
  );
}
