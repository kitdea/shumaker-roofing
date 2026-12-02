# SEO Agent Memory — Shumaker Roofing

Index only. Keep each line short and link to the file that holds the detail. The full narrative
this file used to carry is in `archive/MEMORY-narrative-through-2026-11-19.md`.

## Status lines (agents update these in place)

- Total keywords tracked: 58 — clusters: repair-frederick (published), gutter-install (5 published, 4 qa-failed/stale, 7 researched), skylight-repair (published), siding-frederick (5 qa-failed; page live since 2026-11-04 outside the pipeline), commercial-flat + commercial-flat-blog (16, researched 2026-11-17). Detail: [keywords.md](keywords.md)
- Last content published: 2026-08-05 — blog/skylight-repair-vs-replacement-how-to-decide-save-money (doc af0c8534-cd9b-4868-986d-0f362ca491f8). No pipeline publish since; siding went live 2026-11-04 outside the pipeline. Detail: [content-log.md](content-log.md)
- Last QA run: 2026-08-07 — services/siding, FAIL (43/45; blocked on check 12 manufacturer `[VERIFY]` and check 16 no siding photo). Detail: [qa-log.md](qa-log.md)
- Last content audit: 2026-11-12 — 21 blog / 13 services / 4 locations / 15 static. Detail: [audit-log.md](audit-log.md), [audit-findings-log.md](audit-findings-log.md)
- Last rank snapshot: 2026-11-16 (semrush) — 38 pages, 3 clusters, 10 wrong-URL findings; 16 of 38 live pages rank for nothing in the US top 100. Detail: [rankings.md](rankings.md)
- Last competitor run: 2026-11-17 — top open cluster hagerstown-roofing 20/25; 18/25 tier is an 8-way tie. Detail: [opportunity-clusters.md](opportunity-clusters.md), [competitors.md](competitors.md)

## Standing context

- **Search data source:** Google Search Console + GA4 through the `ga4-seo` MCP server (project `.mcp.json`; package `ga4-seo-mcp`). Supermetrics trial expired 2026-06-04 — do not use it. Semrush is the fallback and the source for competitors; it is national and under-reports local "Frederick MD" queries.
- **GSC property:** `sc-domain:shumakerroofing.com` · **GA4 property ID:** `428572245` (measurement ID `G-4NR3D3JVVL`). Access verified with live pulls 2026-11-17. Unchecked: whether the GCP OAuth consent screen is still in "Testing" (refresh token then expires every 7 days).
- **Verdicts before 2026-08-05 are unreliable** for `/qa` stored-field checks and `/content-updater` verification (they checked the draft, not the published document). Fixed since; the 2026-07-16 publish verification is retracted.
- **Pipeline gap:** keyword → writer → QA → publish has not completed since 2026-08-05; see [action-plan-log.md](action-plan-log.md) for what is stalled.
- **Rank gap root causes (2026-08-31):** E-E-A-T/content depth vs frederickroofrepair.com, thin backlink profile (DA 24), CWV in the amber zone. Detail: [ranking-gap-audit-2026-08-31.md](ranking-gap-audit-2026-08-31.md), [backlinks.md](backlinks.md)

## Files

- [keywords.md](keywords.md) — keyword tracker
- [content-log.md](content-log.md) — published/updated content
- [qa-log.md](qa-log.md) — QA pass/fail decisions
- [rankings.md](rankings.md) — rank snapshots (`/rank-tracker`)
- [competitors.md](competitors.md) — competitor keyword snapshots (active rows only; older rows in `archive/`)
- [backlinks.md](backlinks.md) — backlink/citation tracker
- [audit-log.md](audit-log.md) — content audit history
- [audit-findings-log.md](audit-findings-log.md) — latest status per finding ID (superseded rows in `archive/`)
- [publish-verification-log.md](publish-verification-log.md) — post-publish live checks
- [opportunity-clusters.md](opportunity-clusters.md) — scored opportunity clusters
- [action-plan-log.md](action-plan-log.md) — what `/seo-project-manager` named and dispatched
- `archive/` — superseded rows and old narrative; not read by the agents
