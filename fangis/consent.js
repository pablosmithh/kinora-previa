/* FANGIS · Meta pixel SÓ depois do "sim" do visitante (consentimento CH/UE). Mesmo esquema da STELO (pixel 648607591019994,
   mesmo domínio kinorastudio.ch). Local: nada é carregado antes da escolha; sem clique em «Akzeptieren», nada sai do navegador.
   - InitiateCheckout: js/fangis.js chama window.fangisCheckout(valor) logo antes de ir ao Stripe;
   - Purchase: o Stripe devolve o comprador para /fangis/?ok=1; dispara uma vez por sessão. */
(function () {
  var KEY = "kinora-consent", PIXEL = "648607591019994", PRECO = 39, MOEDA = "CHF";
  /* textos por idioma: window.FANGIS_TXT.ck (definido no index.html de cada idioma); sem ele, alemão */
  var TX = window.FANGIS_TXT || {};
  var t = TX.ck || ["Meta-Pixel zur Werbemessung – nur mit Ihrer Zustimmung.", "Datenschutz", "Ablehnen", "Akzeptieren"];

  function load() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", PIXEL); window.fbq("track", "PageView");
    if (/[?&]ok=1/.test(location.search)) {
      var feito = null; try { feito = sessionStorage.getItem("fangis-compra"); } catch (e) {}
      if (!feito) { window.fbq("track", "Purchase", { value: PRECO, currency: MOEDA, content_name: "FANGIS" }); try { sessionStorage.setItem("fangis-compra", "1"); } catch (e) {} }
    }
  }

  var box = document.createElement("div");
  box.id = "ck"; box.setAttribute("role", "dialog"); box.setAttribute("aria-live", "polite"); box.hidden = true;
  /* compacto: uma faixa baixa no canto, texto curto e os dois botões na mesma linha */
  box.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:1000;width:min(560px,calc(100% - 24px));margin:0;background:#2e1d16;color:#fff6ea;border:1px solid #5a3a2a;border-radius:18px;padding:8px 8px 8px 16px;box-shadow:0 14px 40px rgba(0,0,0,.35);font:600 14px/1.35 Nunito,system-ui,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px";
  var p = document.createElement("p"); p.style.cssText = "margin:0;flex:1 1 220px"; p.textContent = t[0] + " ";
  var a = document.createElement("a"); a.href = (TX.base || "") + "legal/datenschutz.html"; a.textContent = t[1]; a.style.color = "#ffc65c"; p.appendChild(a);
  var bx = document.createElement("div"); bx.style.cssText = "display:flex;gap:8px;margin-left:auto";
  function botao(txt, cheio) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = txt;
    b.style.cssText = "font:700 14px Nunito,system-ui,sans-serif;border-radius:999px;padding:10px 14px;min-height:44px;cursor:pointer;" + (cheio ? "background:#ffc65c;color:#2e1d16;border:1px solid #ffc65c" : "background:transparent;color:#fff6ea;border:1px solid #7a5a48");
    return b;
  }
  var no = botao(t[2], false), yes = botao(t[3], true);
  bx.appendChild(no); bx.appendChild(yes); box.appendChild(p); box.appendChild(bx);
  (document.body || document.documentElement).appendChild(box);

  /* enquanto o aviso está aberto, a barra de compra fica escondida (html.ck-offen), para as duas não se empilharem */
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} box.hidden = true; box.style.display = "none"; document.documentElement.classList.remove("ck-offen"); if (v === "yes") load(); }
  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  box.style.display = "none";
  /* o aviso não cobre o jogo da abertura: aparece na primeira rolagem ou depois de 9 s (o pixel só carrega com o sim) */
  function mostra() { box.hidden = false; box.style.display = "flex"; document.documentElement.classList.add("ck-offen"); window.removeEventListener("scroll", mostra); }
  if (v === "yes") load(); else if (v !== "no") { setTimeout(mostra, 9000); window.addEventListener("scroll", mostra, { passive: true }); }
  yes.addEventListener("click", function () { set("yes"); });
  no.addEventListener("click", function () { set("no"); });
  window.fangisCheckout = function (valor) { if (window.fbq) window.fbq("track", "InitiateCheckout", { value: valor || PRECO, currency: MOEDA, content_name: "FANGIS" }); };
})();
