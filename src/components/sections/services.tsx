import {
  HandoverLine,
  SERVICE_EXAMPLES,
} from "@/components/data-display/service-examples";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { CAPABILITIES } from "@/content/capabilities";
import type { Capability } from "@/content/types";

function ServiceRow({ item }: { readonly item: Capability }) {
  const { handed, back } = SERVICE_EXAMPLES[item.id];
  return (
    <li className="grid gap-8 xl:grid-cols-3 xl:gap-x-12">
      <div className="flex flex-col gap-3">
        <Text as="h3" variant="display-md" className="text-balance">
          {item.title}
        </Text>
        <Text variant="body-md" className="max-w-xl text-pretty">
          {item.summary}
        </Text>
      </div>

      {/* gap-x-12 is the length of a HandoverLine: it has to reach from the
          sheet's edge to the card's. */}
      <div className="md:grid md:grid-cols-2 md:gap-x-12 xl:col-span-2">
        <div className="flex min-w-0 flex-col gap-4">
          <Text as="p" variant="title-sm">
            {item.handLabel}
          </Text>
          {handed}
        </div>
        <div className="relative mt-14 flex min-w-0 flex-col gap-4 md:mt-0">
          {/* On phones the two sides stack, so one line points down from the
              sheet, in the 56px that mt-14 leaves between them. */}
          <span
            aria-hidden="true"
            className="absolute -top-14 left-1/2 flex size-12 -translate-x-1/2 rotate-90 items-center justify-center md:hidden"
          >
            <HandoverLine />
          </span>
          <Text as="p" variant="title-sm">
            {item.backLabel}
          </Text>
          {back}
        </div>
      </div>
    </li>
  );
}

export function Services() {
  return (
    <Section
      id="services"
      surface="canvas"
      labelledBy={headingId("services")}
    >
      <Container>
        <BandHeader
          id={CAPABILITIES.header.id}
          heading={CAPABILITIES.header.heading}
          subhead={CAPABILITIES.header.subhead}
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul role="list" className="grid gap-16 lg:gap-28">
          {CAPABILITIES.items.map((item) => (
            <ServiceRow key={item.id} item={item} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
