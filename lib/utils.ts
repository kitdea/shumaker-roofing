import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Home, Building2, Wrench, ShieldAlert, Droplets, Umbrella, ShieldCheck, Grid } from "lucide-react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = "https://shumakerroofing.com";

/** Posts per page on the /blog listing (page N lives at /blog/page/N). */
export const BLOG_POSTS_PER_PAGE = 12;

/** URL of a blog listing page: page 1 is /blog, page N is /blog/page/N. */
export function blogPageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

export function getBlogTotalPages(postCount: number): number {
  return Math.max(1, Math.ceil(postCount / BLOG_POSTS_PER_PAGE));
}

/** The posts shown on a 1-based listing page. */
export function sliceBlogPage<T>(items: T[], page: number): T[] {
  return items.slice((page - 1) * BLOG_POSTS_PER_PAGE, page * BLOG_POSTS_PER_PAGE);
}

export const SITE_DOMAIN = "shumakerroofing.com";

// ─── Company founding facts ──────────────────────────────────────────────────
// Single source of truth for the founding year. Every "X years in business"
// claim on the site derives from here via yearsInBusiness() so the figure can
// never drift page-to-page again (it had drifted to 20/70/75/78 across pages).
// Also emitted as `foundingDate` in the Organization/LocalBusiness JSON-LD.
export const FOUNDING_YEAR = 1946;
export const FOUNDING_DATE = String(FOUNDING_YEAR);

/** Completed years in business as of `now` (default: today). */
export function yearsInBusiness(now: Date = new Date()): number {
  return now.getFullYear() - FOUNDING_YEAR;
}
export const FALLBACK_BLOG_IMAGE =
  "https://cdn.sanity.io/images/rg9pahe7/production/6f190d658c389af55504e6ff5498d4f83bb923d4-2052x1540.jpg";

export function isExternalLink(href: string): boolean {
  return href.startsWith("http") && !href.includes(SITE_DOMAIN);
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

const STATE_NAMES: Record<string, string> = {
  MD: "Maryland",
  VA: "Virginia",
  PA: "Pennsylvania",
};

export function stateDisplayName(state: string): string {
  return STATE_NAMES[state] ?? state;
}

export function getServiceIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes("residential")) return Home;
  if (t.includes("commercial")) return Building2;
  if (t.includes("maintenance") || t.includes("repair")) return Wrench;
  if (t.includes("storm") || t.includes("damage")) return ShieldAlert;
  if (t.includes("gutter")) return Droplets;
  if (t.includes("inspection")) return Umbrella;
  if (t.includes("shield") || t.includes("protect")) return ShieldCheck;
  return Grid;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
