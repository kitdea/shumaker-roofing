# Audit Log — Shumaker Roofing Technical Agent

## 2026-05-21 14:00 UTC
- URLs checked: 28
- Health findings: 15 total (15 new, 0 resolved)
- SEO findings: 8 total (8 new, 0 resolved)
- Performance findings: 3 total (3 new, 0 resolved)
- Open P1 issues: 14
- Open P2 issues: 12

## 2026-06-08 06:40 UTC
- URLs checked: 26
- Health findings: 15 total (0 new, 15 resolved)
- SEO findings: 19 total (19 new, 8 resolved)
- Performance findings: 13 total (13 new, 3 resolved)
- Open P1 issues: 0
- Open P2 issues: 32

## 2026-06-24 03:20 UTC
- URLs checked: 35 (30 from sitemap.xml + 5 live pages discovered via internal links but missing from sitemap)
- Health findings: 23 total (23 new, 0 resolved)
- SEO findings: 26 total (20 new, 13 resolved)
- Performance findings: 32 total (32 new, 13 resolved)
- Open P1 issues: 7
- Open P2 issues: 73

## 2026-06-24 21:46 UTC
- URLs checked: 38 (31 sitemap + 5 static-not-in-sitemap + 1 non-sitemap orphan blog doc + homepage canonical-domain cross-check)
- Health findings: 17 total (1 new, 7 resolved)
- SEO findings: 22 total (0 new, 4 resolved)
- Performance findings: 9 total (0 new, 22 resolved)
- GSC findings: 0 total (module run for first time this cycle — all clean)
- Open P1 issues: 2
- Open P2 issues: 47

## 2026-06-28 22:07 UTC
- URLs checked: 37 (sitemap.xml) + /blog/roof-repair-frederick-md (non-sitemap orphan blog doc, still 404)
- Health findings: 12 total (0 new, 5 resolved)
- SEO findings: 26 total (9 new, 5 resolved)
- Performance findings: 16 total (16 new, 10 resolved)
- Open P1 issues: 1
- Open P2 issues: 53
- Note: performance P1 cleared this run (/book-appointment CLS 0.481→0.214); all 5 prior sitemap-absence findings (H-034–H-038, S-029–S-033) resolved — pages now in sitemap. 9 new SEO findings are first-time meta checks on the newly-sitemapped pages (og:image ×5, JSON-LD ×2, orphan ×2). Mid-run local DNS outage required PageSpeed retries; final dataset complete for all 37 URLs.

## 2026-08-03 02:29 UTC
- URLs checked: 46 (sitemap.xml — 1 new page since last run, `/blog/author/tyler-schisler` author archive; blog post count unchanged)
- Health findings: 12 total (3 new, 5 resolved)
- SEO findings: 30 total (4 new, 8 resolved)
- Performance findings: 45 total (45 new, 41 resolved)
- GSC findings: 0 total (all clean, unchanged)
- Open P1 issues: 11
- Open P2 issues: 76
- Note: Canonical domain flipped since the last observed state — `www.shumakerroofing.com` now 308-redirects to `shumakerroofing.com` (non-www), still a single hop, GSC canonical-domain check remains clean. All 5 blog posts previously missing `featuredImage` (H-026, H-027, H-040, H-041, H-042) now have it; all 5 posts previously missing `og:description` (S-058–S-062) and 3 posts missing `og:image` (S-043, S-044, S-057) are now fixed — the largest single-run resolution batch to date. New: `/blog/best-roofing-contractors-in-frederick-md` has `publishedDate: null` in Sanity (H-043); `/privacy-policy` and `/terms-and-conditions` are live but absent from sitemap.xml, same pattern previously seen and fixed for 5 other static routes (H-044/S-070, H-045/S-071); `/blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them` picked up a trailing-space title defect (S-069). Performance P1 count eased slightly (13→11) but remains elevated — `/roofs-for-heroes` LCP got markedly worse (10351ms→15980ms) and remains the worst page on the site, `/contact` also worsened (9065ms→12613ms). Every open Health/SEO P2 finding this run is 13–56 days old (⚠ STALE per Step A.2.5) — none have been remediated since first detection; performance findings can't accumulate the same staleness signal because their issue text (and therefore ID) changes every run as metrics shift.

