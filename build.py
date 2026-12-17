#!/usr/bin/env python3
"""Assemble the site.

Each file in src/pages/ starts with a settings block:

    <!--
    title: Page title for the browser tab
    description: Meta description
    nav: about
    -->

followed by the page's <main> content. This script wraps it with the
shared head, header and footer from src/partials/ and writes the finished
page to the repository root (src/pages/about.html -> about.html).

Edit the files in src/, then run:  python3 build.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
NAV_KEYS = ["about", "veterans", "loans", "buyers", "calculators", "faq", "contact"]


def read(path):
    return (SRC / path).read_text(encoding="utf-8")


def build():
    head, header, footer = read("partials/head.html"), read("partials/header.html"), read("partials/footer.html")
    pages = sorted((SRC / "pages").glob("*.html"))
    for page in pages:
        text = page.read_text(encoding="utf-8")
        m = re.match(r"\s*<!--(.*?)-->\s*", text, re.S)
        if not m:
            raise SystemExit(f"{page.name}: missing settings block")
        meta = dict(
            (k.strip(), v.strip())
            for k, v in (line.split(":", 1) for line in m.group(1).strip().splitlines() if ":" in line)
        )
        body = text[m.end():]

        page_header = header
        for key in NAV_KEYS:
            active = ' class="active" aria-current="page"' if meta.get("nav") == key else ""
            page_header = page_header.replace("{{active:%s}}" % key, active)

        html = (
            head.replace("{{title}}", meta["title"]).replace("{{description}}", meta["description"])
            + page_header
            + '\n  <main id="top">\n\n'
            + body.rstrip()
            + "\n\n  </main>\n\n"
            + footer
        )
        (ROOT / page.name).write_text(html, encoding="utf-8")
        print(f"built {page.name}")


if __name__ == "__main__":
    build()
