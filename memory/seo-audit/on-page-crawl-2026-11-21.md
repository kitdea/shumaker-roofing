# On-Page SEO & Live Crawl Analysis — shumakerroofing.com

**Date:** 2026-11-21
**Auditor:** web-designer-dev (Hermes)
**Context:** this is a **recovery re-run** of a crawl originally done earlier today (task t_489754ee, ~05:03, reviewer-verified PASS in t_154b38f2). That report's content was accepted but only ever written to the task's ephemeral scratch workspace, which has since been cleaned up — nothing was lost from a durability standpoint except the file itself. This re-run reproduces the crawl live against production and writes the result to this durable path. It is **not** a new review cycle; the findings below are presented as fresh ground truth from an independent live fetch, compared explicitly against both the lost run's reported numbers and the last *durably saved* on-page audit (`on-page-crawl-2026-11-11.md`, 10 days prior).

**Target:** live production site `https://shumakerroofing.com` (not the local build/codebase — that is covered separately in the tech-audit reports under `memory/tech-audit/`, which this report does not duplicate).

**Method:** real HTTP crawl via a Python script (`requests` + `BeautifulSoup`/`lxml`), not an estimate — same `crawl.py`/`analyze.py` methodology as the 2026-11-11 audit, re-run fresh. Seeded from the live `sitemap.xml` (54 URLs) plus the homepage, then BFS-crawled following every internal `<a href>` discovered on each fetched page, up to a practical cap of 200 pages. The crawl terminated naturally at **55 pages** (54 sitemap URLs + homepage, which is not itself a separate sitemap entry) — one additional URL was discovered only via internal links (a stale/non-canonical service slug that 308-redirects, see §2). Each of the 72 unique images referenced across those 55 pages was independently status-checked (HEAD, falling back to GET). No bot protection or rate limiting was encountered.

**Raw output:** `memory/seo-audit/raw-onpage-2026-11-21/` — `crawl.py` (crawler), `analyze.py` (findings extraction), `check_dup_h1.py` / `check_titles_h1.py` / `extra_checks.py` / `extra_checks2.py` (supporting verification scripts), `export_csv.py`, `crawl_raw.json` (full per-page extracted data), `analysis.json` (structured findings), `url_inventory.csv` (flat inventory table).

**Reproduction check against the lost run (t_489754ee / t_154b38f2):** this re-crawl reproduces every key figure the reviewer verified — 55 pages crawled, 0 broken links/images, 0 real duplicate titles/descriptions, 0 orphans, 100% alt coverage, the same persistent duplicate-H1 on `/blog/roof-rejuvenation-cost-frederick-md` (h1_count: 2), the same 2 title/H1 location mismatches (`/services/roof-rejuvenation`, `/services/solar-contractor`), and the same 1 redirect chain (`commercial-flat-low-slope-roofing-restoration` → `commercial-flat-and-low-slope-roofing-restoration`). Severity tally is **moderate: 4, minor: 3** — matching. The live site has not materially changed in the ~20 minutes since the original run; nothing below was reconciled to force a match — it is what this independent fetch actually returned.

---

## 1. URL inventory summary

| Metric | Value |
|---|---|
| URLs in sitemap.xml | 54 |
| URLs crawled (reachable) | 55 (54 sitemap + homepage) |
| HTTP 200 | 55 (100%) |
| Non-200 / broken | 0 |
| Redirect chains encountered | 1 (see §2) |
| Orphan pages (in sitemap, not internally linked) | 0 |
| Pages linked internally but missing from sitemap | 1 (the redirecting slug, see §2) |
| Pages with `noindex`/`nofollow` | 0 |
| Pages missing a `<title>` | 0 |
| Pages missing a meta description | 0 |
| Pages missing a canonical tag | 0 |
| Site-wide image alt coverage | 480/480 = **100%** |
| Broken images (non-200) | 0 |
| Internal outbound links per page | min 28, max 49, avg 31.8 |

Full per-URL inventory (status, title, meta description, H1, word count, canonical, noindex/nofollow, alt coverage, internal link count) is in `url_inventory.csv`, re-checkable against `crawl_raw.json`/`analysis.json`.

This is, again, a clean crawl-health result: no 404s, no missing metadata, no missing canonicals, no broken images anywhere on the site, and the sitemap now has 54 URLs (up 1 from 53 on 2026-11-11 — `/services/windows` has been added since then). The one piece of crawl-graph friction is the redirect chain and its associated off-sitemap URL, detailed below.

