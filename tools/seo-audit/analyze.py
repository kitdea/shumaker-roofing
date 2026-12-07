#!/usr/bin/env python3
"""
Reusable on-page/crawl SEO analyzer.

Reads the JSON produced by crawl.py and derives the standard on-page
findings set: status-code inventory, redirect chains, orphan pages
(in sitemap but unlinked / linked but not in sitemap), duplicate
titles/descriptions, missing/multiple H1s, thin content, missing
title/meta/canonical, noindex pages, title/description length outliers,
broken internal links, and broken images (every unique image src is
independently status-checked).

Usage:
    python3 analyze.py --in crawl_raw.json --out analysis.json \
        --thin-threshold 300

Dedup note: duplicate-title/description detection groups by each page's
FINAL (post-redirect) URL, not its requested URL — so a stale slug that
308-redirects to its canonical page is not double-counted as a "duplicate"
of itself. This matches the convention from prior Shumaker Roofing on-page
audits (see memory/seo-audit/on-page-crawl-2026-12-04.md, Finding 2).
"""
import argparse
import json
import time
from collections import Counter, defaultdict

import requests


def analyze(data, thin_threshold=300, check_images=True, image_timeout=15,
            image_delay=0.05, verbose=True):
    pages = data["pages"]
    sitemap_urls = set(data["sitemap_urls"])
    crawled_urls = set(pages.keys())

    # Canonical "final_url" dedupe map: requested_url -> final_url (post-redirect)
    final_url_of = {u: p.get("final_url") or u for u, p in pages.items()}

    status_summary = Counter()
    non200 = []
    redirects = []
    for url, p in pages.items():
        status_summary[p.get("status")] += 1
        if p.get("status") != 200:
            non200.append({"url": url, "status": p.get("status"), "error": p.get("error")})
        if p.get("redirect_hops", 0) > 0:
            redirects.append({
                "url": url, "final_url": p.get("final_url"),
                "hops": p["redirect_hops"], "chain": p["redirect_chain"],
            })

    # Orphans: sitemap URL that no other crawled page links to.
    all_internal_links_seen = set()
    linking_pages = defaultdict(set)
    for url, p in pages.items():
        for link in p.get("internal_links", []):
            all_internal_links_seen.add(link)
            linking_pages[link].add(url)

    orphans = sorted(u for u in sitemap_urls if not (linking_pages.get(u, set()) - {u}))
    linked_not_sitemap = sorted(
        link for link in all_internal_links_seen
        if link not in sitemap_urls and link in crawled_urls
    )

    # Duplicate titles/descriptions, deduped by final_url so a redirecting
    # alias of a canonical page isn't flagged as a duplicate of itself.
    title_map, desc_map = defaultdict(set), defaultdict(set)
    for url, p in pages.items():
        if p.get("status") != 200:
            continue
        fu = final_url_of[url]
        if p.get("title"):
            title_map[p["title"]].add(fu)
        if p.get("meta_description"):
            desc_map[p["meta_description"]].add(fu)
    dup_titles = {t: sorted(urls) for t, urls in title_map.items() if len(urls) > 1}
    dup_descs = {d: sorted(urls) for d, urls in desc_map.items() if len(urls) > 1}

    h1_issues = [
        {"url": url, "h1_count": p.get("h1_count", 0), "h1_texts": p.get("h1_texts")}
        for url, p in pages.items() if p.get("status") == 200 and p.get("h1_count", 0) != 1
    ]

    thin_pages = sorted(
        ({"url": url, "word_count": p.get("word_count", 0)}
         for url, p in pages.items() if p.get("status") == 200 and p.get("word_count", 0) < thin_threshold),
        key=lambda x: x["word_count"],
    )

    missing_title = [u for u, p in pages.items() if p.get("status") == 200 and not p.get("title")]
    missing_desc = [u for u, p in pages.items() if p.get("status") == 200 and not p.get("meta_description")]
    missing_canonical = [u for u, p in pages.items() if p.get("status") == 200 and not p.get("canonical")]
    noindex_pages = [u for u, p in pages.items() if p.get("status") == 200 and p.get("noindex")]

    title_len_issues = [
        {"url": url, "title": p.get("title"), "len": p.get("title_len", 0)}
        for url, p in pages.items()
        if p.get("status") == 200 and p.get("title_len") and not (20 <= p["title_len"] <= 65)
    ]
    desc_len_issues = [
        {"url": url, "len": p.get("meta_description_len", 0)}
        for url, p in pages.items()
        if p.get("status") == 200 and p.get("meta_description_len")
        and not (50 <= p["meta_description_len"] <= 165)
    ]

    alt_coverage_rows = [
        {"url": url, "total_images": p.get("total_images"), "images_with_alt": p.get("images_with_alt"),
         "alt_coverage_pct": p.get("alt_coverage_pct")}
        for url, p in pages.items() if p.get("status") == 200
    ]
    all_image_urls = sorted({
        img for url, p in pages.items() if p.get("status") == 200 for img in p.get("image_srcs", [])
    })

    broken_images = []
    if check_images and all_image_urls:
        if verbose:
            print(f"Checking {len(all_image_urls)} unique image URLs for status...")
        session = requests.Session()
        for i, img_url in enumerate(all_image_urls):
            try:
                r = session.head(img_url, timeout=image_timeout, allow_redirects=True)
                if r.status_code >= 400 or r.status_code == 405:
                    r = session.get(img_url, timeout=image_timeout, allow_redirects=True, stream=True)
                    r.close()
                if r.status_code >= 400:
                    broken_images.append({"image_url": img_url, "status": r.status_code})
            except requests.exceptions.RequestException as e:
                broken_images.append({"image_url": img_url, "status": None, "error": str(e)})
            if verbose and i % 25 == 0:
                print(f"  ...{i}/{len(all_image_urls)}")
            time.sleep(image_delay)

    broken_image_pages = []
    for bi in broken_images:
        referencing = sorted(
            u for u, p in pages.items()
            if p.get("status") == 200 and bi["image_url"] in p.get("image_srcs", [])
        )
        broken_image_pages.append({**bi, "referenced_on": referencing})

    link_counts = {u: p.get("internal_link_count") for u, p in pages.items() if p.get("status") == 200}
    uncrawled_internal_links = sorted(all_internal_links_seen - crawled_urls)

    return {
        "status_summary": dict(status_summary),
        "non200_pages": non200,
        "redirects": redirects,
        "orphan_pages_in_sitemap_not_linked": orphans,
        "linked_but_not_in_sitemap": linked_not_sitemap,
        "uncrawled_internal_links_discovered": uncrawled_internal_links,
        "duplicate_titles": dup_titles,
        "duplicate_meta_descriptions": dup_descs,
        "h1_issues": h1_issues,
        "thin_content_pages": thin_pages,
        "thin_content_threshold": thin_threshold,
        "missing_title": missing_title,
        "missing_meta_description": missing_desc,
        "missing_canonical": missing_canonical,
        "noindex_pages": noindex_pages,
        "title_length_issues": title_len_issues,
        "desc_length_issues": desc_len_issues,
        "alt_coverage_by_page": alt_coverage_rows,
        "broken_images": broken_image_pages,
        "unique_images_checked": len(all_image_urls),
        "internal_link_counts": link_counts,
        "sitemap_count": len(sitemap_urls),
        "crawled_count": len(crawled_urls),
        "base_url": data.get("base_url"),
        "crawled_at": data.get("crawled_at"),
    }


