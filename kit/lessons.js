/* Lesson player of a case's video page. Config: <script type="application/json" id="vl-data"> {key, lessons: [{n, title, src, dur}]}
   written by build.py. Progress is kept in localStorage "hse:video:<key>" = {pos:{n:sec}, done:{n:true}, last:n, speed, auto}.
   Talks only to the native <video>. window.LP is the player (for tests and widgets). */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var cfg = JSON.parse($("vl-data").textContent), L = cfg.lessons, v = $("v"), stage = v.parentNode;
  var KEY = "hse:video:" + cfg.key, SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
  var S = load(), cur = 0, ready = false, lastSave = 0, ls = {}, osdT, gen = 0;
  S.pos = S.pos || {}; S.done = S.done || {};
  if (!(S.speed >= 0.5 && S.speed <= 2.5)) delete S.speed;  // stored values come from outside: keep only sane ones
  if (!(S.last >= 1 && S.last <= L.length)) delete S.last;
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === "object" ? s : {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} lastSave = Date.now(); }
  function emit(n, a) { (ls[n] || []).forEach(function (f) { f(a); }); }
  function play() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  var C = { lessons: L, SPEEDS: SPEEDS, state: S, on: function (n, f) { (ls[n] = ls[n] || []).push(f); } };
  Object.defineProperty(C, "index", { get: function () { return cur; } });
  C.fmt = function (s) { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  C.frac = function (i) { var l = L[i]; return S.done[l.n] && !S.pos[l.n] ? 1 : l.dur ? Math.min(1, (S.pos[l.n] || 0) / l.dur) : 0; };
  C.toast = function (msg) {
    var o = $("osd"); o.textContent = msg; o.classList.add("on");
    clearTimeout(osdT); osdT = setTimeout(function () { o.classList.remove("on"); }, 900);
  };
  function here() { var t = v.currentTime; if (ready && !v.ended && t > 0 && isFinite(t)) S.pos[L[cur].n] = t; }
  C.go = function (i, o) {
    o = o || {};
    if (!(i >= 0 || i < L.length)) return;
    if (i !== cur) { here(); save(); }
    cur = i; ready = false;
    var l = L[i], my = ++gen;
    v.pause();
    v.defaultPlaybackRate = S.speed || 1;
    v.src = l.src;
    v.addEventListener("loadedmetadata", function seek() {
      v.removeEventListener("loadedmetadata", seek);
      if (my !== gen) return;  // another lesson was chosen before this one loaded
      if (!l.dur && isFinite(v.duration)) { l.dur = v.duration; emit("dur", i); }  // not known at build time
      var p = S.pos[l.n] || 0, start = l.dur && p >= l.dur * 0.95 ? 0 : p;
      if (start >= 3 && start < v.duration - 1) v.currentTime = start;
      v.playbackRate = S.speed || 1; ready = true;
    });
    v.load();
    S.last = l.n; save();
    try { history.replaceState(null, "", "#lesson-" + l.n); } catch (e) {}
    emit("change", i);
    if (o.play) play();
  };
  C.next = function () { C.go(cur + 1, { play: true }); };
  C.prev = function () { C.go(cur - 1, { play: true }); };
  C.setSpeed = function (r) {
    r = Math.max(0.5, Math.min(2.5, r)); S.speed = r; v.defaultPlaybackRate = r; v.playbackRate = r; save();
    C.toast(String(r).replace(".", ",") + "×"); emit("speed", r);
  };
  C.stepSpeed = function (d) {
    var k = SPEEDS.indexOf(S.speed || 1); if (k < 0) k = 1;
    C.setSpeed(SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, k + d))]);
  };
  C.seek = function (d) {
    if (!isFinite(v.duration)) return;
    v.currentTime = Math.max(0, Math.min(v.duration - 0.1, v.currentTime + d));
    C.toast((d > 0 ? "+" : "−") + Math.abs(d) + " с");
  };
  C.toggle = function () { if (v.paused) play(); else v.pause(); };
  C.setAuto = function (b) { S.auto = !!b; save(); emit("auto", S.auto); };
  C.auto = function () { return S.auto !== false; };

  v.addEventListener("timeupdate", function () {
    if (!ready || v.seeking) return;
    var l = L[cur], t = v.currentTime;
    if (t <= 0 || !isFinite(t) || Math.abs(t - (S.pos[l.n] || 0)) < 1) return;
    S.pos[l.n] = t;
    if (l.dur && t >= l.dur * 0.95) S.done[l.n] = true;
    if (Date.now() - lastSave > 2000) save();
    emit("progress", cur);
  });
  v.addEventListener("ended", function () {
    var n = L[cur].n; S.done[n] = true; S.pos[n] = 0; save(); emit("progress", cur);
    if (S.auto !== false && cur + 1 < L.length) C.go(cur + 1, { play: true });
  });
  v.addEventListener("ratechange", function () {  // a change made in the native controls
    if (!ready || Math.abs(v.playbackRate - (S.speed || 1)) < 0.001) return;
    S.speed = v.playbackRate; save(); emit("speed", S.speed);
  });
  function flush() { here(); save(); }
  addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", function () { if (document.hidden) flush(); });

  function fromHash() { var m = /^#lesson-(\d+)$/.exec(location.hash), i = m ? +m[1] - 1 : -1; return i >= 0 && i < L.length ? i : -1; }
  addEventListener("hashchange", function () { var i = fromHash(); if (i >= 0 && i !== cur) C.go(i, { play: true }); });

  document.addEventListener("keydown", function (e) {  // capture phase: the native controls and the page must not also act on these keys
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target; if (t && (/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName) || t.isContentEditable)) return;
    if ((e.key === " " || e.key === "Enter") && t && t.closest && t.closest("button, a")) return;  // they activate the focused control
    var c = e.code, k = e.key, h = true;  // letters by physical key, so they work in the Russian layout too
    if (c === "Space" || c === "KeyK") C.toggle();
    else if (c === "ArrowLeft") C.seek(-5);
    else if (c === "ArrowRight") C.seek(5);
    else if (c === "KeyJ") C.seek(-10);
    else if (c === "KeyL") C.seek(10);
    else if (c === "KeyN") { if (!e.repeat) C.next(); }
    else if (c === "KeyP") { if (!e.repeat) C.prev(); }
    else if (k === ">" || c === "Period") C.stepSpeed(1);
    else if (k === "<" || c === "Comma") C.stepSpeed(-1);
    else if (c === "KeyF") {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (stage.requestFullscreen) { var r = stage.requestFullscreen(); if (r && r.catch) r.catch(function () {}); }
      else if (stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    }
    else if (c === "KeyM") { v.muted = !v.muted; C.toast(v.muted ? "Звук выключен" : "Звук включён"); }
    else if (/^[1-9]$/.test(k) && +k <= L.length) { if (!e.repeat) C.go(+k - 1, { play: true }); }
    else h = false;
    if (h) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // the list and the controls
  var list = $("list"), rows = [].slice.call(list.querySelectorAll(".row")), speed = $("speed");
  $("v").closest(".vl").addEventListener("click", function (e) {  // after a mouse or touch click Space must pause the video, not press the control again
    var el = e.detail && e.target.closest("button, a"); if (el) el.blur();
  });
  list.addEventListener("click", function (e) { var a = e.target.closest(".row"); if (!a) return; e.preventDefault(); C.go(+a.dataset.i, { play: true }); });
  speed.innerHTML = SPEEDS.map(function (s) { return '<button type="button" data-s="' + s + '">' + String(s).replace(".", ",") + "×</button>"; }).join("");
  speed.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) C.setSpeed(+b.dataset.s); });
  $("prev").onclick = C.prev; $("next").onclick = C.next;
  $("auto").checked = C.auto(); $("auto").onchange = function () { C.setAuto(this.checked); };
  function paintTotal() {
    var all = L.every(function (l) { return l.dur; }), min = Math.round(L.reduce(function (a, l) { return a + l.dur; }, 0) / 60);
    $("sum").textContent = L.length + (all ? " · " + min + " мин" : "");
  }
  function paintRows() {
    rows.forEach(function (r, i) {
      var f = C.frac(i); r.classList.toggle("done", f >= 0.95 && !!S.done[L[i].n]);
      r.querySelector(".bar i").style.width = (f * 100) + "%";
      r.querySelector(".num").textContent = r.classList.contains("done") && i !== cur ? "✓" : String(L[i].n).padStart(2, "0");
    });
  }
  function paintCur() {
    rows.forEach(function (r, i) { r.classList.toggle("cur", i === cur); if (i === cur) r.setAttribute("aria-current", "true"); else r.removeAttribute("aria-current"); });
    var l = L[cur]; $("kick").textContent = "УРОК " + String(l.n).padStart(2, "0") + " ИЗ " + String(L.length).padStart(2, "0"); $("ttl").textContent = l.title;
    $("prev").disabled = cur === 0; $("next").disabled = cur === L.length - 1;
    if (list.scrollHeight > list.clientHeight) rows[cur].scrollIntoView({ block: "nearest" });
    paintRows();
  }
  function paintSpeed() { [].forEach.call(speed.children, function (b) { b.classList.toggle("on", Math.abs(+b.dataset.s - (S.speed || 1)) < 0.001); }); }
  C.on("change", paintCur); C.on("progress", paintRows); C.on("speed", paintSpeed); C.on("auto", function (a) { $("auto").checked = a; });
  C.on("dur", function (i) { rows[i].querySelector(".d").textContent = C.fmt(L[i].dur); paintTotal(); });
  paintTotal(); paintSpeed();
  var i0 = fromHash(); if (i0 < 0) i0 = Math.max(0, Math.min(L.length - 1, (S.last || 1) - 1));
  C.go(i0);
  window.LP = C;
})();