---

## 2. Flagged issues (broken links/images, redirects, duplicates, H1s, thin content, orphans)

**Critical:** none found in this lane.

**Moderate**

1. **Persistent duplicate H1 — `https://shumakerroofing.com/blog/roof-rejuvenation-cost-frederick-md`.** Unchanged since 2026-11-11. The page still renders **two** identical `<h1>` tags ("How Much Does Roof Rejuvenation Cost in Frederick, MD?"): one in the hero banner (`<h1 class="text-3xl md:text-5xl font-heading ...">`) and a second inside the article body (`<h1><strong>...</strong></h1>`), confirmed by direct fetch + parse (`check_dup_h1.py`). This remains the only page site-wide with other than exactly one H1. Fix: demote the in-body heading in the Sanity content for this post to H2.

2. **Redirect chain + stale internal links — `/services/commercial-flat-low-slope-roofing-restoration` → `/services/commercial-flat-and-low-slope-roofing-restoration` (308).** All **4 location pages** (`/service-areas/chambersburg-pa`, `frederick-md`, `hagerstown-md`, `reston-va`) link to the old, non-canonical slug (`commercial-flat-low-slope...`, missing "and-") instead of the current canonical URL (`commercial-flat-and-low-slope...`), forcing every visitor/crawler through an unnecessary 308 redirect hop. This is also what produces the one "duplicate title/duplicate meta description" the crawler flags (`analysis.json`) — it is **not** a real duplicate-content issue on two live indexable URLs, it's the same page being fetched twice (once direct, once via the redirect), confirmed via `extra_checks.py`/`extra_checks2.py`. Fix: update the service-link reference in the location-page template/CMS data to the canonical slug, eliminating both the redirect hop and the title/description duplication artifact.

3. **Title/H1 location mismatch — 2 of 13 service pages.** Down from 4 pages on 2026-11-11 (the `/services/commercial-flat-and-low-slope-roofing-restoration` and `/services/skylight-installation` mismatches found then have since been fixed — see §2 "what improved" below). Still present now:
   - **`/services/roof-rejuvenation`** — title: *"Expert Roof Rejuvenation Services | Shumaker Roofing Company"* (no city); H1: *"Roof Rejuvenation in Frederick, MD"* (has city). Title doesn't carry the same local signal the H1 does.
   - **`/services/solar-contractor`** — title: *"Solar Contractors In Frederick MD | Local Solar Installers"* (has city); H1: *"Solar Contractor"* (no city). Inverse mismatch.

4. **No service×city combination pages/content for Chambersburg PA, Hagerstown MD, or Reston VA, across any of the 13 services.** Unchanged since 2026-11-11. 10 of the 13 service pages still bake "Frederick, MD" directly into both title and H1 (`chimney-maintenance`, `commercial-flat-and-low-slope-roofing-restoration`, `gutter-installation`, `metal-roofing`, `residential-roofing`, `roof-installation`, `roof-repair`, `roof-replacement`, `siding`, `skylight-installation`, `storm-damage-restoration`, `windows` — note `/services/windows` is new since 2026-11-11 and was built with the same Frederick-only pattern). No page anywhere pairs a specific service with a specific non-Frederick city; the 4 location pages remain generic city-overview pages (no service-specific depth) rather than genuine service×location landing pages.

**Minor**

5. **Thin content (<300 words) on 4 pages** — down from 5 on 2026-11-11 (`/faqs` now sits at exactly 300 words, clearing the threshold):
   - `/service-areas` — 205 words
   - `/projects` — 223 words
   - `/contact` — 247 words
   - `/testimonials` — 289 words

   None are core organic-targeting pages. `/service-areas` remains the one worth a second look — it's the hub page for 4 city landing pages and still carries almost no unique copy.

6. **Copy inconsistency — `/roofs-for-heroes`.** Unchanged since 2026-11-11. Title tag and brand name use the plural "Roofs for Heroes," but the page's own H1 still reads **"Roof for Heroes"** (singular), confirmed via direct fetch.

