/* A fórmula escrita na manteiga: cada nome vira um sulco na foto (WebGL), com a mesma luz de cima à esquerda.
   Sem WebGL ou com movimento reduzido, o nome aparece como letra comum. Só desenha quando algo muda. */
(function(){
"use strict";
var D=document,W=window,sec=D.querySelector("#formula");if(!sec)return;
var cv=sec.querySelector("#fm-tela"),img=sec.querySelector(".fm-fundo img"),pal=sec.querySelector("#fm-palco"),reg=sec.querySelector("#fm-regua"),marca=reg.querySelector(".fm-marca"),bs=[].slice.call(reg.querySelectorAll("button"));
var T={};try{T=JSON.parse(D.querySelector("#textos").textContent)}catch(e){}
var calmo=W.matchMedia("(prefers-reduced-motion: reduce)"),n=1,gl=null,U={},pr,texs=[],cache={},ini=0,dura=1500,roda=false,lx=0,ly=0,ax=0,ay=0,pronto=false,mexeu=false,relogio=0,perto=false,VW=0,VH=0,dpr=1;
function lim(v,a,b){return v<a?a:v>b?b:v}

/* ---- comando: seis pontos na régua ---- */
function poeMarca(){var b=bs[n-1];marca.style.transform="translate("+(b.offsetLeft)+"px,"+(b.offsetTop)+"px)";marca.style.width=b.offsetWidth+"px"}
function escolhe(k,quem){if(k===n&&quem!=="abre")return;n=k;bs.forEach(function(b,i){b.setAttribute("aria-pressed",i+1===n?"true":"false")});
  D.querySelector("#fm-nome").textContent=T["i"+n+".n"];D.querySelector("#fm-texto").textContent=T["i"+n+".p"];pal.textContent=T["i"+n+".n"];
  var d=D.querySelector("#fm-diz");d.classList.remove("troca");void d.offsetWidth;d.classList.add("troca");poeMarca();sec.dataset.ing=n;if(pronto)grava()}
bs.forEach(function(b,i){b.addEventListener("click",function(){mexeu=true;clearTimeout(relogio);escolhe(i+1)})});
reg.addEventListener("keydown",function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;var k=(n-1+d+6)%6;mexeu=true;clearTimeout(relogio);bs[k].focus();escolhe(k+1);e.preventDefault()});

/* ---- o relevo de cada nome: letra desenhada, desfocada em dois tamanhos ---- */
function borra(a,w,h,r){var o=new Float32Array(a.length),v=0,x,y,i,k=2*r+1;for(v=0;v<3;v++){
  for(y=0;y<h;y++){var s=0,b=y*w;for(i=-r;i<=r;i++)s+=a[b+lim(i,0,w-1)];for(x=0;x<w;x++){o[b+x]=s/k;s+=a[b+lim(x+r+1,0,w-1)]-a[b+lim(x-r,0,w-1)]}}
  for(x=0;x<w;x++){var q=0;for(i=-r;i<=r;i++)q+=o[lim(i,0,h-1)*w+x];for(y=0;y<h;y++){a[y*w+x]=q/k;q+=o[lim(y+r+1,0,h-1)*w+x]-o[lim(y-r,0,h-1)*w+x]}}}return a}
function relevo(k){var w=VW>900?1024:Math.round(lim(VW*1.6,520,900)),e=w/VW,h=Math.round(VH*e),id=k+"|"+w+"x"+h;if(cache[id])return cache[id];
  var c=D.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true});c.width=w;c.height=h;x.fillStyle="#000";x.fillRect(0,0,w,h);
  var r=pal.getBoundingClientRect(),s=sec.getBoundingClientRect(),bx=(r.left-s.left)*e,by=(r.top-s.top)*e,bw=r.width*e,bh=r.height*e,ls=T["i"+k+".g"].split("|"),f=200;
  x.font="600 200px 'Caslon C',Georgia,serif";var m=Math.max.apply(null,ls.map(function(l){return x.measureText(l).width}));f=Math.min(200*bw/m,bh/(ls.length*.94+.06),(VW>900?.2:.27)*VW*e);
  x.font="600 "+f+"px 'Caslon C',Georgia,serif";x.fillStyle="#fff";x.textBaseline="alphabetic";x.textAlign="left";
  ls.forEach(function(l,i){x.fillText(l,bx,by+bh/2+(i-(ls.length-1)/2)*f*.9+f*.3)});
  var p=x.getImageData(0,0,w,h).data,a=new Float32Array(w*h),b,i;for(i=0;i<a.length;i++)a[i]=p[i*4]/255;b=new Float32Array(a);
  borra(a,w,h,Math.max(1,Math.round(f*.011)));borra(b,w,h,Math.max(3,Math.round(f*.05)));
  var o=new Uint8Array(w*h*4);for(i=0;i<a.length;i++){var v=Math.round(a[i]*65535),g=Math.round(b[i]*65535);o[i*4]=v>>8;o[i*4+1]=v&255;o[i*4+2]=g>>8;o[i*4+3]=g&255}
  return cache[id]={d:o,w:w,h:h,f:f}}

