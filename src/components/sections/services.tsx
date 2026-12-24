import { SERVICE_DEMOS } from "@/components/data-display/service-demos";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { CAPABILITIES } from "@/content/capabilities";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export function Services() {
  return (
    <Section id="services" surface="canvas" labelledBy={headingId("services")}>
      <Container>
        <BandHeader
          id={CAPABILITIES.header.id}
          heading={CAPABILITIES.header.heading}
          subhead={CAPABILITIES.header.subhead}
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul role="list" className="grid gap-16 md:gap-20">
          {CAPABILITIES.items.map((item, index) => (
            <li
              key={item.id}
              className={
                index > 0
                  ? cn("pt-16 md:pt-20", tokens.overrides["service-divider"])
                  : undefined
              }
            >
              <h3
                className={cn("text-pretty", tokens.overrides["service-title"])}
              >
                <span className={cn("md:block", tokens.overrides["text-body"])}>
                  {item.situation}
                </span>{" "}
                <span className={cn("md:block", tokens.overrides["text-ink"])}>
                  {item.offer}
                </span>
              </h3>
              <p
                className={cn(
                  "mt-4 mb-16 max-w-2xl text-pretty",
                  tokens.overrides["service-summary"],
                )}
              >
                {item.summary}
              </p>
              {SERVICE_DEMOS[item.id]}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
