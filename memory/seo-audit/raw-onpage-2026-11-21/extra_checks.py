import json
data = json.load(open("crawl_raw.json"))
pages = data["pages"]
loc_pages = [
    "https://shumakerroofing.com/service-areas/chambersburg-pa",
    "https://shumakerroofing.com/service-areas/frederick-md",
    "https://shumakerroofing.com/service-areas/hagerstown-md",
    "https://shumakerroofing.com/service-areas/reston-va",
]
service_urls = [u for u in pages if "/services/" in u and u != "https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration"]
print("=== service page -> location page links ===")
for u in sorted(service_urls):
    links = set(pages[u].get("internal_links", []))
    hits = [lp for lp in loc_pages if lp in links]
    print(u, "->", len(hits), "/4", [lp.split('/')[-1] for lp in hits])

print()
print("=== location page -> service page links (count) ===")
service_count_total = len([u for u in service_urls])
for lp in loc_pages:
    links = set(pages[lp].get("internal_links", []))
    hits = [u for u in service_urls if u in links]
    print(lp, "->", len(hits), "/", service_count_total)

print()
print("=== roofs-for-heroes h1 vs title ===")
u = "https://shumakerroofing.com/roofs-for-heroes"
print(pages[u]["title"], "|", pages[u]["h1_texts"])

print()
print("=== faqs word count ===")
u = "https://shumakerroofing.com/faqs"
print(pages[u]["word_count"])

print()
print("=== redirect-source page duplicate title/desc artifact check ===")
a = "https://shumakerroofing.com/services/commercial-flat-and-low-slope-roofing-restoration"
b = "https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration"
print("A title:", pages[a]["title"], "| B title:", pages[b]["title"])
print("A desc:", pages[a]["meta_description"][:60], "| B desc:", pages[b]["meta_description"][:60])
print("B final_url:", pages[b]["final_url"], "B redirect_chain:", pages[b]["redirect_chain"])
