/* FANGIS · loja (rascunho local, 20/12/2026). Texto de cada idioma no index.html da pasta (en na raiz, de/ fr/ it/);
   as frases que o JS escreve vêm de window.FANGIS_TXT (script inline antes deste arquivo); sem ele, alemão. Aqui: o jogo de pegar a luz, a pata-cursor,
   a luz que passa pelas seções, a regra que se enche com a rolagem e o botão de compra (Stripe via config.js). */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var C=window.FANGIS||{},MOTIV=C.motiv==="koi"?"koi":"hoernchen";
var T=window.FANGIS_TXT||{},B=T.base||"";
var LANG=(document.documentElement.lang||"de").slice(0,2).toLowerCase();if(!/^(en|de|fr|it|pt|es)$/.test(LANG))LANG="de";
/* seletor de idioma: guarda a escolha (a raiz em inglês só redireciona sozinha se não houver escolha) e leva a query (utm) junto */
$$("[data-lang]").forEach(function(a){a.addEventListener("click",function(){
 try{localStorage.setItem("fangis-lang",a.dataset.lang)}catch(e){}
 var q=location.search.replace(/([?&])ok=1(&|$)/,"$1").replace(/[?&]$/,"");
 if(q&&a.href.indexOf("?")<0)a.href=a.href.split("#")[0]+q;
})});
var MOT={
 hoernchen:{src:"img/hoernchen.webp",lead:"ein Eichhörnchen aus Licht flitzt zwischen leuchtenden Löchern über den Boden",tipp:"Probieren Sie es selbst: Erwischen Sie das Eichhörnchen.",schritt3:"Im abgedunkelten Raum leuchtet das Spiel am schönsten. Dann flitzt das Eichhörnchen los – und Ihr Büsi hinterher.",sieht:"Ein Eichhörnchen zwischen leuchtenden Löchern",alt:"Eichhörnchen aus Licht – antippen, um es zu fangen"},
 koi:{src:"img/koi.webp",lead:"Koi-Fische aus Licht ziehen durch einen leuchtenden Teich auf dem Boden",tipp:"Probieren Sie es selbst: Erwischen Sie den Fisch.",schritt3:"Im abgedunkelten Raum leuchtet das Spiel am schönsten. Dann ziehen die Fische los – und Ihr Büsi hinterher.",sieht:"Fische in einem leuchtenden Teich",alt:"Fisch aus Licht – antippen, um ihn zu fangen"}
}[MOTIV];
if(T.mot&&T.mot[MOTIV])for(var k0 in T.mot[MOTIV])MOT[k0]=T.mot[MOTIV][k0];
MOT.src=B+MOT.src;
$$("[data-m]").forEach(function(el){var v=MOT[el.dataset.m];if(v)el.textContent=v});
$$("#tier,#wander,[data-m-src]").forEach(function(im){im.src=MOT.src});
$("#tier").setAttribute("alt",MOT.alt);

/* preço e moeda (CHF na Suíça/Liechtenstein, EUR no resto) */
var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var reg=((navigator.languages||[navigator.language||""]).join(" ").match(/-(CH|LI)\b/i)||[])[1];
var MOEDA="EUR"; /* 22/12/2026: o senhor vende só na UE, não na Suíça */
var P=C.preco||{CHF:39,EUR:39};
/* formato por idioma: T.chf / T.eur com {v} (de/fr/it "CHF 39.–", en "CHF 39") */
function fmt(v){return (MOEDA==="CHF"?(T.chf||"CHF {v}.–"):(T.eur||"€ {v}")).replace("{v}",v)}
$$("[data-preis]").forEach(function(el){el.textContent=fmt(P[MOEDA])});

var reduz=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fein=matchMedia("(pointer:fine)").matches;
function cl(v){return v<0?0:v>1?1:v}

/* ---------- placar ---------- */
var N=0;try{N=+(localStorage.getItem("fangis-gefangen")||0)}catch(e){}
var zahl=$("#zahl");zahl.textContent=N;
function bilanz(){var b=$("#bilanz");b.textContent=N>0?(T.bilanz?T.bilanz(N):("Sie haben heute schon "+N+"× gefangen. Jetzt ist Ihr Büsi dran.")):""}
bilanz();
function zaehle(){N++;try{localStorage.setItem("fangis-gefangen",N)}catch(e){}zahl.textContent=N;zahl.classList.remove("hupf");void zahl.offsetWidth;zahl.classList.add("hupf");setTimeout(function(){zahl.classList.remove("hupf")},450);bilanz()}
var SPRUCH=T.spruch||["Erwischt!","Zwei! Ihr Büsi wäre stolz.","Drei – jetzt fehlt nur noch das Leckerli.","Miau! Noch eine Runde?"];
var blase=$("#blase"),blT;
function sag(t){blase.textContent=t;blase.classList.add("zeigt");clearTimeout(blT);blT=setTimeout(function(){blase.classList.remove("zeigt")},1900)}

