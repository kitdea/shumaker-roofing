/**
 * Pure builders for schema.org `JobPosting` JSON-LD (no Sanity / React imports,
 * so they're unit-testable with plain objects — see lib/job-posting.test.ts).
 *
 * Design rule: never invent data. If a field Google requires is missing or
 * can't be parsed, the posting is skipped (and `missingJobFields()` says why)
 * instead of being emitted with a guessed value.
 */
import { SITE_URL } from "@/lib/utils";
import { BUSINESS_NAME, organizationRef } from "@/lib/business";

export type JobInput = {
  /** Sanity document _id */
  id: string;
  title: string;
  /** Free-text employment type from the CMS, e.g. "Full-Time" */
  type?: string;
  /** "City, ST" — several locations may be separated by "/" */
  location: string;
  /** Plain text; blank lines separate paragraphs */
  description: string;
  requirements?: string[];
  /** ISO date (YYYY-MM-DD) */
  datePosted?: string;
};

export type JobLocation = {
  addressLocality: string;
  addressRegion: string;
  postalCode?: string;
};

// Keys are lower-cased with every non-letter stripped ("Full-Time" -> "fulltime").
const EMPLOYMENT_TYPES: Record<string, string> = {
  fulltime: "FULL_TIME",
  parttime: "PART_TIME",
  contract: "CONTRACTOR",
  contractor: "CONTRACTOR",
  temporary: "TEMPORARY",
  temp: "TEMPORARY",
  seasonal: "TEMPORARY",
  intern: "INTERN",
  internship: "INTERN",
  perdiem: "PER_DIEM",
  volunteer: "VOLUNTEER",
  other: "OTHER",
};

/** Maps the CMS's free-text type to a Google `employmentType` value, or undefined if unrecognised. */
export function normalizeEmploymentType(type?: string): string | undefined {
  const key = (type ?? "").toLowerCase().replace(/[^a-z]/g, "");
  return EMPLOYMENT_TYPES[key];
}

// "Frederick, MD", "Reston, VA 20191", "Chambersburg, PA."
const CITY_STATE = /^(.+?),\s*([A-Za-z]{2})(?:\s+(\d{5})(?:-\d{4})?)?\.?$/;

/**
 * Parses "Frederick, MD / Reston, VA" into one location per segment. Segments
 * that aren't "City, ST" (including "Remote") are dropped rather than guessed at.
 */
export function parseJobLocations(location: string): JobLocation[] {
  return location
    .split(/[/;|]/)
    .map((segment) => segment.trim())
    .flatMap((segment) => {
      const match = segment.match(CITY_STATE);
      if (!match) return [];
      const [, locality, region, postalCode] = match;
      return [
        {
          addressLocality: locality.trim(),
          addressRegion: region.toUpperCase(),
          ...(postalCode ? { postalCode } : {}),
        },
      ];
    });
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Google reads `description` as HTML: keep paragraphs and fold the requirements list in. */
export function buildJobDescriptionHtml(description: string, requirements: string[] = []): string {
  const parts = description
    .trim()
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`);

  const items = requirements.map((r) => r.trim()).filter(Boolean);
  if (items.length > 0) {
    parts.push(
      "<p><strong>Requirements:</strong></p>",
      `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    );
  }
  return parts.join("");
}

/** Required-for-Google fields that are absent or unusable. Empty array means the job can be marked up. */
export function missingJobFields(job: JobInput): string[] {
  const missing: string[] = [];
  if (!job.title?.trim()) missing.push("title");
  if (!job.description?.trim()) missing.push("description");
  if (!job.datePosted || !/^\d{4}-\d{2}-\d{2}/.test(job.datePosted)) missing.push("datePosted");
  if (parseJobLocations(job.location ?? "").length === 0) missing.push('location (expected "City, ST")');
  return missing;
}

/** One `JobPosting` node, or null when a required field is missing. */
export function buildJobPostingNode(job: JobInput) {
  if (missingJobFields(job).length > 0) return null;

  const places = parseJobLocations(job.location).map((loc) => ({
    "@type": "Place",
    address: { "@type": "PostalAddress", ...loc, addressCountry: "US" },
  }));
  const employmentType = normalizeEmploymentType(job.type);

  return {
    "@type": "JobPosting",
    "@id": `${SITE_URL}/careers#job-${job.id}`,
    title: job.title.trim(),
    description: buildJobDescriptionHtml(job.description, job.requirements),
    datePosted: job.datePosted,
    ...(employmentType ? { employmentType } : {}),
    hiringOrganization: {
      "@type": "Organization",
      ...organizationRef(),
      logo: `${SITE_URL}/logo.svg`,
    },
    jobLocation: places.length === 1 ? places[0] : places,
    // Applications go through a mailto: link, not an on-site apply flow.
    directApply: false,
    identifier: { "@type": "PropertyValue", name: BUSINESS_NAME, value: job.id },
  };
}
