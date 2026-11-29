// Checkpoint strip (markup: build.py checkpoint(), styles: checkpoint.css). One mark per chapter, «Глава пройдена», kept in
// localStorage "hse:chapters:<course>" = {done: {<chapter number>: true}}; the strip on the video page, the overview and the end of
// the konspekt read the same key, so a mark made on one shows on the others (and in other tabs: the storage event).
// A question is ready when every chapter it needs is marked. «Дополняет» chapters are shown but not needed.
(function () {
  var cps = [].slice.call(document.querySelectorAll(".cp"));
  if (!cps.length) return;
  var mem = {};  // the mark survives on this page when the storage is unavailable (private mode)
  function key(c) { return "hse:chapters:" + c; }
  function load(c) {
    try { var s = JSON.parse(localStorage.getItem(key(c))); if (s && typeof s === "object" && s.done && typeof s.done === "object") return s; } catch (e) {}
    return mem[c] || { done: {} };
  }
  function save(c, s) { mem[c] = s; try { localStorage.setItem(key(c), JSON.stringify(s)); } catch (e) {} }
  function watched(vkey) {  // lessons watched to the end (kit/lessons.js keeps them under "hse:video:<key>")
    var d = window.LP ? window.LP.state.done : null;
    if (!d) { try { d = (JSON.parse(localStorage.getItem("hse:video:" + vkey)) || {}).done; } catch (e) {} }
    return Object.keys(d || {}).filter(function (k) { return d[k]; }).length;
  }
  var STATE = { none: "Главы не пройдены", ready: "Можно отвечать" };

  function paint(cp) {
    var course = cp.dataset.course, ch = cp.dataset.ch, s = load(course), done = s.done[ch] === true;
    cp.classList.toggle("is-done", done);
    cp.querySelector(".cp-done").setAttribute("aria-pressed", done ? "true" : "false");
    [].forEach.call(cp.querySelectorAll(".cp-chip"), function (c) {
      var d = s.done[c.dataset.ch] === true;
      c.classList.toggle("done", d);
      c.querySelector(".cp-mark").textContent = d ? " ✓" : "";
      c.querySelector(".cp-vh").textContent = d ? " (пройдена)" : " (не пройдена)";
    });
    var rows = [].slice.call(cp.querySelectorAll(".cp-q")), ready = 0, pips = cp.querySelectorAll(".cp-pips i");
    rows.forEach(function (li, i) {
      var need = li.dataset.need.split(" "), k = need.filter(function (n) { return s.done[n] === true; }).length;
      var st = k === need.length ? "ready" : k ? "part" : "none";
      li.className = li.className.replace(/\bst-\w+/, "st-" + st);
      li.querySelector(".cp-st").textContent = st === "part" ? "Пройдено " + k + " из " + need.length : STATE[st];
      li.querySelector(".cp-lbl").textContent = st === "ready" ? "Все главы пройдены:" : "Готов после " + (need.length > 1 ? "глав" : "главы") + ":";
      if (pips[i]) pips[i].classList.toggle("on", st === "ready");
      if (st === "ready") ready++;
    });
    var sum = cp.querySelector(".cp-sum");
    if (sum.dataset.all) {  // a chapter without ticket questions: progress through the course
      var all = cp.dataset.all.split(" "), n = all.filter(function (m) { return s.done[m] === true; }).length;
      sum.textContent = "Пройдено глав курса: " + n + " из " + all.length;
    } else sum.textContent = sum.dataset.pre + ": можно отвечать " + ready + " из " + rows.length + " вопросов.";
    nudge(cp, done);
  }
  function nudge(cp, done) {  // the video is watched to the end but the chapter is not marked: a hint, never a mark
    var el = cp.querySelector(".cp-nudge"), vn = +cp.dataset.vn;
    if (!el || !vn) return;
    var w = watched(cp.dataset.vkey);
    el.hidden = done || w < vn;
    if (!el.hidden) el.textContent = "Видео досмотрено (" + w + " из " + vn + "). Отметь главу пройденной, когда прочитаешь и конспект.";
  }
  function paintEnd(cp) {  // «Чекпойнт» row of the lesson list
    var d = document.querySelector("[data-cp-end]"); if (!d) return;
    var main = [].slice.call(cp.querySelectorAll(".cp-q.role-main"));
    var k = main.filter(function (li) { return li.classList.contains("st-ready"); }).length;
    d.textContent = main.length ? k + "/" + main.length : cp.classList.contains("is-done") ? "✓" : "—";
    d.closest(".cp-endrow").classList.toggle("ok", main.length ? k === main.length : cp.classList.contains("is-done"));
  }
  function render() { cps.forEach(function (cp) { paint(cp); paintEnd(cp); }); }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".cp-done"); if (!b) return;
    var cp = b.closest(".cp"), s = load(cp.dataset.course), ch = cp.dataset.ch;
    if (s.done[ch] === true) delete s.done[ch]; else s.done[ch] = true;
    save(cp.dataset.course, s); render();
  });
  addEventListener("storage", function (e) { if (!e.key || e.key.indexOf("hse:chapters:") === 0 || e.key.indexOf("hse:video:") === 0) render(); });
  addEventListener("pageshow", function (e) { if (e.persisted) render(); });  // back/forward cache: the page may be older than the storage
  if (window.LP) window.LP.on("progress", function () { cps.forEach(function (cp) { nudge(cp, cp.classList.contains("is-done")); }); });
  render();
})();
