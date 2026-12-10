(()=>{
const M="media/";
const reduz=matchMedia("(prefers-reduced-motion: reduce)").matches;
const L=()=>window.KIT_LANG||"pt";
const T=(k)=>(window.KIT_I18N&&KIT_I18N.t(k))||"";

/* ---------- topo A: pedido digitado vira obra ---------- */
const obras=[
 {k:"o1",url:"velaria · preview",tipo:"site",img:"velaria-2x.webp",cel:"velaria-cel-2x.webp"},
 {k:"o2",url:"lindar · preview",tipo:"site",img:"lindar-2x.webp",cel:"lindar-cel-2x.webp"},
 {k:"o3",url:"tresse · motion",tipo:"motion",vid:"tresse.mp4"},
 {k:"o4",url:"kern · motion",tipo:"motion",vid:"kern.mp4"},
 {k:"o5",url:"barro · motion",tipo:"motion",vid:"barro.mp4"}
];
const palco=document.getElementById("palco"),revela=document.getElementById("revela"),texto=document.getElementById("texto"),fichas=document.getElementById("fichas");
const CEL=matchMedia("(max-width:860px)").matches;
function midia(o){if(o.img){const i=new Image();i.src=M+(CEL&&o.cel?o.cel:o.img);if(CEL&&o.cel)i.style.objectPosition="50% 0";i.alt="";i.decoding="async";return i}const v=document.createElement("video");v.poster=M+o.vid.replace(".mp4","-poster.webp");v.src=M+o.vid;v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.setAttribute("playsinline","");return v}
const halo=document.getElementById("halo");
function luz(o){if(!halo)return;const i=new Image();i.alt="";i.src=M+(o.img||o.vid.replace(".mp4","-poster.webp"));halo.innerHTML="";halo.appendChild(i)}
obras.forEach((o,k)=>{const d=document.createElement("div");d.className="obra";d.appendChild(midia(o));palco.appendChild(d);
 const b=document.createElement("button");b.type="button";b.className="ficha";b.dataset.k=k;b.onclick=()=>ir(k,true);fichas.insertBefore(b,document.getElementById("cont"))});
function nomesFichas(){document.querySelectorAll(".ficha").forEach((b,k)=>b.textContent=T("hero."+obras[k].k+"n"))}
let timer=null,gen=0,atual=0;
async function digitar(s,g){texto.textContent="";texto.closest(".pedido").classList.remove("feito");if(reduz){texto.textContent=s;return true}for(const ch of s){if(g!==gen)return false;texto.textContent+=ch;await new Promise(r=>setTimeout(r,ch===" "?16:11))}return true}
async function ir(k,manual){const g=++gen;clearTimeout(timer);atual=k;
 document.querySelectorAll(".ficha").forEach((f,i)=>f.classList.toggle("on",i===k));
 document.getElementById("cont").textContent=String(k+1).padStart(2,"0")+" / 05";
 document.getElementById("tipo").textContent=obras[k].tipo;
 document.getElementById("selo").classList.remove("on");
 if(!await digitar(T("hero."+obras[k].k+"t"),g))return;
 await new Promise(r=>setTimeout(r,350));if(g!==gen)return;
 const e=document.getElementById("enviar");e.classList.remove("bate");void e.offsetWidth;e.classList.add("bate");
 revela.innerHTML="";const m=midia(obras[k]);revela.appendChild(m);if(m.play)m.play().catch(()=>{});
 revela.classList.remove("vai");void revela.offsetWidth;revela.classList.add("vai");
 setTimeout(()=>{if(g!==gen)return;[...palco.children].forEach((d,i)=>{d.classList.toggle("on",i===k);d.classList.remove("espera");const v=d.querySelector("video");if(v){i===k?(v.currentTime=m.currentTime||0,v.play().catch(()=>{})):v.pause()}});
  revela.classList.remove("vai");revela.innerHTML="";document.getElementById("url").textContent=obras[k].url;document.getElementById("selo").classList.add("on");luz(obras[k]);setTimeout(()=>{if(g===gen)texto.closest(".pedido").classList.add("feito")},1400)},1000);
 timer=setTimeout(()=>ir((k+1)%obras.length),manual?9000:6500)}
palco.children[0].classList.add("espera");luz(obras[0]);

/* inclina o estúdio com o mouse */
const est=document.getElementById("estudio");
if(!reduz&&matchMedia("(pointer:fine)").matches){addEventListener("pointermove",e=>{if(scrollY>innerHeight)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;est.style.transform=`perspective(1800px) rotateY(${-5+x*5}deg) rotateX(${2-y*3}deg)`},{passive:true})}

/* título palavra por palavra */
function partirTitulo(){const h=document.querySelector("[data-palavras]");let i=0;
 const anda=(n)=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const s=document.createElement("span");s.className="w";s.style.animationDelay=(.08+i++*.07)+"s";s.textContent=p;f.appendChild(s)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=="BR")anda(c)})};anda(h)}

