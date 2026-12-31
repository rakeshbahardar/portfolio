"""Simple site checks for CI: the page parses, has a title, and every local file it references exists."""
import re, sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "site"
html = (ROOT / "index.html").read_text(encoding="utf-8")
errors = []

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs = []; self.title = False; self.ids = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title": self.title = True
        if a.get("id"): self.ids.append(a["id"])
        for k in ("src", "href"):
            v = a.get(k)
            if v and not re.match(r"^(https?:|mailto:|tel:|#|data:|/_blob/)", v) and "${" not in v:
                self.refs.append(v)

p = P(); p.feed(html)
if not p.title: errors.append("missing <title>")
dupes = {i for i in p.ids if p.ids.count(i) > 1}
if dupes: errors.append(f"duplicate ids: {sorted(dupes)}")
# files referenced from attributes and from script string literals
refs = set(p.refs) | set(re.findall(r"['\"`](img/[\w.-]+\.(?:jpe?g|png|webp)|js/[\w.-]+\.js)['\"`]", html))
# names built with the I('name') helper in the page script
refs |= {f"img/{n}.jpg" for n in re.findall(r"['\"]((?:exp|apt|lux|tharu|lwang|cafe|school|res|pati|misc|th|mus)-[\w-]+)['\"]", html)}
def exists(r):
    r = r.split("#")[0].split("?")[0]
    if not r: return True
    f = ROOT / r
    return (f / "index.html").is_file() if r.endswith("/") else f.is_file()
missing = sorted(r for r in refs if not exists(r))
if missing: errors.append("missing files: " + ", ".join(missing))
big = [f"{f.relative_to(ROOT)} ({f.stat().st_size//1024} KB)" for f in ROOT.rglob("*") if f.is_file() and f.stat().st_size > 5_000_000]
if big: errors.append("files over 5 MB: " + ", ".join(big))

print(f"checked {len(refs)} referenced files")
if errors:
    print("\n".join("ERROR: " + e for e in errors)); sys.exit(1)
print("all checks passed")
