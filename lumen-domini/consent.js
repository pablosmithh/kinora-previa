/* Lumen Domini · Meta pixel ONLY after the visitor says yes (EU/CH consent). Pixel 648607591019994.
   14/12/2026: the campaign is optimized for SALES, so Meta needs to know who bought:
   - InitiateCheckout when the buy button (Stripe link) is clicked;
   - Purchase on obrigado.html (Stripe sends the buyer there after paying), once per session.
   The banner text follows <html lang>. Nothing is stored or sent before the choice. */
(function () {
  var KEY = "kinora-consent", PIXEL = "648607591019994", PRECO = 49, MOEDA = "CHF";
  var T = {
    en: ["We use the Meta pixel to measure our ads, only if you agree. Nothing is stored before you choose.", "Privacy", "Decline", "Accept"],
    de: ["Wir nutzen das Meta-Pixel, um unsere Werbung zu messen – nur wenn Sie zustimmen. Vor Ihrer Wahl wird nichts gespeichert.", "Datenschutz", "Ablehnen", "Akzeptieren"],
    fr: ["Nous utilisons le pixel Meta pour mesurer nos publicités, uniquement avec votre accord. Rien n’est enregistré avant votre choix.", "Confidentialité", "Refuser", "Accepter"],
    it: ["Usiamo il pixel di Meta per misurare i nostri annunci, solo se sei d’accordo. Nulla viene salvato prima della tua scelta.", "Privacy", "Rifiuta", "Accetta"],
    es: ["Usamos el píxel de Meta para medir nuestros anuncios, solo si lo aceptas. No se guarda nada antes de que elijas.", "Privacidad", "Rechazar", "Aceptar"],
    nl: ["We gebruiken de Meta-pixel om onze advertenties te meten, alleen als je akkoord gaat. Er wordt niets opgeslagen voordat je kiest.", "Privacy", "Weigeren", "Accepteren"],
    pt: ["Usamos o pixel da Meta para medir os nossos anúncios, só se aceitar. Nada é guardado antes da sua escolha.", "Privacidade", "Recusar", "Aceitar"]
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase(), t = T[lang] || T.en;
  var raiz = /\/lumen-domini\/[a-z]{2}\//.test(location.pathname) ? "../" : "";
  var priv = raiz + "legal/" + (lang === "de" ? "datenschutz.html" : "privacy.html?lang=" + lang);

  function load() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", PIXEL); window.fbq("track", "PageView");
    if (/obrigado\.html$/.test(location.pathname)) {
      var feito = null; try { feito = sessionStorage.getItem("ld-compra"); } catch (e) {}
      if (!feito) { window.fbq("track", "Purchase", { value: PRECO, currency: MOEDA, content_name: "Lumen Domini" }); try { sessionStorage.setItem("ld-compra", "1"); } catch (e) {} }
    }
  }

  var box = document.createElement("div");
  box.id = "ck"; box.setAttribute("role", "dialog"); box.setAttribute("aria-live", "polite"); box.hidden = true;
  box.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:560px;margin:0 auto;background:#14110d;color:#efe8dc;border:1px solid #3a3226;border-radius:16px;padding:16px 18px;box-shadow:0 18px 50px rgba(0,0,0,.45);font:400 14px/1.45 system-ui,sans-serif";
  var p = document.createElement("p"); p.style.margin = "0 0 12px"; p.textContent = t[0] + " ";
  var a = document.createElement("a"); a.href = priv; a.textContent = t[1]; a.style.color = "#e3c27a"; p.appendChild(a);
  var bx = document.createElement("div"); bx.style.cssText = "display:flex;gap:10px;justify-content:flex-end";
  function botao(txt, cheio) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = txt;
    b.style.cssText = "font:600 14px system-ui,sans-serif;border-radius:999px;padding:9px 18px;cursor:pointer;" + (cheio ? "background:#e3c27a;color:#111;border:1px solid #e3c27a" : "background:transparent;color:#efe8dc;border:1px solid #5a5040");
    return b;
  }
  var no = botao(t[2], false), yes = botao(t[3], true);
  bx.appendChild(no); bx.appendChild(yes); box.appendChild(p); box.appendChild(bx);
  (document.body || document.documentElement).appendChild(box);

  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} box.hidden = true; if (v === "yes") load(); }
  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === "yes") load(); else if (v !== "no") box.hidden = false;
  yes.addEventListener("click", function () { set("yes"); });
  no.addEventListener("click", function () { set("no"); });
  document.addEventListener("click", function (e) {
    var c = e.target.closest && e.target.closest('a[href^="https://buy.stripe.com/"]');
    if (c && window.fbq) window.fbq("track", "InitiateCheckout", { value: PRECO, currency: MOEDA });
  }, true);
})();