/* ---------- revelar ao rolar ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));

/* vídeos tocam só quando aparecem */
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src&&v.dataset.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{rootMargin:"200px"});
document.querySelectorAll("video[data-src]").forEach(v=>{if(!v.closest(".fundo-m"))vio.observe(v)});

/* ---------- mercado: a palavra acende e a obra aparece atrás ---------- */
const figs=[...document.querySelectorAll(".fundo-m figure")],leg=document.getElementById("legM");
function mostra(k,txt){figs.forEach(f=>{const on=+f.dataset.k===k;f.classList.toggle("on",on);const v=f.querySelector("video");if(v){if(on){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}});if(leg)leg.textContent=txt+" · "+T("mer.feito")}
const pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){document.querySelectorAll(".palavra").forEach(p=>p.classList.toggle("on",p===e.target));mostra(+e.target.dataset.k,e.target.dataset.leg)}}),{rootMargin:"-46% 0px -46% 0px"});
document.querySelectorAll(".palavra").forEach(p=>pio.observe(p));

/* ---------- mapa do estúdio: o visitante escolhe o pedido ---------- */
const mapa=document.getElementById("mapa"),dig=document.getElementById("digMapa"),res=document.getElementById("resMapa");
const resImg=["velaria-2x.webp","lindar-2x.webp","tresse-poster.webp","barro-poster.webp"];
let esc=0,mgen=0;
const dorme=(ms)=>new Promise(r=>setTimeout(r,reduz?0:ms));
async function rodaMapa(){const g=++mgen;
 const nos=[...mapa.querySelectorAll("[data-passo]")],fios=[...mapa.querySelectorAll(".fio")];
 const limpa=()=>{mapa.querySelectorAll(".no").forEach(n=>n.classList.remove("ativo"));fios.forEach(f=>f.classList.remove("corre"))};
 while(g===mgen){
  limpa();res.classList.remove("on");res.innerHTML='<img alt="" src="'+M+resImg[esc]+'">';
  dig.textContent="";const s=T("como.dig"+esc);nos[0].classList.add("ativo");
  for(const ch of s){if(g!==mgen)return;dig.textContent+=ch;await dorme(24)}
  for(let i=1;i<nos.length;i++){await dorme(450);if(g!==mgen)return;fios[i-1].classList.add("corre");await dorme(600);if(g!==mgen)return;
   const prev=nos[i-1];(prev.classList.contains("time")?prev.querySelectorAll(".no"):[prev]).forEach(x=>x.classList.remove("ativo"));
   const n=nos[i];(n.classList.contains("time")?n.querySelectorAll(".no"):[n]).forEach(x=>x.classList.add("ativo"))}
  res.classList.add("on");
  await dorme(4200);if(g!==mgen)return;
  esc=(esc+1)%4;mapa.querySelectorAll(".pchip").forEach(b=>b.classList.toggle("on",+b.dataset.m===esc));
 }}
mapa.querySelectorAll(".pchip").forEach(b=>b.onclick=()=>{esc=+b.dataset.m;mapa.querySelectorAll(".pchip").forEach(x=>x.classList.toggle("on",x===b));rodaMapa()});
let mapaVisto=false;
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){mapaVisto=true;rodaMapa();o.disconnect()}},{threshold:.3}).observe(mapa);

/* ---------- trilho de obras ---------- */
const tr=document.getElementById("trilho");
const passo=()=>tr.querySelector(".card").getBoundingClientRect().width+20;
document.getElementById("esq").onclick=()=>tr.scrollBy({left:-passo(),behavior:"smooth"});
document.getElementById("dir").onclick=()=>tr.scrollBy({left:passo(),behavior:"smooth"});