def main():
    ap = argparse.ArgumentParser(description="Reusable on-page/crawl SEO analyzer.")
    ap.add_argument("--in", dest="infile", default="crawl_raw.json")
    ap.add_argument("--out", default="analysis.json")
    ap.add_argument("--thin-threshold", type=int, default=300)
    ap.add_argument("--no-image-check", action="store_true", help="Skip live image status checks (faster, less evidence)")
    args = ap.parse_args()

    with open(args.infile) as f:
        data = json.load(f)

    report = analyze(data, thin_threshold=args.thin_threshold, check_images=not args.no_image_check)
    with open(args.out, "w") as f:
        json.dump(report, f, indent=2)

    print("\n=== SUMMARY ===")
    print("Status codes:", report["status_summary"])
    print("Non-200 pages:", len(report["non200_pages"]))
    print("Redirects:", len(report["redirects"]))
    print("Orphans (sitemap, not linked):", report["orphan_pages_in_sitemap_not_linked"])
    print("Linked but not in sitemap:", report["linked_but_not_in_sitemap"])
    print("Duplicate title groups:", len(report["duplicate_titles"]))
    print("Duplicate meta-description groups:", len(report["duplicate_meta_descriptions"]))
    print("H1 issues:", len(report["h1_issues"]))
    print("Thin content pages (<%d words):" % report["thin_content_threshold"], len(report["thin_content_pages"]))
    print("Missing title:", report["missing_title"])
    print("Missing meta description:", report["missing_meta_description"])
    print("Missing canonical:", report["missing_canonical"])
    print("Noindex pages:", report["noindex_pages"])
    print("Broken images:", len(report["broken_images"]), "/", report["unique_images_checked"], "unique images checked")


if __name__ == "__main__":
    main()
