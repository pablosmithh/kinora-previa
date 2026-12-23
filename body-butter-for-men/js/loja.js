/* BODY BUTTER FOR MEN · seções, compra e consentimento. Nada é pedido a outro site antes do clique em comprar. */
(function(){
"use strict";
var D=document,W=window,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
var C=W.BBFM||{},T={};try{T=JSON.parse($("#textos").textContent)}catch(e){}
var L=D.body.dataset.idioma||"en",calmo=W.matchMedia("(prefers-reduced-motion: reduce)"),fino=W.matchMedia("(max-width: 760px)");
function lim(v,a,b){return v<a?a:v>b?b:v}

/* cabeçalho e idioma */
var cab=$("#cabeca"),topo=$("#topo"),lin=$("#linguas");
function rola(){cab.classList.toggle("desce",W.scrollY>(topo?topo.offsetHeight-W.innerHeight+24:4))}
$$("[data-lang]").forEach(function(a){a.addEventListener("click",function(){try{localStorage.setItem("bbfm-lang",a.dataset.lang)}catch(e){}if(W.location.search&&!a.search)a.search=W.location.search})});
D.addEventListener("click",function(e){if(lin&&lin.open&&!lin.contains(e.target))lin.open=false});D.addEventListener("keydown",function(e){if(e.key==="Escape"&&lin&&lin.open){lin.open=false;$("summary",lin).focus()}});

/* compra: o link vem do config; vazio ou estranho = aviso, nunca erro */
var sec=$("#buy"),aviso=$("#aviso"),bt=$("#bt-compra"),n="3";
function linkDe(k){var u=String((C.checkout||{})[k]||"").trim();if(!u)return"";try{var x=new URL(u);if(x.protocol!=="https:"||!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(x.hostname)||/exemplo|example/i.test(x.hostname)||x.pathname.length<2)return"";x.searchParams.set("locale",(C.locale||{})[L]||L);return x.href}catch(e){return""}}
function solta(){bt.textContent=T["o"+n+".b"];bt.removeAttribute("aria-busy")}
function falha(){solta();aviso.hidden=false;aviso.focus()}
function vai(e){var u=linkDe(n);if(e)e.preventDefault();if(bt.getAttribute("aria-busy"))return;if(!u){falha();return}
  aviso.hidden=true;bt.textContent=T["ui.loading"];bt.setAttribute("aria-busy","true");try{if(W.fbq)W.fbq("track","InitiateCheckout",{currency:C.moeda||"EUR",value:C.preco[n]})}catch(x){}
  W.setTimeout(function(){if(bt.getAttribute("aria-busy"))falha()},9000);W.location.href=u}
if(sec){
  var muda=function(){n=($("input[name=n]:checked",sec)||{}).value||"3";sec.dataset.n=n;aviso.hidden=true;solta();bt.href=linkDe(n)||"#buy";$("#barra-texto").textContent=T["o"+n+".n"]+" · "+T["o"+n+".p"]};
  $("#escolha").addEventListener("change",muda);muda();
  bt.addEventListener("click",vai);$("#aviso-outra").addEventListener("click",function(){aviso.hidden=true;vai()});$("#aviso-fecha").addEventListener("click",function(){aviso.hidden=true;bt.focus()});W.addEventListener("pageshow",solta);
  /* barra do pé no celular: só aparece onde não há botão de comprar por perto */
  var barra=$("#barra"),perto={};barra.hidden=false;["#topo","#buy","#close"].forEach(function(s){var el=$(s);if(el)new IntersectionObserver(function(e){perto[s]=e[0].isIntersecting;barra.classList.toggle("sobe",!perto["#topo"]&&!perto["#buy"]&&!perto["#close"])},{rootMargin:"0px 0px -10% 0px"}).observe(el)});
}

/* entradas */
$$("[data-linhas]").forEach(function(h){var p=h.textContent.trim().split(/\s+/),f=function(){h.innerHTML="";var l=null,y=null,i=0,ws=p.map(function(w){var s=D.createElement("span");s.textContent=w;s.style.display="inline-block";h.appendChild(s);h.appendChild(D.createTextNode(" "));return s}),lin=[];ws.forEach(function(s){if(s.offsetTop!==y){y=s.offsetTop;lin.push([])}lin[lin.length-1].push(s.textContent)});h.innerHTML="";lin.forEach(function(ln,k){var a=D.createElement("span"),b=D.createElement("span");a.className="ln";a.style.setProperty("--n",k);b.textContent=ln.join(" ")+" ";a.appendChild(b);h.appendChild(a)})};
  f();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(f);var w0=W.innerWidth;W.addEventListener("resize",function(){if(W.innerWidth!==w0){w0=W.innerWidth;f()}})});
$$("section").forEach(function(s){$$("[data-entra]",s).forEach(function(x){var irm=$$(":scope > [data-entra]",x.parentNode);x.style.setProperty("--i",Math.min(irm.indexOf(x),4))})});
var ve=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vis");ve.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px",threshold:.08});
$$("[data-entra],[data-linhas],[data-abre]").forEach(function(x){ve.observe(x)});

