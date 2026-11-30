#!/usr/bin/env python3
"""Build hse.werserk.dev.

  python3 build.py new <course>/<entry> "Title"                 start a material from kit/starter
  python3 build.py entry SRC_DIR OUT_DIR [--pdf]                 one material as on the site (konspekt + resources)
  python3 build.py site [--out _site] [--pdf] [--style paper]   catalogue + every material
  python3 build.py deck SRC_DIR OUT_DIR [--pdf] [--style paper]  one deck → offline HTML (+ PDF)

Stdlib only; `markdown` is used for notes entries when installed. PDF needs Chrome/Chromium
(CHROME env var, PATH, or the Playwright cache).
"""
import argparse, glob, html, json, os, re, shutil, subprocess, sys, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent
KIT = ROOT / "kit"
CONTENT = ROOT / "content"


def read(p): return Path(p).read_text(encoding="utf-8")
def esc(s): return html.escape(str(s), quote=True)


def site_cfg():
    return json.loads(read(ROOT / "site.json"))


# ---------- deck packer ----------

WIDGET_HEAD = """<!doctype html><html data-style="{style}"><head><meta charset="utf-8"><base target="_blank">
<style>{theme}{fig}
body{{margin:0;background:transparent;color:var(--foreground);font:14px/1.45 var(--font-sans);zoom:{zoom};accent-color:var(--brand)}}
@media(max-width:560px){{.g{{grid-template-columns:minmax(0,1fr)!important}}.side{{border-left:0!important;border-top:2px solid var(--border);padding:8px 0 0!important;margin-top:10px}}}}</style></head><body>"""
# Height = the content's own box plus anything positioned below it. documentElement.scrollHeight never drops below
# the frame's current height, so a widget shorter than the default 150 px frame could not shrink it.
WIDGET_TAIL = """<script>(()=>{const H=()=>{let h=document.documentElement.getBoundingClientRect().height;
for(const e of document.body.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='absolute'||p==='fixed')h=Math.max(h,e.getBoundingClientRect().bottom+scrollY)}return Math.round(h)};
const r=()=>parent.postMessage({type:'widget-height',h:H()},'*');
new ResizeObserver(r).observe(document.documentElement);addEventListener('load',r);addEventListener('resize',()=>{r();requestAnimationFrame(r);setTimeout(r,120)});document.fonts&&document.fonts.ready.then(r);r();setTimeout(r,150);})();</script>{keys}</body></html>"""
# On slides a focused widget hands the deck's keys over, so a clicker keeps working after a click on a slider.
WIDGET_KEYS = """<script>(()=>{const nav=['PageDown','PageUp','ArrowRight','ArrowLeft','ArrowDown','ArrowUp',' ','Home','End','f','F','а','А','s','S','ы','Ы','o','O','щ','Щ','Escape'];
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target,typing=t.isContentEditable||/^(TEXTAREA|SELECT)$/.test(t.tagName)||(t.tagName==='INPUT'&&!/^(range|checkbox|radio|button)$/.test(t.type));
if(!nav.includes(e.key)||(typing&&!e.key.startsWith('Page')))return;e.preventDefault();parent.postMessage({type:'widget-key',key:e.key},'*');},true);})();</script>"""


def pack_widget(path, style, zoom, keys=True):
    src = re.sub(r"(?is)^\s*<!doctype[^>]*>", "", read(path))
    return WIDGET_HEAD.format(style=style, theme=read(KIT / "theme.css"), fig=read(KIT / "fig.css"), zoom=zoom) + src + WIDGET_TAIL.replace("{keys}", WIDGET_KEYS if keys else "")


class _Q:
    """Match adapter: group(2) is the widget path whichever quote style was used."""
    def __init__(self, m): self.m = m
    def group(self, i): return self.m.group(0) if i == 0 else self.m.group(1) if i == 1 else (self.m.group(2) or self.m.group(3))


MARK = ".hse-build"  # written into every output folder; only such folders (or empty ones) get replaced


def safe_out(src, out):
    """Refuse an output folder that overlaps the source or the repo, or holds files this tool did not write."""
    s, o = Path(src).resolve(), Path(out).resolve()
    if o == s or o in s.parents or s in o.parents or o == ROOT or o in ROOT.parents:
        sys.exit(f"refusing to write into {o}: it overlaps the source {s}")
    if o.exists() and (not o.is_dir() or (any(o.iterdir()) and not (o / MARK).exists())):
        sys.exit(f"refusing to replace {o}: not an earlier build output (no {MARK}); remove it yourself")


def fresh_out(out):
    if out.exists(): shutil.rmtree(out)


WIDGET = re.compile(r'<iframe\b[^>]*?\b(data-src=(?:"([^"]+)"|\'([^\']+)\'))[^>]*>')
LINK = re.compile(r'<link rel="stylesheet" href="(?!https?:|//)([^"]+)">')
SCRIPT = re.compile(r'<script src="(?!https?:|//)([^"]+)"></script>')


def inline_local(doc, src, style, where, keys=True):
    """Inline widgets (as srcdoc with the theme), local stylesheets and scripts; HTML comments stay untouched.
    Exits before anything is written when a referenced file is missing."""
    parts = re.split(r"(<!--.*?-->)", doc, flags=re.S)
    live = [p for p in parts if not p.startswith("<!--")]
    refs = [_Q(w).group(2) for p in live for w in WIDGET.finditer(p)] + [r for p in live for r in LINK.findall(p) + SCRIPT.findall(p)]
    missing = [r for r in refs if not (src / r).is_file()]
    if missing: sys.exit(f"{where}: file not found: {', '.join(missing)}")

    def widget(m):
        tag = m.group(0)
        zm = re.search(r'data-zoom=["\']([^"\']+)', tag)
        return tag.replace(m.group(1), f'srcdoc="{esc(pack_widget(src / m.group(2), style, zm.group(1) if zm else "1.6", keys))}"', 1)

    def inline(p):
        if p.startswith("<!--"): return p
        p = WIDGET.sub(lambda m: widget(_Q(m)), p)
        p = LINK.sub(lambda m: f"<style>{read(src / m.group(1))}</style>", p)
        return SCRIPT.sub(lambda m: f"<script>{read(src / m.group(1))}</script>", p)

    return "".join(inline(p) for p in parts)


def copy_media(src, out, skip=()):
    """Fresh output folder with the entry's media (sources and PDFs are handled separately).
    skip = names left out at the top level only (the code folder and video file have pages of their own)."""
    safe_out(src, out); fresh_out(out)
    base = shutil.ignore_patterns("deck.html", "*.md", "entry.json", "*.pdf", "site", ".*")
    shutil.copytree(src, out, ignore=lambda d, names: set(base(d, names)) | ({n for n in names if n in skip} if Path(d) == Path(src) else set()))
    (out / MARK).write_text("")


def pack_deck(src, out, style, pdf=False, home=None, name=None, has_pdf=False, title=None, chrome=None, skip=()):
    """deck.html → one offline HTML. `chrome` = the case's shared header (case_chrome); without a case a plain one with the
    title and a link to `home`."""
    src, out = Path(src), Path(out)
    doc = read(src / "deck.html")
    name = name or src.name
    m = re.search(r'<html\b[^>]*\bdata-style=["\']([^"\']+)', doc)
    style = m.group(1) if m else style
    if not m:  # before any inlining, so the <html> found is the page's own
        doc = re.sub(r"(?i)<html\b", f'<html data-style="{style}"', doc, count=1) if re.search(r"(?i)<html\b", doc) \
            else f'<!doctype html><html data-style="{style}">' + re.sub(r"(?is)^\s*<!doctype[^>]*>", "", doc)
    doc = inline_local(doc, src, style, src / "deck.html")
    copy_media(src, out, skip)
    metas = {"file": f"{name}.html", "pdf": f"{name}.pdf" if pdf or has_pdf else None}
    head = "".join(f'<meta name="deck:{k}" content="{esc(v)}">\n' for k, v in metas.items() if v)
    ttl = title or (re.search(r"(?is)<title>(.*?)</title>", doc) or [0, src.name])[1].strip()
    head += f'<template id="deck-chrome"><div class="cs-wrap">{chrome or plain_chrome(ttl, home or "/")}</div></template>\n'
    head += f"<style>{read(KIT / 'theme.css')}\n{read(KIT / 'head.css')}\n{read(KIT / 'deck.css')}</style>\n"
    if re.search(r"(?i)</head>", doc):
        doc = re.sub(r"(?i)</head>", lambda _: head + "</head>", doc, count=1)
    else:  # no </head>: keep doctype first and the charset inside the first 1024 bytes
        at = re.match(r"(?is)(?:\s|<!--.*?-->)*(<!doctype[^>]*>)?\s*(<html\b[^>]*>)?\s*(<head\b[^>]*>)?", doc).end()
        doc = doc[:at] + '<meta charset="utf-8">\n' + head + doc[at:]
    js = f"<script>{read(KIT / 'deck.js')}</script>\n"
    doc = re.sub(r"(?i)</body>", lambda _: js + "</body>", doc, count=1) if re.search(r"(?i)</body>", doc) else doc + js
    (out / "index.html").write_text(doc, encoding="utf-8")
    if pdf: print_pdf(out / "index.html", out / f"{name}.pdf")
    return out / "index.html"