## 2026-07-21 14:00 UTC
- URLs checked: 45 (sitemap.xml — 8 new blog posts and the `/blog/author/tyler-schisler` archive page published since last run)
- Health findings: 14 total (3 new, 0 resolved)
- SEO findings: 34 total (12 new, 0 resolved)
- Performance findings: 41 total (41 new, 16 resolved)
- GSC findings: 0 total (all clean, unchanged)
- Open P1 issues: 13
- Open P2 issues: 76
- Note: **Major performance regression** — 13 P1 findings this run vs. 0 last run, spanning static/service/blog/location page types (home LCP 5487ms, /contact 9065ms, /book-appointment 10050ms, /roofs-for-heroes 10351ms). Pattern suggests a shared root cause (server response time, layout-level render-blocking resource, or hosting change) rather than isolated per-page issues — flagged for investigation, no auto-fix applied per skill constraint. New content published since 2026-06-28 (8 blog posts) is missing og:description (5 posts) and featuredImage (3 posts) on first check; a 3-post "summer heat damage" topic cluster was newly identified as a keyword-cannibalization risk. An initial GSC check falsely flagged missing site-verification/GA — corrected after verifying raw HTML directly; both are present and unchanged.

## 2026-08-03 08:16 UTC
- URLs checked: 47 (45 from sitemap.xml + 2 live static pages not in sitemap — /privacy-policy, /terms-and-conditions)
- Health findings: 12 total (0 new, 0 resolved)
- SEO findings: 9 total (4 new, 25 resolved)
- Performance findings: 42 total (42 new, 45 resolved)
- GSC findings: 0 total (all clean, unchanged)
- Open P1 issues: 8
- Open P2 issues: 55
- Note: Largest single-run SEO cleanup to date — all 20 previously-stale "missing og:image" findings (S-010–S-015, S-034–S-042, S-048–S-052) are now resolved, matching the `a34e90e` "Add fallback og:image across static pages and services missing servicesImage" commit in git log. All 4 previously-open title/description whitespace defects (S-066–S-069) are also fixed. Only 2 URLs still lack og:image: `/privacy-policy` and `/terms-and-conditions` — both live pages that have never been added to `sitemap.xml` (still tracked as H-044/H-045/S-070/S-071) and also lack any JSON-LD block (new: S-075, S-076); their og:image gaps are newly tracked as S-073/S-074. Health remained flat: the same 9 `services` documents are still missing `servicesImage` (now 40 days stale) and `/blog/best-roofing-contractors-in-frederick-md` still lacks `publishedDate`. Performance IDs fully regenerate every run (issue text changes with metric values) — of the 45 previously-open performance findings, 3 resolved outright (`/services/commercial-flat-and-low-slope-roofing-restoration`, `/services/roof-installation`, `/services/storm-damage-restoration` — all clean this run) and 1 (`P-129`, the stale `/blog/the-best-roofing-contractors-in-frederick-md-why-shumaker-roofing-is-your-1-choice` slug) is no longer in sitemap.xml at all; the rest were superseded 1:1 by new IDs. Net P1 count improved (11→8): `/about`, `/service-areas/`, `/services/roof-installation` (resolved), and the three `service-areas` location pages dropped out of P1, but `/services/roof-replacement`, `/service-areas/reston-va/`, `/blog` (newly failing), `/blog/skylight-repair-vs-replacement-how-to-decide-save-money`, and `/blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them` newly regressed into P1. `/contact` remains the worst page on the site and got markedly worse again (12613ms→15942ms LCP); `/book-appointment` also regressed from P2 to P1 (CLS 0.214→0.406, LCP now 10881ms). `/roofs-for-heroes` improved somewhat (15980ms→10223ms) but remains P1. No stale P1 findings this run (staleness can't accumulate on performance IDs since they regenerate every run) — H-017–H-025 (servicesImage, 40 days) and S-063–S-065 (summer-heat cannibalization cluster, 13 days) are the only stale findings, both P2, unchanged from last run with no evidence of remediation.

## 2026-08-03 22:01 UTC
- URLs checked: 46 (all from sitemap.xml — /privacy-policy and /terms-and-conditions are now sitemap-native, no longer needing manual fallback inclusion)
- Health findings: 11 total (1 new, 2 resolved)
- SEO findings: 4 total (2 new, 6 resolved)
- Performance findings: 42 total (42 new, 42 resolved)
- GSC findings: 0 total (all clean, unchanged)
- Open P1 issues: 9
- Open P2 issues: 51
- Note: Verification run for commit a1b369e ("Add JSON-LD and og:image to legal pages, add them to sitemap"). Confirmed live: `/privacy-policy` and `/terms-and-conditions` are both present in sitemap.xml with `<lastmod>`, carry a complete og:title/og:description/og:image set, a valid JSON-LD block, and correct canonical tags — H-044, H-045, S-070, S-071, S-073, S-074, S-075, S-076 all closed this run with no remaining equivalent findings on either URL. New finding: two blog posts (`/blog/roof-replacement-tax-credit-2026`, `/blog/summer-roof-inspection-checklist-frederick-md`) are missing `<meta name="description">` and `og:description` entirely (S-077/S-078 P1, S-060/S-061 reopened P2) — not previously flagged by this skill or by `/content-auditor`'s findings log, so logged fresh rather than deduped. Health: one new finding — `/blog/roof-rejuvenation-cost-frederick-md` is missing `publishedDate` (H-046); the 9 `services` documents still missing `servicesImage` (H-017–H-025, now 40 days stale) and `/blog/best-roofing-contractors-in-frederick-md`'s missing `publishedDate` (H-043) are both unchanged/recurring. Performance IDs fully regenerated again this run (all 42 previous IDs superseded or closed): `/blog/maryland-roof-rejuvenation-contractor-frederick-md` (P-159) dropped out of tracking — it 308-redirects cleanly to its canonical target `/blog/what-is-roof-rejuvenation` and is no longer in sitemap.xml. Net P1 count ticked up 8→9, but the composition shifted: Performance P1s actually fell 8→7 (`/blog`, `/blog/skylight-repair-vs-replacement-how-to-decide-save-money`, `/blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them`, `/contact`, and `/services/roof-replacement` all recovered to clean or P2 this run, while `/service-areas/`, `/projects`, `/services/roof-installation`, and `/blog/author/tyler-schisler` newly regressed into P1); the +1 net comes entirely from the two brand-new SEO P1s (missing meta description on the two blog posts above), which have no Performance-module precedent. `/roofs-for-heroes` (11120ms) and `/book-appointment` (10506ms) remain the two worst-performing pages on the site, both still P1 with LCP over 10s. `/terms-and-conditions` is now a fully clean page across every module (health, SEO, and performance) for the first time. H-017–H-025 (servicesImage, now 40 days) and S-063–S-065 (summer-heat cannibalization cluster, now 13 days, not re-verified by this skill — owned by `/content-auditor`) remain the only stale open findings, both P2, carried forward unchanged.

## 2026-08-04 00:35 UTC
- URLs checked: 46 (all from sitemap.xml)
- Health findings: 16 total (5 new, 0 resolved)
- SEO findings: 0 total (0 new, 7 resolved)
- Performance findings: 43 total (43 new, 42 resolved)
- GSC findings: 0 total (all clean, unchanged)
- Open P1 issues: 11
- Open P2 issues: 48
- Note: Follow-up verification run for the S-077/S-078/gutter-installation fixes referenced in the run brief. Root-cause finding: with correct multi-line-aware meta-tag parsing (fixing the exact false-negative bug that caused S-077/S-078 last run — a trailing literal `\n` inside `content="..."` splits the tag across lines under naive line-based grep but is valid HTML), both blog posts' `<meta name="description">` and `og:description` tags ARE detected as present this run. S-077, S-078 (P1) and S-060, S-061 (P2) all close as resolved-detection. However, the live rendered HTML for all three flagged URLs (`/blog/roof-replacement-tax-credit-2026`, `/blog/summer-roof-inspection-checklist-frederick-md`, `/services/gutter-installation`) still shows the exact pre-fix content byte-for-byte (trailing embedded newline still present in the two blog posts' description/og:description/twitter:description; `/services/gutter-installation`'s description still starts with the stray "PSeamless..." typo) — consistent with the documented 1-hour ISR cache (`revalidate = 3600`, no on-demand revalidation webhook wired up) still serving pre-publish content, not a failed fix. Logged as INFO-level data-hygiene notes in technical-seo.md rather than new findings. Also closing S-063/S-064/S-065 (summer-heat cannibalization cluster, was 13 days stale) — independently confirmed resolved via `/content-auditor`'s own audit-findings-log.md (commit 5c3d25d, full cross-linking completed 2026-08-03). Health: reopened H-016/H-030/H-031/H-032/H-033 — the `/service-areas/*` 2-hop redirect chain (www→non-www, then trailing-slash strip) that was fixed and closed on 2026-06-24 has regressed and is back on all 5 location-listing URLs; First Seen reset to today since this is a fresh regression, not a continuously-open issue. The 9 `services` documents still missing `servicesImage` (H-017–H-025, now 41 days stale) and the 2 blog posts missing `publishedDate` (H-043, H-046) are unchanged/recurring. Performance IDs fully regenerated again this run (all 42 previous open IDs superseded or closed): `/privacy-policy` and `/blog/preparing-your-roof-for-summer-storms-in-frederick-md` resolved outright (all metrics clean); one PageSpeed API-side 500 error on `/blog/roof-rejuvenation-vs-replacement-frederick-md` (Lighthouse-side, not a site defect, logged P2 as "PageSpeed API unreachable" per spec, no HTTP 429 encountered so no early-stop needed). Net P1 count ticked up 9→11: two of the previous SEO P1s (S-077/S-078) closed, but five Performance pages newly regressed into P1 (`/about`, `/blog`, `/contact` badly — LCP now 15053ms vs 2626ms last run — `/blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them`, and all three of `/service-areas/chambersburg-pa/`, `/service-areas/frederick-md/`, `/service-areas/hagerstown-md/`), while `/service-areas/`, `/projects`, `/services/roof-installation`, `/services/roof-replacement`, and `/service-areas/reston-va/` improved out of P1 back to P2. `/contact` (15053ms) and `/book-appointment` (10577ms) remain the two worst-performing pages on the site. No stale P1 findings this run. H-017–H-025 (servicesImage, now 41 days) remain the only stale open findings (all P2); the cannibalization stale findings (S-063–S-065) are now closed.

## 2026-08-04 09:15 UTC
- URLs checked: 46 (all from sitemap.xml)
- Health findings: 11 total (0 new, 5 resolved)
- SEO findings: 0 total (0 new, 0 resolved)
- Performance findings: 42 total (42 new, 43 resolved)
- GSC findings: 0 total (all clean, unchanged)
- Open P1 issues: 7
- Open P2 issues: 46
- Note: The `/service-areas/*` 2-hop redirect chain regression flagged last run (H-016, H-030–H-033) is resolved — all 46 sitemap URLs return HTTP 200 with 0 redirect hops this run, consistent with the redirect-hop fix in commit 07361de. The three ISR-staleness INFO findings from last run (trailing-newline meta description artifacts on the two blog posts, "P" typo on `/services/gutter-installation`) are also resolved — live HTML now shows clean content on all three, confirming the 1-hour ISR cache caught up as predicted. SEO module is now fully clean: 0 open findings across meta tags, canonical, JSON-LD, noindex, duplicate titles, and orphaned pages. Health: the 9 `services` documents still missing `servicesImage` (H-017–H-025, now 41 days stale) and the 2 blog posts missing `publishedDate` (H-043, H-046, 1 day) are unchanged/recurring — no new Health findings this run. Performance IDs fully regenerated again this run (all 43 previous open IDs superseded or closed): `/privacy-policy` and `/blog/preparing-your-roof-for-summer-storms-in-frederick-md` newly regressed into the failing set (LCP needs-work range), while `/blog/roof-replacement-tax-credit-2026`, `/blog/summer-roof-inspection-checklist-frederick-md`, and `/service-areas/frederick-md` recovered to fully clean. Net P1 count dropped 11→7: `/service-areas/chambersburg-pa`, `/service-areas/reston-va`, and `/blog/what-is-roof-rejuvenation`'s prior neighbors held steady while `/services/skylight-installation` newly regressed into P1 and four other pages recovered out of P1 to P2 or clean. `/contact` (11005ms) and `/book-appointment` (9056ms) remain the two worst-performing pages on the site, both still P1 with LCP well over the 4000ms threshold. No stale P1 findings this run — H-017–H-025 (servicesImage, now 41 days) remain the only stale open findings, all P2.

## 2026-08-09 20:30 UTC
- URLs checked: 49
- Health findings: 11 total (2 new, 0 resolved)
- SEO findings: 2 total (2 new, 0 resolved)
- Performance findings: 88 total (19 new, 8 resolved)
- GSC findings: 0 total (0 new, 0 resolved)
- Open P1 issues: 10
- Open P2 issues: 89
- Performance finding migration (Step A.2.4, one-time): 318 legacy rows → 77 stable findings; oldest recovered First Seen 2026-05-21. All 42 previously-open legacy Performance rows were split per-metric, rewritten to stable issue text, reissued as new P-IDs carrying their recovered First Seen, and marked closed in place. The resulting burst of ⚠ STALE P1s is the value-in-identity bug being corrected — these findings were always stale, but their IDs churned nightly so staleness could never be computed. Not an overnight regression. (One further Performance row, P-091 `PageSpeed API unreachable`, was correctly excluded: it is an API-availability finding, not a metric-threshold one, so it carries no metric to split.)

## 2026-08-10 21:35 UTC
- URLs checked: 49
- Health findings: 11 (0 new, 0 resolved)
- SEO findings: 2 (0 new, 0 resolved)
- Performance findings: 84 (2 new, 11 resolved)
- GSC findings: 0 (0 new, 0 resolved)
- Open P1 issues: 7
- Open P2 issues: 88

## 2026-08-17 00:09 UTC
- URLs checked: 49
- Health findings: 11 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 1 resolved)
- Performance findings: 83 total (12 new, 13 resolved)
- GSC findings: 0 total (0 new, 0 resolved)
- Open P1 issues: 14
- Open P2 issues: 80

