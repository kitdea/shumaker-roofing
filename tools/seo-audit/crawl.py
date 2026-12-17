#!/usr/bin/env python3
"""
Reusable on-page/crawl SEO crawler.

Fetches a site's sitemap.xml (or a directly-given sitemap URL), seeds a BFS
crawl with every sitemap URL plus the homepage, follows every internal
<a href> discovered on each fetched page, and records per-page SEO signals
(status code, title, meta description, H1s, canonical, robots meta, word
count, image alt coverage, internal/external link counts, redirect chain).

Not hardcoded to any one site: pass --base-url (and optionally a different
--sitemap-url) for any project. Designed to be composed with analyze.py and
report.py, or driven end-to-end via run_audit.py.

Usage:
    python3 crawl.py --base-url https://example.com --out crawl_raw.json
    python3 crawl.py --sitemap-url https://example.com/sitemap_index.xml --out crawl_raw.json

Output: a single JSON file with crawl metadata, the sitemap URL set, and a
dict of per-URL records (see extract_page_data for the per-page schema).
"""
import argparse
import json
import sys
import time
from collections import deque
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

DEFAULT_TIMEOUT = 20
ASSET_EXTENSIONS = (
    ".jpg", ".jpeg", ".png", ".svg", ".gif", ".webp", ".ico",
    ".pdf", ".xml", ".css", ".js", ".json", ".txt", ".mp4", ".zip",
)


def normalize(url):
    """Strip fragment, drop trailing slash (except root), keep query string."""
    url = url.split("#")[0]
    p = urlparse(url)
    path = p.path
    if path != "/" and path.endswith("/"):
        path = path[:-1]
    if not path:
        path = "/"
    return f"{p.scheme}://{p.netloc}{path}" + (f"?{p.query}" if p.query else "")


def make_is_internal(domain):
    def is_internal(url):
        try:
            p = urlparse(url)
            return p.netloc == "" or p.netloc == domain or p.netloc.endswith("." + domain)
        except Exception:
            return False
    return is_internal


def fetch(session, url, timeout):
    """GET url, following redirects; return dict with the redirect chain."""
    try:
        resp = session.get(url, timeout=timeout, allow_redirects=True)
        chain = [{"url": h.url, "status": h.status_code} for h in resp.history]
        content_type = resp.headers.get("Content-Type", "")
        return {
            "requested_url": url,
            "final_url": resp.url,
            "status": resp.status_code,
            "redirect_chain": chain,
            "redirect_hops": len(resp.history),
            "content_type": content_type,
            "ok": True,
            "text": resp.text if "text/html" in content_type else None,
            "error": None,
        }
    except requests.exceptions.RequestException as e:
        return {
            "requested_url": url, "final_url": None, "status": None,
            "redirect_chain": [], "redirect_hops": 0, "content_type": None,
            "ok": False, "text": None, "error": str(e),
        }


def extract_page_data(html, final_url, is_internal):
    soup = BeautifulSoup(html, "lxml")

    title_tag = soup.find("title")
    title = title_tag.get_text(strip=True) if title_tag else None

    import re
    meta_desc_tag = soup.find("meta", attrs={"name": re.compile("^description$", re.I)})
    meta_desc = meta_desc_tag.get("content", "").strip() if meta_desc_tag else None

    h1_tags = soup.find_all("h1")
    h1_texts = [h.get_text(strip=True) for h in h1_tags]

    canonical_tag = soup.find("link", attrs={"rel": re.compile("canonical", re.I)})
    canonical = canonical_tag.get("href") if canonical_tag else None

    robots_tag = soup.find("meta", attrs={"name": re.compile("^robots$", re.I)})
    robots_content = robots_tag.get("content", "").strip().lower() if robots_tag else ""
    noindex = "noindex" in robots_content
    nofollow = "nofollow" in robots_content

    body = soup.find("body")
    word_count = 0
    if body:
        for tag in body.find_all(["script", "style", "noscript"]):
            tag.decompose()
        text = body.get_text(separator=" ", strip=True)
        word_count = len(re.findall(r"[A-Za-z0-9''-]+", text))

    imgs = soup.find_all("img")
    total_imgs = len(imgs)
    imgs_with_alt = sum(1 for i in imgs if i.get("alt") and i.get("alt").strip())
    img_srcs = []
    for i in imgs:
        src = i.get("src") or i.get("data-src") or ""
        if src:
            img_srcs.append(urljoin(final_url, src))

    anchors = soup.find_all("a", href=True)
    internal_links, external_links = set(), set()
    for a in anchors:
        href = a["href"].strip()
        if not href or href.startswith(("javascript:", "mailto:", "tel:")):
            continue
        absolute = urljoin(final_url, href)
        if is_internal(absolute):
            internal_links.add(normalize(absolute))
        else:
            external_links.add(absolute)

    jsonld_count = len(soup.find_all("script", attrs={"type": "application/ld+json"}))

    return {
        "title": title,
        "title_len": len(title) if title else 0,
        "meta_description": meta_desc,
        "meta_description_len": len(meta_desc) if meta_desc else 0,
        "h1_texts": h1_texts,
        "h1_count": len(h1_texts),
        "canonical": canonical,
        "noindex": noindex,
        "nofollow": nofollow,
        "word_count": word_count,
        "total_images": total_imgs,
        "images_with_alt": imgs_with_alt,
        "alt_coverage_pct": round(100 * imgs_with_alt / total_imgs, 1) if total_imgs else None,
        "image_srcs": img_srcs,
        "internal_links": sorted(internal_links),
        "internal_link_count": len(internal_links),
        "external_link_count": len(external_links),
        "jsonld_count": jsonld_count,
    }