CODE = re.compile(r"(```.*?```|~~~.*?~~~|`[^`\n]*`)", re.S)
MATH = re.compile(r"(?<!\\)\$\$(.+?)\$\$|(?<![\\$])\$(?![\s$])([^$\n]+?)(?<![\s\\])\$(?!\d)", re.S)


def katex(formulas):
    """[(tex, display)] → [html], rendered once at build time by the vendored KaTeX (kit/katex, needs node)."""
    node = shutil.which("node")
    if not node: sys.exit("formulas need node (KaTeX renders at build time)")
    r = subprocess.run([node, str(KIT / "katex" / "render.js")], input=json.dumps(formulas), capture_output=True, text=True)
    if r.returncode: sys.exit("KaTeX: " + r.stderr.strip())
    return json.loads(r.stdout)


def math_out(md):
    """Swap $…$ / $$…$$ (outside code) for tokens Markdown leaves alone; returns (md, restore(html))."""
    found = []
    def take(m):
        found.append((m.group(1) or m.group(2), m.group(1) is not None))
        return f"KATEXMATH{len(found) - 1}X"
    md = "".join(p if CODE.fullmatch(p) else MATH.sub(take, p).replace("\\$", "&#36;") for p in CODE.split(md))
    if not found: return md, lambda h: h
    rendered = katex(found)
    return md, lambda h: re.sub(r"KATEXMATH(\d+)X", lambda m: rendered[int(m.group(1))], h)


def katex_css(cfg):
    """KaTeX CSS for a page with formulas; the fonts live once per site in /assets/katex/fonts/ (absolute URL, so the
    downloaded copy uses them too; fully offline it falls back to local fonts)."""
    base = f"https://{cfg['domain']}/assets/katex/fonts/" if cfg.get("domain") else "/assets/katex/fonts/"
    return read(KIT / "katex" / "katex.min.css").replace("url(fonts/", f"url({base}")


def md_to_html(md):
    try:
        import markdown
        from markdown.extensions.toc import slugify_unicode
    except ImportError:
        sys.exit("konspekt needs the markdown package: uv run --with markdown python build.py ...")
    out = markdown.markdown(md, extensions=["tables", "fenced_code", "attr_list", "md_in_html", "toc"],
                            extension_configs={"toc": {"slugify": slugify_unicode}})
    # a wide table scrolls inside its own wrapper instead of stretching the page
    return re.sub(r"(?s)(<table\b.*?</table>)", r'<div class="tw">\1</div>', out)


def link(label, href, dl=False, attrs=""):
    """dl: False, True (keep the file name) or the name to save as."""
    d = "" if not dl else " download" if dl is True else f' download="{esc(dl)}"'
    return f'<a{attrs} href="{esc(href)}"{d}>{esc(label)}</a>'


def konspekt(src, style, md_name, up="", fix=None):
    """A Markdown file (+ HTML, widgets, formulas) → (body, contents [(level, id, text)]). `up` = prefix that turns links
    written for the case folder (incl. "../<case>/" to a sibling case) into links from the page's own folder (notes/index.html).
    `fix` rewrites the Markdown text first (ticket_fix)."""
    md, restore = math_out((fix or (lambda t: t))(read(src / md_name)))
    body = restore(inline_local(md_to_html(md), src, style, src / md_name, keys=False))
    if up: body = re.sub(r'(\s(?:src|href|poster)=")(?!https?:|//|/|#|data:|mailto:)([^"]+)"', lambda m: f'{m[1]}{up}{m[2]}"', body)
    toc = [(int(l), i, t) for l, i, t in re.findall(r'<h([23]) id="([^"]+)">(.*?)</h\1>', body)]
    return body, toc


MONTHS = "января февраля марта апреля мая июня июля августа сентября октября ноября декабря".split()
STATUS = {"ready": "готов", "draft": "черновик", "planned": "скоро"}


def ru_date(s):
    m = re.fullmatch(r"(\d{4})-(\d{2})-(\d{2})", s or "")
    return f"{int(m[3])} {MONTHS[int(m[2]) - 1]} {m[1]}" if m and 1 <= int(m[2]) <= 12 else (s or "")


def tab_href(f, prefix): return f["href"] if f["ext"] else prefix + f["href"]


def tab_link(f, prefix, cls="", extra=""):
    new = f["ext"] or f.get("blank")  # an outside link, or a page for a second screen: a new tab
    on = ' class="%s"' % cls if cls else ""
    return (f'<a{on} href="{esc(tab_href(f, prefix))}"{" target=_blank rel=noopener" if new else ""}{extra}>'
            f'{esc(f["label"])}{" ↗" if new else ""}</a>')


def home_of(e, c):
    """The catalogue a case belongs to: the main page, or /beta/ until the owner has reviewed it."""
    b = e.get("base", "")
    return f"{b}/#{c['slug']}" if c["slug"] else f"{b}/"


def case_top(e, c): return f'<nav class="cs-top"><a href="{home_of(e, c)}">← Материалы</a></nav>'


def case_chrome(e, c, active, prefix):
    """The header shared by every page of a case except its overview card: back link, number · subject · date, title and the
    switcher between the materials. `prefix` leads from the page to the case folder. Slides and documents use it too."""
    cs = c["slug"]
    kick = " · ".join(x for x in [esc(e.get("number", "")),
                                  f'<a href="{home_of(e, c)}" title="{esc(c.get("full", ""))}">{esc(c["title"])}</a>' if cs else ""] if x)
    event = e.get("event") if e.get("event") != c["title"] else ""
    st = e.get("status")
    meta = "".join(f"<span>{esc(x)}</span>" for x in [ru_date(e.get("date", "")), event] if x) + \
           (f'<span class="cs-pill {esc(st)}">{esc(STATUS.get(st, st))}</span>' if st else "")
    tabs = "".join(tab_link(f, prefix, "cs-tab on" if f["key"] == active else "cs-tab", " data-speaker" if f["key"] == "speaker" else "") for f in e["formats"])
    return (f'{case_top(e, c)}<header class="cs-head"><p class="cs-kick">{kick}{meta}</p><h1>{esc(e["title"])}</h1></header>'
            f'<nav class="cs-tabs">{tabs}</nav>')


def plain_chrome(title, home="/"):
    """The same header for a deck or document that is not part of a case (build.py deck)."""
    return f'<nav class="cs-top"><a href="{esc(home)}">← Материалы</a></nav><header class="cs-head"><h1>{esc(title)}</h1></header>'


def case_page(e, c, active, main, style, cover, prefix="", side="", css="", js="", below=""):
    """A page of a case. The overview (active="overview", at the case's URL) has the branded card: cover, number, subject,
    title, date, status, summary, and below it the choice of materials. A material's page has the shared header (case_chrome)."""
    cs = c["slug"]
    if active == "overview":
        course_url = home_of(e, c)
        kick = " · ".join(x for x in [esc(e.get("number", "")),
                                      f'<a href="{course_url}" title="{esc(c.get("full", ""))}">{esc(c["title"])}</a>' if cs else ""] if x)
        event = e.get("event") if e.get("event") != c["title"] else ""
        meta = "".join(f"<span>{esc(x)}</span>" for x in [ru_date(e.get("date", "")), event] if x)
        st = e.get("status")
        pill = f'<span class="cs-pill {esc(st)}">{esc(STATUS.get(st, st))}</span>' if st else ""
        lead = f'<p class="cs-lead">{esc(e["summary"])}</p>' if e.get("summary") else ""
        cv = f'<span class="cs-cv"><img src="{esc(prefix + cover)}" alt="" onerror="this.parentNode.remove()"></span>' if cover else ""
        head = case_top(e, c) + (f'<header class="cs-card">{cv}<div class="cs-info"><p class="cs-kick">{kick}</p><h1>{esc(e["title"])}</h1>'
                              f'<div class="cs-meta">{meta}{pill}</div>{lead}</div></header>')
    else:
        head = case_chrome(e, c, active, prefix)
    next_link = study_next(c, e, active)
    return f"""<!doctype html><html lang="ru" data-style="{style}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(e["title"])}{" — " + esc(c["title"]) if cs else ""}</title>
<script>if(/[?&]bare(&|$)/.test(location.search))document.documentElement.classList.add("bare")</script>
<script>/* in the head: a widget reports its height once it loads, possibly before the end of the page is parsed */
addEventListener("message",e=>{{if(e.data?.type!=="widget-height")return;for(const f of document.querySelectorAll("iframe.widget"))if(f.contentWindow===e.source)f.style.height=e.data.h+"px"}})</script>
<style>{read(KIT / 'theme.css')}
{read(KIT / 'head.css')}
{read(KIT / 'case.css')}{css}</style></head>
<body class="cs"><div class="cs-wrap">{head}
<div class="cs-body{" has-side" if side else ""}">{side}<main class="cs-main">{main}{next_link if not below else ''}</main></div>{below}{next_link if below else ''}</div>{js}</body></html>"""