/* rolagem: chegar perto = crescer */
var perto2=$$("[data-perto]"),cresce=$$("[data-cresce]"),anda=$$("[data-anda]"),pend=false;
function quadro(){pend=false;var h=W.innerHeight;rola();if(calmo.matches)return;
  perto2.forEach(function(x){var r=x.getBoundingClientRect();if(r.top<h*1.3&&r.bottom>-h*.3)x.style.setProperty("--perto",(.74+.26*Math.pow(lim((h*1.02-r.top)/(h*.62),0,1),.7)).toFixed(4))});
  cresce.forEach(function(x){var r=x.getBoundingClientRect(),m=r.top+r.height/2;if(m<h*1.6&&m>-h*.4){var t=lim((h*1.08-m)/(h*.6),0,1);x.style.setProperty("--c",(.2+.8*t*t*(3-2*t)).toFixed(4))}});
  anda.forEach(function(x){var r=(x.tagName==="IMG"?x.parentNode:x).getBoundingClientRect();if(r.top<h*1.2&&r.bottom>-h*.2){var p=x.classList.contains("f-pote")?lim((h-r.top)/(h*.95),0,1):lim((h-r.top)/(h+r.height),0,1);x.style.setProperty("--p",p.toFixed(4))}})}
function pede(){if(!pend){pend=true;W.requestAnimationFrame(quadro)}}
W.addEventListener("scroll",pede,{passive:true});W.addEventListener("resize",pede);W.addEventListener("load",pede);pede();

/* solução: cada texto leva a câmera à palavra do rótulo que ele cita */
(function(){var v=$("#visor"),f=v&&$(".s-foto",v),ps=$$("#s-passos li"),io;if(!v)return;
  /* alvo na foto (px) e quanto do visor o alvo ocupa */
  var A={0:[562,640,820],1:[575,886,590],2:[560,800,610],3:[582,806,570]};   /* o nome inteiro do produto fica sempre dentro do visor */
  function vai(){var a=A[v.dataset.passo]||A[0],w=v.clientWidth,h=v.clientHeight,s=Math.min(1.45,Math.max(w/a[2]*(v.dataset.passo==="0"?1:.92),v.dataset.passo==="0"?0:.7));if(v.dataset.passo==="0")s=Math.max(w/1122,h/1402);
    var dx=v.dataset.passo==="0"||fino.matches?0:w*.045,x=lim(-a[0]*s+dx,w/2-1122*s,-w/2),y=lim(-a[1]*s,h/2-1402*s,-h/2);f.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) scale("+s.toFixed(4)+")"}
  function liga(){if(io)io.disconnect();io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){v.dataset.passo=e.target.dataset.passo;ps.forEach(function(p){p.classList.toggle("ativo",p===e.target)});vai()}else if(e.target===ps[0]&&e.boundingClientRect.top>0){v.dataset.passo="0";ps[0].classList.remove("ativo");vai()}})},{rootMargin:fino.matches?"-58% 0px -30% 0px":"-46% 0px -46% 0px"});ps.forEach(function(p){io.observe(p)});vai()}
  liga();if(fino.addEventListener)fino.addEventListener("change",liga);W.addEventListener("resize",vai)})();

/* onde passar */
(function(){var bs=$$("[data-ponto]"),cx=$("#o-fala");bs.forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.ponto;bs.forEach(function(o){o.setAttribute("aria-pressed",o===b?"true":"false")});$("#o-nome").textContent=T["w"+k+".t"];$("#o-diz").textContent=T["w"+k+".p"];cx.classList.remove("troca");void cx.offsetWidth;cx.classList.add("troca")})})})();

/* cookies: só existem se houver pixel no config */
(function(){var id=String(C.pixel||"");if(!/^\d{8,20}$/.test(id))return;var K="bbfm-consent",ab=$("#abre-cookies"),v="";try{v=localStorage.getItem(K)||""}catch(e){}
  function carrega(){if(W.fbq)return;var q=W.fbq=function(){q.callMethod?q.callMethod.apply(q,arguments):q.queue.push(arguments)};q.push=q;q.loaded=true;q.version="2.0";q.queue=[];var s=D.createElement("script");s.async=true;s.src="https://connect.facebook.net/en_US/fbevents.js";D.head.appendChild(s);W.fbq("init",id);W.fbq("track","PageView")}
  function pergunta(){var q=D.createElement("div"),p=D.createElement("p");q.className="aviso";q.style.cssText="position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:560px";q.setAttribute("role","dialog");q.setAttribute("aria-label",T["ck.t"]);p.textContent=T["ck.p"];q.appendChild(p);[["y","sim"],["n","nao"]].forEach(function(o){var b=D.createElement("button");b.type="button";b.className="bt bt-p";b.textContent=T["ck."+o[0]];b.onclick=function(){try{localStorage.setItem(K,o[1])}catch(e){}q.remove();if(o[1]==="sim")carrega();else if(W.fbq)W.location.reload()};q.appendChild(b)});D.body.appendChild(q)}
  if(ab)ab.addEventListener("click",pergunta);if(v==="sim")carrega();else if(!v){var ja=0,uma=function(){if(!ja){ja=1;W.removeEventListener("scroll",uma);pergunta()}};W.setTimeout(uma,9000);W.addEventListener("scroll",uma,{passive:true})}})();
})();
