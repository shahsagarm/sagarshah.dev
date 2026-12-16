import { SERVICE_EXAMPLES } from "@/components/data-display/service-examples";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { CAPABILITIES } from "@/content/capabilities";
import type { Capability } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

function ServiceRow({ item }: { readonly item: Capability }) {
  const { handed, back } = SERVICE_EXAMPLES[item.id];
  return (
    <li
      className={cn(
        "grid grid-cols-1 gap-6 py-10 last:pb-0 md:grid-cols-12 md:gap-8 md:py-12",
        tokens.overrides["hairline-top"],
      )}
    >
      {/* Three columns wait for xl: any earlier and the titles break into
          three lines. */}
      <div className="flex flex-col gap-3 md:col-span-12 xl:col-span-3">
        <Text as="h3" variant="display-sm" className="text-balance">
          {item.title}
        </Text>
        <Text variant="body-md" className="max-w-2xl text-pretty">
          {item.summary}
        </Text>
      </div>

      {/* The line from one side to the other runs across from md, and down on
          phones, where the two sides stack. */}
      <div className="flex min-w-0 flex-col gap-4 md:col-span-5 xl:col-span-4">
        <Text as="p" variant="nav-link" className="flex items-center gap-3">
          {item.handLabel}
          <span
            aria-hidden="true"
            className={cn(
              "hidden h-px flex-1 md:-mr-5 md:block",
              tokens.overrides["connector"],
            )}
          />
        </Text>
        {handed}
      </div>
      <div className="relative flex min-w-0 flex-col gap-4 pt-2 md:col-span-7 md:pt-0 xl:col-span-5">
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-6 left-12 h-6 w-px md:hidden",
            tokens.overrides["connector"],
          )}
        />
        <Text as="p" variant="nav-link">
          {item.backLabel}
        </Text>
        {back}
      </div>
    </li>
  );
}

export function Services() {
  return (
    // lg:short:pt-12 matches the hero's lg:short:pb-12: on a short laptop
    // window the grey under the logo band stays as tall as the white above it.
    <Section
      id="services"
      surface="soft"
      labelledBy={headingId("services")}
      className="lg:short:pt-12"
    >
      <Container>
        <BandHeader
          id={CAPABILITIES.header.id}
          eyebrow={CAPABILITIES.header.eyebrow}
          heading={CAPABILITIES.header.heading}
          subhead={CAPABILITIES.header.subhead}
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul role="list" className="mt-16">
          {CAPABILITIES.items.map((item) => (
            <ServiceRow key={item.id} item={item} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