def file_size(f):
    kb = Path(f).stat().st_size / 1024
    return f"{kb / 1024:.1f} МБ".replace(".", ",") if kb >= 1024 else f"{kb:.0f} КБ"


def toc_nav(toc):
    """The contents column of a konspekt-like page; none for a single heading."""
    return ('<nav class="nt-toc"><ol>' + "".join(f'<li class="l{l}"><a href="#{i}">{t}</a></li>' for l, i, t in toc) + "</ol></nav>") if len(toc) > 1 else ""


def plural(n, forms):
    """1 слайд, 2 слайда, 5 слайдов."""
    k = n % 100
    return f"{n} " + (forms[2] if 11 <= k <= 14 else forms[0] if n % 10 == 1 else forms[1] if 2 <= n % 10 <= 4 else forms[2])


# ── Colloquium tickets ────────────────────────────────────────────────────────────────────────────────────────
# One source: content/<course>/tickets.json. From it the build makes the checkpoint strip (kit/checkpoint.*), the
# «Закрывает билеты» footer of every chapter and the «Закрывает билеты» column of the hub's chapter table, so none of them
# can disagree with it. Chapters are the course's numbered entries (entry.json "number"). Format: README § Tickets.
FOOTER = re.compile(r"^(\*\*Закрывает билеты:\*\*) (.*?)((?: · \*\*Задачи КР:\*\*.*)?)$", re.M)
HUB_ROW = re.compile(r"^(\| (\d+) \| \[[^\]]*\]\(\.\./([^/)]+)/\) \| )([^|]*?)( \|.*)$", re.M)
ticket_of = lambda q: q["id"].split(".")[0]


_warned = set()
def warn(msg):
    if msg not in _warned: _warned.add(msg); print("warning:", msg, file=sys.stderr)


def chap(n):
    """A chapter number as a key: "01" and 1 are chapter 1."""
    n = str(n).strip()
    return str(int(n)) if n.isdigit() else n


def study_next(c, e, active):
    t = c.get("tickets") or {}
    n = chap(e.get("number", ""))
    if not t.get("cards") or not n.isdigit(): return ""
    target = t["chapters"].get(str(int(n) + 1))
    if not target or target.get("base") != e.get("base"): return ""
    formats = {f["key"]: f for f in target.get("formats", [])}
    fmt = formats.get(active) or formats.get("notes") or formats.get("overview")
    if not fmt: return ""
    href = fmt["href"] if fmt["ext"] else target["href"] + fmt["href"].removesuffix("index.html")
    return (f'<nav class="study-next" aria-label="Следующая глава"><a rel="next" href="{esc(href)}">'
            f'<small>Далее · {esc(fmt["label"])}</small><strong>{esc(target["number"])} · {esc(target["title"])} →</strong></a></nav>')


def load_tickets(c, cdir):
    """content/<course>/tickets.json → {questions, chapters {number: entry}, hub, ...}; None when the course has none or the file is
    unusable. A bad question or one naming a missing chapter is skipped with a warning: another thread renumbering a chapter must not stop the site."""
    f = cdir / "tickets.json"
    if not f.exists(): return None
    try:
        t = json.loads(read(f)); raw = t["questions"]; assert isinstance(raw, list)
    except (ValueError, KeyError, AssertionError) as err:
        warn(f"{f}: not usable ({err!r}); no checkpoint strips for {c['slug']}"); return None
    t["chapters"] = {chap(e["number"]): e for e in c["entries"] if e.get("number")}
    t["questions"], seen = [], set()
    for q in raw:
        try:
            q = dict(q, chapters=[chap(n) for n in q["chapters"]], also=[chap(n) for n in q.get("also", [])])
            assert re.fullmatch(r"\d+\.\d+", q["id"]) and q["id"] not in seen and q["topic"] and q["chapters"]
            missing = [n for n in q["chapters"] + q["also"] if n not in t["chapters"]]
        except (KeyError, TypeError, AssertionError, ValueError):
            warn(f"{f}: skipped a malformed question {q!r}" if not isinstance(q, dict) else f"{f}: skipped a malformed question {q.get('id')!r}"); continue
        if missing: warn(f"{f}: question {q['id']} skipped: no chapter {', '.join(missing)}"); continue
        seen.add(q["id"]); t["questions"].append(q)
    t["notes"] = {chap(k): v for k, v in (t.get("notes") or {}).items()}
    if t.get("hub") and not any(e["slug"] == t["hub"] for e in c["entries"]): t["hub"] = None
    t["cards"] = next((e for e in c["entries"] if e["slug"] == t.get("cards") and e.get("href")), None)
    return t


def chapter_rows(t, n):
    """The questions chapter n closes (role main), complements (also) and their tickets' other questions (sib), in file order."""
    mine = {q["id"]: "main" if n in q["chapters"] else "also" for q in t["questions"] if n in q["chapters"] + q["also"]}
    tickets = {i.split(".")[0] for i in mine}
    return [(q, mine.get(q["id"], "sib")) for q in t["questions"] if ticket_of(q) in tickets]


def self_check(cfg, c, e, style):
    """Render only this chapter's questions from the generated ticket cards."""
    t = c.get("tickets") or {}
    entry = t.get("cards")
    if not entry: return "", ""
    qs = [q for q, role in chapter_rows(t, chap(e.get("number", ""))) if role != "sib"]
    if not qs: return "", ""
    path = entry["dir"] / entry.get("notes", "notes.md")
    pre, *blocks = re.split(r'(?m)^(?=## |<details class="tq has-card"|<div class="tq stub")', read(path))
    bodies, aliases = {}, {}
    for block in blocks:
        card = re.match(r'<details class="tq has-card" id="(q-[\d-]+)"[^>]*>.*?</summary>', block)
        if card: bodies[card[1]] = block[card.end():].rsplit('</details>', 1)[0]
        alias = re.match(r'<div class="tq stub"><span class="tq-id">(\d+)\.(\d+)</span>[^\n]*href="#(q-[\d-]+)"', block)
        if alias: aliases[f'q-{alias[1]}-{alias[2]}'] = alias[3]
    base, parts = entry["href"], []
    for q in qs:
        qid = q["id"]
        anchor = 'q-' + qid.replace('.', '-')
        anchor = aliases.get(anchor, anchor)
        card = bodies.get(anchor)
        if card is None: warn(f'{base}: no card for question {qid}')
        full = link('Открыть карточку →', base + ('#' + anchor if card else ''))
        parts.append(f'<div class="tq study-q" data-ticket="{esc(qid)}" markdown="1">\n\n'
                     f'<h3>{esc(qid)} · {esc(q["topic"])}</h3>\n\n{card or ""}\n\n<p>{full}</p>\n\n</div>')
    md, restore = math_out('\n\n'.join(parts))
    rendered = restore(md_to_html(md))
    # The fragments' links were authored relative to the ticket overview.
    rendered = re.sub(r'(\s(?:href|src)=")(?![a-zA-Z][\w+.-]*:|/)([^"]+)"',
                      lambda m: m[1] + esc(urllib.parse.urljoin(base, html.unescape(m[2]))) + '"', rendered)
    styles = inline_local(pre, entry["dir"], style, path, keys=False)
    css = '\n' + read(KIT / 'notes.css') + ''.join(re.findall(r'<style[^>]*>(.*?)</style>', styles, re.S))
    if 'class="katex"' in rendered: css += katex_css(cfg)
    return ('<section class="nt-body study-check" id="self-check"><h2>Самопроверка по билетам</h2>'
            '<p>Попробуй ответить сам, затем раскрой подсказку.</p>' + rendered + '</section>'), css


def ticket_text(t, n):
    """«6.2 (вместе с гл. 14), 12.2»: the footer text for chapter n; «—» when it closes no question."""
    out = []
    for q, role in chapter_rows(t, n):
        if role == "sib": continue
        with_ = [m for m in q["chapters"] if m != n]
        out.append(q["id"] + (" (дополняет)" if role == "also" else f" (вместе с гл. {', '.join(with_)})" if with_ else "") + (f" ({q['note']})" if q.get("note") else ""))
    return ", ".join(out) or "—" + (f" ({t['notes'][n]})" if t.get("notes", {}).get(n) else "")


