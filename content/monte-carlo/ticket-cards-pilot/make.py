#!/usr/bin/env python3
"""Ticket-card pilot (owner, 2026-11-29): a question is a short hint (what to tell) and each hint opened up in a few lines.

Source: q-<id>.md here (syntax in its header comment), ../tickets.json (the 32 questions), the chapter konspekt (block labels
such as «опр. 2.1»). Output: ../ticket-cards/notes.md. Styles: cards.css, inlined by build.py through <link>.
Run: python3 content/monte-carlo/ticket-cards-pilot/make.py   (… --anchors <slug> lists the anchors of a chapter)
"""
import json, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
COURSE = HERE.parent
OUT = COURSE / "ticket-cards"
SHORT = {"Определение": "опр.", "Теорема": "теор.", "Утверждение": "утв.", "Пример": "пр.", "Замечание": "зам.", "Следствие": "след."}


def read(p): return Path(p).read_text(encoding="utf-8")


def chapters():
    """{chapter number: (slug, title)} from the course's numbered cases."""
    out = {}
    for d in sorted(COURSE.iterdir()):
        if (d / "entry.json").exists():
            e = json.loads(read(d / "entry.json"))
            if str(e.get("number", "")).isdigit(): out[int(e["number"])] = (d.name, e["title"])
    return out


def _plain(s):
    """Markdown inline → plain text, as the toc extension sees a heading."""
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    return "".join(x if x.startswith("$") else re.sub(r"[*_`]", "", x) for x in re.split(r"(\$[^$]*\$)", s)).strip()


def _slug(s):  # python-markdown toc.slugify_unicode
    return re.sub(r"[-\s]+", "-", re.sub(r"[^\w\s-]", "", s).strip().lower())


def labels(slug):
    """Anchor → link label, from a chapter konspekt. Three kinds of anchor:
    a numbered block id (<div class="blk …" id=…> **Теорема 3.5**) → «теор. 3.5»;
    a paragraph id (attr_list line «{: #id }» closing a paragraph that opens with **Lead-in.**) → «разд. 4, lead-in»;
    a heading id as the toc extension makes it (unique suffixes ignored) → «разд. 2»."""
    md = read(COURSE / slug / "notes.md")
    out = {i: f"{SHORT.get(w, w.lower())} {n}" for i, w, n in
           re.findall(r'<div class="blk \w+" id="([^"]+)" markdown>\s*\*\*(\S+) (\d+\.\d+)\*\*', md)}
    sec = ""
    for para in re.split(r"\n\s*\n", re.sub(r"(?s)<!--.*?-->", "", md)):
        h = re.match(r"(#{2,3}) (.+)", para.strip())
        if h:
            t = _plain(h[2]); n = re.match(r"(\d+)\.\s", t)
            if len(h[1]) == 2: sec = f"разд. {n[1]}" if n else f"«{t}»"
            out.setdefault(_slug(t), sec)
            continue
        a = re.search(r"\{:\s*#([\w-]+)\s*\}\s*$", para)
        if a:
            lead = re.match(r"\s*\*\*(.+?)\*\*", para)
            name = _plain(lead[1]).rstrip(".:") if lead else ""
            name = name[0].lower() + name[1:] if name[:1].isupper() and not name[1:2].isupper() else name
            out[a[1]] = f"{sec}, {name}" if name and sec.startswith("разд.") else name or sec
    return out


def target(q, a):
    """Anchor «id» (in the card's @chapter) or «slug#id» → (slug, id)."""
    return tuple(a.split("#", 1)) if "#" in a else (q["chapter"], a)


def parse(path):
    """q-<id>.md → {chapter, wording, source, hint: [{anchor, name, body}], more: [...]}."""
    text = re.sub(r"(?s)<!--.*?-->", "", read(path))
    q = {"hint": [], "more": []}; cur = None; key = None
    for line in text.splitlines():
        m = re.match(r"@(hint|more) (\S+) \| (.+)$", line)
        if m:
            cur = {"anchor": m[2], "name": m[3], "body": ""}; q[m[1]].append(cur); key = None; continue
        m = re.match(r"@(chapter|source|wording|same)\s*(.*)$", line)
        if m:
            q[m[1]] = m[2].strip(); key = m[1] if m[1] == "wording" else None; cur = None; continue
        if key: q[key] = (q[key] + " " + line).strip() if line.strip() else q[key]
        elif cur is not None: cur["body"] += line + "\n"
    return q


