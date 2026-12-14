#!/usr/bin/env python3
"""Build the 12-design site system.

Outputs
  index.html   -> the 12-design gallery site (default design, live switcher)
  designs/NN-<id>.html -> each design pre-selected, fully self-contained

Every page inlines its CSS + JS, so they work offline / in sandboxed previews.
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
SKINS = SRC / "skins"

ORDER = [
    "aurora", "noir", "brutalist", "cyberpunk", "swiss", "vaporwave",
    "bento", "luxury", "terminal", "playful", "glass", "emerald",
]
ALIAS = {"neo-brutalist": "brutalist", "glassmorphism": "glass"}
FILES = {ALIAS.get(p.stem.split("-", 1)[1], p.stem.split("-", 1)[1]): p for p in sorted(SKINS.glob("*.css"))}

FONTS = ("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800"
         "&family=Instrument+Serif:ital@0;1&family=Playfair+Display:ital,wght@0,500;0,700;1,500"
         "&family=IBM+Plex+Mono:wght@400;500;600&family=Hind+Siliguri:wght@400;500;600;700&display=swap")

base_css = (SRC / "base.css").read_text(encoding="utf-8")
body = (SRC / "body.html").read_text(encoding="utf-8")
base_js = (SRC / "base.js").read_text(encoding="utf-8")
content_json = (SRC / "content.json").read_text(encoding="utf-8").replace("</", "<\\/")

skins = {}
for d in ORDER:
    css = FILES[d].read_text(encoding="utf-8")
    skins[d] = css.replace("</", "<\\/")          # safe inside <script type=json>

payload = json.dumps({"skins": skins}, ensure_ascii=False)

TPL = """<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>__TITLE__</title>
  <meta name="description" content="Polash AI OS — the AI-powered personal workspace of Monjurul Islam Polash. Twelve complete designs in one site: AI tools hub, knowledge vault, playbook workspace, free AI directory, automation studio, YouTube ecosystem, services, world clock and contact.">
  <meta name="author" content="Monjurul Islam Polash">
  <meta name="theme-color" content="#07091a">
  <meta name="design" content="Aurora Glass">
  <link rel="manifest" href="__ROOT__manifest.webmanifest">
  <link rel="icon" type="image/png" sizes="192x192" href="__ROOT__icons/icon-192.png">
  <link rel="apple-touch-icon" href="__ROOT__icons/icon-192.png">
  <meta name="robots" content="__ROBOTS__">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="__FONTS__" rel="stylesheet">
  <meta property="og:site_name" content="Polash AI OS">
  <meta property="og:type" content="website">
  <meta property="og:title" content="__TITLE__">
  <meta property="og:description" content="500+ AI tools, 24 prompts, knowledge vault, free AI hub, automation pipelines, YouTube ecosystem and 12 complete designs — one calm workspace by Monjurul Islam Polash.">
  <meta property="og:image" content="https://mipolash-prog.github.io/polash-ai-os-v3/og-main.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Polash AI OS — Build. Learn. Earn. Grow.">
  <meta property="og:url" content="__OGURL__">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Polash AI OS — 12 designs">
  <meta name="twitter:description" content="500+ AI tools, 24 ready prompts, 12 complete designs.">
  <meta name="twitter:image" content="https://mipolash-prog.github.io/polash-ai-os-v3/og-main.png">
  <script type="application/json" id="paoContent">__CONTENT__</script>
  <style>
/* ============ foundation ============ */
__BASE_CSS__
  </style>
  <style id="skinStyle"></style>
</head>
<body>
__BODY__
  <div class="design-dock" id="designDock" role="group" aria-label="Choose a design"></div>
  <script type="application/json" id="skinData">__SKIN_DATA__</script>
  <script>
__BASE_JS__
  </script>
</body>
</html>
"""


# design library pages must stay out of search results (protects main site SEO)
ROBOTS_INDEX = "index,follow"
ROBOTS_NOINDEX = "noindex,follow"


OG_BASE = "https://mipolash-prog.github.io/polash-ai-os-v3"


def build(out_path: pathlib.Path, title_suffix: str, preset: str | None):
    if out_path.parent == ROOT:
        title = "Polash AI OS — Build. Learn. Earn. Grow."
        og_url = OG_BASE + "/"
        root_prefix = ""
    else:
        title = f"{title_suffix} — Polash AI OS"
        og_url = OG_BASE + "/designs/" + out_path.name
        root_prefix = "../"
    html = (TPL
            .replace("__TITLE__", title)
            .replace("__OGURL__", og_url)
            .replace("__FONTS__", FONTS)
            .replace("__BASE_CSS__", base_css)
            .replace("__BODY__", body)
            .replace("__SKIN_DATA__", payload)
            .replace("__BASE_JS__", base_js)
            .replace("__ROBOTS__", ROBOTS_NOINDEX if preset else ROBOTS_INDEX)
            .replace("__ROOT__", root_prefix)
            .replace("__CONTENT__", content_json))
    if preset:
        # pin the design: no saved preference, always start on this skin
        js = presets_js.get(preset, "")
        html = html.replace("  </script>\n</body>", js + "\n  </script>\n</body>")
    html = re.sub(r"\n{3,}", "\n\n", html)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding="utf-8")
    return len(html)


NAMES = {
    "aurora": "Aurora Glass", "noir": "Editorial Noir", "brutalist": "Neo Brutalist",
    "cyberpunk": "Cyberpunk Neon", "swiss": "Swiss Grid", "vaporwave": "Vaporwave Sunset",
    "bento": "Bento Dashboard", "luxury": "Golden Hour", "terminal": "Terminal Hacker",
    "playful": "Playful Soft", "glass": "Glass Air", "emerald": "Emerald Minimal",
}

presets_js = {
    d: ('\n  /* preset: %s */\n  try { localStorage.removeItem("pao-design"); } catch (e) {}\n'
        '  (function () {\n'
        '    var el = document.getElementById("designDock");\n'
        '    var b = el && el.querySelector(\'[data-design="%s"]\');\n'
        '    if (b) b.click();\n'
        '    setTimeout(function () {\n'
        '      var t = document.getElementById("designTag");\n'
        '      if (t) t.textContent = "Design %d / 12 · %s";\n'
        '    }, 30);\n'
        '  })();') % (NAMES[d], d, ORDER.index(d) + 1, NAMES[d])
        for d in ORDER
}

total = build(ROOT / "index.html", "12 designs", None)
print(f"wrote index.html  ({total/1024:.1f} KB)")
for i, d in enumerate(ORDER, 1):
    n = build(ROOT / "designs" / f"{i:02d}-{d}.html", NAMES[d], d)
    print(f"  wrote designs/{i:02d}-{d}.html  ({n/1024:.1f} KB)")
