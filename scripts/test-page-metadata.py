"""Run after npm run build and npm run start. Set PORT for a custom local port."""
import os
from html.parser import HTMLParser
from urllib.request import urlopen


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = {}
        self.title = ""
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "link" and attrs.get("rel") == "canonical":
            self.values.setdefault("canonical", []).append(attrs.get("href"))
        if tag == "link" and "hreflang" in attrs:
            self.values[attrs["hreflang"]] = attrs.get("href")
        if tag == "meta":
            key = attrs.get("property") or attrs.get("name")
            self.values[key] = attrs.get("content")

    def handle_data(self, text):
        if self.in_title:
            self.title += text

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False


# The professional resource pages render on demand to check application deadlines.
origin = "http://127.0.0.1:%d" % int(os.getenv("PORT", "3000"))
base = "https://aisafety-cn.com"
titles = set()
for path in ("", "/about", "/resources", "/resources/public", "/course"):
    for prefix in ("", "/en"):
        route = prefix + path
        url = origin + (route or "/")
        page = Head()
        with urlopen(url, timeout=15) as response:
            assert response.geturl() == url, url
            page.feed(response.read().decode("utf-8"))
        tags = page.values
        assert tags["canonical"] == [base + route], url
        assert tags["zh-CN"] == base + path and tags["en"] == base + "/en" + path, url
        assert tags["og:url"] == base + route, url
        assert page.title and page.title not in titles, url
        titles.add(page.title)
        assert tags["og:title"] == tags["twitter:title"] == page.title, url
        assert tags["og:description"] == tags["twitter:description"] == tags["description"], url
        print("OK", route or "/")