# ── figure (static SVG, colours from the site theme via cards.css) ───────────────────────────────────────────────

def _path(pts): return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)


def fig_cdf_steps():
    X = lambda x: 50 + (x + 0.7) / 4.6 * 490; Y = lambda y: 180 - y * 155
    F = [0, 0.512, 0.896, 0.992, 1]
    s = ['<line class="fx-ax" x1="40" y1="180" x2="545" y2="180"/><line class="fx-ax" x1="{0:.1f}" y1="185" x2="{0:.1f}" y2="15"/>'.format(X(0))]
    xs = [-0.7, 0, 1, 2, 3, 3.9]
    for i in range(5):
        s.append(f'<line class="fx-ln" x1="{X(xs[i]):.1f}" y1="{Y(F[i]):.1f}" x2="{X(xs[i + 1]):.1f}" y2="{Y(F[i]):.1f}"/>')
    for k in range(4):
        s.append(f'<line class="fx-guide" x1="{X(k):.1f}" y1="{Y(F[k]):.1f}" x2="{X(k):.1f}" y2="{Y(F[k + 1]):.1f}"/>')
        s.append(f'<circle class="fx-open" cx="{X(k):.1f}" cy="{Y(F[k]):.1f}" r="4"/><circle class="fx-dot" cx="{X(k):.1f}" cy="{Y(F[k + 1]):.1f}" r="4.5"/>')
        s.append(f'<text class="fx-t" x="{X(k):.1f}" y="198" text-anchor="middle">{k}</text>')
    for i, lab in [(1, "0,512"), (2, "0,896"), (3, "0,992"), (4, "1")]:
        s.append(f'<text class="fx-t" x="{(X(xs[i]) + X(xs[i + 1])) / 2:.1f}" y="{Y(F[i]) - 8:.1f}" text-anchor="middle">{lab}</text>')
    s.append(f'<text class="fx-a" x="{X(1) + 8:.1f}" y="{(Y(F[1]) + Y(F[2])) / 2 + 4:.1f}">скачок 0,384 = P(X = 1)</text>')
    s.append(f'<text class="fx-t" x="548" y="176" text-anchor="end">x</text><text class="fx-t" x="{X(0) + 6:.1f}" y="18">F(x)</text>')
    return (f'<svg viewBox="0 0 560 205" role="img" aria-label="Ступенчатая функция распределения числа заразившихся">{"".join(s)}</svg>',
            "Функция распределения числа заразившихся. В точке скачка закрашено верхнее значение: $F_X$ непрерывна справа; высота скачка — вероятность значения.")


FIGS = {"cdf-steps": fig_cdf_steps}


def figure(name):
    svg, cap = FIGS[name]()
    return f'<figure class="tk-fig">{svg}<figcaption>{cap}</figcaption></figure>'


def body(item):
    return re.sub(r"(?m)^@fig (\S+)\s*$", lambda m: figure(m[1]), item["body"].strip())


def point(q, it, lab, n=None):
    a = it["anchor"]
    num = f'<span class="hn-n">{n}</span>' if n else ""
    slug, aid = target(q, a)
    ref = f'<p class="hn-ref"><a href="../{slug}/#{aid}">{lab.get((slug, aid), aid)} в главе</a></p>'
    return (f'<details class="hn" markdown="1"><summary>{num}<span class="hn-t">{it["name"]}</span></summary>\n\n'
            f'{body(it)}\n\n{ref}\n\n</details>')


def items(n):
    w = "пункт" if n % 10 == 1 and n % 100 != 11 else "пункта" if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else "пунктов"
    return f"{n} {w}"


