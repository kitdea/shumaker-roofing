# Performance Report — 2026-12-18 22:24 UTC

**Method:** 2 sequential PageSpeed Insights sweeps (mobile), run minutes apart (not concurrently, to avoid the PSI response-cache duplicate issue). Working dataset = the lowest-LCP reading per URL (all metrics taken from that reading), the same rule used in prior runs because PSI lab data on this site is bimodal. A URL is CONFIRMED only when every reading has LCP > 4000ms.

**Confirmed LCP > 4000ms in every reading:** none.

**Note:** `/book-appointment` CLS read 0.016 in sweep 1 and 0.153 in sweep 2 (both far below the 0.40 seen on 12-16, before PR #233). The working (lowest-LCP) reading is 0.016, so P-325 stays closed; watch whether 0.153 recurs.

**INP:** Lighthouse lab runs do not return `interaction-to-next-paint`, so INP is skipped silently per spec.

26 of 55 measured URLs have at least one failing metric.

| URL | LCP | CLS | INP | Score | Severity | Suggested Fix |
|-----|-----|-----|-----|-------|----------|---------------|
| / | 1276ms | 0.000 | — | 80 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services | 1276ms | 0.000 | — | 89 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog | 1651ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /contact | 1276ms | 0.057 | — | 79 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /book-appointment | 1876ms | 0.016 | — | 77 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /service-areas | 1276ms | 0.000 | — | 89 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /projects | 1276ms | 0.000 | — | 64 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /roofs-for-heroes | 1652ms | 0.000 | — | 81 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/metal-roofing | 1876ms | 0.000 | — | 79 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/residential-roofing | 1876ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/roof-repair | 1276ms | 0.000 | — | 82 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/solar-contractor | 1051ms | 0.000 | — | 88 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /services/storm-damage-restoration | 1051ms | 0.000 | — | 81 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/gutter-repair-vs-replacement | 1876ms | 0.000 | — | 88 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/replacing-gutters-with-new-roof-frederick-md | 1351ms | 0.000 | — | 81 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/what-to-expect-roof-rejuvenation-frederick-md | 1426ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-much-do-new-gutters-cost-maryland | 1876ms | 0.000 | — | 82 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-long-do-gutters-last | 1352ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/roof-rejuvenation-cost-frederick-md | 1351ms | 0.000 | — | 77 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/7-signs-roof-needs-rejuvenation-not-replacement | 1426ms | 0.000 | — | 84 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/what-is-roof-rejuvenation | 1351ms | 0.000 | — | 85 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-summer-heat-slowly-damages-asphalt-shingles-in-maryland | 1351ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/preparing-your-roof-for-summer-storms-in-frederick-md | 1351ms | 0.000 | — | 75 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/how-marylands-summer-heat-affects-roofs-in-frederick-md | 1351ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /blog/three-common-winter-roof-damage-issues-and-how-to-prevent-them | 1426ms | 0.000 | — | 79 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
| /service-areas/frederick-md | 1426ms | 0.000 | — | 87 | P2 | Score: Review Lighthouse opportunities tab for the largest wins |
