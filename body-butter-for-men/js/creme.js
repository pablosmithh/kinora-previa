/* O creme do pote obedece ao dedo: empurra, fica marcado e volta devagar. WebGL sobre o recorte da própria foto. */
(function(){
"use strict";
var D=document,cv=D.querySelector("#creme");if(!cv||!window.CREME)return;
var gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true});if(!gl)return;
var GX=66,GY=32,N=GX*GY,dx=new Float32Array(N),dy=new Float32Array(N),buf=new Uint8Array(N*4),ligado=false,roda=false,pronto=false,quieto=0,ult=null,mostrou=false;
var VS="attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
/* a máscara é a boca do pote (elipse) menos a espátula */
var FS="precision highp float;varying vec2 v;uniform sampler2D f,g;vec2 d(vec2 q){return(texture2D(g,q).xy-.502)*.36;}"+
"void main(){vec2 c=(v-vec2(.504,.55))/vec2(.43,.40);float m=1.-smoothstep(.80,.99,dot(c,c));"+
"m*=clamp(smoothstep(0.,.06,v.x-.37)+smoothstep(0.,.07,v.y-.72-(v.x-.18)*.35),0.,1.);"+
"vec2 o=d(v)*m;vec4 k=texture2D(f,v-o);float h=length(d(v+vec2(-.010,-.016)))-length(d(v+vec2(.010,.016)));"+
"float a=m*clamp(length(o)*90.,0.,1.);vec3 r=k.rgb*(1.+h*5.5*m);gl_FragColor=vec4(clamp(r,0.,1.)*a,a);}";
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var lp=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
function tex(i){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])})}
tex(0);tex(1);gl.uniform1i(gl.getUniformLocation(pr,"f"),0);gl.uniform1i(gl.getUniformLocation(pr,"g"),1);
var im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);pronto=true;pinta()};im.src=window.CREME;
function pinta(){if(!pronto)return;for(var i=0;i<N;i++){buf[i*4]=Math.max(0,Math.min(255,128+dx[i]/.36*255));buf[i*4+1]=Math.max(0,Math.min(255,128+dy[i]/.36*255));buf[i*4+3]=255}
  gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,GX,GY,0,gl.RGBA,gl.UNSIGNED_BYTE,buf);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
/* empurra a malha em volta do dedo; x,y e o passo em fração do recorte */
function empurra(x,y,vx,vy){var R=.085,A=520/240;for(var j=0;j<GY;j++)for(var i=0;i<GX;i++){var ex=i/(GX-1)-x,ey=(j/(GY-1)-y)/A,w=Math.exp(-(ex*ex+ey*ey)/(R*R));if(w<.01)continue;var k=j*GX+i;dx[k]=Math.max(-.15,Math.min(.15,dx[k]+vx*w*.8));dy[k]=Math.max(-.15,Math.min(.15,dy[k]+vy*w*.8))}quieto=0;anda()}
function passo(){var mx=0;quieto++;for(var i=0;i<N;i++){if(quieto>70){dx[i]*=.988;dy[i]*=.988}var a=Math.abs(dx[i])+Math.abs(dy[i]);if(a>mx)mx=a}pinta();if(ligado&&mx>.001)window.requestAnimationFrame(passo);else roda=false}
function anda(){if(!roda&&pronto){roda=true;window.requestAnimationFrame(passo)}}
function ponto(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
cv.addEventListener("pointermove",function(e){if(!ligado)return;var p=ponto(e);if(ult){empurra(p.x,p.y,p.x-ult.x,p.y-ult.y);cv.dataset.mexeu=(+cv.dataset.mexeu||0)+1;D.documentElement.classList.add("mexeu")}ult=p});
["pointerleave","pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(){ult=null})});
/* uma demonstração: na primeira vez, o creme cede sozinho */
function demo(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;var t0=performance.now(),px=.5,py=.62;(function f(t){var k=Math.min(1,(t-t0)/1150);if(k<0)k=0;var s=.5-Math.cos(Math.PI*k)/2,x=.5+s*.3,y=.62-Math.sin(s*3.1)*.16;empurra(x,y,(x-px)*.9,(y-py)*.9);px=x;py=y;if(k<1&&ligado&&!cv.dataset.mexeu)window.requestAnimationFrame(f)})(t0)}
window.creme={liga:function(v){if(v===ligado)return;ligado=v;cv.style.pointerEvents=v?"auto":"none";if(v){anda();if(!mostrou){mostrou=true;setTimeout(demo,350)}}}};
})();
