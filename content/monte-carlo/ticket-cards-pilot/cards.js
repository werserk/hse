// Ticket-card pilot (make.py): checklist marks of the reader, kept in this browser only.
// localStorage "hse:tickets:<course>" = {checked: {"1.1": [item ids]}}; shared by the three pilot variants and other tabs.
// Chapter marks «гл. N ✓» are read (never written) from kit/checkpoint.js's "hse:chapters:<course>".
(function () {
  var KEY = "hse:tickets:monte-carlo", CH = "hse:chapters:monte-carlo", mem = null;
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.checked && typeof s.checked === "object") return s; } catch (e) {}
    return mem || { checked: {} };
  }
  function save(s) { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var boxes = all("input[data-it]");
  function paint() {
    var s = load(), qs = {};
    boxes.forEach(function (b) {
      var on = (s.checked[b.dataset.q] || []).indexOf(b.dataset.it) >= 0;
      b.checked = on; b.closest("li").classList.toggle("on", on);
      var q = qs[b.dataset.q] = qs[b.dataset.q] || { ids: {}, core: {} };
      q.ids[b.dataset.it] = on; if (b.dataset.lv === "core") q.core[b.dataset.it] = on;
    });
    Object.keys(qs).forEach(function (id) {
      var q = qs[id], n = Object.keys(q.ids).length, k = Object.keys(q.ids).filter(function (i) { return q.ids[i]; }).length;
      var cn = Object.keys(q.core).length, ck = Object.keys(q.core).filter(function (i) { return q.core[i]; }).length;
      all('[data-prog="' + id + '"]').forEach(function (el) { el.textContent = "обязательное " + ck + " из " + cn + " · всего " + k + " из " + n; });
      all('[data-bar="' + id + '"]').forEach(function (el) { el.style.width = (cn ? 100 * ck / cn : 0) + "%"; });
    });
    all(".st").forEach(function (st) {
      var bs = all("input[data-it]", st), k = bs.filter(function (b) { return b.checked; }).length;
      st.querySelector(".st-p").textContent = k + " из " + bs.length;
      st.classList.toggle("done", bs.length > 0 && k === bs.length);
    });
    all(".tk-miss").forEach(function (m) {
      var ul = m.querySelector("ul"); ul.innerHTML = "";
      boxes.filter(function (b) { return b.dataset.q === m.dataset.q && b.dataset.lv === "core" && !b.checked; }).forEach(function (b) {
        var li = document.createElement("li"); li.innerHTML = b.parentNode.querySelector(".tk-tx").innerHTML; ul.appendChild(li);
      });
      var started = boxes.some(function (b) { return b.dataset.q === m.dataset.q && b.checked; });
      m.querySelector(".tk-mn").textContent = ul.children.length;
      m.hidden = !started;
      m.classList.toggle("empty", !ul.children.length);
    });
    var done = {}; try { done = (JSON.parse(localStorage.getItem(CH)) || {}).done || {}; } catch (e) {}
    all(".tk-ch[data-ch]").forEach(function (a) { a.classList.toggle("ch-done", done[a.dataset.ch] === true); });
  }
  boxes.forEach(function (b) {
    b.addEventListener("change", function () {
      var s = load(), l = s.checked[b.dataset.q] = s.checked[b.dataset.q] || [], i = l.indexOf(b.dataset.it);
      if (b.checked && i < 0) l.push(b.dataset.it);
      if (!b.checked && i >= 0) l.splice(i, 1);
      save(s); paint();
    });
  });
  all("[data-reset]").forEach(function (btn) {
    btn.addEventListener("click", function () { var s = load(); delete s.checked[btn.dataset.reset]; save(s); paint(); });
  });
  all("[data-openall]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var ds = all("details.st-ans", document.getElementById(btn.dataset.openall)), open = !ds.every(function (d) { return d.open; });
      ds.forEach(function (d) { d.open = open; });
      btn.textContent = open ? "Свернуть ответ" : "Раскрыть весь ответ";
    });
  });
  all("[data-print]").forEach(function (btn) { btn.addEventListener("click", function () { print(); }); });
  addEventListener("storage", function (e) { if (e.key === KEY || e.key === CH) paint(); });
  function openTarget() {  // variant A: a link to #q-1-1 opens that row
    var el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === "DETAILS") el.open = true;
  }
  addEventListener("hashchange", openTarget); openTarget();
  paint();
})();
