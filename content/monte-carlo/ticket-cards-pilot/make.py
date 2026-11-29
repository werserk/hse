#!/usr/bin/env python3
"""Ticket-card pilot (owner ask 2026-11-29): one question, three layouts.

Source: q-<id>.md here (wording, checklist, model answer; syntax in its header comment), ../tickets.json (the 32 questions),
the chapter konspekt (block labels such as «опр. 2.1»). Output: ../ticket-cards-{a,b,c}/notes.md. Styles and script: cards.css,
cards.js, inlined by build.py through <link>/<script src>. Run: python3 content/monte-carlo/ticket-cards-pilot/make.py
"""
import json, math, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
COURSE = HERE.parent
SHARED = "../ticket-cards-pilot"
KIND = {"def": "Определения", "thm": "Утверждения и формулы", "fig": "Нарисовать", "ex": "Примеры"}
TAG = {"def": "опр.", "thm": "утв.", "fig": "рис.", "ex": "пример"}
SHORT = {"Определение": "опр.", "Теорема": "теор.", "Утверждение": "утв.", "Пример": "пр.", "Замечание": "зам.", "Следствие": "след."}
VARIANTS = {"a": "аккордеон по билетам", "b": "пошаговая самопроверка", "c": "открытый лист"}


def read(p): return Path(p).read_text(encoding="utf-8")


def chapters():
    """{chapter number: (slug, title)} from the course's numbered cases."""
    out = {}
    for d in sorted(COURSE.iterdir()):
        if (d / "entry.json").exists():
            e = json.loads(read(d / "entry.json"))
            if str(e.get("number", "")).isdigit(): out[int(e["number"])] = (d.name, e["title"])
    return out


def labels(slug):
    """Block id → «опр. 2.1» from a chapter konspekt."""
    md = read(COURSE / slug / "notes.md")
    return {i: f"{SHORT.get(w, w.lower())} {n}" for i, w, n in
            re.findall(r'<div class="blk \w+" id="([^"]+)" markdown>\s*\*\*(\S+) (\d+\.\d+)\*\*', md)}


def parse(path):
    """q-<id>.md → {chapter, wording, source, plan, parts: [{id, title, items: [{id, kind, lv, anchor, text}], answer}]}."""
    text = re.sub(r"(?s)<!--.*?-->", "", read(path))
    q = {"parts": []}; cur = None; key = None
    for line in text.splitlines():
        m = re.match(r"@(\w+)\s*(.*)$", line)
        if m:
            tag, rest = m.groups()
            if tag == "part":
                pid, title = rest.split(" ", 1)
                cur = {"id": pid, "title": title, "items": [], "answer": ""}; q["parts"].append(cur); key = None
            elif tag == "answer": key = "answer"
            elif tag in ("fig", "extra", "endextra"): cur["answer"] += f"\n@{tag} {rest}\n"
            elif tag in ("chapter", "source", "plan"): q[tag] = rest.strip(); key = None
            else: q[tag] = rest.strip(); key = tag
            continue
        it = re.match(r"- (def|thm|fig|ex) (core|plus) (\S+) \| (.+)$", line)
        if it and cur is not None and key is None:
            k, lv, a, t = it.groups()
            cur["items"].append({"id": f"{cur['id']}-{len(cur['items']) + 1}", "kind": k, "lv": lv, "anchor": a, "text": t})
        elif key == "answer": cur["answer"] += line + "\n"
        elif key: q[key] = (q[key] + " " + line).strip()
    return q


# ── figures (static SVG, colours from the site theme via cards.css) ──────────────────────────────────────────────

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


