import { Check, Sparkles } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { Fragment, type ReactNode } from "react";

import { Avatar } from "@/components/primitives/avatar";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { VisuallyHidden } from "@/components/primitives/visually-hidden";
import { CAPABILITIES } from "@/content/capabilities";
import type { CapabilityId } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { cutFirstSentence } from "@/lib/first-sentence";

const { product, ai, review } = CAPABILITIES.demos;

function Stage({
  label,
  children,
}: {
  readonly label: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <figure
      className={cn(
        "flex flex-col overflow-clip scene-window",
        tokens.overrides["stage"],
      )}
    >
      <figcaption
        className={cn(
          "flex items-center gap-2 px-5 py-3 md:px-8",
          tokens.overrides["stage-label"],
        )}
      >
        {label}
      </figcaption>
      {children}
    </figure>
  );
}

const inInk = (text: string) => (
  <span className={tokens.overrides["stage-name"]}>{text}</span>
);

// The name stands right beside both logos, so the alt text is empty. shot-defer
// needs a size of its own: the height, and the logo's shape from className.
function Logo({
  src,
  className,
}: {
  readonly src: StaticImageData;
  readonly className: string;
}) {
  return (
    <span className={cn("block h-4 shrink-0 shot-defer", className)}>
      <Image src={src} alt="" className="size-full" />
    </span>
  );
}

function Address({
  text,
  live,
  className,
}: {
  readonly text: string;
  readonly live: boolean;
  readonly className?: string;
}) {
  return (
    <span
      className={cn(
        "flex h-full items-center gap-2.5",
        tokens.overrides["address-text"],
        tokens.overrides["page-address"],
        className,
      )}
    >
      <span
        className={cn(
          "shrink-0",
          live
            ? tokens.overrides["availability-dot"]
            : tokens.overrides["availability-dot-muted"],
        )}
      />
      <span className="truncate">{text}</span>
    </span>
  );
}

const DOT_AT = ["", "at-9", "at-27", "at-39"] as const;
const LINE_AT = ["at-4", "at-22", "at-34"] as const;

