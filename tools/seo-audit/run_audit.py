#!/usr/bin/env python3
"""
End-to-end runner for the reusable on-page/crawl SEO audit tool.

Runs crawl.py -> analyze.py -> report.py in sequence and lays the output
out as:

    <output-root>/raw-onpage-<date>/crawl_raw.json
    <output-root>/raw-onpage-<date>/analysis.json
    <output-root>/raw-onpage-<date>/url_inventory.csv
    <output-root>/on-page-crawl-<date>.md

Usage:
    python3 run_audit.py --base-url https://example.com \
        --output-root memory/seo-audit --site-name "Example Co"

    # Or point it straight at a sitemap (any site, no hardcoding):
    python3 run_audit.py --sitemap-url https://example.com/sitemap_index.xml \
        --output-root /tmp/some-other-project/memory/seo-audit

This is the only entrypoint most runs need; crawl.py/analyze.py/report.py
remain independently runnable for re-analysis against an existing
crawl_raw.json without re-crawling.
"""
import argparse
import subprocess
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

HERE = Path(__file__).resolve().parent


def run(cmd):
    print("+", " ".join(cmd))
    subprocess.run(cmd, check=True)


def main():
    ap = argparse.ArgumentParser(description="Run the full on-page/crawl SEO audit pipeline for one site.")
    ap.add_argument("--base-url", help="Site root, e.g. https://example.com")
    ap.add_argument("--sitemap-url", help="Direct sitemap URL (base URL is derived from it if --base-url omitted)")
    ap.add_argument("--output-root", required=True, help="Durable dir to write raw-onpage-<date>/ and on-page-crawl-<date>.md into")
    ap.add_argument("--site-name", default=None)
    ap.add_argument("--max-pages", type=int, default=300)
    ap.add_argument("--thin-threshold", type=int, default=300)
    ap.add_argument("--no-image-check", action="store_true")
    ap.add_argument("--date-stamp", default=None, help="Override the YYYY-MM-DD stamp used in output filenames")
    args = ap.parse_args()

    if not args.base_url and not args.sitemap_url:
        ap.error("one of --base-url or --sitemap-url is required")

    stamp = args.date_stamp or date.today().isoformat()
    output_root = Path(args.output_root)
    raw_dir = output_root / f"raw-onpage-{stamp}"
    raw_dir.mkdir(parents=True, exist_ok=True)

    crawl_json = raw_dir / "crawl_raw.json"
    analysis_json = raw_dir / "analysis.json"
    csv_path = raw_dir / "url_inventory.csv"
    report_md = output_root / f"on-page-crawl-{stamp}.md"

    crawl_cmd = [sys.executable, str(HERE / "crawl.py"), "--out", str(crawl_json),
                 "--max-pages", str(args.max_pages)]
    if args.base_url:
        crawl_cmd += ["--base-url", args.base_url]
    if args.sitemap_url:
        crawl_cmd += ["--sitemap-url", args.sitemap_url]
    run(crawl_cmd)

    analyze_cmd = [sys.executable, str(HERE / "analyze.py"), "--in", str(crawl_json),
                   "--out", str(analysis_json), "--thin-threshold", str(args.thin_threshold)]
    if args.no_image_check:
        analyze_cmd.append("--no-image-check")
    run(analyze_cmd)

    base_url = args.base_url or f"{urlparse(args.sitemap_url).scheme}://{urlparse(args.sitemap_url).netloc}"
    report_cmd = [sys.executable, str(HERE / "report.py"), "--crawl", str(crawl_json),
                  "--analysis", str(analysis_json), "--out", str(report_md), "--csv", str(csv_path),
                  "--raw-dir", raw_dir.name]
    if args.site_name:
        report_cmd += ["--site-name", args.site_name]
    run(report_cmd)

    print(f"\nDone. Report: {report_md}")
    print(f"Raw evidence: {raw_dir}/")


if __name__ == "__main__":
    main()