def ticket_fix(c, e):
    """A Markdown rewrite for one case, or None: a chapter's footer and the hub's chapter table take their tickets from tickets.json
    (the source file is kept equal to it; a difference is reported and the build output uses tickets.json)."""
    t = c.get("tickets")
    if not t: return None
    n = chap(e["number"]) if e.get("number") else None
    def fix(md):
        if n in t["chapters"]:
            if not FOOTER.search(md): warn(f"{e['dir']}: no «Закрывает билеты» footer line in the konspekt")
            def foot(m):
                if m[2] != ticket_text(t, n): warn(f"{e['dir']}: footer «{m[2]}» differs from tickets.json; the site uses «{ticket_text(t, n)}»")
                return f"{m[1]} {ticket_text(t, n)}{m[3]}"
            md = FOOTER.sub(foot, md)
        if e["slug"] == t.get("hub"):
            md = HUB_ROW.sub(lambda m: m[1] + ticket_text(t, m[2]) + m[5] if m[2] in t["chapters"] and t["chapters"][m[2]]["slug"] == m[3] else m[0], md)
            check_hub_questions(md, t, e)
        return md
    return fix


def check_hub_questions(md, t, e):
    """The hub's «Билет → глава» table links each question to its chapters: warn about a link that tickets.json does not have, or the reverse."""
    rows = re.search(r"^\| Билет \| Вопрос 1.*?\n((?:\|.*\n?)+)", md, re.M)
    for row in rows[1].splitlines() if rows else []:
        cells = [x.strip() for x in row.strip().strip("|").split(" | ")]
        if not cells[0].isdigit(): continue
        for k, cell in enumerate(cells[1:3], 1):
            q = next((q for q in t["questions"] if q["id"] == f"{cells[0]}.{k}"), None)
            have = set(re.findall(r"\(\.\./([^/)#]+)/", cell))
            want = {t["chapters"][m]["slug"] for m in q["chapters"] + q["also"]} if q else set()
            if have != want: warn(f"{e['dir']}/notes.md: ticket {cells[0]}.{k} links {sorted(have)}, tickets.json has {sorted(want)}")


def checkpoint(c, e, video=False):
    """The checkpoint strip of a chapter: the questions it closes (and the other question of each ticket), what each needs and the
    «Глава пройдена» button. State lives in the browser (kit/checkpoint.js); here only the markup, with every chapter marked not done.
    -> (strip, end row for the lesson list, css, js); empty when the case is not a chapter of a course with tickets."""
    t = c.get("tickets"); n = chap(e.get("number", ""))
    if not t or n not in t["chapters"]: return "", "", "", ""
    rows = chapter_rows(t, n)
    def chip(m, extra=False):
        ent = t["chapters"][m]; cls = "cp-chip" + (" cur" if m == n else "") + (" extra" if extra else "")
        inner = f'гл. {esc(ent["number"])}<b class="cp-mark" aria-hidden="true"></b><span class="cp-vh"> (не пройдена)</span>'
        attrs = f'class="{cls}" data-ch="{m}" title="{esc(ent["title"])}"'
        return f'<a {attrs} href="{esc(ent["href"])}">{inner}</a>' if ent.get("href") and m != n else f"<span {attrs}>{inner}</span>"
    roles = {"main": "Закрывает", "also": "Дополняет", "sib": "Парный вопрос"}
    def row(q, role):
        need = q["chapters"]
        note = f' <i>({esc(q["note"])})</i>' if q.get("note") else ""
        extra = f' <span class="cp-lbl-x">Дополняет:</span> {"".join(chip(m, True) for m in q["also"])}' if q["also"] else ""
        return (f'<li class="cp-q st-none role-{role}" data-q="{q["id"]}" data-need="{" ".join(need)}"><span class="cp-id">{q["id"]}</span>'
                f'<div class="cp-main"><b>{esc(q["topic"])}</b>{note}'
                f'<span class="cp-need"><span class="cp-role">{roles[role]}</span> '
                f'{"".join(chip(m) for m in need)}{extra}</span></div><div class="cp-side"><span class="cp-st">Не пройдено</span></div></li>')
    hub = next((x for x in c["entries"] if x["slug"] == t.get("hub")), None)
    cards = t.get("cards")
    directory = cards["href"] if cards else (hub["href"] + "#" + t.get("hub_anchor", "") if hub and hub.get("href") else "")
    hub_a = link('Все билеты и главы →', directory) if directory else ""
    tk = list(dict.fromkeys(ticket_of(q) for q, _ in rows))
    vids = (e.get("video") or []) if isinstance(e.get("video"), list) else []
    vattr = f' data-vkey="{esc(c["slug"])}/{esc(e["slug"])}" data-vn="{len(vids)}"' if vids else ""
    if rows:
        body = f'<ul class="cp-qs">{"".join(row(q, r) for q, r in rows)}</ul>'
        foot = (f'<span class="cp-pips" aria-hidden="true">{"<i></i>" * len(rows)}</span><span class="cp-sum" data-pre="{"Билеты" if len(tk) > 1 else "Билет"} {", ".join(tk)}"></span>')
        head = "Билеты"
    else:
        body = ""
        foot = '<span class="cp-sum" data-pre="" data-all="1"></span>'
        head = "Вне билетов"
    allch = " ".join(t["chapters"])
    strip = (f'<section class="cp" id="checkpoint" data-course="{esc(c["slug"])}" data-ch="{n}" data-all="{allch}"{vattr}><header><div><span class="cp-kick">ЧЕКПОЙНТ · ГЛАВА {esc(e["number"])}</span>'
             f'<h2>{head}</h2></div><button type="button" class="cp-done" aria-pressed="false"><i class="cp-box" aria-hidden="true"></i>Глава пройдена</button></header>'
             f'<p class="cp-nudge" hidden></p>{body}<footer>{foot}{hub_a}</footer></section>')
    end = ('<li class="cp-endrow"><a href="#checkpoint"><span class="num">★</span><span class="t">Чекпойнт</span><span class="d" data-cp-end></span></a></li>')
    return strip, end, "\n" + read(KIT / "checkpoint.css"), f"<script>{read(KIT / 'checkpoint.js')}</script>"


def overview_main(e, p, dest, toc, widgets, text="", strip=""):
    """The overview's body: the case's own text (overview.md), the choice of materials (each with what it holds),
    the konspekt's contents, files and links."""
    d = e["dir"]; info = {}
    if p["md"]:
        secs = sum(1 for l, _, _ in toc if l == 2)
        info["notes"] = "Текст" + (f" · {plural(secs, ('раздел', 'раздела', 'разделов'))}" if secs else "")
    if p["cs"]:
        info["cheatsheet"] = "Определения и формулы · " + plural(len(re.findall(r'class="cl-c[ "]', read(d / p["cs"]))), ("карточка", "карточки", "карточек"))
    if p["deck"]:
        slides = re.split(r'<section\b[^>]*class="[^"]*\bslide\b', read(d / "deck.html"))[1:]
        info["slides"] = f"Презентация · {plural(len(slides), ('слайд', 'слайда', 'слайдов'))}"
        noted = sum(1 for sl in slides if re.search(r'<aside\b[^>]*class="[^"]*\bnotes\b', sl))
        info["speaker"] = f"Заметки докладчика и таймер · к {noted} из {len(slides)} слайдов" if noted != len(slides) else f"Заметки докладчика и таймер · {plural(noted, ('слайд', 'слайда', 'слайдов'))}"
    elif p["site"]: info["slides"] = "Презентация"
    pdf = dest / "slides" / p["dpdf"] if p["deck_pdf"] else dest / p["doc"] if p["doc"] and p["doc"].lower().endswith(".pdf") else None
    if pdf and pdf.exists():
        info["pdf"] = "Печатная версия · " + file_size(pdf)
    if p["doc"]: info["doc"] = "Документ · " + Path(p["doc"]).suffix.lstrip(".").upper()
    if p["code"]: info["code"] = "Внешний репозиторий" if p["code"]["ext"] else "Исходники · " + plural(len([x for x in p["code"]["dir"].rglob("*") if x.is_file()]), ("файл", "файла", "файлов"))
    if p["video"]: info["video"] = {"file": "Видеофайл", "embed": "Запись, встроенная на страницу", "link": "Ссылка на видео", "list": plural(len(p["video"]["items"]), ("видео", "видео", "видео")) if p["video"]["kind"] == "list" else ""}[p["video"]["kind"]]
    mats = [f for f in e["formats"] if f["key"] != "overview"]
    tiles = "".join(f'<a class="mt{" main" if i == 0 else ""}" href="{"#konspekt" if f["key"] == "notes" else esc(tab_href(f, ""))}"{" target=_blank rel=noopener" if f["ext"] or f.get("blank") else ""}><b>{esc(f["label"])}{" ↗" if f["ext"] or f.get("blank") else ""}</b>'
                    f'<span>{esc(info.get(f["key"], ""))}</span></a>' for i, f in enumerate(mats))
    out = f'<div class="ov-text nt-body">{text}</div>' if text else ""
    out += f'<h2 class="cs-h2">Материалы</h2><div class="mts">{tiles}</div>' if tiles else '<p class="empty">Материалов пока нет.</p>'
    out += strip
    files = [(label, f, True) for label, f in e["files"].items()] + ([("HTML (конспект, офлайн)", "notes/index.html", f"{e['slug']}.html")] if p["md"] else [])
    files = [link(*x) for x in files] + [link(label + " ↗", url, attrs=' target="_blank" rel="noopener"') for label, url in (e.get("links") or {}).items()]
    if files: out += f'<h2 class="cs-h2">Файлы и ссылки</h2><p class="cs-files">{"".join(files)}</p>'
    return out


