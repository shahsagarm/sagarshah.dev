import {
  ArrowUp,
  CalendarDays,
  Check,
  CreditCard,
  Mail,
  Pointer,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import studioPage from "@/assets/images/services/studio-page.jpg";
import studioDraft from "@/assets/images/services/studio-page-draft.jpg";
import studioDraftPhone from "@/assets/images/services/studio-page-draft-phone.jpg";
import studioPagePhone from "@/assets/images/services/studio-page-phone.jpg";
import studioWeek from "@/assets/images/services/studio-page-week.jpg";
import studioWeekPhone from "@/assets/images/services/studio-page-week-phone.jpg";
import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Text } from "@/components/primitives/text";
import { CAPABILITIES } from "@/content/capabilities";
import { FAQ } from "@/content/faq";
import type {
  AskedQuestion,
  BookingNews,
  BookingResult,
  CapabilityId,
  RichLink,
  RichParagraph,
} from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { cutFirstSentence } from "@/lib/first-sentence";

const { design, product, ai } = CAPABILITIES.demos;

function TextLink({ text, href }: RichLink) {
  return (
    <Link
      href={href}
      variant="inline"
      className={tokens.typographyResponsive["body-sm"]}
    >
      {text}
    </Link>
  );
}

const withLinks = (parts: RichParagraph) =>
  parts.map((part) =>
    typeof part === "string" ? part : <TextLink key={part.href} {...part} />,
  );

function Note({ children }: { readonly children: RichParagraph }) {
  const [first, rest] = cutFirstSentence(children);
  return (
    <>
      <span className={tokens.overrides["first-sentence"]}>
        {withLinks(first)}
      </span>
      {withLinks(rest)}
    </>
  );
}

const SIGN = cn(
  "sign-tail absolute inset-x-0 mx-auto flex w-fit items-center gap-1.5 px-3 py-2 whitespace-nowrap motion-safe:invited:tap-sign",
  tokens.overrides["try-sign"],
);

const STAGE = ["stage-0", "stage-1", "stage-2", "stage-3"] as const;

function Steps() {
  return (
    <div
      role="radiogroup"
      aria-label={design.label}
      className="relative flex pb-16 md:gap-6 md:pb-0"
    >
      <input
        type="radio"
        name={design.groupName}
        id={`${design.groupName}-sent`}
        value="sent"
        aria-label={design.sendLabel}
        className="peer/sent sr-only"
      />
      {design.steps.map((step, index) => (
        <label
          key={step.title}
          className={cn(
            "group/step flex-1 cursor-pointer last:flex-none md:last:flex-1",
            STAGE[index],
            index === design.steps.length - 1 && tokens.overrides["sent-focus"],
          )}
        >
          <span className="flex items-center">
            <span
              className={cn(
                "relative flex size-11 shrink-0 items-center justify-center",
                tokens.overrides["step-circle"],
              )}
            >
              <input
                type="radio"
                name={design.groupName}
                value={index}
                defaultChecked={index === 0}
                className="sr-only"
              />
              <span aria-hidden="true">{index + 1}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 flex items-center justify-center stage-from",
                  tokens.overrides["step-done"],
                )}
              >
                {index + 1}
              </span>
            </span>
            {index < design.steps.length - 1 ? (
              <span
                className={cn(
                  "h-0.5 flex-1 md:-mr-6",
                  tokens.overrides["step-line"],
                )}
              >
                <span
                  className={cn(
                    "block h-full stage-line",
                    tokens.overrides["step-line-done"],
                  )}
                />
              </span>
            ) : null}
          </span>
          <span className="absolute inset-x-0 bottom-0 block max-md:stage-only md:static md:mt-3 md:pr-4">
            <Text as="span" variant="title-sm" className="block">
              {step.title}
            </Text>
            <Text as="span" variant="body-sm" className="block">
              {step.detail}
            </Text>
          </span>
        </label>
      ))}
    </div>
  );
}

const PAGES = [
  { stage: "stage-1", alt: "", wide: studioDraft, phone: studioDraftPhone },
  { stage: "stage-2", alt: "", wide: studioWeek, phone: studioWeekPhone },
  {
    stage: "stage-3",
    alt: design.pageAlt,
    wide: studioPage,
    phone: studioPagePhone,
  },
] as const;

