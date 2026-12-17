#!/usr/bin/env python3
"""
Reusable on-page/crawl SEO markdown report generator.

Reads crawl_raw.json + analysis.json (as produced by crawl.py / analyze.py)
and writes:
  - a flat url_inventory.csv (one row per crawled URL)
  - a markdown report with a URL-inventory summary table and every finding
    tagged Critical / Moderate / Minor / Opportunity, each with an explicit
    URL citation back to the raw data.

Usage:
    python3 report.py --crawl crawl_raw.json --analysis analysis.json \
        --out report.md --csv url_inventory.csv --site-name "Example Co" \
        --raw-dir raw-onpage-2026-12-07

Severity rules (tune per project if needed, defaults match prior Shumaker
Roofing on-page audits):
  Critical  : broken pages/links (non-2xx reachable from sitemap/crawl),
              missing title/meta/canonical on indexable pages, noindex on
              a sitemap-listed page.
  Moderate  : duplicate titles/descriptions, missing/multiple H1, orphan
              pages, sitemap/link-graph mismatches, redirect chains,
              broken images.
  Minor     : thin content, title/description length outliers.
  Opportunity: no-finding informational notes (none auto-generated here;
              left for a human/LLM pass to add site-specific commentary).
"""
import argparse
import csv
import json
from datetime import date


def build_findings(analysis):
    findings = {"Critical": [], "Moderate": [], "Minor": []}

    for np in analysis["non200_pages"]:
        findings["Critical"].append(
            f"**Broken page — `{np['url']}`** returns HTTP {np['status']}"
            + (f" (error: {np['error']})" if np.get("error") else "") + "."
        )
    for u in analysis["missing_title"]:
        findings["Critical"].append(f"**Missing `<title>` — `{u}`**.")
    for u in analysis["missing_meta_description"]:
        findings["Critical"].append(f"**Missing meta description — `{u}`**.")
    for u in analysis["missing_canonical"]:
        findings["Critical"].append(f"**Missing canonical tag — `{u}`**.")
    for u in analysis["noindex_pages"]:
        findings["Critical"].append(f"**`noindex` on a sitemap-listed page — `{u}`**.")

    for t, urls in analysis["duplicate_titles"].items():
        findings["Moderate"].append(
            f"**Duplicate title** \"{t}\" shared by {len(urls)} URLs: " + ", ".join(f"`{u}`" for u in urls) + "."
        )
    for d, urls in analysis["duplicate_meta_descriptions"].items():
        short = (d[:80] + "...") if len(d) > 80 else d
        findings["Moderate"].append(
            f"**Duplicate meta description** \"{short}\" shared by {len(urls)} URLs: "
            + ", ".join(f"`{u}`" for u in urls) + "."
        )
    for h in analysis["h1_issues"]:
        if h["h1_count"] == 0:
            findings["Moderate"].append(f"**Missing H1 — `{h['url']}`**.")
        else:
            findings["Moderate"].append(
                f"**Multiple H1s ({h['h1_count']}) — `{h['url']}`**: " + " | ".join(h["h1_texts"]) + "."
            )
    for u in analysis["orphan_pages_in_sitemap_not_linked"]:
        findings["Moderate"].append(f"**Orphan page** — `{u}` is in sitemap.xml but no crawled page links to it.")
    for u in analysis["linked_but_not_in_sitemap"]:
        findings["Moderate"].append(f"**Sitemap gap** — `{u}` is reachable via internal links but missing from sitemap.xml.")
    for r in analysis["redirects"]:
        hops_desc = " -> ".join([h["url"] for h in r["chain"]] + [r["final_url"]])
        findings["Moderate"].append(
            f"**Redirect ({r['hops']} hop{'s' if r['hops'] != 1 else ''}) — `{r['url']}`**: {hops_desc}."
        )
    for bi in analysis["broken_images"]:
        refs = ", ".join(f"`{u}`" for u in bi["referenced_on"]) or "(not matched back to a referencing page)"
        findings["Moderate"].append(
            f"**Broken image** `{bi['image_url']}` -> status {bi.get('status')}"
            + (f" ({bi['error']})" if bi.get("error") else "") + f". Referenced on: {refs}."
        )

    for t in analysis["thin_content_pages"]:
        findings["Minor"].append(
            f"**Thin content ({t['word_count']} words, threshold {analysis['thin_content_threshold']}) — `{t['url']}`**."
        )
    for ti in analysis["title_length_issues"]:
        findings["Minor"].append(f"**Title length outlier ({ti['len']} chars) — `{ti['url']}`**: \"{ti['title']}\".")
    for di in analysis["desc_length_issues"]:
        findings["Minor"].append(f"**Meta description length outlier ({di['len']} chars) — `{di['url']}`**.")

    return findings


