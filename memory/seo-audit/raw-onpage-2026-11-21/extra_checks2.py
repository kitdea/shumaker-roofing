import json
data = json.load(open("crawl_raw.json"))
pages = data["pages"]
target = "https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration"
linkers = [u for u, p in pages.items() if target in p.get("internal_links", [])]
print("Pages linking to the old/redirecting slug:", linkers)

# also double check sitemap-only coverage
sitemap = set(data["sitemap_urls"])
crawled = set(pages.keys())
print("sitemap count:", len(sitemap))
print("crawled count:", len(crawled))
print("crawled - sitemap (extra, found via links):", crawled - sitemap)
print("sitemap - crawled (missing):", sitemap - crawled)

# internal link count stats
counts = [p.get("internal_link_count",0) for p in pages.values() if p.get("status")==200]
print("internal link count min/max/avg:", min(counts), max(counts), round(sum(counts)/len(counts),1))

# total images / alt coverage sitewide
total_imgs = sum(p.get("total_images",0) for p in pages.values() if p.get("status")==200)
with_alt = sum(p.get("images_with_alt",0) for p in pages.values() if p.get("status")==200)
print("total images:", total_imgs, "with alt:", with_alt, "pct:", round(100*with_alt/total_imgs,1))