function ProjectDemo() {
  const layer = "absolute inset-0 size-full object-cover object-top-left";
  return (
    <div className="stages">
      <Steps />
      <div
        className={cn(
          "relative mx-auto mt-6 max-w-md overflow-clip md:mt-8 md:max-w-none",
          tokens.overrides["stage-window"],
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "grid items-center *:col-start-1 *:row-start-1",
            tokens.overrides["address-strip"],
          )}
        >
          {design.steps.map((step, index) => (
            <span
              key={step.address}
              className={cn(
                "flex items-center gap-2.5 stage-only",
                STAGE[index],
                tokens.overrides["address-text"],
              )}
            >
              <span
                className={
                  index === design.steps.length - 1
                    ? tokens.overrides["availability-dot"]
                    : tokens.overrides["availability-dot-muted"]
                }
              />
              {step.address}
            </span>
          ))}
        </div>
        <div className="relative aspect-4/5 md:aspect-9/4">
          {PAGES.map(({ stage, alt, wide, phone }, index) => (
            <span
              key={stage}
              className={cn(
                "absolute inset-0 shot-defer",
                index > 0 && "stage-from",
                stage,
              )}
            >
              <Image
                src={phone}
                alt={alt}
                sizes="100vw"
                className={cn(layer, "md:hidden")}
              />
              <Image
                src={wide}
                alt={alt}
                sizes="(min-width: 1280px) 70rem, 100vw"
                className={cn(layer, "hidden md:block")}
              />
            </span>
          ))}
          <div
            className={cn(
              "stage-message absolute inset-0 flex invite items-center justify-center p-4",
              tokens.overrides["stage-veil"],
            )}
          >
            <div
              className={cn(
                "flex w-full max-w-xl flex-col gap-3 p-5 lg:p-8",
                tokens.overrides["stage-message"],
              )}
            >
              <Text variant="body-sm">{design.message.lead}</Text>
              <p className="text-pretty">{design.message.text}</p>
              <label
                htmlFor={`${design.groupName}-sent`}
                className={cn(
                  "relative mt-2 inline-flex cursor-pointer items-center gap-2 self-end motion-safe:invited:tap-ring",
                  tokens.components["button-primary"],
                  tokens.overrides["button-primary-hover"],
                  tokens.overrides["button-primary-press"],
                )}
              >
                {design.send}
                <Icon icon={ArrowUp} />
                <span aria-hidden="true" className={cn(SIGN, "sign-below")}>
                  <Icon icon={Pointer} />
                  {design.sign}
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
      <Text variant="body-sm" className="mt-6 text-pretty">
        <Note>{design.note}</Note>
      </Text>
    </div>
  );
}

function News({
  news,
  className,
}: {
  readonly news: BookingNews;
  readonly className: string;
}) {
  return (
    <span
      className={cn(
        "flex flex-col items-center gap-1 transition-all",
        className,
      )}
    >
      <Text as="span" variant="title-lg" tone="inherit">
        {news.title}
      </Text>
      <Text as="span" variant="body-sm">
        {news.detail}
      </Text>
    </span>
  );
}