/* ---------- topo: chão, buracos, feixe, poeira ---------- */
var held=$("#spiel"),boden=$("#boden"),tier=$("#tier"),katze=$("#katze"),hund=$("#hund"),proj=$("#projektor"),linse=$("#linse");
/* 4 buracos, todos na frente do projetor e fora do corpo do gato */
var L=[[14,66],[36,28],[56,74],[70,34]];
L.forEach(function(p,i){var d=document.createElement("span");d.className="loch";d.style.left=p[0]+"%";d.style.top=p[1]+"%";d.style.transitionDelay=(.7+i*.09)+"s";boden.insertBefore(d,tier)});
var staub=$("#staub");
for(var s=0;s<38;s++){var i=document.createElement("i");i.className=s<18?"f":s<32?"m":"n";staub.appendChild(i)}
function geo(){
 var H=held.getBoundingClientRect(),R=proj.getBoundingClientRect(),B=boden.getBoundingClientRect();
 var lx=R.left-H.left+R.width*.487,ly=R.top-H.top+R.height*.62;
 linse.style.left=(lx-9)+"px";linse.style.top=(ly-9)+"px";
 var bl=B.left-H.left,bt=B.top-H.top,bw=B.width,bh=B.height,vb=Math.min(bh,H.height-bt);
 /* o feixe sai da lente e se abre sobre a área dos buracos (o projetor está ao fundo, a luz vem para a frente) */
 var pts=[[lx-3,ly-2],[bl+bw*.04,bt+vb*.2],[bl+bw*.02,bt+vb*.98],[bl+bw*.86,bt+vb*.98],[bl+bw*.9,bt+vb*.25],[lx+3,ly-2]];
 var sv=$("#kegel");sv.setAttribute("viewBox","0 0 "+H.width+" "+H.height);sv.setAttribute("width",H.width);sv.setAttribute("height",H.height);
 $("#kegel-p").setAttribute("points",pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" "));
 var g=$("#kg");g.setAttribute("x1",lx);g.setAttribute("y1",ly);g.setAttribute("x2",bl+bw*.45);g.setAttribute("y2",bt+vb*1.05);
 /* a poça de luz no chão: é ela que revela a sala apagada */
 var lk=$("#lichtkreis"),cx=bl+bw*.5,cy=bt+vb*.56,mw=bw*1.3,mh=Math.max(vb*2.1,160);
 lk.style.setProperty("--kx",cx+"px");lk.style.setProperty("--ky",cy+"px");lk.style.setProperty("--mw",mw+"px");lk.style.setProperty("--mh",mh+"px");
 lk.style.setProperty("--mx",(cx-mw/2)+"px");lk.style.setProperty("--my",(cy-mh/2)+"px");
 /* poeira: longe e meio dentro do feixe; perto espalhada e desfocada */
 $$("i",staub).forEach(function(el,k){var f=Math.random(),gx,gy;
  if(el.className!=="n"){gx=bl+bw*.05+(lx-bl-bw*.05)*Math.random();gy=ly+(bt+vb-ly)*(.1+.85*f)}else{gx=H.width*(.35+.6*Math.random());gy=H.height*(.45+.5*Math.random())}
  el.style.left=gx+"px";el.style.top=gy+"px";el.style.setProperty("--d",(10+Math.random()*12)+"s");el.style.setProperty("--w",(-Math.random()*10)+"s");
  el.style.setProperty("--x",((Math.random()-.5)*60)+"px");el.style.setProperty("--y",(-20-Math.random()*50)+"px")});
}