FULL_SVG = ('<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6">'
            '<path d="M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1V9"/></svg>')


def pack_frame(out, style, title, src, chrome, label="", links=()):
    """A resource that is not our deck (a prebuilt site, a PDF, a PPTX viewer) inside the case's shared header (`chrome`):
    a bar with what it is and its downloads, the resource below, F / ⛶ for fullscreen. links = [(label, href, download)]."""
    acts = "".join(link(*x) for x in links) + f'<button type="button" data-a="full" title="Во весь экран (F)">{FULL_SVG}<span>Во весь экран</span></button>'
    (out / "index.html").write_text(f"""<!doctype html><html lang="ru" data-style="{style}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title)}</title>
<style>{read(KIT / 'theme.css')}
{read(KIT / 'head.css')}
{read(KIT / 'deck.css')}</style></head>
<body class="deck-body frame"><div class="cs-wrap">{chrome}</div>
<div class="fr-box"><div class="fr-bar"><b>{esc(label)}</b><span class="sp"></span>{acts}</div>
<iframe class="fr-view" data-src="{esc(src)}" title="{esc(title)}" allow="fullscreen" allowfullscreen></iframe></div>
<script>{read(KIT / 'frame.js')}</script></body></html>""", encoding="utf-8")


def find_chrome():
    cands = [os.environ.get("CHROME")] + [shutil.which(n) for n in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome")]
    cands += sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome")), reverse=True)
    return next((c for c in cands if c and os.path.exists(c)), None)


def print_pdf(page, pdf):
    chrome = find_chrome()
    if not chrome: sys.exit("PDF: no Chrome/Chromium found (set CHROME)")
    subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-sandbox", "--no-pdf-header-footer",
                    "--run-all-compositor-stages-before-draw", "--virtual-time-budget=8000",
                    f"--print-to-pdf={pdf}", page.resolve().as_uri()], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print("pdf", pdf)


def shoot(url, png):
    """Screenshot a 1280×720 page into a 640×360 PNG; False when there is no Chrome."""
    chrome = find_chrome()
    if not chrome: return False
    subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--window-size=1280,720",
                    "--force-device-scale-factor=0.5", "--virtual-time-budget=5000", f"--screenshot={png}", url],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return png.exists()


def figure_slide(page):
    """Number of the first slide that shows a figure (widget, chart, picture), else 1."""
    slides = re.split(r'<section\b[^>]*class="[^"]*\bslide\b', read(page))[1:]
    return next((i + 1 for i, sl in enumerate(slides) if re.search(r"<(iframe|svg|img|video|canvas)\b", sl.split("</section>")[0])), 1)


def make_cover(e, dest, konspekt=False):
    """Card preview: "cover" in entry.json (a file, or a slide number), else the presentation's first figure slide,
    the first page of the document, or (konspekt=True, once the page is built) the konspekt's first screen."""
    d, cov = e["dir"], e.get("cover")
    dest.mkdir(parents=True, exist_ok=True)
    if isinstance(cov, str):
        name = "cover" + Path(cov).suffix
        shutil.copy(d / cov, dest / name); return name
    png, deck, site, doc = dest / "cover.png", dest / "slides" / "index.html", dest / "slides" / "site" / "index.html", e.get("file")
    if site.exists(): shoot(f"{site.resolve().as_uri()}#{cov or figure_slide(site)}", png)
    elif deck.exists(): shoot(f"{deck.resolve().as_uri()}?bare#{cov or figure_slide(deck)}", png)
    elif doc and doc.lower().endswith(".pdf") and shutil.which("pdftoppm"):
        subprocess.run(["pdftoppm", "-png", "-singlefile", "-f", "1", "-l", "1", "-scale-to-x", "640", "-scale-to-y", "-1",
                        str(d / doc), str(dest / "cover")], check=False)
    elif konspekt and (dest / "notes" / "index.html").exists(): shoot((dest / "notes" / "index.html").resolve().as_uri() + "?bare", png)
    return png.name if png.exists() else None


# ---------- cases: what a case has, its catalogue card and pages ----------
# A case is a folder content/<course>/<case>/ (entry.json). Its page is the overview; its materials (formats) are found
# from the folder and entry.json:  Конспект notes.md (→ notes/) · Слайды deck.html or site/ · Режим спикера (deck has <aside class="notes">) · PDF (print of the deck,
#   or "file" is a PDF) · Документ ("file", PPTX etc.) · Код (code/ folder or "code") · Видео ("video") · Читлист cheatsheet.md (→ cheatsheet/).
# The page and the card show only the formats that exist.

URL = re.compile(r"https?://")
VIDEO_EXT = (".mp4", ".webm", ".ogv", ".mov")


def case_code(e):
    """{"href", "ext", "dir"?}: "code" is a URL, a folder name in the case, or absent (then a code/ folder, if any)."""
    d, c = e["dir"], e.get("code")
    if isinstance(c, str) and URL.match(c): return {"href": c, "ext": True}
    name = c if isinstance(c, str) else "code"
    if (d / name).is_dir() and (c or any(not x.name.startswith(".") for x in (d / name).rglob("*") if x.is_file())): return {"href": "code/index.html", "ext": False, "dir": d / name, "name": name}
    if c: sys.exit(f"{d}: code folder not found: {c}")


def case_video(e):
    """{"kind": file|embed|link|list, "src"|"href"|"items", "href", "ext"}: a file in the case, a YouTube or Rutube link
    (embedded), a direct video URL, or any other link (opened in a new tab). A list of {"title", "file"} is
    played in order on one page (kind "list", items are one-clip dicts with a "title"; external links are not allowed)."""
    d, v = e["dir"], e.get("video")
    if not v: return None
    if isinstance(v, list):
        items = []
        for it in v:
            if not (isinstance(it, dict) and it.get("title") and it.get("file")): sys.exit(f"{d}: video list items need \"title\" and \"file\"")
            one = _video_one(d, it["file"])
            if one["kind"] == "link": sys.exit(f"{d}: video list item is not a playable file or embed: {it['file']}")
            items.append(dict(one, title=it["title"]))
        return {"kind": "list", "items": items, "href": "video/index.html", "ext": False}
    return _video_one(d, v)


def _video_one(d, v):
    if not URL.match(v):
        if not (d / v).is_file(): sys.exit(f"{d}: video not found: {v}")
        return {"kind": "file", "src": v, "href": "video/index.html", "ext": False}
    yt = re.search(r"(?:youtube\.com/watch\?(?:[^#]*&)?v=|youtu\.be/)([\w-]{6,})", v)
    rt = re.search(r"rutube\.ru/video/([0-9a-f]{32})", v)
    if yt: return {"kind": "embed", "src": f"https://www.youtube-nocookie.com/embed/{yt[1]}", "href": "video/index.html", "ext": False}
    if rt: return {"kind": "embed", "src": f"https://rutube.ru/play/embed/{rt[1]}", "href": "video/index.html", "ext": False}
    if v.lower().split("?")[0].endswith(VIDEO_EXT): return {"kind": "file", "src": v, "href": "video/index.html", "ext": False}
    return {"kind": "link", "href": v, "ext": True}