## 2026-08-17 06:35 UTC
- URLs checked: 49
- Health findings: 11 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 77 total (1 new, 20 resolved)
- GSC findings: 0 total (0 new, 0 resolved)
- Open P1 issues: 5
- Open P2 issues: 83
- Note: rerun after deploying commit eaae14f (PR #70) — routed 12 static-route hero images through urlFor() for CDN format optimization (raw JPEG → auto-negotiated WebP/AVIF) and lazy-loaded a YouTube embed on /roofs-for-heroes. 20 Performance findings resolved this run, all on pages touched by that fix (/about, /contact, /careers, /services, /blog, /services/residential-roofing, /services/roof-installation, /services/solar-contractor, /services/gutter-installation, /service-areas/hagerstown-md, /service-areas/frederick-md, /service-areas/reston-va, /blog/why-attic-ventilation-matters-in-summer-frederick-md, /blog/roof-rejuvenation-vs-replacement-frederick-md, /blog/how-much-do-new-gutters-cost-maryland, /blog/roof-replacement-tax-credit-2026, /blog/how-long-do-gutters-last, /services/storm-damage-restoration). Open P1 count dropped 14 → 5; none of the remaining 5 P1s are on pages the fix touched.
- Data-quality note: initial PageSpeed sweep produced 3 outlier readings (/contact 13085ms, /testimonials 8055ms, /service-areas 5647ms) inconsistent with their own lcp-breakdown-insight component sums — confirmed as lab-run flakiness via retest (1-2 extra runs each), not real regressions. Retest values used in performance-report.md and findings.md.

## 2026-08-28 11:15 UTC
- URLs checked: 50 (49 from sitemap.xml + 1 live page discovered via internal links but missing from sitemap)
- Health findings: 14 total (3 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 94 total (24 new, 19 resolved)
- GSC findings: 0 total (0 new, 0 resolved)
- Open P1 issues: 3
- Open P2 issues: 90
- Note: initial PageSpeed sweep (49/50 URLs failing, several P1s with LCP 8-12s on pages fixed in commit eaae14f) was discarded as a bad lab run — breakdown-insight subtotals summed to ~10-15% of reported LCP on spot-checked pages (e.g. /contact: 1496ms sum vs 12095ms reported), consistent with the flakiness pattern noted 2026-08-17. Ran a full second sweep of all 50 URLs; spot-checked P1 candidates against breakdown-insight this time (ratio ~55-60%, i.e. moderate/typical lab overhead, not the 8-10x mismatch seen in the discarded run) and used the second sweep as the basis for this run's findings.

## 2026-09-09 21:34 UTC
- URLs checked: 52
- Health findings: 12 total (1 new, 3 resolved)
- SEO findings: 6 total (5 new, 0 resolved)
- Performance findings: 56 total (15 new, 38 resolved)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 12
- Open P2 issues: 61
- Data quality note: PageSpeed Insights lab measurements were severely flaky this run — 4 full 52-URL sweeps and 8+ `lcp-breakdown-insight` spot-checks were needed. See `performance-report.md` header for full detail. 6 P1 Performance findings (P-432, P-446, P-447, P-456, P-462, P-464, P-466) and 3 P2s tied to the same 7 affected URLs are flagged "⚠ PSI lab flakiness — inconclusive" in `findings.md` and should be manually re-verified via the PageSpeed Insights UI rather than treated as confirmed regressions.

## 2026-09-11 07:50 UTC
- URLs checked: 52
- Health findings: 9 total (0 new, 3 resolved)
- SEO findings: 1 total (0 new, 5 resolved)
- Performance findings: 75 total (4 new, 10 resolved)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 11
- Open P2 issues: 74
- Data quality note: PageSpeed Insights lab data was unstable again this run. Sweep 1 (50/52 URLs failing) matched the known infra-congestion signature; sweeps 1-2 disagreed on 25/52 URLs (bimodal ~2000ms vs ~9000ms LCP for the same page). Ran a 3rd full sweep and used the lowest-LCP reading per URL across all 3 sweeps as this run's dataset. 9 URLs (`/blog`, `/contact`, `/terms-and-conditions`, `/services/residential-roofing`, and 5 blog posts) showed consistently high LCP (8000-19000ms) in all 3 independent sweeps with no low reading in any — these are treated as confirmed real regressions (not flakiness) and are the 11 open P1s below. See `performance-report.md` header for full detail.
- Health module improvement: `gutter-installation` and `roof-rejuvenation` service pages now have `servicesImage` (H-018/H-020 resolved); `what-to-expect-roof-rejuvenation-frederick-md` blog post now has `featuredImage` (H-051 resolved). 7 service pages and 2 blog posts still missing images (unchanged set otherwise).
- SEO module improvement: all previously-open SEO findings resolved — `/blog/replacing-gutters-with-new-roof-frederick-md` and `/service-areas/hagerstown-md` now have meta descriptions and og:description; the noindex tag on `/blog/how-much-do-new-gutters-cost-maryland` is gone. One SEO finding remains open: `/blog/replacing-gutters-with-new-roof-frederick-md` still missing og:image (S-085).

## 2026-09-14 09:00 UTC
- URLs checked: 52
- Health findings: 9 total (0 new, 0 resolved)
- SEO findings: 2 total (1 new, 0 resolved)
- Performance findings: 77 total (3 new, 14 resolved)
- GSC findings: 0 total (0 new, 0 resolved)
- Open P1 issues: 7
- Open P2 issues: 81
- Note: PSI lab data again showed the recurring bimodal-LCP infra-congestion signature (sweep 1: 51/52 URLs failing). Ran the full 3-sweep protocol; 6 URLs confirmed consistently high LCP across all 3 sweeps with no low reading (privacy-policy, terms-and-conditions, services/siding, blog/what-to-expect-roof-rejuvenation-frederick-md, blog/when-to-get-roof-rejuvenation-frederick-md, blog/best-roofing-contractors-in-frederick-md) — see performance-report.md. `/contact`, flagged in prior runs for severe 11-19s LCP, did NOT confirm this run (lowest-of-3 was 3151ms, only 1/3 sweeps hit the congested band) — downgraded P1→P2; worth a manual spot-check given its history rather than treating as fully resolved.

## 2026-11-22 21:34 UTC
- URLs checked: 54
- Health findings: 6 total (1 new, 4 resolved)
- SEO findings: 1 total (0 new, 1 resolved)
- Performance findings: 54 total (2 new, 29 resolved, 4 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 1
- Open P2 issues: 60
- Sitemap grew 52 → 54 URLs (new: /services/windows, /blog/gutter-repair-vs-replacement). Last run was 2026-09-14, 69 days earlier.
- Health: 3 services (metal-roofing, residential-roofing, roof-replacement) and siding now have servicesImage (H-047, H-019, H-022, H-052 resolved). New gap: /services/windows missing servicesImage (H-053). Still missing: skylight-installation, solar-contractor, storm-damage-restoration servicesImage; how-long-do-gutters-last and replacing-gutters-with-new-roof featuredImage.
- SEO: S-086 (/projects LocalBusiness telephone) resolved. S-085 (og:image on replacing-gutters post) still open. No noindex tags.
- Performance data quality: sweep 1 had 53/54 URLs failing with bimodal LCP; sweeps 2+3 ran concurrently and returned identical (PSI-cached) values, so only two independent readings per URL. Working dataset = lowest-LCP reading. Only /blog/roof-rejuvenation-vs-replacement-frederick-md is confirmed >4000ms in every reading (P-435, open since 2026-08-28). 4 stable Performance findings were reopened per Step A.2 (P-335, P-336, P-383, P-396) and carry their original First Seen, so they display as STALE even though they were absent for a while.
- Note: the P1 count dropped 7 → 1 largely because previously-flagged pages read clean in at least one sweep this time; treat as improvement-or-noise, not verified fixes.

## 2026-11-22 22:30 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 53 total (0 new, 8 resolved, 7 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 1
- Open P2 issues: 59
- Second run on the same UTC date (previous run 21:34 UTC). Sitemap unchanged at 54 URLs; all 200, 0 hops; Health/SEO/GSC identical to the previous run.
- Performance: two *sequential* PSI sweeps, 54/54 responses each, 0 identical readings between sweeps (sweep 1: 16 URLs LCP>4000ms; sweep 2: 4). No URL was >4000ms in both. Working dataset = lowest-LCP reading per URL. P-435 (`/blog/roof-rejuvenation-vs-replacement-frederick-md`, last run's only P1) now reads 2101/2326ms LCP, so it is closed — treat as noise-or-improvement, not a verified fix.
- Only open P1 now: P-325 `/book-appointment` CLS above threshold — severity moved P2 → P1 in place (working reading 0.421; other sweep 0.214, so volatile). Open 167 days, stale.
- Tooling: run via `.logs/ta-scripts/{audit,psi,merge}.py` (gitignored). The first merge attempt keyed Health/SEO rows by absolute URL instead of path and minted junk IDs H-054..H-059 / S-087; caught and removed in the same run, original IDs (H-023/024/025/048/050/053, S-085) restored with First Seen intact.

## 2026-11-24 00:40 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 50 total (0 new, 10 resolved, 7 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 1
- Open P2 issues: 56
- Sitemap unchanged at 54 URLs; all 200, 0 hops. Health/SEO/GSC identical to the 2026-11-22 runs.
- Performance: 2 full sequential PSI sweeps (54/54 each, 0 errors, 0 identical readings) + a targeted 3rd reading of the 6 URLs that were >4000ms LCP in both sweeps. Sweep 1 was very noisy (31 URLs >4000ms; sweep 2: 11). The 3rd reading cleared 5 of 6. Only `/blog/how-much-do-new-gutters-cost-maryland` (P-402, reopened; First Seen 2026-08-09) read >4000ms in all three (5371/8845/8827ms) — the sole open P1, stale 107 days.
- P-325 `/book-appointment` CLS moved P1 → P2 in place (0.214 in both sweeps; the 0.421 reading from 11-22 did not repeat). Still open since 2026-06-08.
- Data hygiene: findings.md already contained 13 duplicated IDs before this run (P-330, P-332, P-339, P-369, P-371, P-373, P-384, P-386, P-399, P-406, P-410, P-417, P-419 — an open row plus a closed copy, or two closed copies; present in the committed file, from the September runs' reopen path). Not touched this run; row-level counts above are exact.

## 2026-12-06 21:52 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 42 total (0 new, 17 resolved, 9 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 0
- Open P2 issues: 49
- Sitemap unchanged at 54 URLs; all 200, 0 hops. Health/SEO/GSC identical to the 2026-11-24 run.
- Performance: 2 full sequential PSI sweeps (54/54 each, 0 errors). Sweep 1 was noisy (31 URLs >4000ms LCP); sweep 2 had only 1 (`/service-areas/chambersburg-pa`, 8967ms vs 1876ms in sweep 1). No URL was >4000ms in both sweeps, so the targeted 3rd reading list was empty and was skipped.
- P-402 `/blog/how-much-do-new-gutters-cost-maryland` LCP (the sole P1, open since 2026-08-09) closed: readings were 8956ms and 2401ms, so the lowest reading is under threshold. It could reappear; the page was bimodal.
- Open findings are all P2; none are P1 so there are no stale P1s.

## 2026-12-06 22:35 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 35 total (0 new, 20 resolved, 13 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 0
- Open P2 issues: 42
- Scheduled cron run (06:00 +08) that started 8 minutes after the manual 21:52 UTC run on the same UTC date. Sitemap and `audit.json` were byte-identical to that run (54 URLs, all 200, 0 hops); Health/SEO/GSC unchanged.
- Performance: 2 full sequential PSI sweeps (54/54, 0 errors; ~20 min each, faster than prior runs) + targeted extra readings. Sweep 1 had 11 URLs >4000ms LCP, sweep 2 had 7; only `/contact` was >4000ms in both (8413/15218ms), and its targeted 3rd reading was 2476ms (score 79), so it is not confirmed. No P1 LCP.
- `/book-appointment` CLS: lowest-LCP rule would have taken a 0.394 reading (P1), but CLS was 0.214 in the other 4 of 5 readings across the 12-06 and 12-07 runs (targeted 3rd reading 0.214), so P-325 was kept at P2 by manual override. Documented in performance-report.md.
- Churn vs the 21:52 run (20 closed, 13 reopened, 0 new IDs) is PSI flapping on borderline scores (84-90), not a real change; reopened rows keep their original First Seen so all 42 open findings show as STALE.

## 2026-12-13 22:30 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 8 total (0 new, 30 resolved, 3 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 0
- Open P2 issues: 15
- Scheduled cron run (06:00 +08 on 12-14). Sitemap 54 URLs unchanged, all 200, 0 hops. Health/SEO/GSC identical to 12-06: same 6 Sanity image gaps (4 services, 2 blog), same S-085 og:image gap, GTM and verification tag present, canonical domain enforced. Dead-link check: only `/services/commercial-flat-low-slope-roofing-restoration` (linked from 4 service-area pages) is outside the inventory; it 308s to the canonical slug and ends 200, so not a finding.
- Performance: 2 full sequential PSI sweeps (54/54, 0 errors; ~20 min each). Sweep 1 had 6 URLs >4000ms LCP, sweep 2 had 1 (`/services/chimney-maintenance`); none were >4000ms in both, so no LCP third reading. No P1 LCP.
- `/book-appointment` CLS: 0.402 in both sweeps, 0.214 in a targeted re-read (a 4th re-read was identical, likely cached). The lowest-LCP rule would have set P-325 to P1; held at P2 by manual override because CLS is not >0.25 in every independent reading. Judgement call, documented in performance-report.md; if 0.402 recurs next run, promote to P1.
- Open count fell 42 → 15 (30 closed, 3 reopened, 0 new IDs). This is mostly PSI lab variance: the best-of-readings dataset was unusually clean this run (only 7 of 54 URLs have any failing metric). It is not evidence of a code fix; expect borderline scores (85-90) to flap back. The 3 reopened (P-343 `/careers`, P-338 `/about`, P-355 `/services/chimney-maintenance`) keep their original First Seen, so they show as STALE.

## 2026-12-16 12:21 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 20 total (0 new, 0 resolved, 12 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 1
- Open P2 issues: 26
- On-demand run. All 54 URLs 200, 0 hops. Health/SEO/GSC identical to 12-13.
- Performance: 2 sequential PSI sweeps (54/54, 0 errors). 5 URLs >4000ms LCP in sweep 1, none in sweep 2, so no LCP P1.
- P-325 `/book-appointment` CLS raised P2 → P1: 0.400 / 0.410. Shifting element is the section below the GHL calendar.
- The 12 reopened rows are score/CLS flapping (12-13 was an unusually clean reading), not a site change.

## 2026-12-17 08:54 UTC
- URLs checked: 54
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 21 total (0 new, 9 resolved, 10 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 0
- Open P2 issues: 28
- On-demand re-run after PR #233 (squash-merged as 5af2496, Vercel deploy success) to verify the `/book-appointment` fix. All 54 URLs 200, 0 hops. Health/SEO/GSC identical to 12-16.
- P-325 `/book-appointment` CLS above threshold: CLOSED. CLS 0.016 in sweep 1 (was 0.400/0.410 on 12-16, 0.402 in a Playwright repro). The separate P-326 performance-score finding stays open (score 83, P2).
- Performance: 2 sequential PSI sweeps (54/54, 0 errors). The 9 resolved / 10 reopened rows are score flapping around the 90 line, not site changes, apart from P-325.
- merge.py was run twice by mistake; the second run reported all-zero new/resolved because it diffs against the already-merged findings.md. The counts above were recomputed from `.logs/ta-data-2026-12-17/findings.before.md`.

## 2026-12-18 22:24 UTC
- URLs checked: 55
- Health findings: 6 total (0 new, 0 resolved)
- SEO findings: 1 total (0 new, 0 resolved)
- Performance findings: 26 total (0 new, 10 resolved, 15 reopened)
- GSC findings: 0 total (0 new, 0 resolved) — fully clean
- Open P1 issues: 0
- Open P2 issues: 33
- On-demand run. Sitemap grew 54 → 55 (`/blog/page/2`, pagination). All 55 URLs 200, 0 hops. Health/SEO/GSC otherwise identical to 12-17.
- Checker false positive fixed: the 4 `/service-areas/*` pages have `Service` `@id` reference stubs in an `OfferCatalog` (PR #237); `audit.py` now resolves them against the full `Service` nodes on `/services/{slug}`. 52 stubs, 14 full defs, 0 unresolved. No finding raised.
- Performance: 2 sequential PSI sweeps (55/55, 0 errors). Three URLs >4000ms LCP in sweep 1 only (`/services/gutter-installation`, `/services/chimney-maintenance`, `/blog/gutter-repair-vs-replacement`; all 1876ms in sweep 2), so no third reading and no P1.
- The 10 resolved / 15 reopened rows are score flapping around the 90 line (scores 75-89), not site changes. P-430 `/` CLS closed. `/book-appointment` CLS 0.016 / 0.153; P-325 stays closed.