/* o bicho de luz: sai de um buraco, corre, mergulha, foge da pata; clique acerta */
var cur=0,sicht=false,flieht=false,T1,T2,aktiv=false;
function pos(i){tier.style.left=L[i][0]+"%";tier.style.top=L[i][1]+"%"}
function anderes(nicht){var j;do{j=Math.floor(Math.random()*L.length)}while(j===nicht);return j}
function raus(i){
 clearTimeout(T1);clearTimeout(T2);cur=i;flieht=false;
 tier.classList.remove("weg","gefangen","rennt","raus");tier.style.transition="none";pos(i);void tier.offsetWidth;tier.style.transition="";
 tier.style.setProperty("--dir",L[i][0]>50?-1:1);
 requestAnimationFrame(function(){tier.classList.add("raus");sicht=true});
 if(!katze.classList.contains("sprung")){katze.classList.remove("wackel");void katze.offsetWidth;katze.classList.add("wackel")}
 if(!reduz)plan();
}
function plan(){
 clearTimeout(T1);if(!aktiv)return;
 T1=setTimeout(function(){
  if(!sicht)return;
  if(Math.random()<.6){var j=anderes(cur),dx=L[j][0]-L[cur][0];tier.style.setProperty("--dir",dx<0?-1:1);tier.classList.add("rennt");pos(j);cur=j;
   T2=setTimeout(function(){tier.classList.remove("rennt");plan()},760)}
  else{taucht(anderes(cur))}
 },1300+Math.random()*1300);
}
function taucht(ziel){clearTimeout(T1);clearTimeout(T2);sicht=false;tier.classList.remove("raus","rennt");tier.classList.add("weg");T2=setTimeout(function(){raus(ziel)},520+Math.random()*300)}
function fang(e){
 if(e)e.preventDefault();
 if(!sicht)return;
 clearTimeout(T1);clearTimeout(T2);sicht=false;zaehle();
 tier.classList.remove("rennt");tier.classList.add("gefangen");
 katze.classList.remove("wackel","sprung");void katze.offsetWidth;katze.classList.add("sprung");setTimeout(function(){katze.classList.remove("sprung")},960);
 hund.classList.remove("wuff");void hund.offsetWidth;hund.classList.add("wuff");
 sag(SPRUCH[Math.min(N-1,SPRUCH.length-1)]);
 T2=setTimeout(function(){raus(anderes(cur))},1300);
}
tier.addEventListener("pointerdown",fang);
tier.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" ")fang(e)});
/* fugir quando a pata chega perto (com reação humana: dá para acertar quem é rápido) */
held.addEventListener("pointermove",function(e){
 if(!sicht||flieht||reduz||e.pointerType!=="mouse")return;
 var r=tier.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,d=Math.hypot(e.clientX-cx,e.clientY-cy);
 if(d<Math.max(90,r.width*.9)&&Math.random()<.55){flieht=true;setTimeout(function(){if(!sicht)return;
  var H=boden.getBoundingClientRect(),best=cur,bd=-1;L.forEach(function(p,k){var px=H.left+H.width*p[0]/100,py=H.top+H.height*p[1]/100,dd=Math.hypot(e.clientX-px,e.clientY-py);if(dd>bd){bd=dd;best=k}});taucht(best)},230)}
});

/* liga/desliga o jogo quando o topo sai da tela */
new IntersectionObserver(function(es){es.forEach(function(en){aktiv=en.isIntersecting;if(aktiv&&sicht&&!reduz)plan();else{clearTimeout(T1)}})},{threshold:.15}).observe(held);

/* luz da sala: mostra por que é um jogo da noite */
var sch=$("#schalter");
sch.addEventListener("click",function(){var an=sch.getAttribute("aria-pressed")!=="true";sch.setAttribute("aria-pressed",an?"true":"false");held.classList.toggle("taghell",an);var LI=T.licht||["Stubenlicht an","Stubenlicht aus"];sch.lastChild.textContent=an?LI[1]:LI[0];if(an)sag(T.wo||"Hm. Wo ist es hin?")});

/* entrada: sala acesa → luz apaga → lente → feixe → buracos → bicho → título */
/* pata de demonstração: aparece ao lado do esquilo e dá um tapinha; some no primeiro gesto do visitante */
var demo=$("#demo"),demoAus=false;
function zeigDemo(){if(demoAus)return;var H=held.getBoundingClientRect(),r=tier.getBoundingClientRect();
 demo.style.left=(r.left-H.left+r.width*.86)+"px";demo.style.top=(r.top-H.top+r.height*.42)+"px";demo.classList.add("zeigt")}
function demoWeg(){if(demoAus)return;demoAus=true;demo.classList.add("weg")}
held.addEventListener("pointermove",function(e){if(e.pointerType==="mouse")demoWeg()},{passive:true});
held.addEventListener("pointerdown",demoWeg,{passive:true});
function start(){geo();held.classList.add("an");aktiv=true;setTimeout(function(){held.classList.add("offen")},reduz?0:1150);setTimeout(function(){raus(reduz?2:0);setTimeout(zeigDemo,reduz?0:520)},reduz?0:1100)}
var img=$(".stube",held);
if(img.complete)setTimeout(start,30);else{img.addEventListener("load",function(){setTimeout(start,30)});setTimeout(function(){if(!held.classList.contains("an"))start()},450)}
addEventListener("resize",function(){clearTimeout(geo.t);geo.t=setTimeout(geo,150)});
/* título em palavras (cascata 0,09 s) */
(function(){var n=0;$$("#titel .z").forEach(function(z){var em=z.querySelector("em");
 var html=z.innerHTML;var parts=[];z.childNodes.forEach(function(nd){if(nd.nodeType===3){nd.textContent.split(/(\s+)/).forEach(function(w){if(w.trim())parts.push('<span class="wort"><span style="--i:'+(n++)+'">'+w+'</span></span>');else if(w)parts.push(" ")})}else{parts.push('<span class="wort"><span style="--i:'+(n++)+'">'+nd.outerHTML+'</span></span>')}});
 z.innerHTML=parts.join("")})})();