function LaunchDemo() {
  const last = product.steps.length - 1;
  return (
    <Stage
      label={
        <span>
          {inInk(product.name)} {product.about}
        </span>
      }
    >
      <div className="flex">
        <ol
          role="list"
          className="flex flex-1 flex-col py-6 pr-2 pl-5 md:py-10 md:pr-6 md:pl-8"
        >
          {product.steps.map((step, index) => (
            <li
              key={step}
              className={cn(
                "relative min-h-19 flex-1 pl-6 text-balance last:min-h-0 last:flex-none md:pl-9",
                tokens.overrides["launch-step"],
              )}
            >
              {index < last ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-3 -bottom-2 left-1.25 w-0.5",
                    tokens.overrides["launch-line"],
                  )}
                >
                  <span
                    className={cn(
                      "block h-full beat-draw beat",
                      LINE_AT[index],
                      tokens.overrides["launch-line-done"],
                    )}
                  />
                </span>
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1.5 left-0 size-3 md:top-2",
                  tokens.overrides["launch-open"],
                )}
              >
                <span
                  className={cn(
                    "absolute -inset-0.5",
                    index > 0 && cn("beat beat-tick", DOT_AT[index]),
                    tokens.overrides["launch-done"],
                    index === last && tokens.overrides["launch-now"],
                  )}
                />
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div
          className={cn(
            "flex w-32 shrink-0 flex-col xs:w-1/2 sm:w-80",
            tokens.overrides["page-edge"],
          )}
        >
          <div
            aria-hidden="true"
            className={cn(
              "grid h-10 shrink-0 *:col-start-1 *:row-start-1",
              tokens.overrides["page-strip"],
            )}
          >
            <Address
              text={product.offline}
              live={false}
              className="px-2.5 xs:px-4"
            />
            <Address
              text={product.online}
              live
              className="beat px-2.5 at-9 beat-fade xs:px-4"
            />
          </div>
          {/* shot-defer needs this box to have a size of its own, so aspect-13/18
              stays on it. */}
          <div className="page-box relative aspect-13/18 grow shot-defer overflow-clip">
            <div className="absolute inset-0 beat at-9 beat-fade beat-faint">
              <Image
                src={product.page.src}
                alt={product.page.alt}
                sizes="(min-width: 1280px) calc(240px + 6.25vw), (min-width: 640px) 320px, 50vw"
                className="absolute inset-x-0 bottom-0 min-h-full beat object-cover at-15 beat-glide"
              />
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}

function Marked({
  text,
  words,
  className,
}: {
  readonly text: string;
  readonly words: string;
  readonly className: string;
}) {
  const start = text.toLowerCase().indexOf(words.toLowerCase());
  if (start < 0)
    throw new Error(`Services marks "${words}", but it is not in "${text}".`);
  const end = start + words.length;
  return (
    <>
      {text.slice(0, start)}
      <mark
        className={cn(
          "beat marked whitespace-nowrap beat-mark",
          className,
          tokens.overrides["source-mark"],
        )}
      >
        {text.slice(start, end)}
      </mark>
      {text.slice(end)}
    </>
  );
}

const TYPING_AT = ["at-2", "at-3", "at-4"] as const;

function AskDemo() {
  const [first, rest] = cutFirstSentence<never>([ai.answer]);
  return (
    <Stage
      label={
        <>
          <Logo src={ai.logo} className="aspect-square" />
          <span>
            {inInk(ai.name)} {ai.about}
          </span>
        </>
      }
    >
      <div className="flex flex-col gap-6 px-5 py-6 md:gap-8 md:p-8">
        <p
          className={cn(
            "ml-10 max-w-md self-end px-4 py-3 text-pretty",
            tokens.overrides["chat-question"],
          )}
        >
          <VisuallyHidden>{ai.questionLead} </VisuallyHidden>
          {ai.question}
        </p>
        <div className="relative">
          <span
            aria-hidden="true"
            className="beat-out absolute top-0 left-0 flex h-8 beat items-center gap-1.5 at-15"
          >
            {TYPING_AT.map((at) => (
              <span
                key={at}
                className={cn(
                  "size-2 beat beat-dot",
                  at,
                  tokens.overrides["typing-dot"],
                )}
              />
            ))}
          </span>
          <VisuallyHidden>{ai.answerLead} </VisuallyHidden>
          <p
            className={cn(
              "beat at-15 beat-in",
              tokens.overrides["chat-answer"],
            )}
          >
            <Marked
              text={first.join("")}
              words={ai.words}
              className="-mx-1 px-1 py-0.5 at-20"
            />
          </p>
          <div
            className={cn(
              "mt-2 flex beat flex-col gap-2 at-26 beat-in",
              tokens.overrides["chat-detail"],
            )}
          >
            <p className="text-pretty">{rest}</p>
            <p>
              {ai.sourcesLead}{" "}
              {ai.sources.map(({ text, href }, index) => (
                <Fragment key={href}>
                  {index > 0 ? ", " : null}
                  <Link href={href} variant="inline">
                    {text}
                  </Link>
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
      <div className={tokens.overrides["page-top"]}>
        <div
          className={cn(
            "flex h-11 items-center justify-between px-5 md:px-8",
            tokens.overrides["page-strip"],
          )}
        >
          <Address text={ai.page.address} live />
          <Logo src={ai.page.logo} className="aspect-13/4" />
        </div>
        <div className="flex flex-col gap-1.5 px-5 py-6 md:px-8">
          <p className={tokens.overrides["page-heading"]}>{ai.page.heading}</p>
          <p className={cn("text-pretty", tokens.overrides["page-text"])}>
            <Marked
              text={ai.page.text}
              words={ai.words}
              className="-mx-1 px-1 py-0.5 at-8"
            />
          </p>
        </div>
      </div>
    </Stage>
  );
}

function Note({
  name,
  face,
  children,
}: {
  readonly name: string;
  readonly face: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <div className="flex gap-3 px-5 py-6 md:gap-4 md:px-8">
      <span className="mt-0.5 shrink-0">{face}</span>
      <div className="flex flex-col gap-0.5">
        <span className={tokens.overrides["note-name"]}>{name}</span>
        <p className={cn("text-pretty", tokens.overrides["note-text"])}>
          {children}
        </p>
      </div>
    </div>
  );
}

function CodeLine({
  sign = " ",
  className,
  children,
}: {
  readonly sign?: ReactNode;
  readonly className?: string;
  readonly children: ReactNode;
}) {
  return (
    <span className={cn("flex gap-3", className)}>
      <span aria-hidden="true" className="w-2 shrink-0 select-none">
        {sign}
      </span>
      <span>{children}</span>
    </span>
  );
}

const STATE_AT = ["at-8", "at-26", "at-38"] as const;

function ReviewDemo() {
  const { before, wrong, repaired, added, after } = review.code;
  const last = review.states.length - 1;
  return (
    <Stage
      label={
        <span>
          {review.lead} {inInk(review.name)}
        </span>
      }
    >
      <Note
        name={review.tool}
        face={
          <span
            aria-hidden="true"
            className={cn(
              "flex items-center justify-center",
              tokens.components["avatar-circle"],
            )}
          >
            <Icon icon={Sparkles} />
          </span>
        }
      >
        {review.claim}
      </Note>
      <pre
        className={cn(
          "px-5 py-4 whitespace-pre-wrap md:px-8",
          tokens.overrides["code-block"],
        )}
      >
        <code>
          <CodeLine>{before}</CodeLine>
          <CodeLine sign={<span className="beat at-22 beat-fade">−</span>}>
            <span className="beat py-1 beat-flag at-4">
              <del className="beat no-underline at-22 beat-strike struck">
                {wrong}
              </del>
            </span>
          </CodeLine>
          <CodeLine
            sign="+"
            className={cn("beat at-25 beat-in", tokens.overrides["code-new"])}
          >
            <ins className="no-underline">
              <Marked
                text={repaired}
                words={added}
                className="whitespace-normal at-28"
              />
            </ins>
          </CodeLine>
          <CodeLine>{after}</CodeLine>
        </code>
      </pre>
      <div className="beat at-8 beat-in">
        <Note name={review.reviewer} face={<Avatar source={review.photo} />}>
          <span className="block">{review.finding}</span>
          <span className="block beat at-26 beat-in">{review.repair}</span>
        </Note>
      </div>
      <ul
        role="list"
        className={cn(
          "flex justify-between gap-2 px-5 py-4 sm:justify-start sm:gap-10 md:px-8",
          tokens.overrides["page-top"],
          tokens.overrides["state-strip"],
        )}
      >
        {review.states.map((state, index) => (
          <li key={state} className="flex items-center gap-2.5">
            {index < last ? (
              <span
                aria-hidden="true"
                className={cn(
                  "relative size-5 shrink-0",
                  tokens.overrides["tick-open"],
                )}
              >
                <span
                  className={cn(
                    "absolute -inset-0.5 flex beat items-center justify-center beat-tick",
                    STATE_AT[index],
                    tokens.overrides["tick-done"],
                  )}
                >
                  <Icon icon={Check} />
                </span>
              </span>
            ) : (
              <span aria-hidden="true" className="relative flex size-2">
                <span
                  className={cn(
                    "absolute inset-0",
                    tokens.overrides["availability-dot-muted"],
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-0 beat beat-tick",
                    STATE_AT[index],
                    tokens.overrides["availability-dot"],
                  )}
                />
              </span>
            )}
            {state}
          </li>
        ))}
      </ul>
    </Stage>
  );
}

export const SERVICE_DEMOS: Record<CapabilityId, ReactNode> = {
  product: <LaunchDemo />,
  ai: <AskDemo />,
  review: <ReviewDemo />,
};
