import {
  HandoverLine,
  SERVICE_EXAMPLES,
} from "@/components/data-display/service-examples";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { CAPABILITIES } from "@/content/capabilities";
import type { Capability } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// dot-shield: the label sits on the handover area's dots, and a dot beside a
// word reads as punctuation.
function HandoverLabel({ children }: { readonly children: string }) {
  return (
    <Text as="p" variant="nav-link">
      <span className={tokens.overrides["dot-shield"]}>{children}</span>
    </Text>
  );
}

function ServiceCard({ item }: { readonly item: Capability }) {
  const { handed, back } = SERVICE_EXAMPLES[item.id];
  return (
    // The same three columns as the wide product card that closes Work, so the
    // handover area starts on the line of Work's second column. They wait for
    // xl: any earlier and the two sides of the handover get too narrow.
    // overflow-clip, never overflow-hidden: hidden would make the card a
    // scroll container, the finished cards' view() timelines (hand-back) would
    // follow it instead of the page, and they would never move.
    <Card
      as="li"
      surface="outlined"
      className="overflow-clip p-0 xl:grid xl:grid-cols-3 xl:gap-x-6"
    >
      <div className="flex flex-col gap-2 p-5 xl:gap-3 xl:py-8 xl:pr-0 xl:pl-8">
        <Text as="h3" variant="display-sm" className="text-balance">
          {item.title}
        </Text>
        <Text variant="body-md" className="max-w-2xl text-pretty">
          {item.summary}
        </Text>
      </div>

      {/* gap-x-12 is the length of a HandoverLine: it has to reach from the
          sheet's edge to the card's. p-5 until xl: with any more, a 768px
          window leaves the chat question 1px short of fitting on one line. */}
      <div
        className={cn(
          "p-5 md:grid md:grid-cols-2 md:gap-x-12 xl:col-span-2 xl:p-8",
          tokens.overrides["service-stage"],
        )}
      >
        <div className="flex min-w-0 flex-col gap-3">
          <HandoverLabel>{item.handLabel}</HandoverLabel>
          {handed}
        </div>
        <div className="relative mt-14 flex min-w-0 flex-col gap-3 md:mt-0">
          {/* On phones the two sides stack, so one line points down from the
              sheet, in the 56px that mt-14 leaves between them. */}
          <span
            aria-hidden="true"
            className="absolute -top-14 left-1/2 flex size-12 -translate-x-1/2 rotate-90 items-center justify-center md:hidden"
          >
            <HandoverLine />
          </span>
          <HandoverLabel>{item.backLabel}</HandoverLabel>
          {back}
        </div>
      </div>
    </Card>
  );
}

export function Services() {
  return (
    // Work ends with a full band padding of its own, so this top is all that
    // is added to it: 96px between the two bands on phones, 128px from md.
    <Section
      id="services"
      surface="soft"
      labelledBy={headingId("services")}
      className="pt-0 md:pt-8"
    >
      <Container>
        <BandHeader
          id={CAPABILITIES.header.id}
          heading={CAPABILITIES.header.heading}
          subhead={CAPABILITIES.header.subhead}
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul role="list" className="mt-6 grid gap-6 md:mt-5">
          {CAPABILITIES.items.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