def inspect_case(e, pdf):
    """Everything the case has, from its folder and entry.json: sources, downloads and the ordered formats
    [{"key", "label", "href", "ext"}]; exits on a missing file."""
    d, slug = e["dir"], e["slug"]
    md = next((n for n in (e.get("notes"), "notes.md") if n and (d / n).is_file()), None)
    cs = "cheatsheet.md" if (d / "cheatsheet.md").is_file() else None
    deck, site, doc = (d / "deck.html").is_file(), (d / "site" / "index.html").is_file(), e.get("file")
    if deck and site: sys.exit(f"{d}: one presentation per case: deck.html or site/, not both")
    if doc and not (d / doc).is_file(): sys.exit(f"{d}: file not found: {doc}")
    dpdf = f"{slug}.pdf"
    committed = deck and (d / dpdf).exists()  # a locally printed PDF wins over a CI print
    deck_pdf = deck and (pdf or committed)
    files = dict((e.get("downloads") or {}).items())  # label → file in the case folder
    files.update({p.name: p.name for p in sorted(d.glob("*.pdf")) if p.name not in files.values() and p.name != doc
                  and not (deck_pdf and p.name == dpdf)})
    for f in files.values():
        if not (d / f).is_file(): sys.exit(f"{d}: download not found: {f}")
    code, video = case_code(e), case_video(e)
    fm = [("overview", "Обзор", "index.html", False)]
    if md: fm.append(("notes", "Конспект", "notes/index.html", False))
    if cs: fm.append(("cheatsheet", "Читлист", "cheatsheet/index.html", False))
    if deck or site: fm.append(("slides", "Слайды", "slides/index.html", False))
    if deck and re.search(r'<aside\b[^>]*class="[^"]*\bnotes\b', read(d / "deck.html")):
        fm.append(("speaker", "Режим спикера", "slides/index.html?speaker", False, True))  # for a second screen: a new tab
    if deck_pdf: fm.append(("pdf", "PDF", "pdf/index.html", False))
    if doc: fm.append(("doc", "PDF" if doc.lower().endswith(".pdf") and not deck_pdf else "Документ", "doc/index.html", False))
    if code: fm.append(("code", "Код", code["href"], code["ext"]))
    if video: fm.append(("video", "Видео", video["href"], video["ext"]))
    return {"md": md, "cs": cs, "deck": deck, "site": site, "doc": doc, "dpdf": dpdf, "committed": committed, "deck_pdf": deck_pdf,
            "files": files, "code": code, "video": video,
            "formats": [dict(zip(("key", "label", "href", "ext", "blank"), f)) for f in fm]}


# ---------- catalogue: sections by subject, case cards ----------

REVIEW = ("beta", "reviewed")
BETA_HEAD = '<meta name="robots" content="noindex, nofollow">'
BETA_NOTE = ('<div class="beta-note" role="note" style="position:fixed;left:12px;bottom:12px;z-index:2147483647;'
             'padding:6px 12px;border-radius:999px;background:#b3261e;color:#fff;font:600 13px/1.2 system-ui,sans-serif;'
             'box-shadow:0 2px 8px rgba(0,0,0,.25);pointer-events:none">β</div>')


def mark_beta(root):
    """Every page under /beta/: noindex, and a banner that the author has not reviewed it (not inside a prebuilt site's frame)."""
    for f in root.rglob("*.html"):
        doc = read(f)
        if "noindex" not in doc:  # a fragment without <head> (a copied widget) gets the tag first, in its implied head
            doc = re.sub(r"(?i)<head\b[^>]*>", lambda m: m[0] + BETA_HEAD, doc, count=1) if re.search(r"(?i)<head\b", doc) else BETA_HEAD + doc
        if not re.search(r"/(site|widgets)/", "/" + f.relative_to(root).as_posix()) and "beta-note" not in doc:
            doc = re.sub(r"(?i)<body\b[^>]*>", lambda m: m[0] + BETA_NOTE, doc, count=1)
        f.write_text(doc, encoding="utf-8")


def entry_number_key(e):
    """Numbered cases first, ascending by number (int or string, "9" < "10"); the rest after."""
    m = re.match(r"\s*(\d+)", str(e.get("number", "")))
    return (0, int(m[1])) if m else (1, 0)


def load_content():
    courses = []
    for cdir in sorted(p for p in CONTENT.iterdir() if (p / "course.json").exists()):
        c = json.loads(read(cdir / "course.json")); c["slug"] = cdir.name
        c["entries"] = []
        for edir in sorted(p for p in cdir.iterdir() if (p / "entry.json").exists()):
            e = json.loads(read(edir / "entry.json")); e["slug"] = edir.name; e["dir"] = edir; e["course"] = c["slug"]
            e["review"] = e.get("review", "beta")  # only the owner sets "reviewed"; until then the case lives under /beta/
            if e["review"] not in REVIEW: sys.exit(f"{edir}/entry.json: review must be one of {', '.join(REVIEW)}")
            e["base"] = "" if e["review"] == "reviewed" else "/beta"
            if e.get("status") != "planned":
                e["href"] = e["url"] if e.get("type") == "link" else f"{e['base']}/{c['slug']}/{edir.name}/"
            c["entries"].append(e)
        c["entries"].sort(key=lambda e: e.get("date", ""), reverse=True)  # unnumbered: newest first
        c["entries"].sort(key=entry_number_key)  # stable: numbered first, ascending; the rest keep date order
        c["tickets"] = load_tickets(c, cdir)
        if (c["tickets"] or {}).get("cards"):
            for e in c["tickets"]["chapters"].values(): e["number"] = str(e["number"]).zfill(2)
        courses.append(c)
    courses.sort(key=lambda c: (c.get("order", 99), c["slug"]))
    return courses


def page(cfg, title, body, style, cls="", head=""):
    return f"""<!doctype html><html lang="ru" data-style="{style}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title)}</title>{head}
<link rel="stylesheet" href="/assets/theme.css"><link rel="stylesheet" href="/assets/site.css"></head>
<body class="{cls}">{body}</body></html>"""


def card(e):
    """A card is a preview and the title, with the case's number above it (owner, 2026-11-18, 2026-11-19)."""
    cov = f'<img src="{esc(e.get("base", ""))}/{esc(e["course"])}/{esc(e["slug"])}/{esc(e["cover_name"])}" alt="" loading="lazy">' if e.get("cover_name") else ""
    inner = f'<span class="cv">{cov}</span><span class="t">' + (f'<span class="no">{esc(e["number"])}</span>' if e.get("number") else "") + f'{esc(e["title"])}</span>'
    if not e.get("href"): return f'<div class="card soon" title="Скоро">{inner}</div>'
    ext = ' target="_blank" rel="noopener"' if e.get("type") == "link" else ""
    return f'<a class="card" href="{esc(e["href"])}"{ext}>{inner}</a>'


def info(text):
    return f'<span class="info" tabindex="0" role="note" aria-label="{esc(text)}" data-tip="{esc(text)}">?</span>' if text else ""


def section(c):
    """A subject on the home page: an underlined heading and the cards of its cases (the heading is not a link:
    subjects have no page of their own; /<course>/ redirects here, to #<course>)."""
    cards = "".join(card(e) for e in c["entries"]) or '<p class="empty">Пока пусто.</p>'
    return (f'<section class="subject" id="{esc(c["slug"])}"><h2>{esc(c["title"])}{info(c.get("full", "")) if c["title"].startswith("НИС") else ""}</h2>'
            f'<div class="cards">{cards}</div></section>')


def switch(base):
    """Stable / Beta toggle in the catalogue header (base "" = stable, "/beta" = beta)."""
    on = lambda b: ' class="on" aria-current="page"' if b == base else ""
    return f'<nav class="switch" aria-label="Версия каталога"><a href="/"{on("")}>Stable</a><a href="/beta/"{on("/beta")}>Beta</a></nav>'


def catalogue(courses):
    return "".join(section(c) for c in courses)


def redirect(cfg, c, style, base=""):
    """/<course>/ stays a working URL: subjects are not a page any more, it opens the catalogue at the subject's section."""
    to = f"{base}/#{c['slug']}"
    return page(cfg, c["title"], f'<main><p>Страницы предмета больше нет: <a href="{to}">кейсы «{esc(c["title"])}»</a>.</p></main>'
                f'<script>location.replace({json.dumps(to)})</script>', style,
                head=f'<meta http-equiv="refresh" content="0; url={to}"><link rel="canonical" href="https://{cfg.get("domain", "")}/">')


def code_page(e, c, p, dest, style, cover):
    """code/index.html: the case's code folder as a list of files with their text (files over 300 kB or binary: download only)."""
    src, out = p["code"]["dir"], dest / "code"
    skip = lambda parts: any(x.startswith(".") or x in ("__pycache__", "node_modules") for x in parts)
    files = [f for f in sorted(src.rglob("*")) if f.is_file() and not skip(f.relative_to(src).parts)]
    if not files: sys.exit(f"{src}: no files for the code format")
    side, views = [], []
    def readable(f):
        try: return f.stat().st_size <= 300_000 and f.read_bytes().decode("utf-8") is not None
        except UnicodeDecodeError: return False
    files.sort(key=lambda f: not readable(f))  # files shown here first (stable: names stay alphabetical)
    for i, f in enumerate(files):
        rel = f.relative_to(src).as_posix()
        (out / "files" / rel).parent.mkdir(parents=True, exist_ok=True); shutil.copy(f, out / "files" / rel)
        text = None
        if f.stat().st_size <= 300_000:
            try: text = f.read_text(encoding="utf-8")
            except UnicodeDecodeError: pass
        href = "files/" + urllib.parse.quote(rel)
        side.append(f'<a href="#f{i}" data-i="{i}">{esc(rel)}</a>')
        body = f"<pre><code>{esc(text)}</code></pre>" if text is not None else '<p class="cf-note">Файл не показывается здесь (бинарный или больше 300 КБ): скачайте его.</p>'
        views.append(f'<section class="cf" id="f{i}"><div class="cf-h"><code>{esc(rel)}</code><a href="{href}" download>Скачать</a></div>{body}</section>')
    js = """<script>(()=>{const s=[...document.querySelectorAll('.cf')],l=[...document.querySelectorAll('.cf-list a')];
const show=()=>{const k=Math.max(0,s.findIndex(x=>'#'+x.id===location.hash));s.forEach((x,i)=>x.hidden=i!==k);l.forEach((a,i)=>a.classList.toggle('on',i===k));};
addEventListener('hashchange',show);show();})();</script>"""
    (out / "index.html").write_text(case_page(e, c, "code", "".join(views), style, cover, "../", f'<nav class="cf-list">{"".join(side)}</nav>', js=js), encoding="utf-8")