/* ---------- pata-cursor ---------- */
var zeiger=$("#zeiger");
if(fein&&!reduz){
 document.documentElement.classList.add("mit-pfote");
 var mx=-100,my=-100,zx=-100,zy=-100,rot=0;
 addEventListener("pointermove",function(e){if(e.pointerType!=="mouse")return;mx=e.clientX;my=e.clientY;
  var ueber=e.target.closest&&e.target.closest("a,button,summary,input,select,textarea,[role=button]:not(#tier)");zeiger.style.opacity=ueber?0:1});
 document.addEventListener("pointerleave",function(){zeiger.style.opacity=0});
 addEventListener("pointerdown",function(){zeiger.classList.add("hieb");setTimeout(function(){zeiger.classList.remove("hieb")},220)});
 (function loop(){var dx=mx-zx,dy=my-zy;zx+=dx*.35;zy+=dy*.35;rot+=((Math.max(-30,Math.min(30,dx*1.2)))-rot)*.15;
  zeiger.style.transform="translate("+(zx-22)+"px,"+(zy-22)+"px) rotate("+rot.toFixed(1)+"deg)";requestAnimationFrame(loop)})();
}

/* ---------- a luz que passa pelas seções ---------- */
var wander=$("#wander"),rueck=false,laeuft=false;
function lauf(sek){
 if(reduz||laeuft)return;laeuft=true;
 wander.className="wander";void wander.offsetWidth;wander.classList.add("lauf");if(rueck)wander.classList.add("rueck");rueck=!rueck;
 if(sek&&sek.id==="tiere"){setTimeout(function(){$("#tier-k").classList.add("reagiert")},rueck?1500:900);setTimeout(function(){$("#tier-h").classList.add("reagiert")},rueck?900:1500);setTimeout(function(){$$(".reagiert").forEach(function(f){f.classList.remove("reagiert")})},2600)}
 if(sek&&sek.id==="regel"){setTimeout(function(){$("#gatta").classList.add("schaut")},700);setTimeout(function(){$("#gatta").classList.remove("schaut")},2400)}
 setTimeout(function(){laeuft=false;wander.className="wander"},2650);
}
wander.addEventListener("pointerdown",function(e){if(!laeuft)return;var r=wander.getBoundingClientRect();zaehle();wander.classList.add("erwischt");plus(r.left+r.width/2,r.top)});
function plus(x,y){var p=document.createElement("span");p.textContent=T.plus||"+1 Fang";p.style.cssText="position:fixed;z-index:3001;left:"+x+"px;top:"+y+"px;transform:translate(-50%,0);font:400 20px/1 Fredoka,system-ui;color:#c8541c;pointer-events:none;transition:transform .9s cubic-bezier(.16,1,.3,1),opacity .9s";document.body.appendChild(p);requestAnimationFrame(function(){p.style.transform="translate(-50%,-50px)";p.style.opacity="0"});setTimeout(function(){p.remove()},950)}
var gesehen={};
var wo=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&!gesehen[en.target.id]&&performance.now()>3500){gesehen[en.target.id]=1;setTimeout(function(){lauf(en.target)},250)}})},{threshold:.35});
$$("[data-wander]").forEach(function(s){wo.observe(s)});

