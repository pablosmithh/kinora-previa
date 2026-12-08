/* KINORA AGENCY OS — sales page v2 */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // v4: lighter motion on touch screens (phones, tablets) and on modest machines
  var lite = !window.matchMedia("(hover:hover) and (pointer:fine)").matches ||
    (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  if (lite) root.classList.add("lite");
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------------- v3: icon tiles are filled from the page's own icon set (inert <template>s) ---------------- */
  var ICO = {};
  ["#icoA", "#icoB", "#icoC"].forEach(function (id) {
    var tp = $(id); if (!tp || !tp.content) return;
    $$("[class*='ic-']", tp.content).forEach(function (el) {
      var svg = el.querySelector("svg"); if (!svg) return;
      el.className.split(/\s+/).forEach(function (c) { if (/^ic-/.test(c) && !ICO[c] && c !== "ic-st") ICO[c] = svg; });
    });
  });
  $$("[data-ico]").forEach(function (el) {
    var s = ICO[el.getAttribute("data-ico")];
    if (s && !el.firstChild) el.appendChild(doc.importNode(s, true));
  });

  /* ---------------- i18n ---------------- */
  var DICT = window.I18N || {};
  var EN = {};
  $$("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (!(k in EN)) EN[k] = el.innerHTML; });
  $$("[data-i18n-aria]").forEach(function (el) { var k = el.getAttribute("data-i18n-aria"); if (!(k in EN)) EN[k] = el.getAttribute("aria-label"); });
  var EXTRA = DICT.en_extra || {};
  Object.keys(EXTRA).forEach(function (k) { if (!(k in EN)) EN[k] = EXTRA[k]; });
  function T(k) { var d = DICT[current] || EN; return d[k] != null ? d[k] : EN[k]; }
  EN["meta.title"] = doc.title;
  EN["meta.desc"] = $('meta[name="description"]').content;
  EN["og.title"] = $('meta[property="og:title"]').content;
  EN["og.desc"] = $('meta[property="og:description"]').content;
  EN["seal.text"] = $("#sealText").textContent;
  EN["seal.days"] = $("#sealDays").textContent;
  DICT.en = EN;
  var LANGS = ["en", "pt-BR", "es"];
  var current = "en";

  function pick() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q && LANGS.indexOf(q) > -1) return q;
    } catch (e) {}
    try {
      var s = localStorage.getItem("kinora-lang");
      if (s && LANGS.indexOf(s) > -1) return s;
    } catch (e) {}
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf("pt") === 0) return "pt-BR";
      if (l.indexOf("es") === 0) return "es";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function apply(lang) {
    var d = DICT[lang] || EN;
    current = lang;
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = d[k] != null ? d[k] : EN[k];
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria"), v = d[k] != null ? d[k] : EN[k];
      if (v != null) el.setAttribute("aria-label", v);
    });
    root.lang = lang;
    doc.title = d["meta.title"] || EN["meta.title"];
    $('meta[name="description"]').content = d["meta.desc"] || EN["meta.desc"];
    $('meta[property="og:title"]').content = d["og.title"] || EN["og.title"];
    $('meta[property="og:description"]').content = d["og.desc"] || EN["og.desc"];
    $("#sealText").textContent = d["seal.text"] || EN["seal.text"];
    $("#sealDays").textContent = d["seal.days"] || EN["seal.days"];
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    // ES: language question first open
    var fl = $("#faqLang");
    if (fl) fl.open = lang === "es";
    $$(".ans").forEach(function (a) { a.style.height = ""; });
    glueH1();
    if (window.__demoRestart) window.__demoRestart();
    if (window.__hl) window.__hl(true);
    if (window.__v3lang) window.__v3lang();
  }
  // no orphan on the H1's last line: join the last two (or three, if the last word is short) words
  function glueH1() {
    var h = $(".hero-title"); if (!h) return;
    var w = doc.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    var need = 1, first = true;
    for (var i = nodes.length - 1; i >= 0 && need > 0; i--) {
      var t = nodes[i].nodeValue, j = t.length;
      while (need > 0) {
        var k = t.lastIndexOf(" ", j - 1);
        if (k <= 0) break; // a space at the very start of a text node sits after a tag: leave it breakable
        if (first) { first = false; if (t.slice(k + 1).trim().length <= 6) need = 2; }
        t = t.slice(0, k) + " " + t.slice(k + 1); j = k; need--;
      }
      nodes[i].nodeValue = t;
    }
  }

  $$("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      try { localStorage.setItem("kinora-lang", l); } catch (e) {}
      apply(l);
    });
  });
  apply(pick());

  /* ---------------- reveal on view ---------------- */
  $$(".run,.card,.tr,.cost-q,.cost-a,.seal-row,.strip-cap").forEach(function (el) { el.classList.add("rv"); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add("in");
      io.unobserve(el);
      if (el.hasAttribute("data-count")) count(el);
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  var revealEls = $$(".reveal-lines,.rv,.files,.receipt,.tcard,.rcpt-clock,[data-count]");
  revealEls.forEach(function (el) { io.observe(el); });
  // safety net: anything already scrolled past is shown at once (fast scrolling, jumps from the menu)
  var sweep = function () {
    revealEls.forEach(function (el) {
      if (el.classList.contains("in")) return;
      if (el.getBoundingClientRect().top < innerHeight * 0.92) { el.classList.add("in"); io.unobserve(el); if (el.hasAttribute("data-count")) count(el); }
    });
  };
  addEventListener("scroll", sweep, { passive: true }); addEventListener("load", sweep);
  $$(".files li").forEach(function (li, i) { li.style.transitionDelay = (i * 25) + "ms"; });

  function fmt(n) {
    var sep = current === "en" ? "," : ".";
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }
  function count(el) {
    var to = +el.getAttribute("data-count"), pre = el.getAttribute("data-prefix") || "";
    if (reduce) { el.textContent = pre + fmt(to); return; }
    var t0 = performance.now(), dur = to > 100 ? 1600 : 900;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(Math.max(1, Math.round(to * e)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------------- hero window straightening ---------------- */
  var session = $("#session");
  function tilt() {
    if (reduce) return;
    var r = session.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.9) - 0.45));
    var k = Math.min(1, p * 1.6);
    session.style.setProperty("--rx", (7 * (1 - k)).toFixed(2) + "deg");
    session.style.setProperty("--ry", (-6 * (1 - k)).toFixed(2) + "deg");
    session.style.setProperty("--sc", (0.985 + 0.015 * k).toFixed(3));
  }

  /* ---------------- cookie strip height (the phone buy bar sits right above it) ---------------- */
  var ckEl = $("#ck");
  if (ckEl && window.ResizeObserver) new ResizeObserver(function () {
    root.style.setProperty("--ckh", (ckEl.offsetHeight + 8) + "px");
  }).observe(ckEl);

  /* ---------------- buy bar ---------------- */
  var bar = $("#buybar"), hero = $(".hero"), fin = $("#final"), price = $("#price"), heroCta = $(".hero-side .btn");
  var navEl = $("#nav"), toneSecs = $$("main > section, footer");
  function navTone() {
    var y = 44, tone = "dark";
    for (var i = 0; i < toneSecs.length; i++) {
      var s = toneSecs[i]; if (s.hidden) continue;
      var r = s.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) {
        if (/\b(light|paper|sand|signal)\b/.test(s.className)) tone = "light";
        break;
      }
    }
    navEl.setAttribute("data-tone", tone);
  }
  function onScroll() {
    tilt();
    navTone();
    navEl.classList.toggle("up", window.scrollY > 24);
    var hb = hero.getBoundingClientRect().bottom, fr = fin.getBoundingClientRect().top, pr = price.getBoundingClientRect();
    var vh = window.innerHeight;
    var inPrice = pr.top < vh * 0.6 && pr.bottom > vh * 0.3;
    // phone: the bar is there whenever the hero's own CTA is not on screen (also in the first screen)
    var hc = heroCta ? heroCta.getBoundingClientRect() : null;
    var ctaSeen = hc && hc.top < vh - 70 && hc.bottom > 70;
    bar.classList.toggle("show", !ctaSeen && fr > vh && !inPrice);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------------- FAQ smooth height ---------------- */
  $$("#acc details").forEach(function (d) {
    var s = d.querySelector("summary"), a = d.querySelector(".ans");
    s.addEventListener("click", function (ev) {
      if (reduce) return;
      ev.preventDefault();
      if (d.open) {
        a.style.height = a.scrollHeight + "px";
        requestAnimationFrame(function () {
          a.style.transition = "height .4s cubic-bezier(.2,.7,.2,1)";
          a.style.height = "0px";
        });
        setTimeout(function () { d.open = false; a.style.height = ""; a.style.transition = ""; }, 400);
      } else {
        d.open = true;
        var h = a.scrollHeight;
        a.style.height = "0px";
        requestAnimationFrame(function () {
          a.style.transition = "height .45s cubic-bezier(.2,.7,.2,1)";
          a.style.height = h + "px";
        });
        setTimeout(function () { a.style.height = ""; a.style.transition = ""; }, 460);
      }
    });
  });

  /* ---------------- lightbox ---------------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg");
  $$(".zoom").forEach(function (z) {
    z.addEventListener("click", function () {
      lbImg.src = z.getAttribute("data-src");
      lbImg.alt = (z.querySelector("img") || {}).alt || "";
      if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
    });
  });
  $(".lb-x").addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });

  /* ---------------- marquee: duplicate track ---------------- */
  var track = $(".track");
  if (track && !reduce) {
    $$(".shot", track).forEach(function (f) {
      var c = f.cloneNode(true); c.setAttribute("aria-hidden", "true");
      $$("button", c).forEach(function (b) { b.tabIndex = -1; b.addEventListener("click", function () {
        lbImg.src = b.getAttribute("data-src"); lb.showModal();
      }); });
      track.appendChild(c);
    });
  }

  /* ---------------- HERO DEMO ---------------- */
  var stepsUI = $$("#steps li"), filesUI = $$("#files li"), cnt = $("#cnt"), typed = $("#typed");
  var approveBtn = $("#approveBtn"), cursor = $("#cursor"), stage = $(".s-stage");
  var ORDER = ["look", "decide", "approve", "make", "check", "remember"];
  var token = 0, visible = true, approveResolve = null;
  var FLAGS = ["s-dir", "s-scan", "s-hit1", "s-hit2", "s-hit3", "s-save1", "s-save2", "s-save3", "s-w", "s-cur", "s-m", "s-c"];

  function sleep(ms, t) {
    return new Promise(function (res, rej) {
      var left = ms, last = performance.now();
      (function tick() {
        if (t !== token) return rej("x");
        var now = performance.now();
        if (visible && !doc.hidden) left -= now - last;
        last = now;
        if (left <= 0) return res();
        setTimeout(tick, Math.min(60, left));
      })();
    });
  }
  function flag(c, on) { session.classList.toggle(c, on !== false); }
  function phase(p) {
    session.setAttribute("data-phase", p);
    var idx = ORDER.indexOf(p);
    stepsUI.forEach(function (li, i) { li.classList.toggle("done", i < idx); li.classList.toggle("on", i === idx); });
    if (p === "remember") stepsUI[5].classList.add("done");
  }
  function showFiles(k) {
    filesUI.forEach(function (li) {
      if (li.getAttribute("data-f") === k) {
        li.classList.add("in", "fresh");
        setTimeout(function () { li.classList.remove("fresh"); }, 1300);
      }
    });
  }
  function reset() {
    FLAGS.forEach(function (c) { flag(c, false); });
    filesUI.forEach(function (li) { li.classList.remove("in", "fresh"); });
    cnt.textContent = "411"; // hidden until the scan starts; never shows 0
    approveBtn.classList.remove("pressed");
    phase("look");
    stepsUI[0].classList.remove("on");
  }
  function finalState() {
    reset();
    FLAGS.forEach(function (c) { flag(c, true); });
    flag("s-cur", false);
    filesUI.forEach(function (li) { li.classList.add("in"); });
    cnt.textContent = "411";
    typed.textContent = (DICT[current] || EN)["demo.user"] || EN["demo.user"];
    phase("remember");
  }
  function countTo(n, dur, t) {
    var t0 = performance.now();
    (function step(now) {
      if (t !== token) return;
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 2);
      cnt.textContent = Math.max(1, Math.round(n * e));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function placeCursor(x, y) {
    cursor.style.setProperty("--cx", x + "px");
    cursor.style.setProperty("--cy", y + "px");
  }

  async function run() {
    var t = ++token;
    try {
      reset();
      var text = (DICT[current] || EN)["demo.user"] || EN["demo.user"];
      typed.textContent = "";
      await sleep(500, t);
      for (var i = 0; i < text.length; i++) { typed.textContent = text.slice(0, i + 1); await sleep(32, t); }
      await sleep(350, t);
      flag("s-dir");
      await sleep(1100, t);
      // LOOK
      phase("look"); showFiles("look");
      flag("s-scan");
      countTo(411, 2300, t);
      setTimeout(function () { if (t === token) flag("s-hit1"); }, 700);
      setTimeout(function () { if (t === token) { flag("s-hit2"); flag("s-save1"); } }, 1100);
      setTimeout(function () { if (t === token) { flag("s-hit3"); flag("s-save2"); } }, 1500);
      setTimeout(function () { if (t === token) flag("s-save3"); }, 1900);
      await sleep(3000, t);
      // DECIDE
      phase("decide"); showFiles("decide");
      await sleep(80, t); flag("s-w");
      await sleep(2500, t);
      // APPROVE — the agency stops
      phase("approve");
      var sr = stage.getBoundingClientRect();
      placeCursor(sr.width - 30, sr.height - 20);
      await sleep(900, t);
      flag("s-cur");
      var br = approveBtn.getBoundingClientRect();
      placeCursor(br.left - sr.left + br.width * 0.55, br.top - sr.top + br.height * 0.55);
      await Promise.race([sleep(1600, t), new Promise(function (r) { approveResolve = r; })]);
      approveResolve = null;
      if (t !== token) return;
      approveBtn.classList.add("pressed");
      await sleep(260, t);
      flag("s-cur", false);
      showFiles("approve");
      // MAKE
      phase("make"); showFiles("make");
      await sleep(60, t); flag("s-m");
      await sleep(2300, t);
      // CHECK
      phase("check"); showFiles("check"); flag("s-c");
      await sleep(1900, t);
      // REMEMBER
      phase("remember");
      await sleep(3200, t);
      run();
    } catch (e) { /* cancelled */ }
  }
  approveBtn.addEventListener("click", function () {
    if (session.getAttribute("data-phase") === "approve" && approveResolve) approveResolve();
  });
  $("#replay").addEventListener("click", function () { if (reduce) return finalState(); run(); });
  window.__demoRestart = function () { if (reduce) finalState(); else run(); };

  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(session);
  if (reduce) finalState(); else run();

  /* ================= VISUAL DETAILS KIT ================= */
  var fine = window.matchMedia("(pointer:fine)").matches;

  /* pause every CSS loop of a section while it is off screen */
  var offIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); });
  }, { rootMargin: "120px 0px" });
  $$(".rstrip,.hero,.strip,.hub,.team3,.rcpt,.make,.price,.final,.foot-site").forEach(function (s) { offIO.observe(s); });
  // each live window pauses on its own when it leaves the screen
  $$(".win-w").forEach(function (s) { offIO.observe(s); });

  /* H1: a drawn stroke under every line of the highlighted words (rebuilt per language) */
  var SVGNS = "http://www.w3.org/2000/svg";
  function drawHL(animate) {
    var host = $(".hero-head"), h1 = $(".hero-title");
    if (!host || !h1) return;
    var old = $(".hl-draw", host); if (old) old.parentNode.removeChild(old);
    var ems = $$("em", h1); if (!ems.length) return;
    var hr = host.getBoundingClientRect();
    var fs = parseFloat(getComputedStyle(h1).fontSize) || 60;
    var svg = doc.createElementNS(SVGNS, "svg");
    svg.setAttribute("class", "hl-draw" + (animate && !reduce ? " go" : ""));
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", Math.round(hr.width)); svg.setAttribute("height", Math.round(hr.height));
    svg.innerHTML = '<defs><linearGradient id="hlg" x1="0" x2="1"><stop offset="0" stop-color="#FF5B2E"/><stop offset=".55" stop-color="#FF8A5E"/><stop offset="1" stop-color="#FFD9C6"/></linearGradient></defs>';
    var n = 0;
    ems.forEach(function (em) {
      Array.prototype.forEach.call(em.getClientRects(), function (r) {
        if (r.width < fs * 1.2) return; // skip a lone word stub at a line end
        var x1 = r.left - hr.left + fs * 0.03, x2 = r.right - hr.left - fs * 0.08, w = x2 - x1;
        var y = r.bottom - hr.top - fs * 0.2;
        var p = doc.createElementNS(SVGNS, "path");
        p.setAttribute("d", "M" + x1.toFixed(1) + " " + (y + fs * 0.025).toFixed(1) +
          " C" + (x1 + w * 0.3).toFixed(1) + " " + (y + fs * 0.065).toFixed(1) + " " + (x1 + w * 0.68).toFixed(1) + " " + (y - fs * 0.035).toFixed(1) +
          " " + x2.toFixed(1) + " " + (y - fs * 0.005).toFixed(1));
        p.setAttribute("pathLength", "1");
        p.setAttribute("stroke-width", Math.max(3, fs * 0.055).toFixed(1));
        p.style.animationDelay = (0.45 + n * 0.3) + "s";
        svg.appendChild(p); n++;
      });
    });
    host.appendChild(svg);
    if (window.__sparksSize) { window.__sparksSize(); setTimeout(window.__sparksSize, 1400); }
  }
  var hlReady = false;
  function firstHL() { if (hlReady) return; hlReady = true; drawHL(true); }
  window.__hl = function (anim) { if (hlReady) drawHL(anim); };
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(firstHL);
  setTimeout(firstHL, 900);
  var hlT = 0, lastW = innerWidth;
  addEventListener("resize", function () {
    clearTimeout(hlT);
    hlT = setTimeout(function () { if (innerWidth !== lastW) { lastW = innerWidth; drawHL(false); } }, 160);
  });

  /* Living field: registration marks that turn into OK ticks where the visitor's cursor is */
  (function field() {
    var cv = doc.createElement("canvas");
    cv.className = "field"; cv.setAttribute("aria-hidden", "true");
    doc.body.insertBefore(cv, doc.body.firstChild);
    var ctx = cv.getContext("2d"); if (!ctx) return;
    var W = 0, H = 0, dpr = 1, S = 38, mx = -9999, my = -9999, mI = 0, lastMove = 0;
    var pings = [], nextPing = 0, running = false, raf = 0, lastT = 0, seen = [];
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = root.clientWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      S = W < 760 ? 30 : 38;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function cross(x, y, s) { ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); }
    function morph(x, y, s, k) {
      // "+" (waiting) -> tick (approved), k = 0..1
      var L = function (a, b) { return a + (b - a) * k; };
      ctx.moveTo(x + L(-s, -s * 0.95), y + L(0, -s * 0.05)); ctx.lineTo(x + L(s, -s * 0.25), y + L(0, s * 0.65));
      ctx.moveTo(x + L(0, -s * 0.25), y + L(-s, s * 0.65)); ctx.lineTo(x + L(0, s * 1.1), y + L(s, -s * 0.8));
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      var off = (window.scrollY * 0.25) % S;
      var cols = Math.ceil(W / S) + 1, rows = Math.ceil(H / S) + 2, ox = (W % S) / 2;
      var B = [[], [], [], []], hot = [], ts = t / 1000;
      for (var r = 0; r < rows; r++) {
        var y = Math.round(r * S - off) + 0.5;
        for (var c = 0; c < cols; c++) {
          var x = Math.round(ox + c * S) + 0.5;
          var w = Math.sin((x * 0.55 + y) * 0.0042 - ts * 0.5);
          w = w > 0 ? w * w * w * w : 0;
          var a = 0.055 + w * 0.12, m = 0;
          if (mI > 0.01) {
            var dx = x - mx, dy = y - my, d = Math.sqrt(dx * dx + dy * dy);
            if (d < 170) { m = (1 - d / 170); m = m * m * mI; a += m * 0.45; }
          }
          if (m > 0.08) hot.push(x, y, m, a);
          else B[Math.min(3, Math.floor(a / 0.045) - 1)].push(x, y);
        }
      }
      ctx.lineWidth = 1;
      for (var b = 0; b < 4; b++) {
        var P = B[b]; if (!P.length) continue;
        ctx.strokeStyle = "rgba(239,235,226," + (0.06 + b * 0.045).toFixed(3) + ")";
        ctx.beginPath();
        for (var i = 0; i < P.length; i += 2) cross(P[i], P[i + 1], 3);
        ctx.stroke();
      }
      ctx.lineWidth = 1.4; ctx.lineCap = "round";
      for (var h = 0; h < hot.length; h += 4) {
        var k = Math.min(1, hot[h + 2] * 1.8);
        ctx.strokeStyle = "rgba(" + Math.round(239 + 16 * k) + "," + Math.round(235 - 144 * k) + "," + Math.round(226 - 180 * k) + "," + Math.min(0.85, hot[h + 3]).toFixed(3) + ")";
        ctx.beginPath(); morph(hot[h], hot[h + 1], 3 + 2 * k, k); ctx.stroke();
      }
      // approval pings: a viewfinder locks on one mark and it ticks
      if (t > nextPing && t > 0) {
        pings.push({ c: Math.floor(Math.random() * cols), r: 1 + Math.floor(Math.random() * (rows - 3)), t0: t });
        nextPing = t + 1700 + Math.random() * 1700;
      }
      for (var q = pings.length - 1; q >= 0; q--) {
        var pg = pings[q], p = (t - pg.t0) / 1900;
        if (p >= 1) { pings.splice(q, 1); continue; }
        var px = Math.round(ox + pg.c * S) + 0.5, py = Math.round(pg.r * S - off) + 0.5;
        var R = 13 - 5 * Math.min(1, p * 2.2), l = 4, al = (p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85) * 0.5;
        ctx.strokeStyle = "rgba(239,235,226," + al.toFixed(3) + ")"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - R, py - R + l); ctx.lineTo(px - R, py - R); ctx.lineTo(px - R + l, py - R);
        ctx.moveTo(px + R - l, py - R); ctx.lineTo(px + R, py - R); ctx.lineTo(px + R, py - R + l);
        ctx.moveTo(px - R, py + R - l); ctx.lineTo(px - R, py + R); ctx.lineTo(px - R + l, py + R);
        ctx.moveTo(px + R - l, py + R); ctx.lineTo(px + R, py + R); ctx.lineTo(px + R, py + R - l);
        ctx.stroke();
        ctx.lineWidth = 1.4; ctx.beginPath(); morph(px, py, 4, Math.min(1, Math.max(0, (p - 0.3) * 4))); ctx.stroke();
      }
    }
    function loop(t) {
      raf = 0;
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (t - lastT < 33) return;
      lastT = t;
      if (mI > 0 && t - lastMove > 600) mI = Math.max(0, mI - 0.07);
      draw(t);
    }
    function start() { if (running || reduce || lite) return; running = true; raf = requestAnimationFrame(loop); }
    if (lite && !reduce) {
      var fTick = false;
      addEventListener("scroll", function () {
        if (fTick) return; fTick = true;
        requestAnimationFrame(function () { fTick = false; if (seen.length) draw(0); });
      }, { passive: true });
    }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var i = seen.indexOf(e.target);
        if (e.isIntersecting && i < 0) seen.push(e.target);
        if (!e.isIntersecting && i > -1) seen.splice(i, 1);
      });
      if (seen.length && !doc.hidden) start(); else stop();
    });
    $$(".dark").forEach(function (s) { vio.observe(s); });
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else if (seen.length) start(); });
    if (fine && !reduce) addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY; mI = Math.min(1, mI + 0.2); lastMove = performance.now();
    }, { passive: true });
    addEventListener("resize", function () { size(); if (!running) draw(0); });
    size(); draw(0);
  })();

  /* The one metallic word (hero H1): sparks rise from it while the hero is on screen */
  (function sparks() {
    var host = $(".hero-head"); if (!host) return;
    var cv = doc.createElement("canvas"); cv.className = "metal-sparks"; cv.setAttribute("aria-hidden", "true");
    host.appendChild(cv);
    var fw = $(".hero");
    var ctx = cv.getContext("2d"), on = false, raf = 0, P = [], W = 0, H = 0;
    function size() {
      var m = $(".hero-title .metal");
      if (!m || reduce) { cv.style.display = "none"; return; }
      cv.style.display = "";
      var hr = host.getBoundingClientRect(), r = m.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.round(r.width + 40); H = Math.round(r.height * 1.9);
      cv.style.left = Math.round(r.left - hr.left - 20) + "px";
      cv.style.top = Math.round(r.bottom - hr.top - H) + "px";
      cv.style.width = W + "px"; cv.style.height = H + "px";
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.__sparksSize = size;
    function spawn(p) {
      p.x = Math.random() * W; p.y = H * (0.5 + Math.random() * 0.45);
      p.vy = -(0.18 + Math.random() * 0.5); p.vx = (Math.random() - 0.5) * 0.3;
      p.life = 0; p.max = 110 + Math.random() * 170; p.r = 0.8 + Math.random() * 1.5; p.hot = Math.random() < 0.4;
    }
    for (var i = 0; i < 24; i++) { var p0 = {}; P.push(p0); }
    var lastF = 0;
    function frame(t) {
      raf = 0; if (!on) return;
      raf = requestAnimationFrame(frame);
      if (lite) { if (t - lastF < 33) return; lastF = t; }
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.life++; p.x += p.vx + Math.sin((p.life + p.r * 50) * 0.03) * 0.15; p.y += p.vy;
        if (p.life > p.max || p.y < -4) spawn(p);
        var k = p.life / p.max, a = Math.sin(Math.PI * k) * (p.hot ? 0.85 : 0.45);
        ctx.fillStyle = p.hot ? "rgba(255,196,160," + a.toFixed(3) + ")" : "rgba(255,91,46," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    }
    var fio = new IntersectionObserver(function (es) {
      on = es[0].isIntersecting && !doc.hidden;
      if (on && !reduce && !raf) {
        size();
        P.forEach(function (p) { if (!p.max) { spawn(p); p.life = Math.random() * p.max; } });
        raf = requestAnimationFrame(frame);
      }
    }, { threshold: 0.05 });
    if (!reduce) { fio.observe(fw); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(size); }
    else cv.style.display = "none";
  })();

  /* ================= v3 ================= */
  (function v3() {
    function onView(el, fn, th) {
      new IntersectionObserver(function (es) { fn(es[0].isIntersecting); }, { threshold: th || 0 }).observe(el);
    }

    /* -- framed brand tile: two 7×7 dot glyphs. Left: lines being read, then a tick. Right: pause → your OK -- */
    var LINES = ["0000000", "1111100", "0000000", "1111110", "0000000", "1110000", "0000000"];
    var TICK = ["0000000", "0000001", "0000010", "1000100", "0101000", "0010000", "0000000"];
    var PAUSE = ["0000000", "0110110", "0110110", "0110110", "0110110", "0110110", "0000000"];
    var EMPTY = ["0000000", "0000000", "0000000", "0000000", "0000000", "0000000", "0000000"];
    function hot(f) { return f.map(function (r) { return r.replace(/1/g, "2"); }); }
    var FR = { homework: [], ok: [] };
    for (var k = 0; k < 7; k++) FR.homework.push(LINES.map(function (r, i) { return i < k ? r : i === k ? "1111111" : "0000000"; }));
    for (k = 0; k < 7; k++) FR.homework.push(TICK);
    FR.homework.push(EMPTY, EMPTY);
    [PAUSE, PAUSE, PAUSE, PAUSE, EMPTY, PAUSE, PAUSE, PAUSE, EMPTY, PAUSE, PAUSE].forEach(function (f) { FR.ok.push(f); });
    for (k = 0; k < 7; k++) FR.ok.push(hot(TICK));
    FR.ok.push(EMPTY);
    var glyphs = $$(".bb-glyph").map(function (g) {
      for (var i = 0; i < 49; i++) g.appendChild(doc.createElement("i"));
      return { cells: $$("i", g), frames: FR[g.getAttribute("data-glyph")] || FR.ok, f: 0 };
    });
    function paint(gl, fr) {
      gl.cells.forEach(function (c, i) { var ch = fr[Math.floor(i / 7)][i % 7]; c.className = ch === "1" ? "on" : ch === "2" ? "hot" : ""; });
    }
    var gT = 0;
    function gTick() { glyphs.forEach(function (gl) { paint(gl, gl.frames[gl.f]); gl.f = (gl.f + 1) % gl.frames.length; }); }
    if (reduce) { glyphs.forEach(function (gl) { paint(gl, gl.frames === FR.ok ? hot(TICK) : TICK); }); }
    else if (glyphs.length) onView($(".bband"), function (v) {
      clearInterval(gT); if (v) { gTick(); gT = setInterval(function () { if (!doc.hidden) gTick(); }, 170); }
    });

    /* -- hub: ring layout, travelling dashes, one specialist at a time -- */
    var stage = $("#hubStage"), lines = $("#hubLines"), status = $("#hubStatus");
    var nodes = stage ? $$(".hc-node", stage) : [], core = stage ? $(".hc-core", stage) : null;
    var hubIdx = -1, hubT = 0, hubVis = false;
    function svgEl(n, a) { var e = doc.createElementNS(SVGNS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
    function hubLayout() {
      if (!stage) return;
      var W = stage.clientWidth, H = stage.clientHeight, cx = W / 2, cy = H / 2;
      var rx = W * (W < 600 ? 0.4 : 0.405), ry = H * (W < 600 ? 0.41 : 0.37);
      lines.setAttribute("viewBox", "0 0 " + W + " " + H);
      while (lines.firstChild) lines.removeChild(lines.firstChild);
      nodes.forEach(function (n, i) {
        var a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / nodes.length;
        var x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
        n.style.setProperty("--x", x.toFixed(1) + "px"); n.style.setProperty("--y", y.toFixed(1) + "px");
        var d = "M" + x.toFixed(1) + " " + y.toFixed(1) + "L" + cx.toFixed(1) + " " + cy.toFixed(1);
        n._ln = lines.appendChild(svgEl("path", { d: d, "class": "ln", pathLength: "100" }));
        n._ds = lines.appendChild(svgEl("path", { d: d, "class": "dsh", pathLength: "100" }));
        n._ds.style.setProperty("--dl", (-i * 0.53).toFixed(2) + "s");
        if (n.classList.contains("on")) { n._ln.classList.add("on"); n._ds.classList.add("on"); }
      });
    }
    var HUBK = ["dir"].concat(nodes.map(function (n) { return n.getAttribute("data-k"); }));
    function setStatus(txt, instant) {
      if (instant || reduce) { status.textContent = txt; return; }
      status.classList.add("swap");
      setTimeout(function () { status.textContent = txt; status.classList.remove("swap"); }, 280);
    }
    function hubStep() {
      hubIdx = (hubIdx + 1) % HUBK.length;
      var key = HUBK[hubIdx], all = key === "dir";
      nodes.forEach(function (n) {
        var on = n.getAttribute("data-k") === key;
        n.classList.toggle("on", on);
        if (n._ln) { n._ln.classList.toggle("on", on || all); n._ds.classList.toggle("on", on || all); }
      });
      setStatus(T("hub.status." + key));
    }
    function hubRun(v) {
      hubVis = v; clearTimeout(hubT); clearInterval(hubT);
      if (!v || reduce) return;
      hubT = setTimeout(function () { hubStep(); hubT = setInterval(function () { if (!doc.hidden) hubStep(); }, 2600); }, hubIdx < 0 ? 1200 : 400);
    }
    if (stage) {
      hubLayout();
      var hlw = innerWidth;
      addEventListener("resize", function () { if (innerWidth !== hlw) { hlw = innerWidth; hubLayout(); } });
      onView(stage, hubRun, 0.2);
    }

    /* -- see + : accessible disclosure, animated height -- */
    function moreLabels() {
      $$(".more").forEach(function (b) { $(".more-l", b).textContent = T(b.getAttribute("aria-expanded") === "true" ? "ui.less" : "ui.more"); });
    }
    $$(".more").forEach(function (b) {
      b.addEventListener("click", function () {
        var sp = b.closest(".sp"), m = doc.getElementById(b.getAttribute("aria-controls"));
        var open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", open ? "true" : "false");
        clearTimeout(m._t);
        if (open) { m.hidden = false; void m.offsetHeight; sp.classList.add("open"); }
        else { sp.classList.remove("open"); m._t = setTimeout(function () { if (!sp.classList.contains("open")) m.hidden = true; }, reduce ? 0 : 460); }
        moreLabels();
      });
    });

    /* -- live mini-windows: each plays its job while on screen, pauses off screen -- */
    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    $$(".wave[data-bars]").forEach(function (l) {
      var n = +l.getAttribute("data-bars"), vo = l.classList.contains("vo");
      for (var i = 0; i < n; i++) {
        var h = vo ? (Math.floor(i / 7) % 2 ? 0.06 : 0.3 + 0.6 * rnd()) : 0.22 + 0.72 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.23)) * (0.7 + 0.3 * rnd());
        var b = doc.createElement("i"); b.style.setProperty("--h", h.toFixed(2)); l.appendChild(b);
      }
    });
    // window state classes are prefixed-safe: never reuse a global utility name (.h1/.h2/.h3 broke the layout in round 1)
    var CLS = ["s1", "s2", "s3", "s4", "hit1", "hit2", "hit3", "c1", "c2", "c3", "fin"];
    function wReset(w) {
      CLS.forEach(function (c) { w.classList.remove(c); });
      $$(".done", w).forEach(function (e) { e.classList.remove("done"); });
      $$(".wq-seg i.f", w).forEach(function (e) { e.classList.remove("f"); });
      $$(".tw", w).forEach(function (p) { p.classList.remove("typing", "has"); $(".tw-out", p).textContent = ""; });
      $$(".wc-prog i,.wk-prog i", w).forEach(function (e) { e.style.setProperty("--p", 0); });
      var n = $(".wi-num,.wq-num", w); if (n) n.textContent = "1";
    }
    function wFinal(w) {
      wReset(w);
      CLS.forEach(function (c) { w.classList.add(c); });
      $$(".wd-list li,.wk-list li", w).forEach(function (e) { e.classList.add("done"); });
      $$(".wq-seg i", w).forEach(function (e, i) { if (i < 9) e.classList.add("f"); });
      $$(".tw", w).forEach(function (p) { p.classList.add("has"); $(".tw-out", p).textContent = $(".tw-src", p).textContent; });
      $$(".wc-prog i,.wk-prog i", w).forEach(function (e) { e.style.setProperty("--p", 1); });
      var n = $(".wi-num,.wq-num", w); if (n) n.textContent = n.getAttribute("data-to");
    }
    async function type(p, sl) {
      var s = $(".tw-src", p).textContent, out = $(".tw-out", p);
      p.classList.add("typing", "has");
      for (var i = 0; i < s.length; i++) { out.textContent = s.slice(0, i + 1); await sl(24); }
      p.classList.remove("typing");
    }
    function add(w, c) { w.classList.add(c); }
    var PROG = {
      dir: async function (w, sl) {
        await sl(400); await type($(".tw", w), sl); await sl(250);
        add(w, "s1"); await sl(900); add(w, "s2");
        var lis = $$(".wd-list li", w);
        for (var i = 0; i < lis.length; i++) { await sl(420); lis[i].classList.add("done"); }
        await sl(450); add(w, "fin");
      },
      intel: async function (w, sl, alive) {
        var num = $(".wi-num", w);
        await sl(300); add(w, "s1");
        var t0 = performance.now();
        (function step(t) { if (!alive()) return; var p = Math.min(1, (t - t0) / 2200), e = 1 - Math.pow(1 - p, 2); num.textContent = Math.max(1, Math.round(411 * e)); if (p < 1) requestAnimationFrame(step); })(t0);
        await sl(600); add(w, "hit1"); await sl(350); add(w, "c1");
        await sl(450); add(w, "hit2"); await sl(350); add(w, "c2");
        await sl(450); add(w, "hit3"); await sl(350); add(w, "c3");
        await sl(500); add(w, "fin"); num.textContent = "411";
      },
      copy: async function (w, sl) {
        var ps = $$(".tw", w), pr = $(".wc-prog i", w);
        for (var i = 0; i < ps.length; i++) { await sl(i ? 260 : 350); await type(ps[i], sl); pr.style.setProperty("--p", (i + 1) / ps.length); }
        await sl(350); add(w, "fin");
      },
      create: async function (w, sl) { add(w, "s1"); add(w, "fin"); await sl(20000); },
      dist: async function (w, sl) {
        await sl(300); add(w, "s1"); await sl(1300); add(w, "s2"); await sl(1100); add(w, "s3"); await sl(500); add(w, "fin");
      },
      tech: async function (w, sl) {
        var lis = $$(".wk-list li", w), pr = $(".wk-prog i", w);
        for (var i = 0; i < lis.length; i++) { await sl(650); lis[i].classList.add("done"); pr.style.setProperty("--p", (i + 1) / lis.length); }
        await sl(450); add(w, "fin");
      },
      qa: async function (w, sl) {
        var num = $(".wq-num", w), segs = $$(".wq-seg i", w);
        await sl(300); add(w, "s1"); await sl(1100); add(w, "s2");
        for (var i = 0; i < 9; i++) { await sl(90); segs[i].classList.add("f"); num.textContent = i + 1; }
        await sl(350); add(w, "s3"); await sl(900); add(w, "s4"); add(w, "fin");
      }
    };
    var wins = $$(".win[data-win]").map(function (w) {
      var me = { tok: 0, vis: false, started: false };
      function sleep(ms, t) {
        return new Promise(function (res, rej) {
          var left = ms, last = performance.now();
          (function tick() {
            if (t !== me.tok) return rej("x");
            var now = performance.now();
            if (me.vis && !doc.hidden) left -= now - last;
            last = now;
            if (left <= 0) return res();
            setTimeout(tick, Math.min(80, left));
          })();
        });
      }
      async function loop() {
        var t = ++me.tok, prog = PROG[w.getAttribute("data-win")];
        try {
          for (;;) {
            wReset(w);
            await prog(w, function (ms) { return sleep(ms, t); }, function () { return t === me.tok; });
            await sleep(3800, t);
          }
        } catch (e) { /* restarted */ }
      }
      me.start = function () { if (reduce) { me.tok++; wFinal(w); } else loop(); };
      if (reduce) wFinal(w);
      else onView(w, function (v) { me.vis = v; if (v && !me.started) { me.started = true; me.start(); } }, 0.2);
      return me;
    });

    window.__v3lang = function () {
      moreLabels();
      if (hubIdx >= 0) setStatus(T("hub.status." + HUBK[hubIdx]), true);
      wins.forEach(function (m) { if (m.started) m.start(); else if (reduce) m.start(); });
    };
    window.__v3lang();
  })();
})();
