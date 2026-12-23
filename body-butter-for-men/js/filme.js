/* BODY BUTTER FOR MEN · abertura: a câmera sai de 3 m e chega a 0 cm. Sem biblioteca externa.
   u = lugar no filme: 0 (3 m) → 1 (30 cm, rua) → 2 (10 cm, ombro) → 3 (0 cm, creme). De 0 a 1 é a entrada; de 1 a 3, a rolagem. */
(function(){
"use strict";
var D=document,W=window,$=function(s){return D.querySelector(s)};
var sec=$("#topo"),pal=$("#palco");if(!sec||!pal)return;
var calmo=W.matchMedia("(prefers-reduced-motion: reduce)"),lang=D.documentElement.lang||"en";
var E={rua:$(".f-rua"),ombroB:$(".f-ombro"),abertoB:$(".f-aberto"),mul:$(".c-mul"),homem:$(".c-homem"),ombro:$(".c-ombro"),ombroF:$(".c-ombro-f"),aberto:$(".c-aberto"),abertoF:$(".c-aberto-f"),ela:$(".c-ela"),pote:$(".c-pote"),med:$("#medida"),n:$("#md-n"),u:$("#md-u"),pux:$("#puxador"),fita:$("#fita")};
var veus=[$(".v1"),$(".v2"),$(".v3")],cenas=[$(".c1"),$(".c2"),$(".c3")],cx=E.fita.getContext("2d");
var vw=0,vh=0,ret=false,dpr=1,fs=200,wN=0,wU=0,K={};
function lim(v,a,b){return v<a?a:v>b?b:v}function mix(a,b,t){return a+(b-a)*t}
function seno(t){return .5-Math.cos(Math.PI*lim(t,0,1))/2}
function faixa(v,a,b){return seno((v-a)/(b-a))}

function mede(){
  vw=pal.clientWidth;vh=pal.clientHeight;ret=vw/vh<.95;dpr=Math.min(W.devicePixelRatio||1,2);
  var h=vh/900,m=vh/844,s;
  if(ret){
    K={h0:{s:.42*m,x:.66*vw,y:.13*vh+122*m},h1:{s:.72*m,x:.54*vw,y:.118*vh+209*m},ela:{s:.74*m,x:.055*vw,y:.4*vh},pt:{s:.36*vw/650,x:.985*vw,y:.622*vh},m0:{s:.42*m,x:.13*vw},y1:.205*vh,fita1:.292*vh,
       o:{s:.6*m,cx:.52*vw,top:.175*vh},a:{s:.6*m,cx:.44*vw,cy:.37*vh},nb:{x:.5*vw,y:.125*vh,f:Math.min(.25*vw,.125*vh)},nc:{x:.5*vw,y:.115*vh,f:Math.min(.27*vw,.16*vh)},fB:.2*vh,fC:.19*vh,f1:.24*vw};
  }else{
    K={h0:{s:.66*h,x:.735*vw,y:.085*vh+191*h},h1:{s:1.12*h,x:.5*vw,y:.085*vh+325*h},ela:{s:1.3*h,x:.078*vw,y:.525*vh},pt:{s:Math.min(.2*vw/650,.42*vh/770),x:.978*vw,y:.94*vh},m0:{s:.68*h,x:.17*vw},y1:.265*vh,fita1:.47*vh,
       o:{s:Math.max(.84*h,.6*vw/1122),cx:.66*vw,top:-.01*vh},a:{s:.84*h,cx:.31*vw,cy:.45*vh},nb:{x:.29*vw,y:.27*vh,f:Math.min(.42*vh,.245*vw)},nc:{x:.735*vw,y:.255*vh,f:Math.min(.4*vh,.2*vw)},fB:.49*vh,fC:.47*vh,f1:.46*vh};
    s=K.o.s;K.o.left=Math.max(K.o.cx-480*s,vw-1122*s+2);
  }
  if(ret)K.o.left=K.o.cx-480*K.o.s;
  /* a medida se abre em volta da cabeça dele: cabe nos dois lados */
  fs=K.f1;E.med.style.fontSize=fs+"px";E.med._f=fs;var txt=[E.n.textContent,E.u.textContent];E.n.textContent="30";E.u.textContent="cm";wN=E.n.offsetWidth/fs;wU=E.u.offsetWidth/fs;E.n.textContent=txt[0];E.u.textContent=txt[1];
  K.vk=109*(ret?1.08:1.16);var hc=K.h1.x-30*K.h1.s,mg=ret?18:28,meia=K.vk*K.h1.s;fs=Math.min(K.f1,(hc-meia-mg)/wN,(vw-mg-hc-meia)/wU);
  /* o pote nunca encosta no título, qualquer que seja o idioma: no computador o título se ajusta; em pé, o pote sobe */
  var h1=$(".c1 h1"),lb=$(".lb");h1.style.fontSize="";
  if(ret){K.pt.y=Math.min(K.pt.y,cenas[0].offsetTop-26);K.pt.s=Math.min(K.pt.s,Math.max(.1,(K.pt.y-.335*vh)/770))}
  else{lb.style.cssText="display:inline-block;white-space:nowrap";var w=lb.offsetWidth,lw=2*(K.pt.x-650*K.pt.s-vw/2)-24;lb.style.cssText="";if(w>lw)h1.style.fontSize=(parseFloat(getComputedStyle(h1).fontSize)*lw/w).toFixed(1)+"px"}
  E.fita.width=vw*dpr;E.fita.height=vh*dpr;
}
/* medida em cm para cada ponto do filme */
function dist(u){return u<=1?300*Math.pow(.1,lim(u,0,1)):u<2?mix(30,10,faixa(u,1,2)):mix(10,0,faixa(u,2,2.85))}
function escreve(d){
  var n,u;if(d>=99.5){n=(Math.round(d/10)/10).toLocaleString(lang,{maximumFractionDigits:1});u="m"}else{n=String(Math.round(d));u="cm"}
  if(E.n.textContent!==n)E.n.textContent=n;if(E.u.textContent!==u)E.u.textContent=u;return n+" "+u;
}
function poe(el,x,y,s,ax,ay){el.style.transform="translate3d("+(x-ax*s).toFixed(1)+"px,"+(y-ay*s).toFixed(1)+"px,0) scale("+s.toFixed(4)+")"}
function vis(el,o){el.style.opacity=o.toFixed(3);el.style.visibility=o<.004?"hidden":"visible"}

function desenha(u,mx,my){
  var q=calmo.matches,a=lim(u,0,1),ab=u<=1?0:faixa(u,1.12,1.88),bc=u<=2?0:faixa(u,2.12,2.88);
  var zoom=q?1:1+ab*1.15,o1=1-faixa(u,1.45,1.55),o2=faixa(u,1.4,1.52)*(1-faixa(u,2.44,2.8)),o3=faixa(u,2.42,2.8);
  /* rua */
  var s=mix(K.h0.s,K.h1.s,a)*zoom,x=mix(K.h0.x,K.h1.x,a)+mx*-9,y=mix(K.h0.y,K.h1.y,a)+my*-5;
  poe(E.homem,x,y,s,325,330);vis(E.homem,o1);
  var ms=mix(K.m0.s,K.m0.s*1.5,a),mxx=mix(K.m0.x,ret?-.42*vw:-.13*vw,a)+mx*8,my2=mix(K.h0.y,K.h1.y*.96,a)+my*4;
  poe(E.mul,mxx,my2+(ret?16:30)*ms,ms,190,120);vis(E.mul,o1*(1-faixa(a,.62,1)));
  E.rua.style.transform="translate3d("+(mx*12).toFixed(1)+"px,0,0) scale("+(mix(1.05,1.17,a)*(1+ab*.12)).toFixed(4)+")";vis(E.rua,1-faixa(u,1.5,1.8));
  /* ombro: a câmera entra pela gola e sai na pele */
  var os=K.o.s*(q?1:1+bc*1.25),px=900,py=690,ox=K.o.left+mx*-8+px*K.o.s,oy=K.o.top+my*-4+py*K.o.s;
  if(u<2&&!q){px=480;py=225;var pa=faixa(u,1.5,1.97);os=mix(s*215/435,K.o.s,pa);ox=mix(x-30*s,K.o.left+mx*-8+px*K.o.s,pa);oy=mix(y-160*s,K.o.top+my*-4+py*K.o.s,pa)}   /* o rosto da rua vira o rosto do banheiro */
  poe(E.ombro,ox,oy,os,px,py);poe(E.ombroF,ox,oy,os,px,py);vis(E.ombro,o2);vis(E.ombroF,o2);vis(E.ombroB,faixa(u,1.4,1.7)*(1-faixa(u,2.5,2.8)));
  /* creme */
  var as=K.a.s*(q?1:mix(.84,1,faixa(u,2.4,2.96)));
  poe(E.aberto,K.a.cx+mx*-8,K.a.cy+my*-4,as,450,485);poe(E.abertoF,K.a.cx+mx*-8,K.a.cy+my*-4,as,450,485);vis(E.aberto,o3);vis(E.abertoF,o3);vis(E.abertoB,faixa(u,2.4,2.7));
  /* medida gigante */
  var d=dist(u);escreve(d);
  var k1=faixa(u,1.3,1.75),k2=faixa(u,2.3,2.78),on=E.n.offsetWidth/K.f1,ou=E.u.offsetWidth/K.f1;
  var sa=mix(K.h0.s,K.h1.s,a),hc=mix(K.h0.x,K.h1.x,a)-30*sa,meia=K.vk*sa,f1=mix(fs*.82,fs,a),b1;
  /* em metros, a medida cabe entre ela e ele; em centímetros, abre-se dos dois lados da cabeça: o rosto nunca cobre a unidade */
  if(d>=99.5){var r=hc-meia-.06*f1;b1=[r-(ou+.16+on)*f1,r-ou*f1]}else b1=[hc-meia-on*f1,hc+meia];
  function par(n){var w=(on+.14+ou)*n.f;return[n.x-w/2,n.x-w/2+(on+.14)*n.f]}
  var b2=par(K.nb),b3=par(K.nc),f=mix(mix(f1,K.nb.f,k1),K.nc.f,k2),e=(f/K.f1).toFixed(4),cy=mix(mix(K.y1,K.nb.y,k1),K.nc.y,k2).toFixed(1);
  E.n.style.transform="translate("+(mix(mix(b1[0],b2[0],k1),b3[0],k2)+mx*5).toFixed(1)+"px,"+cy+"px) scale("+e+")";
  E.u.style.transform="translate("+(mix(mix(b1[1],b2[1],k1),b3[1],k2)+mx*5).toFixed(1)+"px,"+cy+"px) scale("+e+")";
  /* ela, na outra ponta da fita, e o pote aberto chegam junto com os 30 cm */
  var pe=faixa(a,.62,1),sai=faixa(u,1.08,1.42),el=K.ela,pt=K.pt,ps=pt.s*mix(.86,1,pe);
  poe(E.ela,el.x-(1-pe)*.22*vw-sai*.2*vw+mx*26,el.y+my*8,el.s*(1+sai*.4),155,115);vis(E.ela,pe*(1-sai));
  poe(E.pote,pt.x+mx*18,pt.y+(1-pe)*.12*vh+sai*.5*vh+my*8,ps,775,740);vis(E.pote,pe*(1-faixa(u,1.2,1.45)));
  /* fita: quanto mais perto, mais ela cresce (de decímetros para milímetros) */
  var fy=mix(mix(mix(K.fita1*(ret?.98:.9),K.fita1,a),K.fB,k1),K.fC,k2),ate=mix(mix(mix(K.h0.x,K.h1.x,a),ret?.93*vw:.52*vw,k1),ret?.5*vw:.735*vw,k2);
  var kk=u<=1?mix((K.h0.x-K.m0.x)/300,(ret?.40*vw:.36*vw)/30,Math.pow(a,2.2)):mix((ret?.40*vw:.36*vw)/30,(ret?.8*vw:.42*vw)/10,ab);
  fitaDesenha(fy,ate+mx*5,kk,d,u);
  /* véus e textos */
  vis(veus[0],o1);vis(veus[1],o2);vis(veus[2],o3);
  vis(cenas[0],1-faixa(u,1.12,1.36));vis(cenas[1],faixa(u,1.7,1.92)*(1-faixa(u,2.14,2.36)));vis(cenas[2],faixa(u,2.72,2.94));
  cenas[0].style.pointerEvents=u<1.3?"":"none";cenas[2].style.pointerEvents="none";
  if(!q){cenas[1].style.transform="translate3d(0,"+((1-faixa(u,1.7,1.95))*34).toFixed(1)+"px,0)";cenas[2].style.transform="translate3d(0,"+((1-faixa(u,2.72,2.97))*34).toFixed(1)+"px,0)"}
}
function fitaDesenha(y,x1,k,d,u){
  var c=cx,x0=x1-d*k,cor="243,231,208";c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,vw,vh);
  var some=1;c.lineWidth=1;E.pux.classList.toggle("quieto",u>1.25);
  c.strokeStyle="rgba("+cor+","+(.3*some)+")";c.beginPath();c.moveTo(0,y+.5);c.lineTo(x1,y+.5);c.stroke();
  [[.1,5],[1,9],[5,15],[10,24],[50,30],[100,40]].forEach(function(t,i,l){
    var p=t[0]*k,al=lim((p-6)/10,0,1)*(i>2?.95:.6)*some;if(al<=0)return;var prox=l[i+1]?l[i+1][0]/t[0]:0;
    c.strokeStyle="rgba("+cor+","+al+")";c.beginPath();
    for(var n=0,x=x1;x>-4&&n<900;n++,x=x1-n*p){if(prox&&n%Math.round(prox)===0)continue;c.moveTo(Math.round(x)+.5,y);c.lineTo(Math.round(x)+.5,y+t[1])}c.stroke()});
  /* o trecho que falta entre os dois */
  c.strokeStyle="rgba(238,188,102,"+some+")";c.lineWidth=3;c.beginPath();c.moveTo(Math.max(-9,x0),y);c.lineTo(x1,y);c.stroke();
  var hx=lim(x0,ret?26:34,vw-34);E.pux.style.transform="translate3d("+hx.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";
}

/* ---- estado: entrada automática, rolagem, mouse e fita puxam o mesmo filme ---- */
var u=1,alvo=1,mx=0,my=0,ax=0,ay=0,bx=0,by=0,roda=false,entrada=null,preso=null;
function rolagem(){var r=sec.getBoundingClientRect(),t=sec.offsetHeight-vh;return t>0?lim(-r.top/t,0,1):0}
/* pousos: 0–.15 rua · .42–.56 ombro · .84–1 creme */
function doRolar(p){return p<.13?1:p<.44?1+(p-.13)/.31:p<.56?2:p<.84?2+(p-.56)/.28:3}
function paraRolar(v){return v<=1?0:v<=2?.13+(v-1)*.31:.56+(v-2)*.28}
function passo(t){
  if(entrada){var k=lim((t-entrada.t0)/entrada.d,0,1);u=alvo=seno(k);if(k>=1){entrada=null;D.documentElement.classList.add("chegou")}}
  else u+=(alvo-u)*(calmo.matches?1:.16);
  mx+=(ax-mx)*.08;my+=(ay-my)*.08;if(Math.abs(alvo-u)<.0006)u=alvo;desenha(u,mx,my);
  var d=dist(u);E.pux.setAttribute("aria-valuenow",Math.round(d));E.pux.setAttribute("aria-valuetext",E.n.textContent+" "+E.u.textContent);
  pal.dataset.u=u.toFixed(2);W.creme&&W.creme.liga&&W.creme.liga(u>2.7);
  /* parada na rua, a cena respira: a câmera na mão nunca fica imóvel */
  var vivo=!calmo.matches&&!D.hidden&&u<1.06&&W.scrollY<vh*.5;if(vivo&&!entrada){ax=bx+Math.sin(t*.00062)*.42;ay=by+Math.sin(t*.00093+1)*.5}
  if(vivo||entrada||u!==alvo||Math.abs(ax-mx)+Math.abs(ay-my)>.004)W.requestAnimationFrame(passo);else roda=false;
}
function pede(){if(!roda){roda=true;W.requestAnimationFrame(passo)}}
W.addEventListener("scroll",function(){var p=rolagem();if(p>.004&&entrada)entrada=null,D.documentElement.classList.add("chegou");if(entrada)return;if(!preso||p>0)alvo=doRolar(p);pede()},{passive:true});
function refaz(){mede();pede()}
W.addEventListener("resize",refaz);
if(W.matchMedia("(hover:hover) and (pointer:fine)").matches)pal.addEventListener("pointermove",function(e){if(calmo.matches)return;ax=bx=e.clientX/vw*2-1;ay=by=e.clientY/vh*2-1;pede()});D.addEventListener("visibilitychange",pede);

function vaiPara(v,suave){v=lim(v,0,3);var t=sec.offsetHeight-vh,y=sec.offsetTop+paraRolar(v)*t;
  if(v>1)W.scrollTo({top:y,behavior:suave&&!calmo.matches?"smooth":"auto"});else{if(rolagem()>0)W.scrollTo({top:sec.offsetTop,behavior:"auto"});alvo=v}pede()}
E.pux.addEventListener("pointerdown",function(e){preso={x:e.clientX,v:alvo};entrada=null;D.documentElement.classList.add("chegou","puxou");E.pux.setPointerCapture(e.pointerId);E.pux.focus({preventScroll:true});e.preventDefault()});
E.pux.addEventListener("pointermove",function(e){if(preso)vaiPara(preso.v+(e.clientX-preso.x)/(vw*(ret?.42:.3)))});
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){E.pux.addEventListener(n,function(){preso=null})});
E.pux.addEventListener("keydown",function(e){var d={ArrowRight:.25,ArrowUp:.25,ArrowLeft:-.25,ArrowDown:-.25,PageUp:1,PageDown:-1}[e.key];if(e.key==="Home")vaiPara(0);else if(e.key==="End")vaiPara(3,true);else if(d)vaiPara(alvo+d);else return;entrada=null;D.documentElement.classList.add("chegou");e.preventDefault()});

mede();
if(!calmo.matches&&rolagem()<.004&&!location.hash){u=alvo=0;desenha(0,0,0);D.documentElement.classList.add("entra");entrada={t0:performance.now()+1500,d:2900};pede()}
else{u=alvo=doRolar(rolagem());D.documentElement.classList.add("chegou");desenha(u,0,0)}
D.documentElement.classList.add("filme-pronto");
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(refaz);W.addEventListener("load",refaz);
})();
