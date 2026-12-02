# Technical SEO Report — 2026-11-24 00:40 UTC

Checks run against rendered HTML of all 54 URLs: title, meta description, og:title/description/image, canonical, JSON-LD, noindex, duplicate titles, orphans, sitemap lastmod; plus robots.txt. Clean checks are omitted.

Clean this run: robots.txt 200, `Allow: /`, `Sitemap:` line present; every sitemap entry has `<lastmod>`; no missing/duplicate titles; no missing meta descriptions; no orphans; no noindex tags; canonicals match; JSON-LD present and valid on every page.

Observations, not findings (outside the skill's check tables): (1) homepage canonical is `https://shumakerroofing.com` while the sitemap lists `https://shumakerroofing.com/` — equivalent URLs. (2) The `BlogPosting` items nested in the `/blog` listing JSON-LD carry no `datePublished`; the spec's Article table doesn't cover `BlogPosting`, so not flagged.

S-085 is a rendered-HTML finding; `memory/seo/audit-findings-log.md` has no open `metadata:` finding for the same URL/field, so it is not a duplicate.

| Check | URL | Finding | Severity |
|-------|-----|---------|----------|
| Meta Tags | /blog/replacing-gutters-with-new-roof-frederick-md | Missing og:image (S-085) | P2 |