def fig_density():
    s = []
    X = lambda t, o: o + 30 + t / 1.2 * 225
    Yd = lambda y: 180 - y / 4.3 * 160; Yf = lambda y: 180 - y * 150
    ts = [i / 100 * 1.2 for i in range(101)]
    for o in (0, 285):
        s.append(f'<line class="fx-ax" x1="{o + 25}" y1="180" x2="{o + 262}" y2="180"/><line class="fx-ax" x1="{o + 30}" y1="185" x2="{o + 30}" y2="15"/>')
        for t, lab in [(0, "0"), (0.25, "0,25"), (1, "1")]:
            s.append(f'<text class="fx-t" x="{X(t, o):.1f}" y="197" text-anchor="middle">{lab}</text>')
    area = [(X(0, 0), 180)] + [(X(t, 0), Yd(4 * math.exp(-4 * t))) for t in [i / 40 * 0.25 for i in range(41)]] + [(X(0.25, 0), 180)]
    s.append(f'<path class="fx-area" d="{_path(area)} Z"/>')
    s.append(f'<path class="fx-ln" d="{_path([(X(t, 0), Yd(4 * math.exp(-4 * t))) for t in ts])}"/>')
    s.append(f'<text class="fx-t" x="22" y="{Yd(4) + 4:.1f}" text-anchor="end">4</text><line class="fx-ax" x1="26" y1="{Yd(4):.1f}" x2="34" y2="{Yd(4):.1f}"/>')
    s.append(f'<text class="fx-a" x="{X(0.3, 0):.1f}" y="{Yd(1.6):.1f}">площадь ≈ 0,632</text>')
    s.append(f'<text class="fx-t" x="{X(1.2, 0):.1f}" y="30" text-anchor="end">плотность f(t)</text>')
    s.append(f'<path class="fx-ln" d="{_path([(X(t, 285), Yf(1 - math.exp(-4 * t))) for t in ts])}"/>')
    y = Yf(1 - math.exp(-1))
    s.append(f'<line class="fx-guide" x1="{X(0.25, 285):.1f}" y1="180" x2="{X(0.25, 285):.1f}" y2="{y:.1f}"/>'
             f'<line class="fx-guide" x1="{285 + 30}" y1="{y:.1f}" x2="{X(0.25, 285):.1f}" y2="{y:.1f}"/>')
    s.append(f'<line class="fx-bar" x1="{285 + 30}" y1="180" x2="{285 + 30}" y2="{y:.1f}"/>')
    s.append(f'<text class="fx-a" x="{285 + 36}" y="{y - 8:.1f}">0,632</text>')
    s.append(f'<text class="fx-t" x="{285 + 22}" y="{Yf(1) + 4:.1f}" text-anchor="end">1</text><line class="fx-ax" x1="{285 + 26}" y1="{Yf(1):.1f}" x2="{285 + 34}" y2="{Yf(1):.1f}"/>')
    s.append(f'<text class="fx-t" x="{X(1.2, 285):.1f}" y="{Yf(0.3):.1f}" text-anchor="end">функция распределения F(t)</text>')
    return (f'<svg viewBox="0 0 560 205" role="img" aria-label="Плотность и функция распределения времени ожидания">{"".join(s)}</svg>',
            "Время ожидания $T$ (дни). Слева плотность $4e^{-4t}$: вероятность $P(T\\le0{,}25)$ — закрашенная площадь. Справа $F_T$: та же вероятность — высота $F_T(0{,}25)$.")


def fig_vw():
    X = lambda v: 140 + v * 85; Y = lambda w: 150 - w * 110
    s = [f'<line class="fx-ax" x1="20" y1="150" x2="262" y2="150"/><line class="fx-ax" x1="140" y1="158" x2="140" y2="15"/>']
    vs = [i / 50 * 1.3 - 1.3 for i in range(101)]
    s.append(f'<path class="fx-guide" d="{_path([(X(v), Y(v * v)) for v in vs])}"/>')
    s.append(f'<line class="fx-bar" x1="25" y1="{Y(2 / 3):.1f}" x2="255" y2="{Y(2 / 3):.1f}"/>')
    for v in (-1, 0, 1):
        s.append(f'<circle class="fx-dot" cx="{X(v)}" cy="{Y(v * v)}" r="6"/><text class="fx-t" x="{X(v) + (10 if v >= 0 else -10)}" y="{Y(v * v) - 8}" text-anchor="{"start" if v >= 0 else "end"}">1/3</text>')
        s.append(f'<text class="fx-t" x="{X(v)}" y="168" text-anchor="middle">{v if v >= 0 else "−1"}</text>')
    s.append(f'<text class="fx-a" x="258" y="{Y(2 / 3) - 6:.1f}" text-anchor="end">лучшая прямая: наклон 0</text>')
    s.append('<text class="fx-t" x="262" y="146" text-anchor="end">V</text><text class="fx-t" x="146" y="22">W</text>')
    return (f'<svg viewBox="0 0 270 175" role="img" aria-label="Три точки пары V, W">{"".join(s)}</svg>',
            "Пара $(V,W)$: три равновероятные точки на параболе $W=V^2$. Связь есть, но лучшая прямая горизонтальна, поэтому $\\mathrm{Cov}(V,W)=0$.")


