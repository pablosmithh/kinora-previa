/* Meta pixel only after the visitor says yes (EU/CH consent). Pixel 648607591019994. */
(function () {
  var KEY = "kinora-consent", PIXEL = "648607591019994", box = document.getElementById("ck");
  function load() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", PIXEL); window.fbq("track", "PageView");
  }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} if (box) box.hidden = true; if (v === "yes") load(); }
  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === "yes") load(); else if (v !== "no" && box) box.hidden = false;
  var yes = document.getElementById("ckYes"), no = document.getElementById("ckNo");
  if (yes) yes.addEventListener("click", function () { set("yes"); });
  if (no) no.addEventListener("click", function () { set("no"); });
  document.addEventListener("click", function (e) {
    var o = e.target.closest && e.target.closest("[data-ck-open]");
    if (o) { e.preventDefault(); try { localStorage.removeItem(KEY); } catch (x) {} if (box) box.hidden = false; return; }
    var lg = e.target.closest && e.target.closest('a[href^="legal/"]');
    if (lg && lg.href.indexOf("?") < 0) lg.href = lg.getAttribute("href") + "?lang=" + (document.documentElement.lang || "en");
    var a = e.target.closest && e.target.closest('a[href^="https://buy.stripe.com/"]');
    if (a && window.fbq) window.fbq("track", "InitiateCheckout", { value: parseFloat(document.documentElement.getAttribute("data-valor")) || 15, currency: "EUR" });
  }, true);
})();
