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

// Measured slots, as in work.tsx: the picture inside a print is the print's
// share of the photo column less 18px of white edge and border. The column is
// a third of the page from 1024px (22.17rem from 1280px, where the root is
// 12px + 0.3125vw), five twelfths from 768px, and under that the whole page up
// to 448px, which a 488px window reaches.
const LARGE_SIZES =
  "(min-width: 1280px) calc(204px + 5.78vw), (min-width: 1024px) calc(27.8vw - 49px), (min-width: 768px) calc(34.7vw - 52px), (min-width: 488px) 243px, calc(58vw - 41px)";
const SMALL_SIZES =
  "(min-width: 1280px) calc(137px + 4.04vw), (min-width: 1024px) calc(19.4vw - 40px), (min-width: 768px) calc(24.3vw - 42px), (min-width: 488px) 206px, calc(50vw - 38px)";

const paragraphKey = (segments: RichParagraph) =>
  segments
    .map((segment) => (typeof segment === "string" ? segment : segment.text))
    .join("");

const withLinks = (segments: RichParagraph) =>
  segments.map((segment) =>
    // Strings go back bare — React only warns about missing keys on elements.
    typeof segment === "string" ? (
      segment
    ) : (
      <Link key={segment.href} href={segment.href} variant="inline">
        {segment.text}
      </Link>
    ),
  );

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
    // Services ends with a full band padding of its own, so this top is all
    // that is added to it: 96px between the two bands on phones, 128px from md.
    <Section
      id="about"
      surface="soft"
      labelledBy={headingId("about")}
      className="pt-0 md:pt-8"
    >
      <Container>
        {/* ABOUT.header ships no subhead — reading one is a compile error. */}
        <BandHeader id={ABOUT.header.id} heading={ABOUT.header.heading} />

        <div className="mt-8 grid gap-x-6 gap-y-8 md:mt-10 md:grid-cols-12">
          {/* The only two things on the page that are not square to it. The
              small print comes second, so it lies on top where they overlap:
              beside the large one on phones, on its lower corner from md.
              max-w-md until md: the small picture's file is 400px wide, and
              across a 700px window it would be drawn 300px wide, soft on a
              2x screen. */}
          <div className="flex max-w-md items-start md:col-span-5 md:max-w-none md:flex-col lg:col-span-4">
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

          {/* Between md and lg this box steps aside (contents): the first
              paragraph sits beside the prints and the rest run under both, in
              two columns. In one column beside the prints they would end
              about 450px below them. */}
          <div className="flex flex-col gap-8 md:contents lg:col-span-8 lg:flex">
            <p
              className={cn(
                tokens.overrides["about-lead"],
                "text-pretty md:col-span-7 md:self-center lg:self-auto",
              )}
            >
              {withLinks(lead)}
            </p>

            {/* max-w-lg wherever this is one column: any wider and a line
                runs to about 87 characters. */}
            <div className="max-w-lg md:col-span-12 md:max-w-none md:columns-2 md:gap-x-6 lg:max-w-lg lg:columns-1 xl:max-w-none xl:columns-2">
              {rest.map((segments) => (
                <Text
                  key={paragraphKey(segments)}
                  variant="body-md"
                  className="mb-6 break-inside-avoid text-pretty last:mb-0"
                >
                  {withLinks(segments)}
                </Text>
              ))}
            </div>
          </div>
        </div>

        {/* as="p" matters: title-sm renders a heading by default, and a
            lead-in must not join the page's heading outline. */}
        <Text as="p" variant="title-sm" className="mt-12 md:mt-14">
          {ABOUT.quickBitsLead}
        </Text>

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul
          role="list"
          className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ABOUT.quickBits.map((bit) => (
            <Text
              as="li"
              key={bit}
              variant="body-md"
              tone="ink"
              className={cn(tokens.overrides["hairline-top"], "py-3.5")}
            >
              {bit}
            </Text>
          ))}
        </ul>

        {/* Balanced, not pretty: on a tablet pretty left "I" alone at the end
            of the first line. */}
        <p className={cn(tokens.overrides["about-lead"], "mt-8 text-balance")}>
          {ABOUT.closing}
        </p>
      </Container>
    </Section>
  );
}