/* ---------- contas ---------- */
const fmt=(n)=>"$"+n.toLocaleString(L()==="en"?"en-US":"pt-BR");
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();
 document.querySelectorAll("[data-conta]").forEach((el,idx)=>{const fim=+el.dataset.conta,t0=performance.now()+idx*450,dur=1400;
  const tl=el.closest(".conta").querySelector(".telas");const n=+tl.dataset.n;for(let i=0;i<n;i++){const s=document.createElement("i");tl.appendChild(s);setTimeout(()=>s.classList.add("on"),idx*450+i*110)}
  const f=(t)=>{const p=Math.min(1,Math.max(0,(t-t0)/dur));const e=1-Math.pow(1-p,3);el.textContent=fmt(fim);el.closest(".conta").style.setProperty("--p",e.toFixed(3));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})},{threshold:.35}).observe(document.getElementById("contas"));

/* ---------- obra em tela cheia, guiada pela rolagem ---------- */
const cheia=document.getElementById("cheia"),cf=document.getElementById("cheiaF"),ct=document.getElementById("cheiaT");
function rolaCheia(){const r=cheia.getBoundingClientRect(),tot=r.height-innerHeight;let p=Math.min(1,Math.max(0,-r.top/tot));if(reduz)p=1;
 const a=Math.min(1,p/.38),e=1-Math.pow(1-a,3);
 const ins=(1-e)*16,rad=(1-e)*28;
 cf.style.clipPath=`inset(${ins*0.9}% ${ins*1.6}% ${ins*0.9}% ${ins*1.6}% round ${rad}px)`;
 cf.style.transform=`scale(${1.14-e*.14})`;
 cheia.style.setProperty("--esc",Math.min(1,Math.max(0,(p-.66)/.22)).toFixed(3));
 cheia.style.setProperty("--txt",Math.min(1,Math.max(0,(p-.74)/.18)).toFixed(3))}
addEventListener("scroll",rolaCheia,{passive:true});rolaCheia();

/* ---------- pasta: abrir um exemplo ---------- */
const prevM=document.getElementById("previaM"),prevN=document.getElementById("previaNome");
document.querySelectorAll(".arq").forEach(b=>b.onclick=()=>{document.querySelectorAll(".arq").forEach(x=>x.classList.toggle("on",x===b));
 prevN.textContent="examples/"+b.textContent;let el;
 if(b.dataset.v){el=document.createElement("video");el.muted=true;el.loop=true;el.playsInline=true;el.autoplay=true;el.setAttribute("playsinline","");el.poster=M+b.dataset.v+"-poster.webp";el.src=M+b.dataset.v+".mp4"}
 else{el=new Image();el.alt="";el.src=M+(b.dataset.m||b.dataset.i)}
 prevM.innerHTML="";prevM.appendChild(el);if(el.play)el.play().catch(()=>{})});

/* ---------- menu e compra no celular ---------- */
const nav=document.getElementById("topo"),cm=document.getElementById("compraM"),preco=document.getElementById("preco"),fin=document.getElementById("final");
addEventListener("scroll",()=>{nav.classList.toggle("cheio",scrollY>20);
 const r=preco.getBoundingClientRect(),rf=fin.getBoundingClientRect();
 const noPreco=(r.top<innerHeight&&r.bottom>0)||(rf.top<innerHeight);
 const hb=document.querySelector(".hero .btn");const hr=hb?hb.getBoundingClientRect():{bottom:0};
 cm.classList.toggle("on",hr.bottom<0&&!noPreco)},{passive:true});

/* ---------- idioma ---------- */
window.KIT_ON_LANG=()=>{nomesFichas();partirTitulo();ir(atual,false);if(mapaVisto)rodaMapa();
 const fl=document.querySelector(".palavra.on")||document.querySelector(".palavra");mostra(+fl.dataset.k,fl.dataset.leg);
 document.querySelectorAll("[data-conta]").forEach(el=>{el.textContent=fmt(+el.dataset.conta)})};
if(window.KIT_I18N)KIT_I18N.init();else window.KIT_ON_LANG();
})();