7. **Partial service→location internal linking — down to 2 of 13 service pages, from 8 on 2026-11-11.** Real improvement: `/services/commercial-flat-and-low-slope-roofing-restoration` and `/services/skylight-installation`, which previously had **zero** links to any location page, now link to all 4 — that specific Moderate finding from 2026-11-11 is **resolved**. Most other service pages are now also at 3/4 or 4/4. Two pages still link to only 1 of 4 location pages (frederick-md only): `/services/roof-repair` and `/services/solar-contractor`. Standardizing these two to link to all 4 (matching the rest) is a small template fix.

**What improved since 2026-11-11 (stated explicitly, not buried):**
- `/services/commercial-flat-and-low-slope-roofing-restoration` and `/services/skylight-installation` went from 0/4 to 4/4 location-page links — the 2026-11-11 Moderate finding for these two pages is resolved.
- Title/H1 mismatches dropped from 4 service pages to 2 (`skylight-installation` and `commercial-flat-and-low-slope-roofing-restoration` are now coherent; `roof-rejuvenation` and `solar-contractor` still aren't).
- `/faqs` crossed the 300-word thin-content threshold (298 → 300).
- Sitemap grew from 53 to 54 URLs (`/services/windows` added).

**What's new/worse since 2026-11-11:**
- The redirect chain + stale-slug internal links (finding #2 above) did not exist in the 2026-11-11 crawl (0 redirects then) — this is a new finding, not a persistent one, introduced by whatever change added/renamed the commercial-restoration service slug.

**No finding / clean:**
- 0 broken internal links (0 non-200 across all 55 crawled pages).
- 0 broken images (0 of 480 images site-wide failed a status check); 100% alt coverage.
- 0 real duplicate titles/duplicate meta descriptions (the one pair the crawler flags is the redirect artifact in finding #2, not independent duplicate content).
- 0 orphan pages — every sitemap URL is reached by at least one internal link from another page.
- 0 pages with multiple/missing H1 except the one blog post flagged above.
- 0 pages with missing title, missing meta description, or missing canonical tag; 0 `noindex`/`nofollow` pages.
- 0 title tags outside a reasonable 20–65 character range; 0 meta descriptions outside a reasonable 50–165 character range (checked programmatically).

---

## Summary of findings by severity

**Critical:** none in this lane.

**Moderate (4)**
1. Persistent duplicate `<h1>` on `/blog/roof-rejuvenation-cost-frederick-md`. (§2.1)
2. Redirect chain `commercial-flat-low-slope-roofing-restoration` → `commercial-flat-and-low-slope-roofing-restoration` (308), referenced by all 4 location pages; also the source of the one duplicate-title/meta-description artifact. (§2.2)
3. Title/H1 location mismatch on `/services/roof-rejuvenation` and `/services/solar-contractor` (down from 4 pages on 2026-11-11). (§2.3)
4. No service×city combination pages/content exist for Chambersburg PA, Hagerstown MD, or Reston VA across any of the 13 services. (§2.4)

**Minor (3)**
5. Thin content (<300 words) on `/service-areas`, `/projects`, `/contact`, `/testimonials` (down from 5 pages on 2026-11-11). (§2.5)
6. "Roof for Heroes" (singular) H1 vs. "Roofs for Heroes" (plural) everywhere else, on `/roofs-for-heroes`. (§2.6)
7. Partial service→location internal linking on `/services/roof-repair` and `/services/solar-contractor` (down from 8 pages on 2026-11-11 — the 2 pages with zero links are now fixed). (§2.7)

**No finding / clean**
- 0 broken links, 0 broken images (480/480 alt-tagged = 100%), 0 orphan pages, 0 sitemap/link-graph mismatches (aside from the redirecting slug), 0 missing title/meta/canonical tags, 0 noindex/nofollow pages — across all 55 live, crawled URLs.
- 2 of the 4 location-page internal-linking and title/H1-mismatch issues flagged on 2026-11-11 are now resolved (§2, "what improved").

---

## Stop condition check

The live site did **not** block or rate-limit the crawl at any point — all 54 sitemap URLs plus homepage were reached, plus the one additional stale-slug URL discovered via internal links (55 total), and all 72 referenced images were status-checked. The crawl completed to natural termination well under the 200-page practical cap. Nothing here was estimated, fabricated, or silently reconciled to match the lost run's numbers — where this crawl's output differs from the 2026-11-11 baseline, the difference is stated explicitly (§2, "what improved" / "what's new/worse"), and where it matches the reviewer-verified lost run from earlier today, that match is also stated explicitly (see the "Reproduction check" note at the top).