FIGS = {"cdf-steps": fig_cdf_steps, "density": fig_density, "vw": fig_vw}


def figure(name, small=False):
    svg, cap = FIGS[name]()
    return f'<figure class="tk-fig{" small" if small else ""}">{svg}<figcaption>{cap}</figcaption></figure>'


def answer_md(part):
    md = re.sub(r"(?m)^@fig (\S+)\s*$", lambda m: figure(m[1], m[1] == "vw"), part["answer"].strip())
    md = re.sub(r"(?m)^@extra\s*$", '<div class="tk-extra" markdown="1">\n<p class="tk-xl">Если спросят · сверх минимума</p>\n', md)
    return re.sub(r"(?m)^@endextra\s*$", "\n</div>", md)


# ── pieces shared by the variants ─────────────────────────────────────────────────────────────────────────────

def ref(q, it, lab):
    a = it["anchor"]
    return f'<a class="tk-ref" href="../{q["chapter"]}/#{a}" title="Где это в главе">{lab.get(a, a)}</a>'


def item_li(q, it, lab, qid, cls="tk-it", tag=False):
    plus = '<span class="tk-plus" title="Сверх минимума: скажи, если остаётся время">плюс</span>' if it["lv"] == "plus" else ""
    kind = f'<span class="tk-kind k-{it["kind"]}">{TAG[it["kind"]]}</span>' if tag else ""
    return (f'<li class="{cls} lv-{it["lv"]}"><label><input type="checkbox" data-q="{qid}" data-it="{it["id"]}" data-lv="{it["lv"]}">'
            f'{kind}<span class="tk-tx">{it["text"]}</span></label>{plus}{ref(q, it, lab)}</li>')


def wording(q, qid):
    return (f'<div class="tk-word"><p class="tk-lbl">Вопрос {qid} · формулировка лектора</p><p class="tk-q">{q["wording"]}</p>'
            f'<p class="tk-src">{q["source"]}</p></div>')


USE = ('<p class="tk-use"><b>Как пользоваться.</b> Сначала ответь сам — вслух или на бумаге. Потом отметь в чеклисте всё, что назвал: '
       'неотмеченное и есть пробелы. Затем сверься с образцовым ответом.</p>')


def progress(qid):
    return (f'<div class="tk-prog"><span class="tk-bar"><i data-bar="{qid}"></i></span><span data-prog="{qid}">…</span>'
            f'<button type="button" class="tk-btn" data-reset="{qid}">Сбросить отметки</button></div>')


def checklist_by_kind(q, lab, qid, cols=False):
    items = [it for p in q["parts"] for it in p["items"]]
    groups = "".join(f'<div class="tk-grp"><p class="tk-gh">{KIND[k]}</p><ul>{"".join(item_li(q, it, lab, qid) for it in items if it["kind"] == k)}</ul></div>'
                     for k in KIND if any(it["kind"] == k for it in items))
    return (f'<div class="tk-check{" cols" if cols else ""}"><p class="tk-lbl">Что должно быть в ответе</p>{progress(qid)}'
            f'<div class="tk-grps">{groups}</div></div>')


def missing(qid):
    return (f'<details class="tk-miss" data-q="{qid}"><summary>Пробелы: <b class="tk-mn"></b> '
            f'обязательных пунктов не отмечено</summary><ul></ul>'
            f'<p class="tk-all">Всё обязательное отмечено.</p></details>')


def answer_parts(q, lab, chips=False):
    out = []
    for i, p in enumerate(q["parts"], 1):
        rc = ""
        if chips:
            rc = '<p class="tk-rc">' + " ".join(ref(q, it, lab) for it in p["items"] if it["kind"] != "fig") + "</p>"
        out.append(f'<div class="tk-part" markdown="1">\n<p class="tk-ph"><span>{i}</span> {p["title"]}</p>{rc}\n\n{answer_md(p)}\n\n</div>')
    return "\n\n".join(out)