/* ---------- 2 · a sala em três passos: cada passo muda a sala (cabo acende, lugar marcado, luz apaga e o jogo abre) ---------- */
var raum=$("#raum"),so=$("#so"),rt=$("#raum-t"),lis=$$(".schritte li"),PASSO=T.passo||["Einstecken","Hinstellen","Licht dimmen"],VON=T.von||"von",klein=matchMedia("(max-width:900px)");
function schritt(n){if(raum.dataset.s==n)return;raum.dataset.s=n;rt.textContent=n+" "+VON+" 3 · "+PASSO[n-1];lis.forEach(function(li,k){li.classList.toggle("jetzt",k===n-1)})}
var sio=new IntersectionObserver(function(es){if(klein.matches)return;es.forEach(function(en){if(en.isIntersecting){so.classList.add("lauft");schritt(lis.indexOf(en.target)+1)}})},{rootMargin:"-40% 0px -40% 0px"});
lis.forEach(function(li,k){sio.observe(li);li.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){so.classList.add("lauft");schritt(k+1)}})});
/* no celular o quadro não fica preso: os passos se revezam sozinhos enquanto a sala está na tela */
var zyk=null;
new IntersectionObserver(function(es){es.forEach(function(en){
 if(en.isIntersecting&&klein.matches&&!reduz&&!zyk){so.classList.add("lauft");var n=+raum.dataset.s||1;schritt(n);lis[n-1].classList.add("jetzt");zyk=setInterval(function(){schritt(n=n%3+1)},2400)}
 else if(!en.isIntersecting&&zyk){clearInterval(zyk);zyk=null}
})},{threshold:.5}).observe(raum);
if(reduz&&klein.matches)schritt(3);

/* ---------- 6 · a pata nos dois estados ---------- */
var pf=$("#pfote"),pfs=$("#pfote-schalter"),pfJa=false;
function pfSet(an){pf.classList.toggle("ein",an);pfs.setAttribute("aria-pressed",an?"true":"false");var PF=T.pfote||["Einschalten","Ausschalten"];pfs.lastChild.textContent=an?PF[1]:PF[0]}
pfs.addEventListener("click",function(){pfJa=true;pfSet(pfs.getAttribute("aria-pressed")!=="true")});
new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&!pfJa){pfJa=true;setTimeout(function(){pfSet(true)},reduz?0:250)}})},{threshold:.3}).observe(pf);

/* ---------- revelar ao rolar ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("sicht");io.unobserve(en.target)}})},{rootMargin:"0px 0px -10% 0px"});
$$(".revela").forEach(function(el,k){var irm=el.parentNode?$$(":scope > .revela",el.parentNode).indexOf(el):0;el.style.transitionDelay=(Math.max(0,irm)*.09)+"s";io.observe(el)});

/* ---------- rolagem: topo, barra, regra ---------- */
var kopf=$("#kopf"),leiste=$("#leiste"),regel=$("#regel"),fuell=$("#fuell"),maus=$("#maus"),stempel=$("#stempel"),marken=$$(".marke-z"),fang2=$("#fang");
function quadro(){
 var y=scrollY,vh=innerHeight,hh=held.offsetHeight;
 var hell=y>hh-80&&fang2.getBoundingClientRect().top>60;kopf.classList.toggle("hell",hell);kopf.classList.toggle("nacht",!hell&&y>30);
 var zeig=y>hh*.8&&fang2.getBoundingClientRect().top>vh*.6;leiste.classList.toggle("zeigt",zeig);leiste.setAttribute("aria-hidden",zeig?"false":"true");$("a",leiste).tabIndex=zeig?0:-1;
 var r=regel.getBoundingClientRect(),p=cl((vh*.8-r.top)/(r.height*.75));
 fuell.style.width=(p*100)+"%";marken.forEach(function(m,k){m.classList.toggle("an",p>=k*.5-.01)});
 var fertig=p>.97;maus.classList.toggle("da",fertig);stempel.classList.toggle("da",fertig);
}
var pend=false;addEventListener("scroll",function(){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;quadro()})}},{passive:true});
addEventListener("resize",quadro);quadro();

/* ---------- compra (Stripe pelo config.js; vazio = aviso) ---------- */
var aviso=$("#aviso-loja");
$$("[data-compra]").forEach(function(a){a.addEventListener("click",function(e){
 var link=(window.FANGIS&&window.FANGIS.checkout)||"";
 e.preventDefault();
 if(!link){aviso.hidden=false;$("#aviso-zu").focus();return}
 try{window.fangisCheckout&&window.fangisCheckout(P.CHF||39)}catch(_){}
 location.href=fangisLink();
})});
/* link do Stripe com o idioma da página (locale = en/de/fr/it, tirado do <html lang>) */
function fangisLink(){var link=(window.FANGIS&&window.FANGIS.checkout)||"";if(!link)return "";return link+(link.indexOf("?")>-1?"&":"?")+"client_reference_id=fangis-"+MOTIV+"&locale="+LANG}
window.fangisLink=fangisLink;
$("#aviso-zu").addEventListener("click",function(){aviso.hidden=true});
if(/[?&]ok=1/.test(location.search)){$("#obrigado").hidden=false}
$("#danke-zu").addEventListener("click",function(){$("#obrigado").hidden=true});
})();
