"""Run python3 scripts/test-page-metadata.py after npm run build."""
import os
from html.parser import HTMLParser
from pathlib import Path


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


root = Path(os.getenv("NEXT_DIST_DIR", ".next")) / "server" / "app"
base = "https://aisafety-cn.com"
titles = set()
for path in ("", "/about", "/resources", "/resources/public", "/course"):
    for prefix in ("", "/en"):
        route = prefix + path
        file = root / ((route.lstrip("/") or "index") + ".html")
        page = Head()
        page.feed(file.read_text(encoding="utf-8"))
        tags = page.values
        assert tags["canonical"] == [base + route], file
        assert tags["zh-CN"] == base + path and tags["en"] == base + "/en" + path, file
        assert tags["og:url"] == base + route, file
        assert page.title and page.title not in titles, file
        titles.add(page.title)
        assert tags["og:title"] == tags["twitter:title"] == page.title, file
        assert tags["og:description"] == tags["twitter:description"] == tags["description"], file
        print("OK", route or "/")
