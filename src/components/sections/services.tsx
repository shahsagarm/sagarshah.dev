import { ArrowUpRight } from "lucide-react";

import { SERVICE_DEMOS } from "@/components/data-display/service-demos";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { CAPABILITIES } from "@/content/capabilities";
import type { Capability } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { cutFirstSentence } from "@/lib/first-sentence";

function Proof({ proof, links }: Pick<Capability, "proof" | "links">) {
  const [first, rest] = cutFirstSentence<never>([proof]);
  return (
    <div className={tokens.overrides["service-proof"]}>
      <p className="text-balance">
        <span className={tokens.overrides["first-sentence"]}>{first}</span>
        {rest}
      </p>
      {links ? (
        <ul role="list" className="mt-1 flex flex-wrap gap-x-6">
          {links.map(({ label, href }) => (
            <li key={href}>
              <Button
                variant="text-link"
                asChild
                className={cn(
                  "min-h-11 gap-1.5",
                  tokens.overrides["service-link"],
                )}
              >
                <Link href={href} variant="unstyled">
                  {label}
                  <Icon icon={ArrowUpRight} />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Services() {
  const [stay, clients] = cutFirstSentence<never>([CAPABILITIES.closing]);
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
          {CAPABILITIES.items.map((item: Capability, index) => (
            <li
              key={item.id}
              className={cn(
                "grid scene grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12 lg:gap-x-6",
                index > 0 && [
                  "pt-16 md:pt-20",
                  tokens.overrides["service-divider"],
                ],
              )}
            >
              <div className="lg:col-span-5 lg:pr-6">
                <h3
                  className={cn(
                    "*:block *:text-balance",
                    tokens.overrides["service-title"],
                  )}
                >
                  <span className={tokens.overrides["text-body"]}>
                    {item.situation}
                  </span>{" "}
                  <span className={tokens.overrides["text-ink"]}>
                    {item.offer}
                  </span>
                </h3>
                <p
                  className={cn(
                    "mt-4 max-w-2xl text-pretty",
                    tokens.overrides["service-summary"],
                  )}
                >
                  {item.summary}
                </p>
              </div>
              <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
                {SERVICE_DEMOS[item.id]}
              </div>
              <div className="max-w-2xl lg:col-span-5 lg:self-end lg:pr-6">
                <Proof proof={item.proof} links={item.links} />
              </div>
            </li>
          ))}
        </ul>

        <p
          className={cn(
            "mt-16 pt-16 text-balance md:mt-20 md:pt-20",
            tokens.overrides["service-divider"],
            tokens.overrides["service-closing"],
          )}
        >
          <span className={tokens.overrides["text-ink"]}>{stay}</span>
          {clients}
        </p>
      </Container>
    </Section>
  );
}