function Result({
  icon,
  result: { where, before, after },
  delay = "",
  className,
}: {
  readonly icon: LucideIcon;
  readonly result: BookingResult;
  readonly delay?: string;
  readonly className: string;
}) {
  return (
    <Card
      surface="outlined"
      className={cn(
        "relative flex flex-col items-center gap-1 px-5 py-6 text-center motion-safe:group-has-checked/book:come-out md:py-8 lg:py-10",
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={cn(
            "grid shrink-0 *:col-start-1 *:row-start-1 *:transition-opacity",
            tokens.overrides["text-body"],
          )}
        >
          <span className={cn("group-has-checked/book:opacity-0", delay)}>
            <Icon icon={icon} size="md" />
          </span>
          <span
            className={cn(
              "flex size-5 items-center justify-center opacity-0 group-has-checked/book:opacity-100",
              tokens.overrides["result-tick"],
              delay,
            )}
          >
            <Icon icon={Check} />
          </span>
        </span>
        <Text as="span" variant="body-sm">
          {where}
        </Text>
      </span>
      <span className="grid *:col-start-1 *:row-start-1">
        <News
          news={before}
          className={cn(
            "group-has-checked/book:invisible group-has-checked/book:opacity-0",
            tokens.overrides["text-muted"],
            delay,
          )}
        />
        <News
          news={after}
          className={cn(
            "invisible opacity-0 group-has-checked/book:visible group-has-checked/book:opacity-100",
            tokens.overrides["text-ink"],
            delay,
          )}
        />
      </span>
    </Card>
  );
}

function BookingDemo() {
  const { payment, email, list } = product.results;
  return (
    <div className="group/book mt-20 md:mt-0">
      <div className="mx-auto grid max-w-sm invite md:max-w-none md:grid-cols-12 md:items-center">
        <label
          className={cn(
            "group/key relative z-10 row-start-1 w-full max-w-80 cursor-pointer justify-self-center select-none md:col-span-4 md:col-start-5 md:row-start-2",
            tokens.overrides["book-focus"],
          )}
        >
          <input type="checkbox" className="sr-only" />
          <span
            className={cn(
              "relative flex h-28 push-key items-center justify-center group-active/key:push-down group-has-checked/book:push-down motion-safe:group-hover/key:push-lift",
              "motion-safe:invited:tap-ring motion-safe:invited:tap-key motion-safe:invited:group-has-checked/book:animate-none",
              tokens.overrides["book-button"],
            )}
          >
            <span className="group-has-checked/book:hidden">
              {product.action}
            </span>
            <span className="hidden items-center gap-3 group-has-checked/book:inline-flex">
              <Check aria-hidden="true" strokeWidth={2} className="size-9" />
              {product.actionDone}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={cn(
              SIGN,
              "sign-above group-has-checked/book:hidden md:sign-below",
            )}
          >
            <Icon icon={Pointer} />
            {product.sign}
          </span>
        </label>
        <Result
          icon={CreditCard}
          result={payment}
          className="z-5 mx-3 -mt-4 pt-12 behind-above md:col-span-4 md:col-start-5 md:row-start-1 md:mx-0 md:mt-0 md:-mb-12 md:w-56 md:justify-self-center md:pt-6 md:pb-14 md:behind-below lg:pt-6 lg:pb-14"
        />
        <Result
          icon={Mail}
          result={email}
          delay="motion-safe:group-has-checked/book:delay-250"
          className="mx-3 mt-3 behind-above wait-1 md:col-span-5 md:col-start-1 md:row-start-2 md:mx-0 md:mt-0 md:pr-18 md:behind-right lg:pr-24"
        />
        <Result
          icon={CalendarDays}
          result={list}
          delay="motion-safe:group-has-checked/book:delay-500"
          className="mx-3 mt-3 behind-above wait-2 md:col-span-5 md:col-start-8 md:row-start-2 md:mx-0 md:mt-0 md:pl-18 md:behind-left lg:pl-24"
        />
      </div>
      <Text
        variant="body-sm"
        className="mt-6 text-pretty md:mt-14 md:text-center"
      >
        <span role="status">
          <span className="group-has-checked/book:hidden">
            <Note>{product.note}</Note>
          </span>
          <span className="hidden group-has-checked/book:inline">
            <Note>{product.noteDone}</Note>
          </span>
        </span>
      </Text>
    </div>
  );
}

const SWEEP = "motion-safe:group-has-checked/ask:mark-sweep";

function Marked({
  text,
  words,
  className,
}: {
  readonly text: string;
  readonly words?: string;
  readonly className?: string;
}) {
  if (!words) return text;
  const [before, after] = text.split(words);
  // Also stops the build when the FAQ no longer says what an answer rests on.
  if (after === undefined)
    throw new Error(`Services quotes "${words}", but it is not in "${text}".`);
  return (
    <>
      {before}
      <mark
        className={cn(
          "-mx-1 marked px-1 py-0.5",
          tokens.overrides["source-mark"],
          className,
        )}
      >
        {words}
      </mark>
      {after}
    </>
  );
}

function Source({ found, notFound, askInstead }: AskedQuestion) {
  const item = FAQ.items.find(({ id }) => id === found?.id);
  const answer =
    typeof item?.answer === "string"
      ? item.answer
      : item?.answer.map((s) => (typeof s === "string" ? s : s.text)).join("");
  return (
    <>
      <Text variant="body-sm">
        {ai.sourceLead} <TextLink {...ai.sourceLink} />
      </Text>
      {item && answer ? (
        <>
          <Text variant="title-md" as="p">
            {item.question}
          </Text>
          <Text>
            <Marked text={answer} words={found?.words} className={SWEEP} />
          </Text>
        </>
      ) : (
        <Text>
          {FAQ.items.length} {notFound}{" "}
          {askInstead ? (
            <Link href={askInstead.href} variant="inline">
              {askInstead.text}
            </Link>
          ) : null}
        </Text>
      )}
    </>
  );
}

function Typing() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 flex items-center gap-1.5 px-6 opacity-0 motion-safe:group-has-checked/ask:typing md:px-9"
    >
      {["", "wait-1", "wait-2"].map((wait) => (
        <span
          key={wait}
          className={cn(
            "size-2.5 motion-safe:group-has-checked/ask:typing-dot",
            wait,
            tokens.overrides["typing-dot"],
          )}
        />
      ))}
    </span>
  );
}

