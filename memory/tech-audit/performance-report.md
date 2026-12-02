# Performance Report — 2026-11-24 00:40 UTC

**Method:** 2 full sequential PageSpeed Insights sweeps (mobile) of all 54 URLs (0 identical readings between them), plus a targeted 3rd reading of the 6 URLs that read LCP > 4000ms in both sweeps. Sweep 1 was very noisy (31 URLs > 4000ms vs 11 in sweep 2). The targeted 3rd reading cleared 5 of the 6 (`/service-areas`, `/service-areas/hagerstown-md`, `/service-areas/reston-va`, `/blog/what-to-expect-roof-rejuvenation-frederick-md`, `/blog/how-summer-heat-slowly-damages-asphalt-shingles-in-maryland` all read 1.9-2.3s); only the one below stayed high. All other URLs have 2 readings. Working dataset = the lowest-LCP reading per URL (all metrics taken from that reading), the same rule used in prior runs because PSI lab data on this site is bimodal. A URL is CONFIRMED only when every reading has LCP > 4000ms.

**Confirmed LCP > 4000ms in every reading:** `/blog/how-much-do-new-gutters-cost-maryland` (5371ms, 8845ms, 8827ms).

**INP:** Lighthouse lab runs do not return `interaction-to-next-paint`, so INP is skipped silently per spec.

46 of 54 measured URLs have at least one failing metric.

| URL | LCP | CLS | INP | Score | Severity | Suggested Fix |
|-----|-----|-----|-----|-------|----------|---------------|
| / | 2626ms | 0.000 | — | 79 | P2 | LCP: Check hero image size, lazy loading, and server response time · Score: Review Lighthouse opportunities tab for the largest wins |
| /about | 2401ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services | 2551ms | 0.000 | — | 83 | P2 | LCP: Check hero image size, lazy loading, and server response time · Score: Review Lighthouse opportunities tab for the largest wins |
| /blog | 2401ms | 0.000 | — | 80 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /contact | 1801ms | 0.057 | — | 64 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /book-appointment | 2026ms | 0.214 | — | 65 | P2 | CLS: Set explicit width/height on images and embeds; avoid inserting content above the fold · Score: Review Lighthouse opportunities tab for the largest wins |
| /faqs | 1801ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /projects | 2401ms | 0.000 | — | 65 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /testimonials | 2326ms | 0.000 | — | 80 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /roofs-for-heroes | 2476ms | 0.000 | — | 75 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /privacy-policy | 1876ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /terms-and-conditions | 905ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/chimney-maintenance | 2176ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/commercial-flat-and-low-slope-roofing-restoration | 2101ms | 0.000 | — | 89 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/gutter-installation | 2476ms | 0.000 | — | 80 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/metal-roofing | 2401ms | 0.000 | — | 81 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/residential-roofing | 2401ms | 0.000 | — | 79 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/roof-installation | 2476ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/roof-rejuvenation | 2026ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/roof-repair | 2101ms | 0.000 | — | 84 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/roof-replacement | 2026ms | 0.000 | — | 88 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/skylight-installation | 924ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/gutter-repair-vs-replacement | 2476ms | 0.000 | — | 83 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/what-to-expect-roof-rejuvenation-frederick-md | 1876ms | 0.000 | — | 84 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-much-do-new-gutters-cost-maryland | 5371ms | 0.000 | — | 68 | P1 | LCP: Check hero image size, lazy loading, and server response time · Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-long-do-gutters-last | 2101ms | 0.000 | — | 78 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/roof-rejuvenation-cost-frederick-md | 2176ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/7-signs-roof-needs-rejuvenation-not-replacement | 2101ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/roof-rejuvenation-vs-replacement-frederick-md | 2401ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/when-to-get-roof-rejuvenation-frederick-md | 2176ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/what-is-roof-rejuvenation | 2476ms | 0.000 | — | 84 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/roof-replacement-tax-credit-2026 | 2476ms | 0.000 | — | 88 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/summer-roof-inspection-checklist-frederick-md | 2401ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/why-attic-ventilation-matters-in-summer-frederick-md | 1876ms | 0.000 | — | 84 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/skylight-repair-vs-replacement-how-to-decide-save-money | 1876ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/roof-repair-frederick-md | 1876ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-summer-heat-slowly-damages-asphalt-shingles-in-maryland | 2101ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/preparing-your-roof-for-summer-storms-in-frederick-md | 2476ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/signs-of-summer-heat-damage-on-your-roof-in-frederick-md | 2477ms | 0.000 | — | 74 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-marylands-summer-heat-affects-roofs-in-frederick-md | 2476ms | 0.000 | — | 77 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them | 1876ms | 0.000 | — | 83 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/author/tyler-schisler | 928ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /service-areas/chambersburg-pa | 1876ms | 0.000 | — | 88 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /service-areas/frederick-md | 2101ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /service-areas/hagerstown-md | 2101ms | 0.000 | — | 86 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /service-areas/reston-va | 2251ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
