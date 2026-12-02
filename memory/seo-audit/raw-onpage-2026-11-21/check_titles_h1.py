import json
data = json.load(open("crawl_raw.json"))
pages = data["pages"]
redir_url = "https://shumakerroofing.com/services/commercial-flat-low-slope-roofing-restoration"
p = pages[redir_url]
print("redirect page:", redir_url)
print(" status:", p["status"], "redirect_hops:", p["redirect_hops"], "final_url:", p["final_url"])
print(" chain:", p["redirect_chain"])
print()
for url, p in pages.items():
    if "/services/" in url and url != redir_url:
        title = p.get("title")
        h1 = p.get("h1_texts")
        print(url)
        print("  TITLE:", title)
        print("  H1:", h1)
        print("  word_count:", p.get("word_count"), "internal_link_count:", p.get("internal_link_count"))
