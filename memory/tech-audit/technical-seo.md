# Technical SEO Report — 2026-12-18 22:24 UTC

Checks run against rendered HTML of all 55 URLs: title, meta description, og:title/description/image, canonical, JSON-LD, noindex, duplicate titles, orphans, sitemap lastmod; plus robots.txt. Clean checks are omitted.

Clean this run: robots.txt 200, `Allow: /`, `Sitemap:` line present; every sitemap entry has `<lastmod>`; no missing/duplicate titles; no missing meta descriptions; no orphans; no noindex tags; canonicals match; JSON-LD present and valid on every page.

Observations, not findings (outside the skill's check tables): (1) homepage canonical is `https://shumakerroofing.com` while the sitemap lists `https://shumakerroofing.com/` — equivalent URLs. (2) The `BlogPosting` items in the `/blog` listing JSON-LD now all carry `datePublished` (fixed by PR #238; the 12-17 note that they lacked it no longer applies). (3) New this run: the four `/service-areas/*` pages carry an `OfferCatalog` of 13 `Service` reference stubs each (`@id` + `url` only, from PR #237). The checker first flagged these as `Service` missing `name`/`provider`. That was a false positive: the full definitions live on the matching `/services/{slug}#service` pages. `audit.py` now resolves `@id` stubs against the whole crawl (52 stubs, 14 full definitions, 0 unresolved) and only flags a stub with no full definition anywhere. (4) `/blog/page/2` is a new sitemap URL (pagination, PRs #234-236). Self-canonical, indexable, has title/description/og tags and one inbound link from `/blog`, so no finding.

S-085 is a rendered-HTML finding; `memory/seo/audit-findings-log.md` has no open `metadata:` finding for the same URL/field, so it is not a duplicate.

| Check | URL | Finding | Severity |
|-------|-----|---------|----------|
| Meta Tags | /blog/replacing-gutters-with-new-roof-frederick-md | Missing og:image (S-085) | P2 |