/* ---- WebGL ---- */
var VS="attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
var FS="precision highp float;varying vec2 v;uniform sampler2D f,a,b;uniform vec2 px,cob,off,luz;uniform float t,some,som;"+
/* 16 bits por altura: o filtro linear é feito à mão para não criar degrau */
"vec2 le(sampler2D s,vec2 q){vec4 c=texture2D(s,q);return vec2(c.r*65280.+c.g*255.,c.b*65280.+c.a*255.)/65535.;}"+
"vec2 alt(sampler2D s,vec2 q){vec2 g=q/px-.5,i=floor(g),r=g-i;i=(i+.5)*px;return mix(mix(le(s,i),le(s,i+vec2(px.x,0.)),r.x),mix(le(s,i+vec2(0.,px.y)),le(s,i+px),r.x),r.y);}"+
/* o nome novo entra da esquerda para a direita, como um dedo que passa; o velho se fecha */
"float H(vec2 q){float fr=t*1.45-.18,on=1.-smoothstep(fr-.16,fr,q.x+.05*sin(q.y*9.));vec2 A=alt(a,q),B=alt(b,q);float x=mix(-A.x+A.y*.62,-A.y*.5,clamp(some*1.6,0.,1.))*(1.-some);float y=(-B.x+B.y*.62)*on;return x+y+.35*B.y*exp(-pow((q.x-fr+.04)/.05,2.))*step(.001,1.-t);}"+
"void main(){vec2 e=px*1.15;float h=H(v),dx=H(v+vec2(e.x,0.))-H(v-vec2(e.x,0.)),dy=H(v+vec2(0.,e.y))-H(v-vec2(0.,e.y));vec2 g=vec2(dx,dy);"+
"vec3 c=texture2D(f,(v+g*vec2(.010,.014))*cob+off).rgb;float s=-dot(g,normalize(luz))*3.1;float cl=clamp(s,0.,1.),es=clamp(-s,0.,1.);"+
/* a parede do lado do sol joga sombra no fundo do sulco */
"vec2 ld=normalize(luz)*vec2(px.x,px.y)*som;float hb=max(0.,-h),sb=hb*(1.-smoothstep(-.1,.62,max(0.,-H(v+ld))*1.5));c*=mix(vec3(1.),vec3(.76,.62,.45),clamp(sb*2.,0.,.8));"+
"float fundo=clamp(-h*2.2,0.,1.);c*=mix(vec3(1.),vec3(.88,.80,.68),fundo*.7);c*=mix(vec3(1.),vec3(.52,.36,.22),es*.8);c+=vec3(.30,.26,.19)*cl*cl+vec3(.11,.09,.06)*cl;gl_FragColor=vec4(min(c,1.),1.);}";
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
function tex(i){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,i?gl.NEAREST:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,i?gl.NEAREST:gl.LINEAR]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])});return t}
function sobe(i,r){gl.activeTexture(gl.TEXTURE0+i);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,r.w,r.h,0,gl.RGBA,gl.UNSIGNED_BYTE,r.d)}
function monta(im){gl=cv.getContext("webgl",{alpha:false,antialias:false});if(!gl)return false;var hp=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT);if(!hp||hp.precision<20)return false;
  pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var l=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  ["px","cob","off","luz","t","some","som","f","a","b"].forEach(function(u){U[u]=gl.getUniformLocation(pr,u)});tex(0);tex(1);tex(2);gl.uniform1i(U.f,0);gl.uniform1i(U.a,1);gl.uniform1i(U.b,2);
  try{gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)}catch(e){return false}return true}
