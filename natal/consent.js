/* Momentli /natal/ · pixel da Meta só depois do "sim" do visitante (consentimento UE/CH). Pixel 648607591019994.
   Eventos: PageView (depois do sim), InitiateCheckout (ao ir para o pagamento), Purchase 20 (na volta do Stripe, uma vez por pagamento). */
(function () {
  var KEY = "kinora-consent", PIXEL = "648607591019994";
  var pago = new URLSearchParams(location.search).get("pago");
  function load() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", PIXEL); window.fbq("track", "PageView");
    if (pago) { var k = "momentli-pago-" + pago.slice(-16), m = "EUR"; try { m = localStorage.getItem("momentli-moeda") === "chf" ? "CHF" : "EUR"; } catch (e) {}
      var ja = null; try { ja = localStorage.getItem(k); } catch (e) {}
      if (!ja) { window.fbq("track", "Purchase", {value: 20, currency: m, content_name: "Video de Natal"}, {eventID: pago}); try { localStorage.setItem(k, "1"); } catch (e) {} } }
  }
  window.momentliCheckout = function (moeda) { try { localStorage.setItem("momentli-moeda", moeda); } catch (e) {} if (window.fbq) window.fbq("track", "InitiateCheckout", {value: 20, currency: moeda === "chf" ? "CHF" : "EUR"}); };
  var box = document.createElement("div");
  box.id = "ck"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Cookies");
  box.innerHTML = '<p>Usamos o pixel da Meta para saber se os nossos anúncios funcionam. Só com o seu sim. <a href="legal.html#datenschutz-pt">Saiba mais</a></p><div><button type="button" id="ckNo">Não, obrigado</button><button type="button" id="ckYes">Pode usar</button></div>';
  var css = document.createElement("style");
  css.textContent = "#ck{position:fixed;left:12px;right:12px;bottom:84px;z-index:60;max-width:520px;margin:0 auto;padding:14px 16px;border-radius:18px;background:rgba(28,14,12,.94);color:#fbecd2;font:14px/1.45 Outfit,system-ui,sans-serif;box-shadow:inset 0 0 0 1px rgba(251,236,210,.2),0 20px 40px -10px rgba(0,0,0,.8)}#ck[hidden]{display:none}#ck p{margin:0 0 10px}#ck a{color:inherit}#ck div{display:flex;gap:8px;justify-content:flex-end}#ck button{min-height:40px;padding:0 16px;border-radius:999px;border:0;font:600 14px Outfit,system-ui,sans-serif;cursor:pointer;background:rgba(251,236,210,.12);color:#fbecd2}#ck #ckYes{background:linear-gradient(135deg,#d7ac55,#f8e3a3);color:#2a1206}@media(min-width:900px){#ck{bottom:24px}}";
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} box.hidden = true; if (v === "yes") load(); }
  function mount() {
    document.head.appendChild(css); document.body.appendChild(box);
    box.querySelector("#ckYes").addEventListener("click", function () { set("yes"); });
    box.querySelector("#ckNo").addEventListener("click", function () { set("no"); });
    var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
    if (v === "yes") load(); else if (v !== "no") box.hidden = false;
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  document.addEventListener("click", function (e) {
    var o = e.target.closest && e.target.closest("[data-ck-open]");
    if (o) { e.preventDefault(); try { localStorage.removeItem(KEY); } catch (x) {} box.hidden = false; }
  }, true);
})();
