/* VELCIL · Meta pixel ONLY after the visitor says yes. Pixel 648607591019994 (same domain as the other shops).
   InitiateCheckout: js/velcil.js calls window.velcilCheckout(value). Purchase: Stripe returns to /velcil/?ok=1&v=<30|50|70>, once per session. */
(function () {
  var KEY = "kinora-consent", PIXEL = "648607591019994", REAL = { 30: 29.9, 50: 49.9, 70: 69.9 };
  /* EUR on the Spanish shop (Spain) and when Stripe returns with m=EUR; CHF everywhere else */
  function moeda() { return lingua() === "es" ? "EUR" : "CHF"; }
  function moedaPaga() { return ((location.search.match(/[?&]m=(EUR|CHF)/i) || [])[1] || "CHF").toUpperCase(); }
  var T = {
    en: ["May we measure our ads with the Meta pixel? It only loads if you agree.", "Privacy", "Decline", "Accept", "Cookie choice"],
    de: ["Dürfen wir unsere Werbung mit dem Meta-Pixel messen? Es lädt nur, wenn Sie zustimmen.", "Datenschutz", "Ablehnen", "Akzeptieren", "Cookie-Auswahl"],
    fr: ["Pouvons-nous mesurer nos publicités avec le pixel Meta ? Il ne se charge qu’avec votre accord.", "Confidentialité", "Refuser", "Accepter", "Choix des cookies"],
    it: ["Possiamo misurare i nostri annunci con il pixel di Meta? Si carica solo se sei d’accordo.", "Privacy", "Rifiuta", "Accetta", "Scelta dei cookie"],
    es: ["¿Podemos medir nuestros anuncios con el píxel de Meta? Solo se carga si aceptas.", "Privacidad", "Rechazar", "Aceptar", "Elegir cookies"]
  };
  function lingua() { return (document.documentElement.lang || "en").slice(0, 2).toLowerCase(); }
  function load() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", PIXEL); window.fbq("track", "PageView"); window.fbq("track", "ViewContent", { value: 29.9, currency: moeda(), content_name: "VELCIL" });
    if (/[?&]ok=1/.test(location.search)) {
      var v = REAL[(location.search.match(/[?&]v=(\d+)/) || [])[1]] || 29.9, feito = null; try { feito = sessionStorage.getItem("velcil-compra"); } catch (e) {}
      if (!feito) { window.fbq("track", "Purchase", { value: v, currency: moedaPaga(), content_name: "VELCIL" }); try { sessionStorage.setItem("velcil-compra", "1"); } catch (e) {} }
    }
  }
  var box = document.createElement("div"); box.id = "ck"; box.setAttribute("role", "region"); box.hidden = true;
  var p = document.createElement("p"), a = document.createElement("a"), l = document.createElement("div");
  function botao() { var b = document.createElement("button"); b.type = "button"; return b; }
  var no = botao(), yes = botao(); l.appendChild(no); l.appendChild(yes); box.appendChild(p); box.appendChild(l); document.body.appendChild(box);
  function textos() { var k = lingua(), t = T[k] || T.en; p.textContent = t[0] + " "; a.textContent = t[1]; a.href = "legal/" + (k === "de" ? "datenschutz" : k === "es" ? "privacidad" : "privacy") + ".html"; p.appendChild(a); no.textContent = t[2]; yes.textContent = t[3]; box.setAttribute("aria-label", t[1]); var ab = document.getElementById("ck-abre"); if (ab) ab.textContent = t[4]; }
  textos(); new MutationObserver(textos).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  function mostra(sim) { box.hidden = !sim; document.body.classList.toggle("ck", sim); if (!sim) document.body.classList.remove("ck-aberto"); }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} mostra(false); if (v === "yes") load(); }
  /* asks after the first screen, steps aside if ignored, asks once more at the questions. Nothing loads without a yes. */
  var y0 = 0, vez = 0, faq = document.getElementById("perguntas");
  function espera() {
    if (box.hidden) {
      if (vez === 0 && scrollY > innerHeight * .9 || vez === 1 && faq && faq.getBoundingClientRect().top < innerHeight * .4) { vez++; y0 = scrollY; mostra(true); }
    } else if (Math.abs(scrollY - y0) > innerHeight * 1.2) { mostra(false); if (vez > 1) removeEventListener("scroll", espera); }
  }
  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === "yes") load(); else if (v !== "no") { addEventListener("scroll", espera, { passive: true }); espera(); }
  yes.addEventListener("click", function () { set("yes"); }); no.addEventListener("click", function () { set("no"); if (v === "yes") location.reload(); });
  var abre = document.getElementById("ck-abre"); if (abre) abre.addEventListener("click", function () { vez = 9; removeEventListener("scroll", espera); mostra(true); document.body.classList.add("ck-aberto"); yes.focus(); });
  window.velcilCheckout = function (valor) { if (window.fbq) window.fbq("track", "InitiateCheckout", { value: valor || 29.9, currency: moeda(), content_name: "VELCIL" }); };
})();
