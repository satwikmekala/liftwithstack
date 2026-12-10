import { DIFFERENT_LINE, FACTS_UPDATED, FAQ, FEATURE_LIST, NAME, NOT_TO_CONFUSE, SHORT, abs } from "@/lib/facts";
import { GUIDES } from "@/lib/guides";
import type { Guide } from "@/lib/guides";
import { ACQUISITION, INSTAGRAM_URL, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

const ORG = `${SITE_URL}/#organization`;
const SITE = `${SITE_URL}/#website`;
const APP = `${SITE_URL}/#app`;
const FOUNDER = `${SITE_URL}/#founder`;

/** Home › … crumbs for a page, as BreadcrumbList. The last crumb is the page itself. */
const crumbs = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Stack", "/"] as [string, string], ...trail].map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: abs(path) })),
});

/** Structured data as a script tag. "<" is escaped so no value can close the tag early. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const organization = {
  "@type": "Organization",
  "@id": ORG,
  name: "Stack",
  alternateName: ["liftwithstack", NAME],
  url: abs("/"),
  logo: abs("/apple-touch-icon.png"),
  sameAs: [INSTAGRAM_URL],
  // The founder signs the home page as "Wik"; no fuller name is published, so none is given here.
  founder: { "@type": "Person", "@id": FOUNDER, name: "Wik", jobTitle: "Founder", worksFor: { "@id": ORG } },
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SUPPORT_EMAIL, url: abs("/support") },
};

const website = {
  "@type": "WebSite",
  "@id": SITE,
  name: NAME,
  alternateName: ["liftwithstack.com", "liftwithstack"],
  url: abs("/"),
  inLanguage: "en-GB",
  publisher: { "@id": ORG },
};

/** No price, rating or store link: none exists yet, and the beta status is stated instead. */
const app = {
  "@type": ["MobileApplication", "SoftwareApplication"],
  "@id": APP,
  name: "Stack",
  alternateName: [NAME, "Stack workout tracker", "liftwithstack"],
  description: SHORT,
  disambiguatingDescription: `${DIFFERENT_LINE} ${NOT_TO_CONFUSE}`,
  identifier: { "@type": "PropertyValue", propertyID: "iOS bundle ID", value: "com.liftwithstack.stack" },
  sameAs: [INSTAGRAM_URL],
  url: abs("/"),
  image: abs("/og.png"),
  operatingSystem: "iOS",
  availableOnDevice: "iPhone",
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Workout tracker",
  // Follows the one acquisition setting: beta until APP_STORE_URL is the verified listing. No offers,
  // ratings or store identifiers are stated until that listing is public.
  ...(ACQUISITION.mode === "beta"
    ? { creativeWorkStatus: "Beta (TestFlight). Not yet on the App Store." }
    : { installUrl: ACQUISITION.href, downloadUrl: ACQUISITION.href }),
  softwareHelp: { "@type": "CreativeWork", url: abs("/support") },
  featureList: FEATURE_LIST,
  publisher: { "@id": ORG },
  mainEntityOfPage: abs("/about"),
};

export function SiteJsonLd() {
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, website, app] }} />;
}

export function FaqJsonLd() {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [organization, website, app, {
      "@type": "AboutPage",
      "@id": `${abs("/about")}#page`,
      url: abs("/about"),
      name: "What is Stack?",
      dateModified: FACTS_UPDATED,
      inLanguage: "en-GB",
      isPartOf: { "@id": SITE },
      about: { "@id": APP },
    }, crumbs(["What is Stack?", "/about"]), {
      "@type": "FAQPage",
      "@id": `${abs("/about")}#faq`,
      url: abs("/about"),
      about: { "@id": APP },
      mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    }],
  }} />;
}

export function LessonJsonLd({ title, description }: { title: string; description: string }) {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [organization, website, crumbs(["The science", "/science"]), {
      "@type": ["Article", "LearningResource"],
      "@id": `${abs("/science")}#lesson`,
      headline: title,
      description,
      url: abs("/science"),
      inLanguage: "en-GB",
      learningResourceType: "Interactive lesson",
      timeRequired: "PT6M",
      datePublished: "2026-10-30",
      dateModified: "2026-11-12",
      isPartOf: { "@id": SITE },
      isAccessibleForFree: true,
      about: ["Strength training", "Muscle contraction", "Progressive overload"],
      image: abs("/og/science.png"),
      author: { "@id": ORG },
      publisher: { "@id": ORG },
    }],
  }} />;
}

export function GuideJsonLd({ guide }: { guide: Guide }) {
  const url = abs(`/guides/${guide.slug}`);
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [organization, website, app, {
      "@type": "Article",
      "@id": `${url}#guide`,
      headline: guide.h1,
      description: guide.description,
      datePublished: guide.published,
      dateModified: guide.updated,
      url,
      inLanguage: "en-GB",
      image: abs(`/og/guide-${guide.slug}.png`),
      author: { "@id": ORG },
      publisher: { "@id": ORG },
      about: { "@id": APP },
      isPartOf: { "@id": SITE },
    }, {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      about: { "@id": APP },
      mainEntity: guide.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    }, crumbs(["Guides", "/guides"], [guide.h1, `/guides/${guide.slug}`])],
  }} />;
}

/** The guides index: a collection page listing each guide, with its breadcrumb. */
export function GuidesJsonLd() {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [organization, website, crumbs(["Guides", "/guides"]), {
      "@type": "CollectionPage",
      "@id": `${abs("/guides")}#page`,
      url: abs("/guides"),
      name: "Guides",
      inLanguage: "en-GB",
      isPartOf: { "@id": SITE },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: GUIDES.map((guide, index) => ({ "@type": "ListItem", position: index + 1, name: guide.h1, url: abs(`/guides/${guide.slug}`) })),
      },
    }],
  }} />;
}
