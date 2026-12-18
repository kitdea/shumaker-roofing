/**
 * Resolves a free-text service label from a location document's
 * `servicesOffered` (e.g. "Roof Repair", "Commercial Flat & Low Slope Roofing
 * Restoration") to the slug of the matching `services` document.
 *
 * The labels are hand-typed in the CMS and only sometimes equal a service's
 * `title` ("Roof Repair in Frederick, MD") or `menuTitle`, so matching is:
 *   1. normalised title / menuTitle match,
 *   2. the label's slug (with "&" read as "and") is a real service slug,
 *   3. plain slugify(label) — the previous behaviour, kept as a last resort.
 */
import { slugify } from "@/lib/utils";

export type ServiceLookupItem = {
  title?: string;
  menuTitle?: string;
  slug?: { current?: string };
};

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function resolveServiceSlug(label: string, services: ServiceLookupItem[]): string {
  const withSlugs = services.filter((s): s is ServiceLookupItem & { slug: { current: string } } =>
    Boolean(s.slug?.current)
  );

  const wanted = normalize(label);
  const byName = withSlugs.find(
    (s) => normalize(s.title ?? "") === wanted || normalize(s.menuTitle ?? "") === wanted
  );
  if (byName) return byName.slug.current;

  const candidate = slugify(label.replace(/&/g, " and "));
  if (withSlugs.some((s) => s.slug.current === candidate)) return candidate;

  return slugify(label);
}
