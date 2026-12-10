(function(){var q=new URLSearchParams(location.search).get("lang")||"",n=(navigator.language||"en").toLowerCase();
var l=/^pt/.test(q)?"pt-BR":/^es/.test(q)?"es":/^en/.test(q)?"en":/^pt/.test(n)?"pt-BR":/^es/.test(n)?"es":"en";
function show(x){document.querySelectorAll("section[lang]").forEach(function(s){s.classList.toggle("on",s.lang===x)});
document.querySelectorAll(".lg button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===x)});document.documentElement.lang=x;
var t=document.querySelector("section.on h1");if(t)document.title=t.textContent+" · KINORA CREATIVE KIT";}
document.querySelectorAll(".lg button").forEach(function(b){b.addEventListener("click",function(){show(b.dataset.l)})});show(l);})();
