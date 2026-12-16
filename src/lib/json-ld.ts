import { FAQ } from "@/content/faq";
import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import { TECH } from "@/content/tech";

type JsonLdGraph = Record<string, unknown>;

// Fragment ids deliberately contain non-hex letters so scripts/check-tokens.mjs
// cannot mistake them for #rrggbb literals.
const PERSON_ID = `${SITE.url}/#person`;
const PROFILE_ID = `${SITE.url}/#profile`;
const FAQ_ID = `${SITE.url}/#faqpage`;

// StaticImageData.src is a build-hashed /_next/static/media/... path. Absolutising
// it is required: schema.org consumers reject relative URLs.
const absolute = (path: string): string => new URL(path, SITE.url).toString();

export function buildPersonGraph(): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": PROFILE_ID,
    url: SITE.url,
    name: SITE.title,
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      url: SITE.url,
      image: absolute(HERO.portrait.src.src),
      email: SITE.email,
      telephone: SITE.phoneLabel,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE.locality,
        addressRegion: SITE.region,
        addressCountry: SITE.countryCode,
      },
      sameAs: SITE.social.map((link) => link.href),
      knowsAbout: TECH.groups.flatMap((group) =>
        group.items.map((item) => item.name),
      ),
    },
  };
}

export function buildFaqGraph(): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": FAQ_ID,
    mainEntity: FAQ.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text:
          typeof item.answer === "string"
            ? item.answer
            : item.answer
                .map((segment) =>
                  typeof segment === "string" ? segment : segment.text,
                )
                .join(""),
      },
    })),
  };
}

// JSON.stringify does not escape "<", so a "</script>" inside any content string
// would close the tag early. The Next JSON-LD guide's documented scrub.
export function jsonLdScript(graph: JsonLdGraph): string {
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
