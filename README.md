# hse.werserk.dev

Public catalogue of Maxim Kirilyuk's materials for HSE courses: talks, slides, notes, exam prep.
Every push to `main` builds and deploys the site with GitHub Pages (`.github/workflows/pages.yml`).
DNS: Cloudflare CNAME `hse` → `werserk.github.io` (DNS-only). Design note and history:
`genomics` workspace, `docs/interactive-materials.md`.

## Layout

```
site.json                          site title, domain, style (paper | hse | coal), footer
content/<course>/course.json       {"title", "full" (shown in the ? badge), "order"}
content/<course>/tickets.json      optional: colloquium ticket questions → chapters (§ Tickets)
content/<course>/<case>/entry.json  a case; schema below
build.py                           site + deck builder (stdlib; Chrome for PDF)
kit/                               theme.css (tokens), head.css (case header), deck.css/js (slides), frame.js (header over a site/document),
                                   checkpoint.css/js (the chapter checkpoint strip),
                                   notes.css/js (konspekt), starter/ (template for `build.py new`)
tools/covers/cover.py              braille cover for a case: `uv run --with numpy --with pillow python tools/covers/cover.py content/<course>/<case>`
                                   (or `--all-missing`; `--topic`, `--scene strands|tree|flow|walks|lattice`); writes cover.webp
AGENTS.md                          how to make a material (workflow for agents)
assets/                            catalogue CSS/JS
```

URL of a case: `https://hse.werserk.dev/<course>/<case>/`.

## Cases and materials

How to make a case, the folder layout and the workflow: `AGENTS.md`. A catalogue card is a **case** («кейс»): one folder `content/<course>/<case>/` with an `entry.json`. The things inside a case
are its **materials** (formats): konspekt, slides, speaker mode, PDF, document, code, video. The home page has one section per
subject (`course.json`) with a card per case: a preview and the title, with the number above it. A subject has no page of
its own: `/<course>/` redirects to its section on the home page.

A case lives at `/<course>/<case>/` and its page is the **overview**: the branded card (cover, number, subject, title, date,
status, summary), a tile per material with what it holds («22 слайда», «19 виджетов · 5 разделов»), files and links, and below them
the konspekt itself, rendered inline with its contents on the side (`notes/` keeps the standalone copy). An optional `overview.md` (Markdown, as the konspekt) is shown above the tiles. Only the materials that
exist get a tile. Each material has its own URL, and **every page has the same header**: back arrow, number · subject, date,
status, the title underlined, and the switcher (Обзор · Конспект · Слайды …). `kit/head.css` styles it and `case_chrome()` in
`build.py` renders it once for every page type (konspekt, slides, PDF, document, code, video). Slides and the PDF are read inside
the page, under that header; a tab marked ↗ (speaker mode, outside links) opens a new window.
Old links `/<course>/<case>/#anchor` (konspekt sections) forward to `notes/#anchor`.