var atual=null,VAZIO=null;
function mede(){VW=sec.clientWidth;VH=sec.clientHeight;dpr=Math.min(W.devicePixelRatio||1,VW>900?1.5:2);cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr);gl.viewport(0,0,cv.width,cv.height);
  /* mesma conta do object-fit:cover com o object-position da foto */
  var ia=2400/1500,sa=VW/VH,cw=1,ch=1,pos=(getComputedStyle(img).objectPosition||"50% 50%").split(" ").map(function(v){return parseFloat(v)/100});if(sa>ia)ch=ia/sa;else cw=sa/ia;gl.uniform2f(U.cob,cw,ch);gl.uniform2f(U.off,(1-cw)*pos[0],(1-ch)*pos[1])}
function grava(){var r=relevo(n);if(!VAZIO||VAZIO.w!==r.w||VAZIO.h!==r.h)VAZIO={d:new Uint8Array(r.w*r.h*4),w:r.w,h:r.h};var velho=atual&&atual.w===r.w&&atual.h===r.h?atual:VAZIO;sobe(1,velho);sobe(2,r);atual=r;gl.uniform2f(U.px,1/r.w,1/r.h);gl.uniform1f(U.som,r.f*.034);ini=performance.now();pede()}
function quadro(t){var k=lim((t-ini)/dura,0,1),s=1-Math.pow(1-k,2.2);lx+=(ax-lx)*.09;ly+=(ay-ly)*.09;gl.uniform1f(U.t,s);gl.uniform1f(U.some,lim(k/.42,0,1));gl.uniform2f(U.luz,-.74+lx*.42,-.67+ly*.34);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  if(k<1||Math.abs(ax-lx)+Math.abs(ay-ly)>.004)W.requestAnimationFrame(quadro);else{roda=false;cv.dataset.quieto=n}}
function pede(){if(!roda){roda=true;cv.dataset.quieto="";W.requestAnimationFrame(quadro)}}
/* apresentação: passa uma vez pelos seis e para; qualquer toque na régua interrompe */
function apresenta(k){if(mexeu||calmo.matches||k>7)return;relogio=setTimeout(function(){if(mexeu)return;if(!perto||D.hidden||reg.matches(":hover")||reg.contains(D.activeElement)){apresenta(k);return}escolhe(k>6?1:k);apresenta(k+1)},3400)}
function desiste(){sec.classList.remove("espera")}
function liga(im){if(!monta(im)){desiste();return}sec.classList.remove("espera");sec.classList.add("gravada");pronto=true;mede();grava();apresenta(2);
  var w0=VW,h0=VH;new ResizeObserver(function(){if(sec.clientWidth===w0&&sec.clientHeight===h0)return;w0=sec.clientWidth;h0=sec.clientHeight;cache={};mede();grava();ini=-1e6;poeMarca()}).observe(sec);
  if(W.matchMedia("(hover:hover) and (pointer:fine)").matches)sec.addEventListener("pointermove",function(e){var r=sec.getBoundingClientRect();ax=(e.clientX-r.left)/r.width*2-1;ay=(e.clientY-r.top)/r.height*2-1;pede()})}
/* no arquivo aberto do disco, o navegador não deixa ler a foto: usa a cópia embutida */
function busca(){var im=new Image(),f=function(){D.fonts.load("600 100px 'Caslon C'").then(function(){liga(im)},function(){liga(im)})};im.onload=f;im.onerror=desiste;sec.classList.add("espera");
  if(W.location.protocol==="file:"){var s=D.createElement("script");s.src=(D.querySelector('script[src$="formula.js"]').getAttribute("src")).replace("formula.js","manteiga-dado.js");s.onerror=desiste;s.onload=function(){im.src=W.MANTEIGA};D.body.appendChild(s)}else im.src=img.currentSrc||img.src}
poeMarca();W.addEventListener("resize",poeMarca);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(poeMarca);
new IntersectionObserver(function(e){perto=e[0].isIntersecting},{threshold:.35}).observe(sec);
if(!calmo.matches){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();busca()}},{rootMargin:"60% 0px"});o.observe(sec)}
})();
