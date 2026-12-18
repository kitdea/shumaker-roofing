/**
 * Pure helpers for blog `BlogPosting` JSON-LD (no Sanity / React imports, so
 * they're unit-testable — see lib/article-schema.test.ts).
 */

// Sanity asset URLs end in `<hash>-<width>x<height>.<ext>` (query string optional).
const SANITY_IMAGE_SIZE = /-(\d{2,5})x(\d{2,5})\.(?:jpe?g|png|webp|gif|avif|svg)(?:\?|$)/i;

/**
 * Pixel size of a Sanity-hosted image, read from its asset URL. Returns null for
 * anything else so callers can omit width/height instead of declaring a guess.
 * Only valid for URLs that serve the original size (our `urlFor` uses `fit('max')`
 * with no width/height, so it does).
 */
export function sanityImageDimensions(url: string | undefined): { width: number; height: number } | null {
  const match = url?.match(SANITY_IMAGE_SIZE);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
}

/** ISO string for a date-ish value, or undefined if it's missing or not a real date. */
export function toIsoDate(value: string | Date | null | undefined): string | undefined {
  if (value == null || value === "") return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

/**
 * `datePublished` / `dateModified` for an article. A post can be last edited in the
 * CMS *before* its (manually set) publish date; `dateModified` earlier than
 * `datePublished` is nonsensical, so it's clamped up to the publish date. Returns
 * undefined when there is no valid publish date — never invents one.
 */
export function resolveArticleDates(
  published: string | Date | null | undefined,
  updated: string | Date | null | undefined
): { datePublished: string; dateModified: string } | undefined {
  const datePublished = toIsoDate(published);
  if (!datePublished) return undefined;

  const modified = toIsoDate(updated);
  const dateModified = modified && modified > datePublished ? modified : datePublished;
  return { datePublished, dateModified };
}