def card(q, qid, lab):
    hints = "\n\n".join(point(q, it, lab, i) for i, it in enumerate(q["hint"], 1))
    more = "\n\n".join(point(q, it, lab) for it in q["more"])
    return (f'<div class="tk-word"><p class="tk-lbl">Формулировка лектора</p><p class="tk-q">{q["wording"]}</p>'
            f'</div>\n\n'
            f'<details class="tk-sec" markdown="1"><summary>Подсказка: что рассказать <span>{items(len(q["hint"]))}</span></summary>\n\n'
            f'<div class="hn-list" markdown="1">\n\n{hints}\n\n</div>\n\n</details>\n\n'
            f'<details class="tk-sec" markdown="1"><summary>Ещё по теме, если спросят <span>{items(len(q["more"]))}</span></summary>\n\n'
            f'<div class="hn-list more" markdown="1">\n\n{more}\n\n</div>\n\n</details>')


def ch_links(qq, chs):
    out = []
    for n in qq["chapters"] + qq.get("also", []):
        if n in chs:
            out.append(f'<a class="tk-ch" href="../{chs[n][0]}/" title="{chs[n][1]}">гл. {n}</a>')
    return " ".join(out)


def page(t, cards, chs, lab):  # cards: id -> parsed question
    out = ['<link rel="stylesheet" href="../ticket-cards-pilot/cards.css">\n']
    tickets = {}
    for qq in t["questions"]: tickets.setdefault(int(qq["id"].split(".")[0]), []).append(qq)
    for n, qs in tickets.items():
        out.append(f"## Билет {n}\n")
        for qq in qs:
            qid = qq["id"]; q = cards.get(qid)
            twin = next((k for k, c in cards.items() if qid in c.get("same", "").split()), None)
            if twin:
                out.append(f'<div class="tq stub"><span class="tq-id">{qid}</span><span class="tq-t">{qq["topic"]} — '
                           f'<a href="#q-{twin.replace(".", "-")}">тот же вопрос, что {twin}</a></span></div>\n')
            elif q:
                out.append(f'<details class="tq has-card" id="q-{qid.replace(".", "-")}" open markdown="1"><summary><span class="tq-id">{qid}</span>'
                           f'<span class="tq-t">{qq["topic"]}</span></summary>\n\n{card(q, qid, lab)}\n\n</details>\n')
            else:
                out.append(f'<div class="tq stub"><span class="tq-id">{qid}</span><span class="tq-t">{qq["topic"]}'
                           f'{" — " + qq["note"] if qq.get("note") else ""}</span><span class="tq-c">{ch_links(qq, chs)}</span></div>\n')
    src = sorted({q["source"] for q in cards.values()})
    out.append("## Источники\n\n" + "\n".join(f"- {x}" for x in src) + "\n")
    return "\n".join(out)


def main():
    t = json.loads(read(COURSE / "tickets.json"))
    cards = {p.stem[2:]: parse(p) for p in sorted(HERE.glob("q-*.md"))}
    lab = {}
    for slug in {target(q, it["anchor"])[0] for q in cards.values() for it in q["hint"] + q["more"]}:
        lab.update({(slug, i): v for i, v in labels(slug).items()})
    bad = [it["anchor"] for q in cards.values() for it in q["hint"] + q["more"] if target(q, it["anchor"]) not in lab]
    if bad: raise SystemExit(f"anchors not found in the chapter konspekt: {bad}")
    OUT.mkdir(exist_ok=True)
    (OUT / "notes.md").write_text("<!-- Generated by ../ticket-cards-pilot/make.py from ../ticket-cards-pilot/q-*.md; edit the source, not this file. -->\n"
                                  + page(t, cards, chapters(), lab), encoding="utf-8")
    print(OUT / "notes.md")


if __name__ == "__main__":
    import sys
    if sys.argv[1:2] == ["--anchors"]:  # list a chapter's anchors: make.py --anchors <slug>
        for k, v in labels(sys.argv[2]).items(): print(f"{k}\t{v}")
    else:
        main()
