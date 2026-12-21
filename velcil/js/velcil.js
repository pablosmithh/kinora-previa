/* VELCIL · idioma, pacotes, compra e o movimento de abrir e fechar. Sem bibliotecas. */
(function () {
"use strict";
var T = window.VELCIL_T, C = window.VELCIL || {}, LANGS = ["en", "de", "fr", "it", "es"], PADRAO = { 1: 29.9, 2: 49.9, 3: 69.9 }, P = C.preco || PADRAO;
/* espanhol = Espanha: preços em euro e links de pagamento próprios (config.js, bloco es) */
function loja() { return lang === "es" ? C.es || {} : C; }
var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var reduz = matchMedia("(prefers-reduced-motion: reduce)").matches, celular = matchMedia("(max-width:760px)").matches, emPe = celular || matchMedia("(max-aspect-ratio:1/1)").matches, lang = "en", N = 1;
function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function suave(v) { return v * v * (3 - 2 * v); }
function fmt(v) { return lang === "es" ? v.toFixed(2).replace(".", ",") + " €" : "CHF " + v.toFixed(2); }
function t(k) { return T[lang][k] != null ? T[lang][k] : T.en[k]; }

/* ---------- idioma ---------- */
try {
  var q = (location.search.match(/[?&]lang=(\w\w)/) || [])[1], s = localStorage.getItem("velcil-lang");
  if (LANGS.indexOf(q) > -1) lang = q; else if (LANGS.indexOf(s) > -1) lang = s;
  else (navigator.languages || [navigator.language || ""]).some(function (l) { l = l.slice(0, 2).toLowerCase(); if (LANGS.indexOf(l) > -1) { lang = l; return true; } });
} catch (e) {}
function lista(id, itens) { $(id).innerHTML = itens.map(function (x) { return "<li>" + x + "</li>"; }).join(""); }
function aplica(l) {
  lang = l; P = loja().preco || PADRAO; document.documentElement.lang = l === "de" ? "de-CH" : l === "es" ? "es-ES" : l; $("#lingua").value = l; $("#lingua").setAttribute("aria-label", t("lang"));
  $$("[data-t]").forEach(function (el) { el.textContent = t(el.dataset.t); });  document.title = t("title"); $('meta[name="description"]').content = t("desc");
  $$("#tempos li").forEach(function (li, i) { li.textContent = t("pis")[i]; });
  $("#passos").innerHTML = t("pin").map(function (p) { return '<div class="passo"><h3>' + p[0] + "</h3><p>" + p[1] + "</p></div>"; }).join("");
  $("#visita").innerHTML = t("vis").map(function (v, i) { return '<div class="vis' + (i ? "" : " ativo") + '"><h2>' + v[0] + "</h2><p>" + v[1] + "</p></div>"; }).join("");
  $("#numeros").innerHTML = t("med").map(function (m) { return "<div><dt>" + m[0] + "</dt><dd>" + m[1] + "</dd></div>"; }).join("");
  lista("#l-sim", t("sim")); lista("#l-nao", t("nao")); lista("#l-cont", t("cont")); lista("#l-gar", t("gar")); lista("#l-seg", t("seg"));
  $("#l-faq").innerHTML = t("faq").map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("");
  var a = $$("#legais a"); ({ de: ["impressum", "datenschutz", "agb"], es: ["aviso-legal", "privacidad", "condiciones"] }[l] || ["imprint", "privacy", "terms"]).forEach(function (n, i) { a[i].href = "legal/" + n + ".html"; });
  $("#pacotes").setAttribute("aria-label", t("packs")); $("#prazo").textContent = t("prazo").replace("{d}", C.prazo || ""); pacotes();
}
$("#lingua").addEventListener("change", function (e) { try { localStorage.setItem("velcil-lang", e.target.value); } catch (_) {} aplica(e.target.value); quadro(); });

/* ---------- pacotes e compra ---------- */
$("#pacotes").innerHTML = [1, 2, 3].map(function (n) { return '<button type="button" class="pac" role="radio" data-n="' + n + '"><span></span><i></i></button>'; }).join("");
function pacotes() {
  $$(".pac").forEach(function (b) { var n = +b.dataset.n; $("span", b).textContent = t("p" + n); $("i", b).textContent = fmt(P[n]); b.setAttribute("aria-checked", n === N); b.tabIndex = n === N ? 0 : -1; });
  $$("[data-preco]").forEach(function (el) { el.textContent = fmt(P[1]); }); $$("[data-preco-atual]").forEach(function (el) { el.textContent = fmt(P[N]); });
  var s = N * P[1] - P[N]; $("#poupa").textContent = s > .01 ? t("save").replace("{x}", fmt(s)) : "";
  $("#tx-comprar").textContent = N > 1 ? t("buyN").replace("{n}", N) : t("buy");
}
$("#pacotes").addEventListener("click", function (e) { var b = e.target.closest(".pac"); if (b) { N = +b.dataset.n; pacotes(); } });
$("#pacotes").addEventListener("keydown", function (e) {
  var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
  e.preventDefault(); N = (N - 1 + d + 3) % 3 + 1; pacotes(); $('.pac[data-n="' + N + '"]').focus();
});
$("#comprar").addEventListener("click", function () {
  var link = loja()[N === 1 ? "checkout" : "checkout" + N];
  if (!link) { $("#aviso-loja").hidden = false; return; }
  try { window.velcilCheckout && window.velcilCheckout(P[N]); } catch (_) {}
  location.href = link + (link.indexOf("?") > -1 ? "&" : "?") + "client_reference_id=velcil-" + (lang === "es" ? "es-" : "") + N + "&locale=" + lang;
});
if (C.natal) $("#natal").hidden = false; if (C.prazo) $("#prazo").hidden = false;
if (/[?&]ok=1/.test(location.search)) $("#obrigado").hidden = false;

/* galeria */
var FOTOS = ["kit", "marmore", "marmore-cima", "close"];
$("#mini").innerHTML = FOTOS.map(function (f, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" aria-label="' + (i + 1) + "/" + FOTOS.length + '"><img src="img/' + f + '.webp" alt="" loading="lazy" width="300" height="300"></button>'; }).join("");
$$("#mini button").forEach(function (b, i) { b.addEventListener("click", function () { $("#g-grande").src = "img/" + FOTOS[i] + ".webp"; $$("#mini button").forEach(function (o) { o.setAttribute("aria-pressed", o === b); }); }); });

/* ---------- sequências do Blender ---------- */
function sequencia(pasta, total, passo) {
  var S = { q: [], total: total, prontos: 0 };
  S.carrega = function () {
    if (S.foi) return; S.foi = true;
    for (var i = 1; i <= total; i++) if (i === 1 || i === total || (i - 1) % (passo || 1) === 0) (function (i) {
      var im = new Image(); im.decoding = "async"; im.onload = function () { S.q[i] = im; S.prontos++; S.novo && S.novo(i); }; im.src = "img/" + pasta + "/" + (i < 10 ? "0" : "") + i + ".webp";
    })(i);
  };
  S.pega = function (f) { f = Math.round(f); for (var d = 0; d < total; d++) { if (S.q[f - d]) return S.q[f - d]; if (S.q[f + d]) return S.q[f + d]; } };
  return S;
}
/* a sombra do estojo se desfaz antes da borda do quadro: esq, dir, cima, baixo em fração */
function some(x, w, h, m) {
  x.globalCompositeOperation = "destination-in";
  [[0, 0, w, 0, m[0], m[1]], [0, 0, 0, h, m[2], m[3]]].forEach(function (k) {
    var g = x.createLinearGradient(k[0], k[1], k[2], k[3]); g.addColorStop(0, "transparent"); g.addColorStop(k[4] * .5, "rgba(0,0,0,.42)"); g.addColorStop(k[4], "#000"); g.addColorStop(1 - k[5], "#000"); g.addColorStop(1 - k[5] * .5, "rgba(0,0,0,.42)"); g.addColorStop(1, "transparent"); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  x.globalCompositeOperation = "source-over";
}
function pinta(cv, S, f) {
  var im = cv._alta && f >= S.total - .4 ? cv._alta : S.pega(f); if (!im || cv._im === im) return; cv._im = im;
  var x = cv.getContext("2d"), w = cv.width, h = cv.height; x.imageSmoothingQuality = "high"; x.clearRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h); if (cv._m) some(x, w, h, cv._m);
}
/* EST = o estojo do topo, na frente do nome · FIM = a tampa que fecha no rodapé (só carrega perto dele) */
var EST = sequencia("estojo", 40, celular ? 2 : 1), FIM = emPe ? sequencia("v4/topo-cel", 15) : sequencia("v4/topo", 30), PIN = sequencia("v4/pinca", 40, celular ? 2 : 1), VIS = sequencia("v4/visita", 37, celular ? 2 : 1), cvE = $("#estojo"), cvF = $("#estojo-fim"), cvP = $("#c-pinca"), cvV = $("#c-visita"), F = EST.total, abertura = 1, tocando = false;
cvE._m = [.17, .14, .03, .08]; if (celular) cvE.width = cvE.height = 1400;
if (emPe) { cvF.width = 1080; cvF.height = 1296; document.documentElement.classList.add("em-pe"); }
var alta = new Image(); alta.decoding = "async"; alta.onload = function () { cvE._alta = alta; if (!tocando) quadro(); };      /* o estojo parado, na resolução da tela Retina */
EST.novo = function () { if (!tocando) quadro(); }; FIM.novo = PIN.novo = VIS.novo = function () { quadro(); };

/* ---------- entrada: a pálpebra abre, o nome sobe, a tampa levanta ---------- */
var B = document.body, pc = $("#p-cima"), pb = $("#p-baixo");
function palpebra(p) {
  var y = 50 - 62 * suave(cl((p - .25) / .75)), c = 50 - 118 * suave(p);
  pc.setAttribute("d", "M0,-1H100V" + y + "Q50," + c + " 0," + y + "Z"); pb.setAttribute("d", "M0,101H100V" + (100 - y) + "Q50," + (100 - c) + " 0," + (100 - y) + "Z");
}
$$(".nome span").forEach(function (s, i) { s.style.setProperty("--i", i); });
var visto = false; try { visto = sessionStorage.getItem("velcil-abriu"); sessionStorage.setItem("velcil-abriu", "1"); } catch (e) {}
function abreTampa(d) {
  tocando = true; var t0 = performance.now();
  (function r(n) { var p = cl((n - t0) / d); abertura = 1 + (F - 1) * (1 - Math.pow(1 - p, 2.6)); pinta(cvE, EST, tampa()); if (p < 1) requestAnimationFrame(r); else { tocando = false; quadro(); } })(t0);
}
function comeca() {
  alta.src = "img/estojo-aberto-v2.webp";
  if (reduz || scrollY > 200) { abertura = F; B.classList.remove("entrar", "abre"); quadro(); return; }
  if (visto) { B.classList.remove("entrar", "abre"); abreTampa(1500); return; }
  var t0 = performance.now();
  (function r(n) { var p = cl((n - t0) / 1050); palpebra(p); if (p < 1) requestAnimationFrame(r); else B.classList.remove("abre"); })(t0);
  setTimeout(function () { B.classList.remove("entrar"); }, 260); setTimeout(function () { abreTampa(1700); }, 520);
}
if (!reduz && !visto && scrollY < 200) { B.classList.add("abre", "entrar"); palpebra(0); } else if (!reduz) B.classList.add("entrar");

/* ---------- o estojo responde: nome e estojo andam em planos diferentes; a mão e a rolagem mexem na tampa ---------- */
var heroi = $(".heroi"), nome = $(".nome"), palco = $("#palco"), alvo = { x: 0, y: 0, f: 0 }, cur = { x: 0, y: 0, f: 0 }, viva = false, mao = null;
function camadas() { if (reduz) return; var y = celular ? 0 : Math.min(scrollY, heroi.offsetHeight); nome.style.transform = "translate3d(" + (-26 * cur.x) + "px," + (y * .1 - 12 * cur.y) + "px,0)"; palco.style.transform = "translate3d(" + (22 * cur.x) + "px," + (12 * cur.y - y * .04) + "px,0)"; }
function tampa() { return Math.max(1, Math.min(F, abertura - cur.f - (reduz ? 0 : 15 * cl(scrollY / heroi.offsetHeight * 1.2)))); }
function vive() {
  viva = true; var d = 0; ["x", "y", "f"].forEach(function (k) { var e = alvo[k] - cur[k]; cur[k] += e * (mao ? .35 : .09); d += Math.abs(e); });
  camadas(); if (!tocando) pinta(cvE, EST, tampa()); if (d > .004 || mao) requestAnimationFrame(vive); else viva = false;
}
function acorda() { if (!viva) requestAnimationFrame(vive); }
if (!reduz) {
  if (matchMedia("(hover:hover)").matches) {
    heroi.addEventListener("pointermove", function (e) { if (mao) return; alvo.x = e.clientX / innerWidth * 2 - 1; alvo.y = e.clientY / innerHeight * 2 - 1; acorda(); });
    heroi.addEventListener("pointerleave", function () { if (!mao) { alvo.x = alvo.y = alvo.f = 0; acorda(); } });
  }
  cvE.addEventListener("pointerdown", function (e) { mao = { x: e.clientX, y: e.clientY, f: cur.f }; try { cvE.setPointerCapture(e.pointerId); } catch (_) {} cvE.classList.add("pega"); });
  cvE.addEventListener("pointermove", function (e) { if (!mao) return; alvo.f = Math.max(0, Math.min(F - 1, mao.f + (F - 1) * ((e.clientY - mao.y) + Math.abs(e.clientX - mao.x) * .7) / (cvE.clientHeight * .42))); acorda(); });
  ["pointerup", "pointercancel"].forEach(function (n) { cvE.addEventListener(n, function () { if (!mao) return; mao = null; cvE.classList.remove("pega"); setTimeout(function () { if (!mao) { alvo.f = 0; acorda(); } }, alvo.f > F * .75 ? 700 : 120); }); });
}

/* ---------- Pisque: as duas tiras se encontram em volta dos cílios de quem usa; a mão as separa de lado ---------- */
$("#aneis").innerHTML = [[492, 602], [694, 498], [907, 498], [1107, 602]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="34"/>'; }).join("");
var pisque = $("#pisque"), preso = $(".preso"), cena = $("#cena"), tc = $("#t-cima"), tb = $("#t-baixo"), tempos = $$("#tempos li"), manual = null, solta = 0;
function tiras(p, lado) {                             /* 0–.4 a de cima desce · .4–.72 a de baixo sobe · .72–.8 o ímã puxa · lado = quanto a mão já separou (%) */
  lado = lado || 0; var a = suave(cl(p / .42)), b = suave(cl((p - .36) / .34)), im = cl((p - .7) / .07), sep = cl((Math.abs(lado) - 2.5) / 5); im = im * im * (1 - sep);
  tc.style.transform = "translate3d(" + lado + "%," + (-37 + 28 * a + 7.4 * im) + "%,0) rotate(" + (-5 * (1 - a) + lado * .12) + "deg)";
  tb.style.transform = "translate3d(" + (-lado) + "%," + (32 - 19 * b - 11.6 * im) + "%,0) rotate(" + (6 * (1 - b) + lado * .12) + "deg)"; tb.style.opacity = cl(b * 5);
  preso.classList.toggle("dois", b > .02); preso.classList.toggle("fechou", im >= 1);
  tempos.forEach(function (li, i) { var pr = [cl(p / .4), cl((p - .4) / .32), cl((p - .72) / .1)][i]; li.style.setProperty("--p", pr); li.classList.toggle("ativo", i === (p < .4 ? 0 : p < .7 ? 1 : 2)); });
}
$("#de-novo").addEventListener("click", function () {
  if (manual) return; var t0 = performance.now(); manual = true;
  (function r(n) { var s = (n - t0) / 1000; tiras(s < .45 ? .8 - .8 * suave(s / .45) : .02 + .8 * cl((s - .6) / 1.15)); if (s < 1.9) requestAnimationFrame(r); else { manual = null; if (reduz) tiras(1); } })(t0);
});
var puxa = null;
cena.addEventListener("pointerdown", function (e) { if (manual) return; puxa = { x: e.clientX, v: 0 }; manual = true; tiras(1); try { cena.setPointerCapture(e.pointerId); } catch (_) {} cena.classList.add("pega"); });
cena.addEventListener("pointermove", function (e) { if (!puxa) return; var k = (e.clientX - puxa.x) / cena.clientWidth * 100; puxa.v = 26 * Math.tanh(k / 30); tiras(1, puxa.v); });
["pointerup", "pointercancel"].forEach(function (n) { cena.addEventListener(n, function () {
  if (!puxa) return; var v = puxa.v, t0 = performance.now(); puxa = null; cena.classList.remove("pega");
  if (reduz || Math.abs(v) < .3) { tiras(1); manual = null; return; }
  (function r(n) { var p = cl((n - t0) / (260 + Math.abs(v) * 9)); tiras(1, v * (1 - p * p * p)); if (p < 1) requestAnimationFrame(r); else { manual = null; solta = scrollY; } })(t0);
}); });

/* ---------- rolagem ---------- */
var topo = $("#topo"), pinca = $(".pinca-g"), kit = $("#kit"), barra = $("#barra"), pedido = $("#pedido"), fim = $(".fim"), arcos = $$(".palp"), par = [["#img-rosto", 10], ["#img-close", 10], ["#img-noite", 10]].map(function (x) { return [$(x[0]), x[1]]; });
function quadro() {
  var y = scrollY, vh = innerHeight, r, p;
  topo.classList.toggle("solido", y > heroi.offsetHeight * .72);
  r = pedido.getBoundingClientRect(); var rf = fim.getBoundingClientRect(); barra.classList.toggle("vista", y > heroi.offsetHeight * .8 && (r.top > vh * .7 || r.bottom < 0) && rf.top > vh * .75);
  B.classList.toggle("compra", (r.top < vh * .8 && r.bottom > vh * .2) || rf.top < vh * .8);
  if (!reduz) {
    arcos.forEach(function (s) { var b = s.getBoundingClientRect(); if (b.top < vh * 1.2 && b.bottom > 0) s.style.setProperty("--arco", (cl(b.top / vh) * (celular ? 12 : 9)).toFixed(2) + "vw"); });
    par.forEach(function (x) { var b = x[0].parentNode.getBoundingClientRect(); if (b.top < vh && b.bottom > 0) x[0].style.transform = "translate3d(0," + (-cl((vh - b.top) / (vh + b.height)) * x[1]) + "%,0)"; });
  }
  heroi.classList.toggle("fora", !celular && y > heroi.offsetHeight * 1.3);
  if (y < heroi.offsetHeight * 1.3) camadas(); if (!tocando) pinta(cvE, EST, tampa());
  if (!manual && Math.abs(y - solta) > 2) { solta = -9; r = pisque.getBoundingClientRect(); tiras(reduz ? 1 : cl(-r.top / (r.height - vh)) * 1.12); }
  r = pinca.getBoundingClientRect(); if (r.top < vh * 2.2) PIN.carrega();
  /* 1–15 as tiras chegam enquanto a seção sobe · 15–17 espera · 17–40 a pinça fecha, o ímã puxa e ela recua vazia, no passo 3 */
  p = cl((vh * .74 - r.top) / (vh * .66)); var u = cl(-r.top / (r.height - vh)), qual = r.top > vh * .16 ? -1 : u < .3 ? 0 : u < .6 ? 1 : 2; pinta(cvP, PIN, reduz ? 16 : 1 + 14 * suave(p) + 2 * cl((u - .4) / .15) + 23 * suave(cl((u - .56) / .38)));
  $$(".passo").forEach(function (e, i) { e.classList.toggle("ativo", reduz || i === qual); e.classList.toggle("passou", !reduz && i < qual); });
  /* a câmera vai a cada peça: para em 0, 1, 2 e 3 e anda entre elas */
  r = kit.getBoundingClientRect(); if (r.top < vh * 2.4) VIS.carrega();
  p = cl(-r.top / Math.max(1, r.height - vh)) * 3.999; var etapa = Math.floor(p), anda = etapa > 2 ? 0 : suave(cl((p - etapa - .5) / .5)); pinta(cvV, VIS, 1 + 12 * (Math.min(etapa, 3) + anda));
  var ativa = Math.min(3, Math.floor(p + .28)); $$(".vis").forEach(function (e, i) { e.classList.toggle("ativo", i === ativa); e.classList.toggle("passou", i < ativa); }); $$("#paradas li").forEach(function (e, i) { e.classList.toggle("ativo", i === ativa); });
  if (rf.top < vh * 3) FIM.carrega(); if (rf.top < vh * 1.5) { p = cl((vh - rf.top) / Math.min(rf.height, vh * 1.15)); pinta(cvF, FIM, reduz ? 1 : FIM.total - (FIM.total - 1) * suave(cl((p - .5) / .46))); }
}
var pend = false; function pede() { if (!pend) { pend = true; requestAnimationFrame(function () { pend = false; quadro(); }); } }
addEventListener("scroll", pede, { passive: true }); addEventListener("resize", pede);
var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vista"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px" });
$$(".rev").forEach(function (e) { io.observe(e); });

solta = -9; aplica(lang); EST.carrega(); quadro();
/* espera a fonte e os primeiros quadros, no máximo 1,4 s, para a abertura não engasgar */
var jaFoi = false; function vai() { if (!jaFoi) { jaFoi = true; cvE.dataset.pronto = "1"; comeca(); } }
setTimeout(vai, 1400); (function v() { if (EST.prontos >= (celular ? 14 : 24)) vai(); else if (!jaFoi) setTimeout(v, 60); })();
})();