def fetch_sitemap_urls(session, sitemap_url, timeout, _seen_sitemaps=None):
    """Fetch a sitemap.xml (or sitemap index) and return a flat list of page URLs."""
    if _seen_sitemaps is None:
        _seen_sitemaps = set()
    if sitemap_url in _seen_sitemaps:
        return []
    _seen_sitemaps.add(sitemap_url)

    resp = session.get(sitemap_url, timeout=timeout)
    if resp.status_code != 200:
        print(f"  WARNING: sitemap fetch {sitemap_url} -> HTTP {resp.status_code}", file=sys.stderr)
        return []
    soup = BeautifulSoup(resp.text, "xml")

    # Sitemap index: <sitemap><loc>...</loc></sitemap> entries nest other sitemaps.
    sub_sitemaps = [s.get_text(strip=True) for s in soup.find_all("sitemap")]
    urls = []
    if sub_sitemaps:
        for sm in sub_sitemaps:
            urls.extend(fetch_sitemap_urls(session, sm, timeout, _seen_sitemaps))
        return urls

    for loc in soup.find_all("loc"):
        urls.append(normalize(loc.get_text(strip=True)))
    return urls


def crawl(base_url, sitemap_url=None, max_pages=300, timeout=DEFAULT_TIMEOUT,
          user_agent=None, polite_delay=0.25, verbose=True):
    base_url = base_url.rstrip("/")
    domain = urlparse(base_url).netloc

    headers = {"User-Agent": user_agent or f"Mozilla/5.0 (compatible; SEOAuditBot/1.0; +{base_url}/)"}
    session = requests.Session()
    session.headers.update(headers)

    is_internal = make_is_internal(domain)

    if not sitemap_url:
        sitemap_url = f"{base_url}/sitemap.xml"
    if verbose:
        print(f"Fetching sitemap(s) from {sitemap_url}")
    sitemap_urls = fetch_sitemap_urls(session, sitemap_url, timeout)
    sitemap_urls_set = set(sitemap_urls)
    if verbose:
        print(f"Sitemap: {len(sitemap_urls_set)} unique URLs found")

    to_visit = deque()
    seen = set()
    start = normalize(base_url + "/")
    to_visit.append(start)
    seen.add(start)
    for u in sitemap_urls:
        if u not in seen:
            to_visit.append(u)
            seen.add(u)

    pages = {}
    while to_visit and len(pages) < max_pages:
        url = to_visit.popleft()
        if verbose:
            print(f"Fetching [{len(pages) + 1}]: {url}")
        result = fetch(session, url, timeout)
        entry = {
            "url": url,
            "status": result["status"],
            "final_url": result["final_url"],
            "redirect_hops": result["redirect_hops"],
            "redirect_chain": result["redirect_chain"],
            "content_type": result["content_type"],
            "error": result["error"],
        }
        if result["ok"] and result["text"] and result["status"] == 200:
            page_data = extract_page_data(result["text"], result["final_url"], is_internal)
            entry.update(page_data)
            for link in page_data["internal_links"]:
                path = urlparse(link).path.lower()
                if any(path.endswith(ext) for ext in ASSET_EXTENSIONS):
                    continue
                if link not in seen:
                    seen.add(link)
                    to_visit.append(link)
        pages[url] = entry
        time.sleep(polite_delay)

    return {
        "crawled_at": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime()),
        "base_url": base_url,
        "sitemap_url": sitemap_url,
        "sitemap_urls": sorted(sitemap_urls_set),
        "max_pages": max_pages,
        "hit_max_pages_cap": len(pages) >= max_pages and len(to_visit) > 0,
        "pages": pages,
    }


def main():
    ap = argparse.ArgumentParser(description="Reusable on-page/crawl SEO crawler.")
    ap.add_argument("--base-url", help="Site root, e.g. https://example.com (required unless --sitemap-url given)")
    ap.add_argument("--sitemap-url", help="Direct sitemap.xml/sitemap index URL (defaults to <base-url>/sitemap.xml)")
    ap.add_argument("--out", default="crawl_raw.json", help="Output JSON path")
    ap.add_argument("--max-pages", type=int, default=300)
    ap.add_argument("--timeout", type=int, default=DEFAULT_TIMEOUT)
    ap.add_argument("--delay", type=float, default=0.25, help="Polite delay between requests (seconds)")
    ap.add_argument("--user-agent")
    args = ap.parse_args()

    base_url = args.base_url
    if not base_url:
        if not args.sitemap_url:
            ap.error("one of --base-url or --sitemap-url is required")
        p = urlparse(args.sitemap_url)
        base_url = f"{p.scheme}://{p.netloc}"

    data = crawl(
        base_url=base_url,
        sitemap_url=args.sitemap_url,
        max_pages=args.max_pages,
        timeout=args.timeout,
        user_agent=args.user_agent,
        polite_delay=args.delay,
    )
    with open(args.out, "w") as f:
        json.dump(data, f, indent=2)
    print(f"\nDone. Crawled {len(data['pages'])} pages. Saved to {args.out}")
    if data["hit_max_pages_cap"]:
        print(f"WARNING: hit --max-pages cap ({args.max_pages}) with URLs still queued — "
              f"increase --max-pages for full coverage.", file=sys.stderr)


if __name__ == "__main__":
    main()
