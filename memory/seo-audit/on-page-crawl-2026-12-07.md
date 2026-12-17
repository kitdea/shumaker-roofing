# On-Page SEO & Live Crawl Analysis — Shumaker Roofing

**Date:** 2026-12-07
**Target:** `https://shumakerroofing.com` (live)
**Method:** real HTTP crawl via `tools/seo-audit/` (requests + BeautifulSoup/lxml), seeded from the live sitemap plus the homepage, BFS over every internal `<a href>` discovered on each fetched page. Every unique image `src` found was independently status-checked (HEAD, falling back to GET on non-2xx).
**Raw output:** `raw-onpage-2026-12-07/` — `crawl_raw.json` (full per-page extracted data), `analysis.json` (structured findings), `url_inventory.csv` (flat per-URL table).

---

## 1. URL inventory summary

| Metric | Value |
|---|---|
| URLs in sitemap | 54 |
| URLs crawled (reachable) | 55 |
| HTTP status breakdown | {'200': 55} |
| Non-200 / broken pages | 0 |
| Redirect chains encountered | 1 |
| Orphan pages (in sitemap, not linked) | 0 |
| Linked internally but missing from sitemap | 1 |
| Pages with noindex | 0 |
| Missing `<title>` | 0 |
| Missing meta description | 0 |
| Missing canonical tag | 0 |
| Title length outliers (<20 or >65 chars) | 0 |
| Meta description length outliers (<50 or >165 chars) | 0 |
| Missing/multiple H1 | 1 |
| Duplicate title groups | 0 |
| Duplicate meta description groups | 0 |
| Thin-content pages (<300 words) | 4 |
| Unique images status-checked | 72 |
| Broken images | 0 |
| Internal outbound links per page (avg) | 31.9 |

Full per-URL inventory is in `raw-onpage-2026-12-07/url_inventory.csv`, independently re-checkable against `raw-onpage-2026-12-07/crawl_raw.json` / `raw-onpage-2026-12-07/analysis.json`.

---

## 2. Flagged issues

**Critical:** none found.

**Moderate** (3)
1. **Multiple H1s (2) — `https://shumakerroofing.com/blog/roof-rejuvenation-cost-frederick-md`**: How Much Does Roof Rejuvenation Cost in Frederick, MD? | How Much Does Roof Rejuvenation Cost in Frederick, MD?.
2. **Sitemap gap** — `https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration` is reachable via internal links but missing from sitemap.xml.
3. **Redirect (1 hop) — `https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration`**: https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration -> https://shumakerroofing.com/services/commercial-flat-and-low-slope-roofing-restoration.

**Minor** (4)
1. **Thin content (205 words, threshold 300) — `https://shumakerroofing.com/service-areas`**.
2. **Thin content (223 words, threshold 300) — `https://shumakerroofing.com/projects`**.
3. **Thin content (247 words, threshold 300) — `https://shumakerroofing.com/contact`**.
4. **Thin content (289 words, threshold 300) — `https://shumakerroofing.com/testimonials`**.

---

## Summary of findings by severity

- Critical: 0
- Moderate: 3
- Minor: 4

Every finding above cites a specific URL from the raw crawl; no finding in this report is an estimate — all numbers come from the fresh crawl run on the date above.