def mp4_duration(path):
    """Seconds of an mp4/mov from its moov/mvhd box (stdlib; ffprobe if that fails and it is installed); 0 when unknown,
    then the player learns the length from the file in the browser."""
    def find(f, pos, end, kind):
        while pos + 8 <= end:
            f.seek(pos); head = f.read(8); size, typ, hdr = int.from_bytes(head[:4], "big"), head[4:], 8
            if size == 1: size, hdr = int.from_bytes(f.read(8), "big"), 16
            elif size == 0: size = end - pos
            if size < hdr: return None
            if typ == kind: return pos + hdr, pos + size
            pos += size
    try:
        with open(path, "rb") as f:
            f.seek(0, 2); end = f.tell()
            moov = find(f, 0, end, b"moov"); mvhd = moov and find(f, moov[0], moov[1], b"mvhd")
            if mvhd:
                f.seek(mvhd[0]); ver = (f.read(1) or b"\0")[0]; f.seek(mvhd[0] + (20 if ver else 12))
                scale = int.from_bytes(f.read(4), "big"); dur = int.from_bytes(f.read(8 if ver else 4), "big")
                if scale and dur: return dur / scale
    except (OSError, IndexError): pass
    if shutil.which("ffprobe"):
        try:
            r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)], capture_output=True, text=True, timeout=30)
            d = float(r.stdout)
            if 0 < d < float("inf"): return d  # not nan, not inf
        except (ValueError, subprocess.SubprocessError): pass
    return 0


def lesson_player(e, c, items, strip="", end=""):
    """The player of a list of video files: the list of lessons on the right, the video and its controls on the left
    (kit/lessons.js, kit/lessons.css). Progress is kept per case path in localStorage. -> (body, css, js)"""
    lessons, rows = [], []
    for i, it in enumerate(items, 1):
        local = not URL.match(it["src"])
        dur = round(mp4_duration(e["dir"] / it["src"])) if local else 0
        title = re.sub(r"^Урок\s*\d+\.\s*", "", it["title"])
        lessons.append({"n": i, "title": title, "src": "../" + urllib.parse.quote(it["src"]) if local else it["src"], "dur": dur})
        rows.append(f'<li><a class="row" href="#lesson-{i}" data-i="{i - 1}"><span class="num">{i:02d}</span><span class="t">{esc(title)}</span>'
                    f'<span class="d">{f"{dur // 60}:{dur % 60:02d}" if dur else ""}</span><span class="bar"><i></i></span></a></li>')
    data = json.dumps({"key": f'{c["slug"]}/{e["slug"]}', "lessons": lessons}, ensure_ascii=False).replace("<", "\\u003c")
    body = f"""<div class="vl">
 <div class="vl-main">
  <div class="vl-stage"><video id="v" controls playsinline preload="metadata"></video><div class="vl-osd" id="osd"></div></div>
  <div class="vl-bar">
   <span class="vl-kick" id="kick"></span><h2 id="ttl"></h2>
   <div class="vl-ctl">
    <div class="vl-nav"><button class="btn" id="prev" type="button">← Назад</button><button class="btn pri" id="next" type="button">Далее →</button></div>
    <span class="vl-lab">Скорость</span><div class="seg" id="speed" role="group" aria-label="Скорость"></div>
    <label class="vl-auto"><input type="checkbox" id="auto"> Следующий урок сам</label>
   </div>
   <p class="vl-keys"><kbd>Пробел</kbd> пауза · <kbd>←</kbd> <kbd>→</kbd> ±5 с · <kbd>J</kbd> <kbd>L</kbd> ±10 с · <kbd>N</kbd> <kbd>P</kbd> урок · <kbd>&lt;</kbd> <kbd>&gt;</kbd> скорость · <kbd>F</kbd> экран · <kbd>1</kbd>–<kbd>{min(len(items), 9)}</kbd> урок по номеру</p>
  </div>
  {strip}
 </div>
 <aside class="vl-list"><h3>Уроки <span id="sum"></span></h3><ol id="list">{"".join(rows)}{end}</ol></aside>
</div>"""
    return body, "\n" + read(KIT / "lessons.css"), f'<script type="application/json" id="vl-data">{data}</script><script>{read(KIT / "lessons.js")}</script>'


def video_page(cfg, e, c, p, dest, style, cover):
    """video/index.html: a list of video files is a lesson player; a single file is a <video>, a YouTube/Rutube link an embed
    (a list with an embed shows its clips one under another)."""
    def player(v, title):
        src = v["src"] if URL.match(v["src"]) else "../" + urllib.parse.quote(v["src"])
        return (f'<video controls preload="metadata" src="{esc(src)}"></video>' if v["kind"] == "file" else
                f'<iframe src="{esc(v["src"])}" title="{esc(title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>')
    v, css, js = p["video"], "", ""
    strip, end, cp_css, cp_js = checkpoint(c, e)
    check, check_css = self_check(cfg, c, e, style)
    if v["kind"] == "list" and all(i["kind"] == "file" for i in v["items"]):
        body, css, js = lesson_player(e, c, v["items"], check + strip, end)
    else:
        body = (f'<div class="cs-video">{player(v, e["title"])}</div>' if v["kind"] != "list" else
                "".join(f'<div class="cs-video"><h2>{esc(i["title"])}</h2>{player(i, i["title"])}</div>' for i in v["items"])) + check + strip
    css, js = css + cp_css + check_css, js + cp_js
    (dest / "video").mkdir(exist_ok=True)
    (dest / "video" / "index.html").write_text(case_page(e, c, "video", body, style, cover, "../", css=css, js=js), encoding="utf-8")


