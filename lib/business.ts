/**
 * Single source of truth for the business entity that every page's JSON-LD
 * refers to. The full node is described once (homepage + contact page, via
 * `buildOrganizationNode()`); every other page points at it with
 * `organizationRef()` so the shared `#organization` @id never carries
 * conflicting shapes, addresses or hours.
 */
import { SITE_URL, FOUNDING_DATE, FALLBACK_BLOG_IMAGE } from "@/lib/utils";

export const BUSINESS_NAME = "Shumaker Roofing Company";
export const BUSINESS_PHONE = "+1-301-662-0533";
export const BUSINESS_EMAIL = "info@shumakerroofing.com";
export const BUSINESS_DESCRIPTION =
  "Expert roofing contractor in Frederick, MD. Shumaker Roofing handles residential and commercial installation, replacement, and repair. Get a free estimate.";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const OFFICES = {
  MD: {
    streetAddress: "26 Water St.",
    addressLocality: "Frederick",
    addressRegion: "MD",
    postalCode: "21701",
  },
  MD_WEST: {
    streetAddress: "6 W Washington St Suite 208",
    addressLocality: "Hagerstown",
    addressRegion: "MD",
    postalCode: "21740",
  },
  VA: {
    streetAddress: "12001 Sunrise Valley Dr",
    addressLocality: "Reston",
    addressRegion: "VA",
    postalCode: "20191",
  },
} as const;

export type Office = (typeof OFFICES)[keyof typeof OFFICES];

/** Mon–Fri 8am–5pm — matches the hours printed in the footer and on the contact/careers/book pages. */
export const OPENING_HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "08:00",
  closes: "17:00",
} as const;

export function postalAddress(office: Office) {
  return { "@type": "PostalAddress", ...office, addressCountry: "US" };
}

/**
 * A reference to the canonical business node — use anywhere a page points at the business.
 * Typed `Organization` (the supertype of the node's LocalBusiness/RoofingContractor) so
 * parsers that need an explicit type on nested publisher/provider/hiringOrganization values
 * get one without it conflicting with the full node's more specific types.
 */
export function organizationRef() {
  return { "@type": "Organization", "@id": ORGANIZATION_ID, name: BUSINESS_NAME, url: SITE_URL };
}

/** The canonical, fully described business node. Emit it on the homepage and contact page only. */
export function buildOrganizationNode() {
  return {
    "@type": ["LocalBusiness", "RoofingContractor"],
    "@id": ORGANIZATION_ID,
    name: BUSINESS_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: FALLBACK_BLOG_IMAGE,
    description: BUSINESS_DESCRIPTION,
    foundingDate: FOUNDING_DATE,
    telephone: BUSINESS_PHONE,
    email: BUSINESS_EMAIL,
    address: [OFFICES.MD, OFFICES.MD_WEST, OFFICES.VA].map(postalAddress),
    areaServed: [
      { "@type": "State", name: "Maryland" },
      { "@type": "State", name: "Virginia" },
      { "@type": "State", name: "Pennsylvania" },
    ],
    openingHoursSpecification: OPENING_HOURS,
    sameAs: [
      "https://www.facebook.com/shumakerroofingcompany/",
      "https://www.instagram.com/shumakerroofingco/",
    ],
    priceRange: "$$",
  };
}

/** The site-level WebSite node that every page's `isPartOf: #website` resolves to. */
export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: BUSINESS_NAME,
    publisher: organizationRef(),
    inLanguage: "en-US",
  };
}