def ch_links(qq, chs):
    """Chapter links of one question from tickets.json."""
    out = []
    for n in qq["chapters"] + qq.get("also", []):
        if n in chs:
            extra = " (дополняет)" if n in qq.get("also", []) else ""
            out.append(f'<a class="tk-ch" data-ch="{n}" href="../{chs[n][0]}/" title="{chs[n][1]}">гл. {n}{extra}</a>')
    return " ".join(out)


def pilot_note(v):
    others = " · ".join(f'<a href="../ticket-cards-{k}/"{" class=on" if k == v else ""}>{k.upper()}: {d}</a>' for k, d in VARIANTS.items())
    return (f'<div class="pl-note"><p><b>Пилот формата вопроса билета — вариант {v.upper()}.</b> Варианты: {others}.</p>'
            '<p>Полностью заполнен только вопрос 1.1. У остальных 31 вопроса пока только тема (своими словами) и ссылка на главу, как в '
            '<a href="../kr2-practice/#тир-1-билеты">хабе</a>. Отметки чеклиста хранятся в этом браузере и общие для трёх вариантов; '
            '«гл. N ✓» — глава отмечена кнопкой «Глава пройдена».</p></div>')


def head(v):
    return f'<link rel="stylesheet" href="{SHARED}/cards.css">\n\n{pilot_note(v)}\n\n'


def tail(): return f'\n\n<script src="{SHARED}/cards.js"></script>\n'


def by_ticket(t):
    out = {}
    for qq in t["questions"]: out.setdefault(int(qq["id"].split(".")[0]), []).append(qq)
    return out


# ── the three variants ────────────────────────────────────────────────────────────────────────────────────────

def variant_a(t, cards, chs, lab):
    """A: the 32 questions as rows under «Билет N» headings (the contents on the left is the ticket index); a row with a card opens."""
    out = [head("a"), '<div class="tq-list" markdown="1">\n']
    for n, qs in by_ticket(t).items():
        out.append(f"## Билет {n}\n")
        for qq in qs:
            qid = qq["id"]; q = cards.get(qid)
            if q:
                out.append(f'<details class="tq has-card" id="q-{qid.replace(".", "-")}" markdown="1"><summary><span class="tq-id">{qid}</span>'
                           f'<span class="tq-t">{qq["topic"]}</span><span class="tq-n" data-prog="{qid}">…</span></summary>\n\n'
                           f'{wording(q, qid)}\n\n{USE}\n\n{checklist_by_kind(q, lab, qid)}\n\n{missing(qid)}\n\n'
                           f'<details class="tk-ans" markdown="1"><summary>Образцовый ответ — открой после своего</summary>\n\n'
                           f'<p class="tk-plan">{q["plan"]}</p>\n\n{answer_parts(q, lab)}\n\n</details>\n\n</details>\n')
            else:
                out.append(f'<div class="tq stub"><span class="tq-id">{qid}</span><span class="tq-t">{qq["topic"]}'
                           f'{" — " + qq["note"] if qq.get("note") else ""}</span><span class="tq-c">{ch_links(qq, chs)}</span></div>\n')
    out.append("\n</div>")
    return "\n".join(out) + tail()


