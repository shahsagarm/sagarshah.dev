import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { SocialList } from "@/components/primitives/social-list";
import { Text } from "@/components/primitives/text";
import { FOOTER } from "@/content/footer";
import { SITE } from "@/content/site";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { NOW } from "@/lib/now";

const BRAND_GLYPHS: Record<
  string,
  React.ComponentType<React.SVGProps<SVGSVGElement>> | undefined
> = {
  GitHub: BrandGitHub,
  X: BrandX,
};

const LINK_CLASS = cn(
  tokens.overrides["footer-link"],
  tokens.overrides["footer-link-hover"],
  // focus-ring-inline first, for its rounded corners; focus-ring-dark's white
  // outline then wins the colour via twMerge.
  tokens.overrides["focus-ring-inline"],
  tokens.overrides["focus-ring-dark"],
);

// 44px to tap, both ways. The rows touch: the text stays small and each link
// owns the space around it.
const ROW_CLASS = cn(LINK_CLASS, "inline-flex min-h-11 min-w-11 items-center");

// A longer list runs on in a second column. By count, not by name, so the
// layout follows the content. Goes with grid-rows-4 below.
const ROWS_PER_COLUMN = 4;

// mailto:, tel: and a downloadable file are handoffs, not navigations, so
// Link's new-tab treatment and its screen-reader notice would be wrong.
const isHandoff = (href: string) =>
  href.startsWith("mailto:") ||
  href.startsWith("tel:") ||
  href.startsWith("/files/");

// Not a Section: that requires a SectionId and there is no `footer` entry in
// SECTION_IDS. A real <footer> is already the contentinfo landmark.
export function SiteFooter() {
  const availability = SITE.availability;

  return (
    <footer
      aria-label={FOOTER.landmarkLabel}
      className={tokens.components["footer"]}
    >
      <Container>
        {/* Four equal link columns from md, two on phones, and Sections takes
            two of them. The name block is as wide as two more: beside them
            from lg, on its side above them on a tablet, first on a phone. */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-10 lg:grid-cols-6 lg:items-baseline">
          <div className="col-span-2 grid gap-x-6 gap-y-4 md:col-span-4 md:grid-cols-2 md:items-baseline lg:col-span-2 lg:grid-cols-1">
            <div className="flex flex-col items-start gap-4">
              <p className={tokens.overrides["wordmark-dark"]}>
                {FOOTER.brand.wordmark}
              </p>
              <Text
                variant="body-sm"
                tone="on-dark-soft"
                className="max-w-xs text-pretty"
              >
                {FOOTER.brand.tagline}
              </Text>
            </div>
            <div className="flex flex-col items-start gap-4">
              <Text variant="body-sm" tone="on-dark-soft">
                {FOOTER.brand.location}
              </Text>
              <p className={tokens.overrides["availability-pill-dark"]}>
                <span
                  aria-hidden="true"
                  className={
                    availability.available
                      ? tokens.overrides["availability-dot"]
                      : tokens.overrides["availability-dot-muted"]
                  }
                />
                <Text as="span" variant="body-sm" tone="on-dark-soft">
                  {availability.label}
                </Text>
              </p>
            </div>
          </div>

          {FOOTER.columns.map((column) => {
            const socials = column.links.flatMap((link) => {
              const Glyph = BRAND_GLYPHS[link.label];
              return Glyph
                ? [{ label: link.label, href: link.href, Glyph }]
                : [];
            });
            const rows = column.links.filter(
              (link) => !BRAND_GLYPHS[link.label],
            );
            const wide = rows.length > ROWS_PER_COLUMN;

            return (
              <div key={column.id} className={cn(wide && "col-span-2")}>
                <h2 className={tokens.overrides["footer-heading"]}>
                  {column.heading}
                </h2>
                <ul
                  role="list"
                  className={cn(
                    "mt-1 grid",
                    wide &&
                      "grid-flow-col grid-cols-2 grid-rows-4 gap-x-4 md:gap-x-6",
                  )}
                >
                  {rows.map((link) => (
                    <li key={link.href}>
                      {isHandoff(link.href) ? (
                        <a
                          href={link.href}
                          download={
                            link.href.startsWith("/files/") || undefined
                          }
                          className={ROW_CLASS}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          variant="unstyled"
                          className={ROW_CLASS}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                {socials.length > 0 ? (
                  <SocialList items={socials} tone="dark" className="-ml-3" />
                ) : null}
              </div>
            );
          })}
        </div>

        <div
          className={cn(tokens.overrides["footer-divider"], "mt-6 pt-6 md:mt-8")}
        >
          <Text variant="body-sm" tone="on-dark-soft" className="text-pretty">
            {FOOTER.copyright.symbol} {NOW.getUTCFullYear()}{" "}
            {FOOTER.copyright.owner} {FOOTER.copyright.separator}{" "}
            {FOOTER.copyright.segments.map((segment) =>
              typeof segment === "string" ? (
                segment
              ) : (
                <Link
                  key={segment.href}
                  href={segment.href}
                  variant="unstyled"
                  className={cn(
                    LINK_CLASS,
                    tokens.overrides["focus-ring-prose"],
                    "underline underline-offset-4",
                  )}
                >
                  {segment.text}
                </Link>
              ),
            )}
          </Text>
        </div>

        {/* Hidden from screen readers: the line above has just said the name.
            overflow-x-clip: in the fallback font the name is 5% too wide. */}
        <div
          aria-hidden="true"
          className="@container mt-10 overflow-x-clip motion-safe:dawn md:mt-12"
        >
          <p
            className={cn(
              tokens.overrides["footer-signature"],
              "signature cursor-default whitespace-nowrap select-none",
            )}
          >
            {Array.from(FOOTER.copyright.owner, (letter, index) => (
              <span key={index}>{letter}</span>
            ))}
          </p>
        </div>
      </Container>
    </footer>
  );
}
