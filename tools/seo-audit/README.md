# seo-audit — reusable on-page/crawl SEO audit tool

Standalone crawler + analyzer + report generator for technical/on-page SEO
audits. Not hardcoded to any one site: pass any site's base URL or sitemap
URL. Built for Shumaker Roofing's recurring on-page audits (see
`memory/seo-audit/`) but designed to be re-run against any project's site
without code changes.

## What it checks

Per-page: HTTP status code, title tag, meta description, H1 text + count,
canonical tag, robots noindex/nofollow, word count, image alt-text coverage,
internal/external link counts, redirect chain.

Site-wide findings (each tagged Critical/Moderate/Minor in the generated
report, every one with a specific URL citation):
- broken pages (non-2xx), broken images (every unique image `src` is
  independently status-checked)
- redirect chains
- duplicate titles / duplicate meta descriptions (deduped by final,
  post-redirect URL — a stale redirecting slug is not a false "duplicate"
  of its own canonical target)
- missing/multiple H1s
- missing title / meta description / canonical tag
- noindex pages
- title/description length outliers
- orphan pages (in sitemap, never internally linked) and sitemap gaps
  (linked internally, missing from sitemap)
- thin content (configurable word-count threshold, default 300)

## Requirements

`requests`, `beautifulsoup4`, `lxml`. Install into a venv, e.g.:

```bash
python3 -m venv .venv
.venv/bin/pip install requests beautifulsoup4 lxml
```

## Usage

One-shot, full pipeline (recommended for a new audit run):

```bash
.venv/bin/python3 tools/seo-audit/run_audit.py \
    --base-url https://example.com \
    --output-root memory/seo-audit \
    --site-name "Example Co" \
    --max-pages 300
```

This writes:
- `memory/seo-audit/raw-onpage-<date>/crawl_raw.json` — full per-page raw crawl data
- `memory/seo-audit/raw-onpage-<date>/analysis.json` — structured findings
- `memory/seo-audit/raw-onpage-<date>/url_inventory.csv` — flat per-URL table
- `memory/seo-audit/on-page-crawl-<date>.md` — the markdown report

Or point it at a sitemap directly (works for sitemap index files too, e.g.
Next.js/Sanity multi-sitemap setups) without `--base-url`:

```bash
.venv/bin/python3 tools/seo-audit/run_audit.py \
    --sitemap-url https://example.com/sitemap_index.xml \
    --output-root /path/to/other-project/memory/seo-audit
```

For a different project, point `--output-root` at that project's own
`memory/seo-audit/`-style durable folder — don't write another project's
audit output into this repo.

### Re-running analysis only (no re-crawl)

The three stages are independently runnable, e.g. to re-tune the thin-content
threshold against an existing crawl without re-fetching the live site:

```bash
.venv/bin/python3 tools/seo-audit/analyze.py --in crawl_raw.json --out analysis.json --thin-threshold 400
.venv/bin/python3 tools/seo-audit/report.py --crawl crawl_raw.json --analysis analysis.json --out report.md
```

## Known limitations (first version)

- No JavaScript rendering — this is a plain HTTP/HTML crawl. A site that
  injects title/meta/H1/links client-side (no SSR) will under-report.
  Shumaker Roofing is Next.js SSR, so this isn't an issue there; flag it
  explicitly if reusing this tool against a client-rendered SPA.
- `--max-pages` is a hard cap (default 300); the tool prints a warning to
  stderr if the cap was hit with URLs still queued, so a capped run is
  never silently incomplete.
- Severity tagging (Critical/Moderate/Minor) in `report.py` is a fixed
  rule set tuned for this project's prior audits. Adjust `build_findings()`
  if a different project needs different thresholds (e.g. thin-content word
  count, title/description length bounds).
