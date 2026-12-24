import Image from "next/image";

import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { ABOUT } from "@/content/about";
import type { Photo, RichParagraph } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { cutFirstSentence } from "@/lib/first-sentence";

// Measured slots, as in work.tsx: the picture inside a print is the print's
// share of the photo column less its white edge and border (1rem + 2px). The
// column is five twelfths of the page from 768px (26.63rem from 1280px, where
// the root is 12px + 0.3125vw), and under that the whole page up to 448px,
// which a 488px window reaches.
const LARGE_SIZES =
  "(min-width: 1280px) calc(252px + 6.62vw), (min-width: 1024px) calc(34.7vw - 71px), (min-width: 768px) calc(34.7vw - 60px), (min-width: 488px) 243px, calc(58vw - 41px)";
const SMALL_SIZES =
  "(min-width: 1280px) calc(172px + 4.54vw), (min-width: 1024px) calc(24.3vw - 55px), (min-width: 768px) calc(24.3vw - 47px), (min-width: 488px) 206px, calc(50vw - 38px)";

const paragraphKey = (segments: RichParagraph) =>
  segments
    .map((segment) => (typeof segment === "string" ? segment : segment.text))
    .join("");

const withLinks = (segments: RichParagraph, linkSize?: string) =>
  segments.map((segment) =>
    // Strings go back bare — React only warns about missing keys on elements.
    typeof segment === "string" ? (
      segment
    ) : (
      <Link
        key={segment.href}
        href={segment.href}
        variant="inline"
        className={linkSize}
      >
        {segment.text}
      </Link>
    ),
  );

const withDarkOpening = (segments: RichParagraph, linkSize?: string) => {
  const [first, others] = cutFirstSentence(segments);
  return (
    <>
      <span className={tokens.overrides["first-sentence"]}>
        {withLinks(first, linkSize)}
      </span>
      {withLinks(others, linkSize)}
    </>
  );
};

function Print({
  photo,
  sizes,
  className,
}: {
  readonly photo: Photo;
  readonly sizes: string;
  readonly className: string;
}) {
  return (
    <div
      className={cn(
        "motion-safe:print-settle",
        tokens.overrides["photo-print"],
        className,
      )}
    >
      {/* shot-defer (globals.css) needs this box to have a size of its own,
          so aspect-4/5 stays on it. No eager-load prop belongs on the
          picture: the band is far below the first screen. */}
      <div
        className={cn(
          "shot-defer aspect-4/5",
          tokens.overrides["photo-frame"],
          tokens.overrides["shot-tint"],
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          sizes={sizes}
          placeholder="blur"
          className="size-full object-cover"
        />
      </div>
    </div>
  );
}

export function About() {
  const [lead, ...rest] = ABOUT.paragraphs;

  return (
    <Section id="about" surface="white" labelledBy={headingId("about")}>
      <Container>
        {/* ABOUT.header ships no subhead — reading one is a compile error.
            Each max-w makes the first sentence of the heading fill the first
            line; without it "bored." drops to a line of its own. */}
        <BandHeader
          id={ABOUT.header.id}
          heading={ABOUT.header.heading}
          className="max-w-lg md:max-w-xl md:text-wrap lg:max-w-3xl"
        />

        <div className="grid gap-x-10 gap-y-12 md:grid-cols-12 lg:gap-x-16">
          {/* The only two things on the page that are not square to it. The
              small print comes second, so it lies on top where they overlap. */}
          <div className="flex max-w-md items-start md:col-span-5 md:max-w-none md:flex-col">
            <Print
              photo={ABOUT.photos.large}
              sizes={LARGE_SIZES}
              className="w-7/12 -rotate-2 md:w-10/12"
            />
            <Print
              photo={ABOUT.photos.small}
              sizes={SMALL_SIZES}
              className="mt-10 -ml-8 w-6/12 rotate-3 md:-mt-16 md:ml-0 md:w-7/12 md:self-end"
            />
          </div>

          <div className="flex max-w-xl flex-col gap-8 md:col-span-7 lg:max-w-none">
            <p className={cn(tokens.overrides["about-lead"], "text-pretty")}>
              {withLinks(lead)}
            </p>
            <div className="flex flex-col gap-6">
              {rest.map((segments) => (
                <p
                  key={paragraphKey(segments)}
                  className={cn(
                    tokens.overrides["about-text-size"],
                    tokens.overrides["about-text"],
                    "text-pretty",
                  )}
                >
                  {withDarkOpening(
                    segments,
                    tokens.overrides["about-text-size"],
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* as="p" matters: title-sm renders a heading by default, and a
            lead-in must not join the page's heading outline. */}
        <Text as="p" variant="title-sm" className="mt-16 lg:mt-24">
          {ABOUT.quickBitsLead}
        </Text>

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul
          role="list"
          className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16"
        >
          {ABOUT.quickBits.map((bit) => (
            <Text
              as="li"
              key={paragraphKey(bit)}
              variant="body-md"
              className={cn(
                tokens.overrides["hairline-top"],
                "py-5 text-pretty",
              )}
            >
              {withDarkOpening(bit)}
            </Text>
          ))}
        </ul>

        <p
          className={cn(
            tokens.overrides["about-lead"],
            "mt-12 text-balance lg:mt-16",
          )}
        >
          {ABOUT.closing}
        </p>
      </Container>
    </Section>
  );
}