def write_csv(crawl_data, out_path):
    pages = crawl_data["pages"]
    fields = [
        "url", "final_url", "status", "redirect_hops", "title", "title_len",
        "meta_description", "meta_description_len", "h1_count", "h1_texts",
        "canonical", "noindex", "nofollow", "word_count", "total_images",
        "images_with_alt", "alt_coverage_pct", "internal_link_count",
        "external_link_count", "jsonld_count", "error",
    ]
    with open(out_path, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        for url, p in sorted(pages.items()):
            row = dict(p)
            row["url"] = url
            if isinstance(row.get("h1_texts"), list):
                row["h1_texts"] = " | ".join(row["h1_texts"])
            w.writerow(row)


def render_markdown(site_name, base_url, crawl_data, analysis, raw_dir_name, findings):
    today = date.today().isoformat()
    lines = []
    lines.append(f"# On-Page SEO & Live Crawl Analysis — {site_name}")
    lines.append("")
    lines.append(f"**Date:** {today}")
    lines.append(f"**Target:** `{base_url}` (live)")
    lines.append(
        "**Method:** real HTTP crawl via `tools/seo-audit/` (requests + BeautifulSoup/lxml), "
        "seeded from the live sitemap plus the homepage, BFS over every internal `<a href>` "
        "discovered on each fetched page. Every unique image `src` found was independently "
        "status-checked (HEAD, falling back to GET on non-2xx)."
    )
    lines.append(
        f"**Raw output:** `{raw_dir_name}/` — `crawl_raw.json` (full per-page extracted data), "
        f"`analysis.json` (structured findings), `url_inventory.csv` (flat per-URL table)."
    )
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## 1. URL inventory summary")
    lines.append("")
    lines.append("| Metric | Value |")
    lines.append("|---|---|")
    lines.append(f"| URLs in sitemap | {analysis['sitemap_count']} |")
    lines.append(f"| URLs crawled (reachable) | {analysis['crawled_count']} |")
    lines.append(f"| HTTP status breakdown | {analysis['status_summary']} |")
    lines.append(f"| Non-200 / broken pages | {len(analysis['non200_pages'])} |")
    lines.append(f"| Redirect chains encountered | {len(analysis['redirects'])} |")
    lines.append(f"| Orphan pages (in sitemap, not linked) | {len(analysis['orphan_pages_in_sitemap_not_linked'])} |")
    lines.append(f"| Linked internally but missing from sitemap | {len(analysis['linked_but_not_in_sitemap'])} |")
    lines.append(f"| Pages with noindex | {len(analysis['noindex_pages'])} |")
    lines.append(f"| Missing `<title>` | {len(analysis['missing_title'])} |")
    lines.append(f"| Missing meta description | {len(analysis['missing_meta_description'])} |")
    lines.append(f"| Missing canonical tag | {len(analysis['missing_canonical'])} |")
    lines.append(f"| Title length outliers (<20 or >65 chars) | {len(analysis['title_length_issues'])} |")
    lines.append(f"| Meta description length outliers (<50 or >165 chars) | {len(analysis['desc_length_issues'])} |")
    lines.append(f"| Missing/multiple H1 | {len(analysis['h1_issues'])} |")
    lines.append(f"| Duplicate title groups | {len(analysis['duplicate_titles'])} |")
    lines.append(f"| Duplicate meta description groups | {len(analysis['duplicate_meta_descriptions'])} |")
    lines.append(f"| Thin-content pages (<{analysis['thin_content_threshold']} words) | {len(analysis['thin_content_pages'])} |")
    lines.append(f"| Unique images status-checked | {analysis['unique_images_checked']} |")
    lines.append(f"| Broken images | {len(analysis['broken_images'])} |")
    if analysis["crawled_count"]:
        avg_links = sum(v for v in analysis["internal_link_counts"].values() if v is not None) / max(1, len(analysis["internal_link_counts"]))
        lines.append(f"| Internal outbound links per page (avg) | {avg_links:.1f} |")
    lines.append("")
    lines.append(f"Full per-URL inventory is in `{raw_dir_name}/url_inventory.csv`, independently re-checkable against "
                  f"`{raw_dir_name}/crawl_raw.json` / `{raw_dir_name}/analysis.json`.")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## 2. Flagged issues")
    lines.append("")
    for sev in ("Critical", "Moderate", "Minor"):
        items = findings[sev]
        lines.append(f"**{sev}** ({len(items)})" if items else f"**{sev}:** none found.")
        for i, item in enumerate(items, 1):
            lines.append(f"{i}. {item}")
        lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Summary of findings by severity")
    lines.append("")
    lines.append(f"- Critical: {len(findings['Critical'])}")
    lines.append(f"- Moderate: {len(findings['Moderate'])}")
    lines.append(f"- Minor: {len(findings['Minor'])}")
    lines.append("")
    lines.append(
        "Every finding above cites a specific URL from the raw crawl; no finding in this report "
        "is an estimate — all numbers come from the fresh crawl run on the date above."
    )
    return "\n".join(lines) + "\n"


def main():
    ap = argparse.ArgumentParser(description="Reusable on-page/crawl SEO markdown report generator.")
    ap.add_argument("--crawl", default="crawl_raw.json")
    ap.add_argument("--analysis", default="analysis.json")
    ap.add_argument("--out", default="report.md")
    ap.add_argument("--csv", default="url_inventory.csv")
    ap.add_argument("--site-name", default=None, help="Human-readable site name for the report title")
    ap.add_argument("--raw-dir", default="raw", help="Name of the sibling raw/ dir referenced in the report text")
    args = ap.parse_args()

    with open(args.crawl) as f:
        crawl_data = json.load(f)
    with open(args.analysis) as f:
        analysis = json.load(f)

    base_url = crawl_data.get("base_url", analysis.get("base_url", ""))
    site_name = args.site_name or base_url.replace("https://", "").replace("http://", "")

    write_csv(crawl_data, args.csv)
    findings = build_findings(analysis)
    md = render_markdown(site_name, base_url, crawl_data, analysis, args.raw_dir, findings)
    with open(args.out, "w") as f:
        f.write(md)

    print(f"Wrote {args.out} and {args.csv}")
    print(f"Findings: Critical={len(findings['Critical'])} Moderate={len(findings['Moderate'])} Minor={len(findings['Minor'])}")


if __name__ == "__main__":
    main()