| Material (tab) | Appears when | URL under `/<course>/<case>/` |
|---|---|---|
| Обзор | always | `/` |
| Конспект | `notes.md` (or `"notes"`) | `notes/` |
| Читлист | `cheatsheet.md` | `cheatsheet/` (cards; printed as a dense two-column A4 sheet, README § Cheat sheet) |
| Слайды | `deck.html` or a prebuilt `site/` | `slides/` |
| Режим спикера | the deck has `<aside class="notes">` | `slides/?speaker` (a separate window, kept in sync with the slides tab) |
| PDF | CI prints the deck, or a committed `<case>.pdf`; or `"file"` is a PDF | `pdf/` (the browser's viewer in the page; the file is `slides/<case>.pdf`), or `doc/` |
| Документ | `"file"` is a PPTX or another document | `doc/` |
| Код | a `code/` folder (or `"code": "<folder>"`), or `"code": "https://…"` | `code/` (files with their text), or the link |
| Видео | `"video"` | `video/` (a player or an embed), or the link |

### `entry.json`

```json
{"number": "01", "title": "LAI: LOTER", "date": "2026-11-19", "event": "НИС АДНЖ", "status": "ready",
 "summary": "One sentence.", "cover": "cover.webp",
 "downloads": {"Заметки докладчика (PDF)": "talk-notes.pdf"},
 "links": {"Статья": "https://…"}, "video": "talk.mp4", "code": "https://github.com/…"}
```

| Field | Meaning |
|---|---|
| `title`, `summary` | card and page title; one sentence under it |
| `number` | `"01"`: above the title on the card and the page; keep it out of `title` |
| `date` | `YYYY-MM-DD`: shown as «19 ноября 2026»; cases are sorted by it, newest first |
| `event` | where it was presented; shown on the page when it differs from the subject |
| `review` | `beta` (default when absent) or `reviewed`. A beta case builds under `/beta/<course>/<case>/`, is listed only in the `/beta/` catalogue (not on the home page), and every page of it gets `noindex` and the badge «β · не проверено автором». Only the owner sets `reviewed`, after reviewing the case; that moves it to `/<course>/<case>/` and the home page |
| `status` | `ready` («готов»), `draft` («черновик»), or `planned` (dashed card, nothing is built). No status: no label |
| `cover` | a file in the folder, or a slide number; default: the deck's first figure slide, the document's first page, the konspekt's first screen |
| `notes` | konspekt file name if it is not `notes.md` |
| `file` | a PDF or PPTX shown at `doc/` |
| `downloads` | `{"Label": "file.pdf"}`; other `*.pdf` in the folder are listed too |
| `video` | a file in the folder, a direct `.mp4`/`.webm` URL, a YouTube or Rutube link (embedded), any other URL (opens in a new tab); or a list `[{"title": "Урок 1", "file": "lesson-1.mp4"}, …]` of such files/embeds: one «Видео» tile, the `video/` page plays the clips in order, each under its title |
| `code` | `https://…` link, or the name of a folder in the case (default `code/`; each file shown, big or binary ones for download) |
| `links` | `{"Label": "https://…"}`: extra links under the card |
| `type`, `url` | `"type": "link", "url": …`: the card is an external link; nothing is built |
| `tags` | free labels (not shown yet) |

## Tickets

`content/<course>/tickets.json` is the one source for which colloquium question needs which chapters (chapters are the course's cases with a `number`):

```json
{"hub": "kr2-practice", "hub_anchor": "тир-1-билеты", "cards": "ticket-cards", "notes": {"17": "вне билетов, лекция 6"},
 "questions": [{"id": "6.2", "topic": "own short paraphrase", "chapters": [14, 15], "also": [7], "note": "optional"}]}
```

`chapters` are needed for the question to be «готов»; `also` complement it and are shown but not needed. Topics are our own wording, never the lecturer's ticket text.
From it the build makes: the checkpoint strip on every chapter's video page, overview and the end of its konspekt (`kit/checkpoint.js`: the «Глава пройдена»
mark of the reader, `localStorage` key `hse:chapters:<course>`); the `**Закрывает билеты:**` footer of every chapter and the «Закрывает билеты» column of the
hub's chapter table (the source `notes.md` is kept equal to it; a difference is overwritten in the output). A hub question cell that links other chapters than
`tickets.json` names is reported as a warning. A malformed question, or one naming a chapter that has no case, is skipped with a warning (the build never stops for it). Chapter numbers compare as integers (`"01"` = `1`). `note` and `notes` are plain text inserted into Markdown.

Optional `cards` names the ticket collection case. Its generated Markdown supplies the prompt and collapsed hints below the video; stubs reuse the card they link to. Numbered materials in that course display two-digit numbers and link to the next chapter in the same format, falling back to notes or overview. Display numbering does not change playback hashes or progress keys.

## Konspekt

`notes.md` is Markdown with HTML allowed:
- `##`/`###` build the contents on the left;
- `<iframe class="widget" data-src="widgets/x.html">` embeds a widget (arrow keys stay in the widget);
  the build inlines `kit/theme.css` and `kit/fig.css` into it, so a widget uses the figure roles and `f-` classes of
  `kit/fig.css` (style «Роли») instead of its own colours, line weights and text sizes;
- `<figure class="right" markdown>` floats a figure beside the text;
- `<details class="answer" markdown>` hides an answer.
- `<div class="blk def|thm|ex|rem" id="thm-memoryless" markdown>` is a numbered block (definition · statement ·
  example · remark). It opens with its label in bold: `**Теорема 2.2** (отсутствие памяти).` The numbers are written
  by hand, one counter per `##` section. Link to a block as `[теореме 2.2](#thm-memoryless)`.
  `<details class="proof" markdown><summary>Доказательство</summary>…∎</details>` folds a proof inside it.
  Markdown inside HTML is parsed only when every enclosing HTML block has `markdown`.
- `$…$` / `$$…$$` are formulas, rendered to HTML+MathML at build time by the vendored KaTeX 0.19.1 (`kit/katex/`,
  run with `node`). The page inlines the KaTeX CSS; the fonts are served once per site from `/assets/katex/fonts/`
  (an absolute URL, so a downloaded copy uses them too; without network it falls back to local fonts).

The page `notes/index.html` is one self-contained file (also the offline copy, downloaded as `<case>.html`). See `kit/starter/notes.md`.

## Cheat sheet

`cheatsheet.md` (optional, next to `notes.md`) is a lookup sheet of the konspekt: each definition, statement, distribution formula
and trap as a short card, without proofs. Markdown and formulas as in the konspekt; links are written for the case folder
(`notes/#def-cdf` goes to the block in the konspekt, `../ticket-cards/#q-1-1` to another case). Cards sit in a grid under `##` sections (the contents):

```html
<div class="cl-grid" markdown>
<div class="cl-c def" markdown>
[опр. 3.1](notes/#def-cdf) **Функция распределения**

$F_X(x)=P(X\le x)$

для любой СВ
</div>
</div>
```

Kinds as the numbered blocks: `def`, `thm`, `ex`, `rem`, plus `trap`. Paragraphs of a card: head (label link, then the name),
formula, notes. The overview tile counts the cards. Printing the page (`kit/cheatsheet.css`) gives two columns on A4,
each card a run-in paragraph, without the header and contents.

## Decks

Write `deck.html` with one `<section class="slide">` per slide; see `kit/starter/deck.html`.

- `.step` elements appear one per → press (clicker-friendly).
- `<aside class="notes">` is shown only in the speaker view (key **S**, or «Докладчик» in the header).
- Widgets: `<iframe class="widget" data-src="widgets/x.html" data-zoom="1.6">`. A widget is one HTML
  file styled only with bb inline-vis tokens (`var(--foreground)`, `var(--chart-1)`, `var(--brand)`, …),
  so the same file works in bb chat and on a slide. The packer inlines it with the theme.
- Local `<link rel="stylesheet">` and `<script src>` are inlined; other files (images, video) are copied.
  Remote (CDN) scripts, styles and fonts are not inlined: the offline copy needs them bundled locally.
- Layout: the shared case header on top, the slide (16:9, fits the window) under it, and the controls under the slide: ‹ counter › (click or
  **O** = list of slides), fullscreen, HTML. Fullscreen (**F**, or `?bare`; also an F11 window on a desktop, never on a touch screen) shows the slide alone; the header slides in when the mouse reaches the top.
  The speaker tab opens a separate window (it has «← Обзор»).
- Keys: → / Space / PgDn next, ← / PgUp back, Home/End, F fullscreen, S speaker view, O slide list; `#n` = slide n.
  A focused widget forwards these keys to the deck, so a clicker keeps working after a click on a
  slider (arrows then move the slide, not the slider; drag it with the mouse).

Build one entry (konspekt + slides + PDF, as on the site) or only a deck, and open it from disk:

```bash
uv run --with markdown python build.py entry kit/starter /tmp/starter --pdf
python3 build.py deck content/genomics/runtime /tmp/runtime --pdf
```

The output folder must be new, empty, or an earlier output (it holds `.hse-build`).

The result `index.html` is self-contained except copied media; it is also the offline/flash-drive copy.
Commit `<entry>.pdf` next to `deck.html` when the CI print (different fonts) is not good enough.

## Site

```bash
python3 build.py site --out _site && python3 -m http.server -d _site 8000
```

A konspekt needs `markdown` (`uv run --with markdown python build.py site`); CI installs it.