function AskDemo() {
  const last = ai.questions.length - 1;
  const inputId = (index: number) => `${ai.groupName}-${index}`;
  return (
    <>
      <div className="relative mt-20 grid invite gap-3 md:grid-cols-3">
        {ai.questions.map((item: AskedQuestion, index) => (
          <div key={item.question} className="group/ask contents">
            <label
              className={cn(
                "relative flex min-h-14 cursor-pointer items-center justify-between gap-3 py-2.5 pr-2.5 pl-5",
                index === 0 && "motion-safe:invited:tap-ring",
                tokens.overrides["ask-question"],
              )}
            >
              <input
                type="radio"
                name={ai.groupName}
                id={inputId(index)}
                defaultChecked={index === last}
                className="sr-only"
              />
              {item.question}
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center",
                  tokens.overrides["ask-send"],
                )}
              >
                <Icon icon={ArrowUp} size="md" />
              </span>
            </label>
            <div className="invisible relative col-span-full row-start-4 pt-5 group-has-checked/ask:visible md:row-start-2 md:pt-6 lg:grid lg:grid-cols-12 lg:content-start">
              <div className="relative z-10 mr-6 lg:col-span-9 lg:row-start-1 lg:mr-0 lg:justify-self-start">
                <Text variant="body-sm" className="mb-2 pl-1">
                  {ai.name}
                </Text>
                <div
                  className={cn(
                    "relative px-5 py-4 md:px-8 md:py-6",
                    tokens.overrides["ask-answer"],
                  )}
                >
                  <Typing />
                  <p className="text-pretty motion-safe:group-has-checked/ask:typed">
                    <Marked
                      text={item.answer}
                      words={item.found?.words}
                      className={cn(SWEEP, "wait-2")}
                    />
                  </p>
                </div>
              </div>
              <Card
                surface="outlined"
                className="-mt-5 ml-6 flex flex-col gap-2 p-5 pt-10 motion-safe:group-has-checked/ask:typed md:p-8 md:pt-12 lg:col-span-7 lg:col-start-6 lg:ml-0"
              >
                <Source {...item} />
              </Card>
            </div>
            {index === last ? (
              <label
                htmlFor={inputId(0)}
                aria-hidden="true"
                className={cn(
                  SIGN,
                  "invisible sign-above col-start-1 col-end-2 row-start-1 cursor-pointer group-has-checked/ask:visible",
                )}
              >
                <Icon icon={Pointer} />
                {ai.sign}
              </label>
            ) : null}
          </div>
        ))}
      </div>
      <Text variant="body-sm" className="mt-6 text-pretty">
        <Note>{ai.note}</Note>
      </Text>
    </>
  );
}

export const SERVICE_DEMOS: Record<CapabilityId, ReactNode> = {
  design: <ProjectDemo />,
  product: <BookingDemo />,
  ai: <AskDemo />,
};