def build_entry(cfg, c, e, dest, style, pdf, p=None):
    """Every case: the overview /<course>/<slug>/ (card, choice of materials) plus a page per material that needs one:
    notes/ (notes.md), cheatsheet/ (cheatsheet.md), slides/ (deck.html, or a prebuilt site/), pdf/ (the printed deck), doc/ ("file"), code/, video/;
    downloads ("downloads", committed *.pdf). Every page has the same header and switcher (case_chrome)."""
    if not e.get("href") or e.get("type") == "link": return
    d, slug = e["dir"], e["slug"]
    p = p or inspect_case(e, pdf)
    e["formats"], e["files"] = p["formats"], p["files"]
    code_dir = {p["code"]["name"]} if p["code"] and "dir" in p["code"] else set()
    deck_skip = code_dir | {x["src"] for x in (p["video"]["items"] if p["video"] and p["video"]["kind"] == "list" else [p["video"]] if p["video"] else []) if x["kind"] == "file" and not URL.match(x["src"])}
    copy_media(d, dest, code_dir)
    for f in set(p["files"].values()) | ({p["doc"]} if p["doc"] else set()): shutil.copy(d / f, dest)
    up = [(label, f"../{f}", True) for label, f in p["files"].items()]
    chrome = lambda active, prefix="../": case_chrome(e, c, active, prefix)
    if p["deck"]:
        pack_deck(d, dest / "slides", style, pdf=pdf and not p["committed"], name=slug, has_pdf=p["committed"],
                  title=e["title"], chrome=chrome("slides"), skip=deck_skip)
        if p["committed"]: shutil.copy(d / p["dpdf"], dest / "slides")
    if p["site"]:
        shutil.copytree(d / "site", dest / "slides" / "site")
        pack_frame(dest / "slides", style, e["title"], "site/index.html", chrome("slides"), "Презентация", up)
    if p["deck_pdf"]:  # the printed deck, read inside the site
        (dest / "pdf").mkdir()
        f = dest / "slides" / p["dpdf"]
        pack_frame(dest / "pdf", style, e["title"], f"../slides/{p['dpdf']}#view=FitH", chrome("pdf"),
                   f"{p['dpdf']} · {file_size(f)}", [("Скачать", f"../slides/{p['dpdf']}", True)])
    if p["doc"]:
        (dest / "doc").mkdir()
        if p["doc"].lower().endswith(".pdf"): src = f"../{p['doc']}#view=FitH"
        else: src = "https://view.officeapps.live.com/op/embed.aspx?src=" + urllib.parse.quote(f"https://{cfg['domain']}{e.get('base', '')}/{e['course']}/{slug}/{p['doc']}", safe="")
        pack_frame(dest / "doc", style, e["title"], src, chrome("doc"), f"{p['doc']} · {file_size(d / p['doc'])}", [("Скачать", f"../{p['doc']}", True)])
    toc, widgets = [], 0
    fix = ticket_fix(c, e)  # footer and hub table from tickets.json
    strip, _, cp_css, cp_js = checkpoint(c, e)
    if p["md"]:  # the konspekt lives in notes/, one level down: links written for the case folder get "../"
        body, toc = konspekt(d, style, p["md"], up="../", fix=fix)
        widgets = body.count("<iframe")
        side = toc_nav(toc)
        css = ("\n" + read(KIT / "notes.css") + (katex_css(cfg) if 'class="katex"' in body else ""))
        (dest / "notes").mkdir(exist_ok=True)
        (dest / "notes" / "index.html").write_text(
            case_page(e, c, "notes", f'<article class="nt-body">{body}</article>{strip}', style, None, "../", side=side, css=css + cp_css,
                      js=f"<script>{read(KIT / 'notes.js')}</script>{cp_js}"), encoding="utf-8")
    if p["cs"]:  # the cheat sheet: cards of the konspekt's definitions and formulas; its own page, printed as a dense A4 sheet
        body, ctoc = konspekt(d, style, p["cs"], up="../")
        side = toc_nav(ctoc)
        css = "\n" + read(KIT / "notes.css") + "\n" + read(KIT / "cheatsheet.css") + (katex_css(cfg) if 'class="katex"' in body else "")
        (dest / "cheatsheet").mkdir(exist_ok=True)
        (dest / "cheatsheet" / "index.html").write_text(
            case_page(e, c, "cheatsheet", f'<article class="nt-body cl">{body}</article>', style, None, "../", side=side, css=css,
                      js=f"<script>{read(KIT / 'notes.js')}</script>"), encoding="utf-8")
    cover = make_cover(e, dest, konspekt=bool(p["md"]))  # last: the konspekt page may be the card's only picture
    e["cover_name"] = cover
    text, css = "", ""
    if (d / "overview.md").is_file():  # the case's own words (shown above the materials; for a case without konspekt it is the page's text)
        text, _ = konspekt(d, style, "overview.md")
        css = "\n" + read(KIT / "notes.css") + (katex_css(cfg) if 'class="katex"' in text else "")
    below, js = "", ""
    if p["md"]:  # the konspekt is read on the overview itself, under the materials; notes/ stays as the standalone page
        inline, itoc = konspekt(d, style, p["md"], fix=fix)
        iside = toc_nav(itoc)
        css = "\n" + read(KIT / "notes.css") + (katex_css(cfg) if 'class="katex"' in inline + text else "")
        below = (f'<div class="cs-body{" has-side" if iside else ""}" id="konspekt">{iside}<main class="cs-main"><article class="nt-body">{inline}</article></main></div>')
        js = f"<script>{read(KIT / 'notes.js')}</script>"
    (dest / "index.html").write_text(case_page(e, c, "overview", overview_main(e, p, dest, toc, widgets, text, strip), style, cover, css=css + cp_css, js=js + cp_js, below=below), encoding="utf-8")
    if p["code"] and "dir" in p["code"]: code_page(e, c, p, dest, style, cover)
    if p["video"] and p["video"]["kind"] != "link": video_page(cfg, e, c, p, dest, style, cover)


def build_site(out, style=None, pdf=False):
    cfg = site_cfg(); style = style or cfg.get("style", "paper")
    out = Path(out)
    safe_out(CONTENT, out); fresh_out(out)
    (out / "assets").mkdir(parents=True); (out / MARK).write_text("")
    shutil.copy(ROOT / "assets" / "site.css", out / "assets" / "site.css")
    shutil.copy(KIT / "theme.css", out / "assets" / "theme.css")
    shutil.copytree(KIT / "katex" / "fonts", out / "assets" / "katex" / "fonts")
    courses = load_content()
    foot = f'<footer class="foot">{esc(cfg.get("footer", ""))}</footer>'
    for c in courses:
        inspected = {e["slug"]: inspect_case(e, pdf) for e in c["entries"] if e.get("href") and e.get("type") != "link"}
        for e in c["entries"]:
            if e["slug"] in inspected: e["formats"] = inspected[e["slug"]]["formats"]
        for e in c["entries"]:
            dest = out / e["base"].strip("/") / c["slug"] / e["slug"]
            build_entry(cfg, c, e, dest, style, pdf, inspected.get(e["slug"]))
            if not e.get("cover_name") and e.get("cover"): e["cover_name"] = make_cover(e, dest)  # planned/link cases
    # the main catalogue shows only what the owner reviewed; the rest is the beta catalogue at /beta/
    for base in ("", "/beta"):
        root = out / base.strip("/"); root.mkdir(parents=True, exist_ok=True)
        part = [dict(c, entries=[e for e in c["entries"] if e["base"] == base]) for c in courses]
        part = [c for c in part if c["entries"]]
        title = cfg["title"] + (" · beta" if base else "")
        head = f'<header class="hero"><h1><a href="{base}/">{esc(title)}</a></h1>{switch(base)}</header>'
        for c in part:
            (root / c["slug"]).mkdir(parents=True, exist_ok=True)
            (root / c["slug"] / "index.html").write_text(redirect(cfg, c, style, base), encoding="utf-8")
        (root / "index.html").write_text(page(cfg, title, head + f"<main>{catalogue(part) or '<p class="empty">Пока пусто.</p>'}</main>" + foot, style), encoding="utf-8")
    mark_beta(out / "beta")
    (out / "404.html").write_text(page(cfg, "Не найдено", f'<header class="hero"><h1><a href="/">{esc(cfg["title"])}</a></h1></header>'
                                       '<main><p>Такой страницы нет. <a href="/">На главную</a></p></main>', style), encoding="utf-8")
    if cfg.get("domain"): (out / "CNAME").write_text(cfg["domain"] + "\n")
    (out / ".nojekyll").write_text("")
    n = [e["base"] for c in courses for e in c["entries"]]
    print("site", out, n.count(""), "reviewed cases,", n.count("/beta"), "beta")


def new_entry(path, title, date="", event=""):
    """content/<course>/<entry>/ from kit/starter: konspekt, deck and a widget to replace, entry.json with the title."""
    dest = CONTENT / path
    if len(Path(path).parts) != 2: sys.exit("path must be <course>/<entry>, e.g. genomics/loter")
    if not (dest.parent / "course.json").exists(): sys.exit(f"{dest.parent}: no course.json; create the course first")
    if dest.exists(): sys.exit(f"{dest} exists")
    shutil.copytree(KIT / "starter", dest)
    e = {"title": title, "date": date, "event": event, "summary": ""}
    (dest / "entry.json").write_text(json.dumps({k: v for k, v in e.items() if v or k == "summary"}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(dest, "\nnext: write notes.md (konspekt), then deck.html; check with: uv run --with markdown python build.py entry", dest, "/tmp/" + dest.name)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("site"); s.add_argument("--out", default="_site"); s.add_argument("--pdf", action="store_true"); s.add_argument("--style")
    d = sub.add_parser("deck"); d.add_argument("src"); d.add_argument("out"); d.add_argument("--pdf", action="store_true"); d.add_argument("--style", default="paper")
    m = sub.add_parser("entry", help="konspekt + slides of one folder, as on the site"); m.add_argument("src"); m.add_argument("out")
    m.add_argument("--pdf", action="store_true"); m.add_argument("--style", default="paper")
    n = sub.add_parser("new", help="start a material from kit/starter"); n.add_argument("path", help="<course>/<entry>"); n.add_argument("title")
    n.add_argument("--date", default=""); n.add_argument("--event", default="")
    a = ap.parse_args()
    if a.cmd == "new": new_entry(a.path, a.title, a.date, a.event)
    elif a.cmd == "site": build_site(a.out, a.style, a.pdf)
    elif a.cmd == "deck": print(pack_deck(a.src, a.out, a.style, a.pdf, home="/"))
    else:
        src = Path(a.src); e = json.loads(read(src / "entry.json")) if (src / "entry.json").exists() else {}
        e = {"title": src.name, "type": "", **e, "dir": src, "slug": src.name, "course": "", "href": "."}
        build_entry(site_cfg(), {"slug": "", "title": "Материалы"}, e, Path(a.out), a.style, a.pdf); print(Path(a.out) / "index.html")


if __name__ == "__main__":
    main()