def variant_b(t, cards, chs, lab):
    """B: a 16×2 grid of all questions on top; the card is the answer plan, step by step: tick the step's items, open «Как сказать»."""
    rows = []
    for n, qs in by_ticket(t).items():
        cells = []
        for qq in qs:
            qid = qq["id"]
            if qid in cards:
                cells.append(f'<a class="tg-q has-card" href="#q-{qid.replace(".", "-")}"><b>{qid}</b> {qq["topic"]}'
                             f'<span class="tk-bar"><i data-bar="{qid}"></i></span></a>')
            else:
                cells.append(f'<span class="tg-q"><b>{qid}</b> {qq["topic"]}<span class="tq-c">{ch_links(qq, chs)}</span></span>')
        rows.append(f'<div class="tg-r"><span class="tg-n">{n}</span>{"".join(cells)}</div>')
    out = [head("b"), "## Все вопросы\n",
           f'<div class="tg"><div class="tg-r tg-hd"><span class="tg-n">Билет</span><span>Вопрос 1</span><span>Вопрос 2</span></div>{"".join(rows)}</div>\n']
    for qid, q in cards.items():
        qq = next(x for x in t["questions"] if x["id"] == qid)
        cid = f'q-{qid.replace(".", "-")}'
        out.append(f"## {qid} · {qq['topic']}\n")
        steps = []
        for i, p in enumerate(q["parts"], 1):
            steps.append(f'<div class="st" markdown="1">\n<div class="st-h"><span class="st-n">{i}</span><span class="st-t">{p["title"]}</span>'
                         f'<span class="st-p">0/{len(p["items"])}</span></div><ul class="st-items">{"".join(item_li(q, it, lab, qid, "st-it", True) for it in p["items"])}</ul>\n\n'
                         f'<details class="st-ans" markdown="1"><summary>Как сказать</summary>\n\n{answer_md(p)}\n\n</details>\n\n</div>')
        out.append(f'<div class="tb-card" id="{cid}" markdown="1">\n\n{wording(q, qid)}\n\n{USE}\n\n'
                   f'<p class="tk-lbl">План ответа: {len(q["parts"])} шагов</p>\n\n{progress(qid)}\n\n'
                   f'<p class="tb-legend"><span class="tk-kind k-def">опр.</span> определение · <span class="tk-kind k-thm">утв.</span> утверждение или формула · '
                   f'<span class="tk-kind k-fig">рис.</span> нарисовать · <span class="tk-kind k-ex">пример</span> · <span class="tk-plus">плюс</span> сверх минимума</p>\n\n'
                   + "\n\n".join(steps) +
                   f'\n\n<p class="tb-tools"><button type="button" class="tk-btn" data-openall="{cid}">Раскрыть весь ответ</button></p>\n\n{missing(qid)}\n\n</div>\n')
    return "\n".join(out) + tail()


def variant_c(t, cards, chs, lab):
    """C: an index table of all questions; the card is open, as a printable sheet: checklist in columns, the whole answer below."""
    rows = []
    for qq in t["questions"]:
        qid = qq["id"]
        q_cell = (f'<a href="#q-{qid.replace(".", "-")}">{qq["topic"]}</a>' if qid in cards else qq["topic"]) + (f' — {qq["note"]}' if qq.get("note") else "")
        prog = f'<span data-prog="{qid}">…</span>' if qid in cards else '<span class="tc-none">—</span>'
        rows.append(f'<tr{" class=has-card" if qid in cards else ""}><td class="tc-id">{qid}</td><td>{q_cell}</td><td>{ch_links(qq, chs)}</td><td>{prog}</td></tr>')
    out = [head("c"), "## Все вопросы\n",
           f'<div class="tc"><table><thead><tr><th>№</th><th>Вопрос</th><th>Главы</th><th>Чеклист</th></tr></thead><tbody>{"".join(rows)}</tbody></table></div>\n']
    for qid, q in cards.items():
        qq = next(x for x in t["questions"] if x["id"] == qid)
        out.append(f"## {qid} · {qq['topic']}\n")
        out.append(f'<div class="tc-card" id="q-{qid.replace(".", "-")}" markdown="1">\n\n{wording(q, qid)}\n\n{USE}\n\n'
                   f'{checklist_by_kind(q, lab, qid, cols=True)}\n\n<p class="tb-tools"><button type="button" class="tk-btn" data-print>Печать листа</button></p>\n\n'
                   f'<p class="tk-lbl">Образцовый ответ</p>\n\n<p class="tk-plan">{q["plan"]}</p>\n\n{answer_parts(q, lab, chips=True)}\n\n</div>\n')
    return "\n".join(out) + tail()


def main():
    t = json.loads(read(COURSE / "tickets.json"))
    chs = chapters()
    cards = {p.stem[2:]: parse(p) for p in sorted(HERE.glob("q-*.md"))}
    lab = {}
    for q in cards.values(): lab.update(labels(q["chapter"]))
    missing_ids = [it["anchor"] for q in cards.values() for p in q["parts"] for it in p["items"] if it["anchor"] not in lab]
    if missing_ids: raise SystemExit(f"anchors not found in the chapter konspekt: {missing_ids}")
    for v, fn in (("a", variant_a), ("b", variant_b), ("c", variant_c)):
        d = COURSE / f"ticket-cards-{v}"; d.mkdir(exist_ok=True)
        (d / "notes.md").write_text("<!-- Generated by ../ticket-cards-pilot/make.py from ../ticket-cards-pilot/q-*.md; edit the source, not this file. -->\n"
                                    + fn(t, cards, chs, lab), encoding="utf-8")
        print(d / "notes.md")


if __name__ == "__main__":
    main()
