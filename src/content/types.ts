import type { StaticImageData } from "next/image";

import type { IsoMonth, IsoMonthOrPresent } from "@/lib/duration";

export const SECTION_IDS = [
  "hero",
  "services",
  "about",
  "work",
  "stack",
  "experience",
  "testimonials",
  "faq",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

// The hash arm only accepts real section ids, so a misspelled section link is
// a compile error instead of a silent dead link.
export type Href =
  | `#${SectionId}`
  | `/${string}`
  | `https://${string}`
  | `mailto:${string}`
  | `tel:${string}`;

export interface LinkItem {
  readonly label: string;
  readonly href: Href;
}

export interface Photo {
  readonly src: StaticImageData;
  readonly alt: string;
}

export interface InitialsAvatar {
  readonly initials: string;
}

export type AvatarSource = Photo | InitialsAvatar;

export interface BandHeaderContent {
  readonly id: SectionId;
  readonly heading: string;
  readonly subhead?: string;
}

export type BrandIconName = "github" | "x";

export interface SocialLink {
  readonly label: string;
  readonly href: `https://${string}`;
  readonly icon: BrandIconName;
}

export interface Availability {
  readonly available: boolean;
  readonly label: string;
}

export interface NotFoundContent {
  readonly title: string;
  readonly heading: string;
  readonly body: string;
  readonly link: LinkItem;
}

export interface ErrorPageContent {
  readonly title: string;
  readonly heading: string;
  readonly body: string;
  readonly retryLabel: string;
  readonly link: LinkItem;
  readonly digestLabel: string;
}

export interface SiteContent {
  readonly wordmark: string;
  readonly name: string;
  readonly jobTitle: string;
  readonly url: `https://${string}`;
  readonly title: string;
  readonly titleTemplate: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly ogTitle: string;
  readonly ogDescription: string;
  readonly ogImageAlt: string;
  readonly twitterTitle: string;
  readonly twitterDescription: string;
  readonly twitterHandle: `@${string}`;
  readonly locale: string;
  // A CSS colour name, never a hex code: check-tokens fails the build on any
  // hex literal under src/.
  readonly themeColor: string;
  readonly locationLabel: string;
  readonly locality: string;
  readonly region: string;
  readonly countryCode: string;
  readonly timeZone: string;
  readonly email: string;
  readonly emailHref: `mailto:${string}`;
  readonly phoneLabel: string;
  readonly phoneHref: `tel:${string}`;
  readonly resume: LinkItem;
  readonly availability: Availability;
  readonly social: readonly SocialLink[];
  readonly repoUrl: `https://${string}`;
  readonly skipLinkLabel: string;
  readonly mainLandmarkLabel: string;
  readonly notFound: NotFoundContent;
  readonly errorPage: ErrorPageContent;
}

export interface NavContent {
  readonly wordmark: LinkItem;
  readonly landmarkLabel: string;
  readonly links: readonly LinkItem[];
  readonly resume: LinkItem;
  readonly cta: LinkItem;
  readonly menuOpenLabel: string;
  readonly menuCloseLabel: string;
  readonly menuTitle: string;
}

export interface HeroContent {
  readonly id: SectionId;
  readonly eyebrow: string;
  readonly headlineLead: string;
  readonly wave: string;
  readonly headlineClaim: string;
  readonly subhead: string;
  readonly primary: LinkItem;
  readonly secondary: LinkItem;
  readonly location: { readonly place: string; readonly zone: string };
  readonly portrait: Photo;
}

export type CapabilityId = "product" | "ai" | "review";

export interface Capability {
  readonly id: CapabilityId;
  // The two halves of the title: where the reader is now, and what I do.
  readonly situation: string;
  readonly offer: string;
  readonly summary: string;
  readonly proof: string;
  readonly links?: readonly LinkItem[];
  // Only /llms.txt prints these two; its readers search for the trade's words.
  readonly title: string;
  readonly body: string;
}

export interface CapabilityDemos {
  readonly product: {
    readonly name: string;
    readonly about: string;
    readonly steps: readonly [string, string, string, string];
    // The address line over the page, before and after the page goes online.
    readonly offline: string;
    readonly online: string;
    readonly page: Photo;
  };
  readonly ai: {
    readonly name: string;
    readonly logo: StaticImageData;
    readonly about: string;
    readonly questionLead: string;
    readonly question: string;
    readonly answerLead: string;
    readonly answer: string;
    readonly sourcesLead: string;
    readonly sources: readonly RichLink[];
    readonly page: {
      readonly logo: StaticImageData;
      readonly address: string;
      readonly heading: string;
      readonly text: string;
    };
    // Marked in the answer and on the page it rests on. The build stops if one
    // of the two does not contain them.
    readonly words: string;
  };
  readonly review: {
    readonly lead: string;
    readonly name: string;
    readonly tool: string;
    readonly claim: string;
    readonly code: {
      readonly before: string;
      readonly wrong: string;
      readonly repaired: string;
      // The part of `repaired` that was missing.
      readonly added: string;
      readonly after: string;
    };
    readonly reviewer: string;
    readonly photo: Photo;
    readonly finding: string;
    readonly repair: string;
    readonly states: readonly [string, string, string];
  };
}

export interface CapabilitiesContent {
  readonly header: BandHeaderContent;
  readonly items: readonly Capability[];
  // Under all three.
  readonly closing: string;
  readonly demos: CapabilityDemos;
}

export interface RichLink {
  readonly text: string;
  readonly href: Href;
}

export type RichParagraph = readonly (string | RichLink)[];

export interface AboutContent {
  readonly header: BandHeaderContent;
  readonly photos: { readonly large: Photo; readonly small: Photo };
  readonly paragraphs: readonly RichParagraph[];
  readonly quickBitsLead: string;
  readonly quickBits: readonly RichParagraph[];
  readonly closing: string;
}

export interface WorkPicture {
  readonly address: string;
  // Only a page that everybody can open has one. Its window is a link then.
  readonly href?: `https://${string}`;
  readonly image: Photo;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly href: `https://${string}`;
  // On the page, right after the name. The description is for /llms.txt.
  readonly headline: string;
  readonly description: string;
  readonly role: string;
  readonly stack: readonly string[];
  readonly pictures: readonly WorkPicture[];
  // Says so when the pictures are not screenshots.
  readonly pictureNote?: string;
  // The two cities on the globe behind the pictures.
  readonly route?: { readonly from: string; readonly to: string };
  readonly linkLabel: string;
}

export interface WorkContent {
  readonly header: BandHeaderContent;
  readonly projects: readonly Project[];
}

export interface TechItem {
  readonly name: string;
  readonly href: `https://${string}`;
  readonly logo: StaticImageData;
}

export interface TechGroup {
  readonly id: string;
  readonly title: string;
  readonly descriptor: string;
  readonly items: readonly TechItem[];
}

export interface TechContent {
  readonly header: BandHeaderContent;
  readonly groups: readonly TechGroup[];
}

export interface Role {
  readonly id: string;
  readonly company: string;
  readonly position: string;
  readonly logo: StaticImageData;
  readonly startISO: IsoMonth;
  readonly endISO: IsoMonthOrPresent;
  // The one line the page shows.
  readonly summary: string;
  // The long version. Not on the page: /llms.txt lists these, and the resume
  // says the same.
  readonly bullets: readonly string[];
}

export interface ExperienceContent {
  readonly header: BandHeaderContent;
  readonly roles: readonly Role[];
  // The sentence under the list, in three parts: the words before the link,
  // the link to the resume, the words after it.
  readonly resumeLine: {
    readonly before: string;
    readonly link: LinkItem;
    readonly after: string;
  };
}

export interface Testimonial {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly quote: string;
  readonly avatar: AvatarSource;
}

export interface TestimonialsContent {
  readonly header: BandHeaderContent;
  readonly items: readonly Testimonial[];
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  // Rich only where an answer needs a link (an email address you can click).
  readonly answer: string | RichParagraph;
}

export interface FaqContent {
  readonly header: BandHeaderContent;
  readonly groupName: string;
  readonly items: readonly FaqItem[];
}

export interface ContactRow {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly href: Href;
  readonly copyLabel: string;
  readonly copiedLabel: string;
}

export interface CtaContent {
  readonly id: SectionId;
  readonly heading: string;
  readonly subhead: string;
  readonly primary: LinkItem;
  readonly contactsLead: string;
  readonly contacts: readonly ContactRow[];
}

export interface FooterBrand {
  readonly wordmark: string;
  readonly tagline: string;
  readonly location: string;
}

export interface FooterColumn {
  readonly id: string;
  readonly heading: string;
  readonly links: readonly LinkItem[];
}

export interface FooterCopyright {
  readonly symbol: string;
  readonly owner: string;
  readonly separator: string;
  readonly segments: RichParagraph;
}

export interface FooterContent {
  readonly landmarkLabel: string;
  readonly brand: FooterBrand;
  readonly columns: readonly FooterColumn[];
  readonly copyright: FooterCopyright;
}
