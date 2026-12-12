/* Momentli · /natal/ · movimento da página e o pedido de Natal (3 passos, com as lembranças).
   O envio é o mesmo do site principal (Supabase: só insere o pedido e as fotos; Stripe: pagamento). Nenhuma chave secreta aqui. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const kl = (v) => Math.max(0, Math.min(1, v)), ease = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const h = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lese = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const merke = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- entrada do topo ---------- */
  requestAnimationFrame(() => document.body.classList.add("pronto"));

  /* ---------- neve em três distâncias: atrás do telefone (pequena e média) e na frente da lente (grande, desfocada) ---------- */
  function neve(cv, camadas) {
    const x = cv.getContext("2d"); let W = 0, H = 0, dpr = 1, vivo = true;
    const tam = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    tam(); addEventListener("resize", tam);
    const flocos = []; camadas.forEach((c, ci) => { for (let k = 0; k < c.n; k++) flocos.push({c, a: h(k + ci * 97), b: h(k + ci * 97 + 31), s: h(k + ci * 97 + 63)}); });
    function quadro(ms) {
      const t = ms / 1000; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      for (const f of flocos) {
        const c = f.c, r = c.r[0] + f.s * (c.r[1] - c.r[0]), vel = c.v[0] + f.s * (c.v[1] - c.v[0]);
        const y = ((f.b * (H + 80) + t * vel) % (H + 80)) - 40, xx = f.a * W + Math.sin(t * .6 + f.a * 9) * c.vento;
        if (c.luz) { const g = x.createRadialGradient(xx, y, 0, xx, y, r); g.addColorStop(0, `rgba(255,200,120,${c.al})`); g.addColorStop(1, "rgba(255,190,110,0)"); x.fillStyle = g; }
        else if (c.borra) { const g = x.createRadialGradient(xx, y, 0, xx, y, r); g.addColorStop(0, `rgba(255,248,236,${c.al})`); g.addColorStop(1, "rgba(255,248,236,0)"); x.fillStyle = g; }
        else { x.fillStyle = `rgba(255,250,242,${c.al * (.5 + .5 * f.s)})`; }
        x.beginPath(); x.arc(xx, y, r, 0, 6.283); x.fill();
      }
      if (vivo && !calmo) requestAnimationFrame(quadro);
    }
    new IntersectionObserver((e) => { const v = e[0].isIntersecting; if (v && !vivo) { vivo = true; requestAnimationFrame(quadro); } vivo = v; }).observe(cv);
    requestAnimationFrame(quadro);
  }
  neve($(".neve-tras"), [{n: 26, r: [10, 34], v: [6, 14], vento: 8, al: .14, luz: true}, {n: 70, r: [.8, 2.2], v: [18, 34], vento: 12, al: .8}]);
  neve($(".neve-frente"), [{n: 12, r: [9, 22], v: [55, 95], vento: 28, al: .38, borra: true}]);

  /* ---------- o telefone responde ao cursor ---------- */
  const tel = $("#telefone"), aparelho = $(".aparelho");
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !calmo) {
    $("#topo").addEventListener("pointermove", (e) => { const r = tel.getBoundingClientRect(), dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      aparelho.style.setProperty("--ry", (dx * 10).toFixed(2) + "deg"); aparelho.style.setProperty("--rx", (-dy * 7).toFixed(2) + "deg"); });
    $("#topo").addEventListener("pointerleave", () => { aparelho.style.setProperty("--ry", "0deg"); aparelho.style.setProperty("--rx", "0deg"); });
  }

  /* ---------- som do exemplo: um toque recomeça com voz ---------- */
  const video = $("#exemplo"), somBt = $("#somBt");
  somBt.addEventListener("click", () => {
    const liga = video.muted; video.muted = !liga;
    if (liga) { video.currentTime = 0; video.play().catch(() => {}); pausaCarta(); }
    somBt.setAttribute("aria-pressed", liga ? "true" : "false");
    $(".som-t", somBt).textContent = liga ? "Som ligado · toque para silenciar" : "Toque para ouvir a carta";
  });

  /* ---------- A CARTA: o envelope do Blender abre com a rolagem, a carta se escreve ---------- */
  const N = 56, quadros = [], cvE = $("#envCanvas"), xE = cvE.getContext("2d");
  let ultimoQ = "", alvoQ = 0, alvoZ = 1;
  for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = "async"; im.src = `media/env/${String(i + 1).padStart(3, "0")}.webp`; quadros.push(im); im.onload = () => { if (i === alvoQ) desenhaEnv(i, alvoZ); }; }
  // i = quadro do Blender; z = a câmera chegando perto do selo (1 = longe)
  function desenhaEnv(i, z = 1) { alvoQ = i; alvoZ = z; let im = quadros[i];
    if (!im.complete || !im.naturalWidth) { let k = i; while (k > 0 && !(quadros[k].complete && quadros[k].naturalWidth)) k--; im = quadros[k]; i = k; if (!im.naturalWidth) return; }   // quadro ainda chegando: mostra o mais perto já carregado
    const chave = i + ":" + z.toFixed(3); if (chave === ultimoQ) return; ultimoQ = chave;
    const W = cvE.width, H = cvE.height, w = W * z, h = H * z;
    xE.drawImage(im, (W - w) / 2, (H - h) * .45, w, h); cvE.dataset.pronto = "1"; }
  // a 1ª metade do filme do Blender é o envelope fechado quase parado: passa depressa; a abertura (quadros 28–55) ganha a maior parte da descida
  // para no quadro 46: depois dele o filme mergulha no forro vermelho e o envelope sai do quadro (na página ficava só vermelho)
  const ABERTO = 45, quadroDe = (q) => q < .14 ? Math.round(kl((q - .02) / .12) * 27) : 27 + Math.round(ease(kl((q - .14) / .48)) * (ABERTO - 27));
  // a carta da "Mãe" (vozes f1–f6) com o tempo de cada palavra na gravação (palavras.json)
  const FRASES = [
    [["Mãe,", .03], ["este", .41], ["ano,", .76], ["o", 1.27], ["Natal", 1.36], ["vai", 1.7], ["ser", 1.96], ["longe", 2.22], ["de", 2.65], ["você.", 2.82]],
    [["Mas", 3.34], ["eu", 3.55], ["ainda", 3.69], ["sinto", 4.04], ["o", 4.39], ["cheiro", 4.67], ["do", 4.88], ["seu", 5.02], ["chocolate", 5.24], ["quente.", 5.87]],
    [["Ainda", 6.4], ["escuto", 6.75], ["a", 7.17], ["nossa", 7.24], ["mesa", 7.76], ["cheia,", 7.87], ["todo", 8.45], ["mundo", 8.68], ["falando", 9.03], ["junto.", 9.51]],
    [["As", 10.08], ["crianças", 10.22], ["perguntam", 10.8], ["todo", 11.45], ["dia", 11.76], ["quando", 11.98], ["vão", 12.4], ["ver", 12.62], ["a", 12.84], ["vovó.", 12.91]],
    [["E", 13.28], ["o", 13.35], ["presente", 13.42], ["que", 14.02], ["eu", 14.24], ["mais", 14.39], ["queria…", 14.69], ["era", 15.14], ["o", 15.36], ["seu", 15.43], ["abraço.", 15.65]],
    [["Feliz", 16.16], ["Natal,", 16.52], ["mãe.", 17.02], ["A", 17.52], ["gente", 17.55], ["te", 17.89], ["ama.", 18.06], ["Daqui", 18.46], ["até", 18.79], ["aí.", 18.99]]
  ];
  const linhas = $("#papelLinhas"), W_ = [];
  FRASES.forEach((fr, k) => { const p = document.createElement("p"); if (k === 0) fr = fr.slice(1);   // "Mãe," já está no alto do papel
    fr.forEach(([w, t], j) => { const s = document.createElement("span"); s.className = "w"; s.textContent = w; s.dataset.t = t; p.appendChild(s); W_.push(s); if (j < fr.length - 1) p.appendChild(document.createTextNode(" ")); });
    linhas.appendChild(p); });
  const papel = $("#papel"), secCarta = $("#carta");
  const audio = new Audio("media/carta.m4a"); audio.preload = "none"; let tocando = false;
  const ouvirBt = $("#ouvirBt");
  function pausaCarta() { if (!tocando) return; audio.pause(); tocando = false; ouvirBt.setAttribute("aria-pressed", "false"); $("span:last-child", ouvirBt).textContent = "Ouvir a carta"; W_.forEach((s) => s.classList.remove("agora")); }
  ouvirBt.addEventListener("click", () => {
    if (tocando) { pausaCarta(); return; }
    if (!video.muted) somBt.click();
    audio.currentTime = 0; audio.play().then(() => { tocando = true; ouvirBt.setAttribute("aria-pressed", "true"); $("span:last-child", ouvirBt).textContent = "Pausar"; requestAnimationFrame(voz); }).catch(() => {});
  });
  audio.addEventListener("ended", () => { tocando = false; ouvirBt.setAttribute("aria-pressed", "false"); $("span:last-child", ouvirBt).textContent = "Ouvir de novo"; W_.forEach((s) => { s.classList.add("on"); s.classList.remove("agora"); }); });
  function voz() {
    if (!tocando) return; const t = audio.currentTime;
    papel.style.setProperty("--sobe", 0); papel.style.setProperty("--ass", t > 18.8 ? 1 : 0); cvE.style.opacity = .55;
    W_.forEach((s, i) => { const t0 = +s.dataset.t, t1 = W_[i + 1] ? +W_[i + 1].dataset.t : 99; s.classList.toggle("on", t >= t0 - .02); s.classList.toggle("agora", t >= t0 && t < t1); });
    requestAnimationFrame(voz);
  }
  function rolaCarta() {
    // o envelope abre durante TODA a descida: começa a romper o selo quando a seção entra pela base da tela
    // e termina de abrir quando a carta sobe (q 0 = seção entrando, q 1 = fim da cena presa)
    const r = secCarta.getBoundingClientRect(), q = kl((innerHeight - r.top) / Math.max(1, r.height)), p = kl(-r.top / Math.max(1, r.height - innerHeight));
    desenhaEnv(quadroDe(q), 1 + .07 * ease(kl(q)));
    if (tocando) return;
    const sobe = 1 - ease(kl((p - .5) / .14)); papel.style.setProperty("--sobe", sobe.toFixed(3)); cvE.style.opacity = (1 - .45 * (1 - sobe)).toFixed(3);
    const n = Math.round(kl((p - .64) / .29) * W_.length); W_.forEach((s, i) => s.classList.toggle("on", i < n));
    papel.style.setProperty("--ass", p > .93 ? 1 : 0);
  }

  /* ---------- revelação em cascata ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), {rootMargin: "0px 0px -12% 0px"});
  $$("[data-rev]").forEach((el) => io.observe(el));
  $$(".passo").forEach((el) => new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { el.classList.add("visto"); o.disconnect(); } }, {threshold: .4}).observe(el));

  /* ---------- o que chega: o item no meio da tela acende e o telefone preso mostra o quadro dele ---------- */
  const telaQ = $$("#chegaTela img"), itensQ = $$(".chega-itens li");
  const acende = (k) => { telaQ.forEach((im, i) => im.classList.toggle("on", i === k)); itensQ.forEach((li, i) => li.classList.toggle("on", i === k)); };
  const ioQ = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) acende(+e.target.dataset.q); }), {rootMargin: "-42% 0px -42% 0px"});
  itensQ.forEach((li) => ioQ.observe(li)); acende(0);

  /* ---------- prazo: régua que acende até o corte e contador em hora da Suíça ---------- */
  const CORTE = Date.UTC(2026, 11, 22, 11, 0, 0);   // 22/12/2026 12:00 em Zurique (CET = UTC+1)
  const hoje = new Date(); $("#hojeData").textContent = hoje.toLocaleDateString("pt-BR", {day: "2-digit", month: "2-digit", timeZone: "Europe/Zurich"});
  function contador() {
    const falta = CORTE - Date.now(), el = $("#contador");
    if (falta <= 0) { el.textContent = "O prazo de Natal acabou. Ainda dá para pedir, mas o vídeo pode chegar depois da ceia."; return; }
    const d = Math.floor(falta / 864e5), hh = Math.floor(falta % 864e5 / 36e5), m = Math.floor(falta % 36e5 / 6e4);
    const partes = d > 0 ? `${d} ${d === 1 ? "dia" : "dias"} e ${hh} ${hh === 1 ? "hora" : "horas"}` : `${hh} ${hh === 1 ? "hora" : "horas"} e ${m} min`;
    el.textContent = `Faltam ${partes} para o último pedido de Natal.`;
  }
  contador(); setInterval(contador, 30000);
  const regua = $("#regua");
  function rolaRegua() { const r = regua.getBoundingClientRect(); regua.style.setProperty("--enche", ease(kl((innerHeight * .85 - r.top) / (innerHeight * .55))).toFixed(3)); }

  /* ---------- barra fixa no celular: aparece depois do topo, some no pedido ---------- */
  const fixo = $("#fixo"), topo = $("#topo"), secPed = $("#pedido");
  // no celular o preço e o botão ficam à vista desde a primeira tela (o telefone do exemplo ocupa o meio); somem dentro do pedido
  function rolaFixo() { const p = secPed.getBoundingClientRect(), noPed = p.top < innerHeight && p.bottom > 0; fixo.classList.toggle("ve", !noPed); void topo; }

  let pedindo = false;
  function rola() { if (pedindo) return; pedindo = true; requestAnimationFrame(() => { pedindo = false; rolaCarta(); rolaRegua(); rolaFixo(); }); }
  addEventListener("scroll", rola, {passive: true}); addEventListener("resize", rola); rola();

  /* ================= PEDIDO ================= */
  const C = window.MOMENTLI || {aberto: false};
  const QUEM = [["mama", "Mãe"], ["papa", "Pai"], ["grosseltern", "Avós"], ["ehe", "Esposa ou marido"], ["kind", "Filho ou filha"], ["freund", "Amigo ou amiga"]];
  const IDIOMAS = {pt: "Português", en: "English", es: "Español", de: "Deutsch"};
  const zona = (Intl.DateTimeFormat().resolvedOptions().timeZone || "");
  const st = {quem: "mama", idioma: "pt", moeda: zona === "Europe/Zurich" ? "chf" : "eur", fotos: [], passo: 0, ocupado: false};
  const nome = $("#nome"), contato = $("#contato"), lemb = $("#lembrancas"), estado = $("#estado");
  const rotQuem = () => QUEM.find((q) => q[0] === st.quem)[1];
  function chips() {
    const box = $("#quem"); box.innerHTML = "";
    QUEM.forEach(([k, t]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.q = k; b.textContent = t; b.setAttribute("aria-pressed", k === st.quem ? "true" : "false"); box.appendChild(b); });
    $$("#idioma button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === st.idioma ? "true" : "false"));
    $$("#moeda button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === st.moeda ? "true" : "false"));
  }
  $("#form").addEventListener("click", (e) => {
    if (st.ocupado) return; const q = e.target.closest("[data-q]"), l = e.target.closest("[data-l]"), m = e.target.closest("[data-m]"), ir = e.target.closest("[data-ir]");
    if (q) st.quem = q.dataset.q; if (l) st.idioma = l.dataset.l; if (m) st.moeda = m.dataset.m;
    if (ir) passo(+ir.dataset.ir);
    if (q || l || m) tudo();
  });
  function msg(t, ok) { estado.textContent = t; estado.hidden = !t; estado.classList.toggle("ok", !!ok); }
  function passo(n) {
    if (st.ocupado) return; if (n >= 2 && !st.fotos.length) n = 1; st.passo = n;
    for (let i = 0; i < 3; i++) $("#e" + i).hidden = i !== n;
    $$(".etapas button").forEach((b, i) => { if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); b.classList.toggle("feito", i < n); });
    msg(""); tudo();
  }
  // fotos: quantas quiser (1 a 40), com ordem
  const MAX = 40, grade = $("#grade");
  function carrega(lista) {
    const novos = [...lista].filter((f) => f.type.startsWith("image/")).slice(0, MAX - st.fotos.length);
    Promise.all(novos.map((f) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = URL.createObjectURL(f); }))).then((ims) => { st.fotos.push(...ims.filter(Boolean)); fotos(); });
  }
  function fotos() {
    grade.innerHTML = ""; st.fotos.forEach((im, i) => { const d = document.createElement("div"); d.className = "foto"; d.dataset.i = i;
      d.innerHTML = `<img src="${im.src}" alt="Foto ${i + 1}"><span class="n">${i + 1}</span><div class="ac"><button type="button" data-f="esq" aria-label="Mover a foto ${i + 1} para trás">‹</button><button type="button" data-f="tira" aria-label="Tirar a foto ${i + 1}">×</button><button type="button" data-f="dir" aria-label="Mover a foto ${i + 1} para a frente">›</button></div>`; grade.appendChild(d); });
    const n = st.fotos.length; $("#contaFotos").textContent = n ? `${n} ${n === 1 ? "foto" : "fotos"}${n >= MAX ? " (o máximo)" : ""}` : "Nenhuma foto ainda.";
    $("#paraEnvio").disabled = !n; tudo();
  }
  grade.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || st.ocupado) return; const i = +b.closest(".foto").dataset.i, F = st.fotos;
    if (b.dataset.f === "tira") F.splice(i, 1); else if (b.dataset.f === "esq" && i > 0) [F[i - 1], F[i]] = [F[i], F[i - 1]]; else if (b.dataset.f === "dir" && i < F.length - 1) [F[i + 1], F[i]] = [F[i], F[i + 1]]; fotos(); });
  $("#arquivos").addEventListener("change", (e) => { carrega(e.target.files); e.target.value = ""; });
  const solta = $("#soltar");
  ["dragenter", "dragover"].forEach((ev) => solta.addEventListener(ev, (e) => { e.preventDefault(); solta.classList.add("sobre-arq"); }));
  ["dragleave", "drop"].forEach((ev) => solta.addEventListener(ev, (e) => { e.preventDefault(); solta.classList.remove("sobre-arq"); }));
  solta.addEventListener("drop", (e) => carrega(e.dataTransfer.files));
  // lembranças: contador
  lemb.addEventListener("input", () => { const n = lemb.value.length, c = $("#lembrancasConta"); c.textContent = `${n} / 1500`; c.parentElement.classList.toggle("limite", n > 1400); tudo(); });
  // envelope vivo
  let iniAnt = "";
  nome.addEventListener("input", () => { nome.removeAttribute("aria-invalid"); msg(""); tudo(); });
  contato.addEventListener("input", () => { contato.removeAttribute("aria-invalid"); msg(""); });
  function envelope() {
    const n = nome.value.trim(), mostra = n || rotQuem(); $("#envNome").textContent = mostra;
    const ini = ([...mostra][0] || "M").toUpperCase(), selo = $("#envSelo"); if (ini !== iniAnt) { selo.textContent = ini; selo.classList.remove("pulsa"); void selo.offsetWidth; selo.classList.add("pulsa"); iniAnt = ini; }
    const k = st.fotos.length; $("#envFotos").textContent = k ? `${k} ${k === 1 ? "foto" : "fotos"} dentro` : "as fotos entram aqui";
    nome.placeholder = rotQuem();
  }
  const preco = () => st.moeda === "chf" ? "CHF 20" : "20 €";
  function resumo() {
    const dl = $("#resumo"); dl.innerHTML = "";
    [["Para", `${nome.value.trim() || "…"} · ${rotQuem()}`], ["Ocasião", "Natal"], ["Idioma da carta", IDIOMAS[st.idioma]], ["Fotos", String(st.fotos.length)],
     ["Lembranças", lemb.value.trim() ? "escritas por você" : "a gente escreve com o nome dela"], ["Total", preco()]].forEach(([k, v]) => {
      const d = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; d.append(dt, dd); dl.appendChild(d); });
    $("#pagar").textContent = `Pagar ${preco()} e mandar as fotos`;
  }
  function tudo() { chips(); envelope(); resumo(); }

  const contatoOk = (k) => /^\S+@\S+\.\S+$/.test(k) || (/^[+\d][\d\s().\/-]+$/.test(k) && k.replace(/\D/g, "").length >= 7);
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault(); if (st.ocupado) return;
    if (!nome.value.trim()) { passo(0); nome.setAttribute("aria-invalid", "true"); msg("Falta o nome dela ou dele, como vai no envelope."); nome.focus(); return; }
    if (!st.fotos.length) { passo(1); msg("Falta pelo menos uma foto."); return; }
    if (!contatoOk(contato.value.trim())) { contato.setAttribute("aria-invalid", "true"); msg("Confira o WhatsApp (com o código do país, ex.: +41) ou o e-mail."); contato.focus(); return; }
    if (!C.aberto) { msg("Os pedidos abrem em breve. Nada foi enviado.", true); return; }
    envia();
  });

  // envio: pedido + fotos no Supabase, depois o pagamento no Stripe (igual ao site principal)
  const api = (p, o) => fetch(C.supabase + p, {...o, headers: {apikey: C.chave, ...o.headers}});
  const jpeg = (im) => new Promise((ok, erro) => { const k = Math.min(1, 2560 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    c.toBlob((b) => b ? ok(b) : erro(new Error("jpeg")), "image/jpeg", .9); });
  const novoId = () => crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
  let tent = {sig: "", id: "", criado: false, foi: new Set()};
  const barra = (p) => { $("#progresso").hidden = p == null; if (p != null) $("#progressoBarra").style.setProperty("--p", p); };
  const trava = (s) => { st.ocupado = s; ["#pagar", "#voltar2"].forEach((q) => $(q).disabled = s); contato.disabled = s; lemb.disabled = s; };
  async function envia() {
    const F = st.fotos.slice(), n = F.length, txt = lemb.value.trim().slice(0, 1500);
    const dados = {nome: nome.value.trim().slice(0, 80), para_quem: st.quem, ocasiao: "weihnachten", idioma_filme: st.idioma, idioma_site: "pt", contato: contato.value.trim(), fotos: n, moeda: st.moeda};
    const sig = JSON.stringify(dados) + txt + F.map((f) => f.src).join("|");
    if (sig !== tent.sig) tent = {sig, id: novoId(), criado: false, foi: new Set()};
    trava(true); barra(.02); msg("Criando o pedido…", true);
    try {
      if (!tent.criado) {
        const cria = (corpo) => api("/rest/v1/pedidos", {method: "POST", headers: {"Content-Type": "application/json", Prefer: "return=minimal"}, body: JSON.stringify(corpo)});
        let r = await cria(txt ? {id: tent.id, ...dados, lembrancas: txt} : {id: tent.id, ...dados});
        // se a coluna das lembranças ainda não existir no banco, o pedido não pode se perder: vai sem ela
        if (!r.ok && r.status !== 409 && txt) { console.warn("Momentli: pedido sem a coluna lembrancas (" + r.status + ")"); r = await cria({id: tent.id, ...dados});
          // as lembranças não se perdem: vão como arquivo de texto junto das fotos do pedido
          if (r.ok) await api(`/storage/v1/object/pedidos/${tent.id}/lembrancas.txt`, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: txt}).catch(() => {}); }
        if (!r.ok && r.status !== 409) throw new Error("pedido " + r.status); tent.criado = true;
      }
      let i = 0; const conta = () => { barra(.06 + .94 * tent.foi.size / n); msg(`Enviando a foto ${Math.min(n, tent.foi.size + 1)} de ${n}…`, true); }; conta();
      const um = async () => { while (i < n) { const k = i++; if (tent.foi.has(k)) continue;
        const r = await api(`/storage/v1/object/pedidos/${tent.id}/foto-${String(k + 1).padStart(2, "0")}.jpg`, {method: "POST", headers: {"Content-Type": "image/jpeg"}, body: await jpeg(F[k])});
        if (!r.ok) { const j = await r.json().catch(() => ({})); if (String(j.statusCode) !== "409" && j.error !== "Duplicate") throw new Error("foto " + (k + 1) + " " + r.status); }
        tent.foi.add(k); conta(); } };
      await Promise.all([um(), um(), um()]);
      merke("momentli-pedido", JSON.stringify({id: tent.id, nome: dados.nome, wer: st.quem, anlass: "weihnachten", filmSprache: st.idioma})); merke("momentli-sprache", "pt");
      barra(1); msg("Tudo enviado. Abrindo o pagamento seguro…", true);
      if (window.momentliCheckout) window.momentliCheckout(st.moeda);
      location.href = `${C.pagar[st.moeda]}?client_reference_id=${tent.id}&locale=pt`;
    } catch (e) {
      console.warn("Momentli envio:", e.message); trava(false); barra(null); msg("Não deu para enviar. As fotos continuam aqui: tente de novo.");
    }
  }
  addEventListener("pageshow", (e) => { if (e.persisted && st.ocupado) { trava(false); barra(null); msg(""); } });
  if (!C.aberto) $("#pagar").title = "Pré-lançamento: nada é enviado";
  fotos(); passo(0);

  // volta do pagamento (Stripe manda para ?pago=ID_DA_SESSAO): agradece no lugar do formulário
  if (new URLSearchParams(location.search).has("pago")) {
    let ped = {}; try { ped = JSON.parse(localStorage.getItem("momentli-pedido") || "{}"); } catch (e) {}
    const nomeP = (ped.nome || "").replace(/[<>&"]/g, "");
    const b = $("#pedido .bancada");
    if (b) b.innerHTML = `<div class="form obrigado" role="status" style="text-align:center;padding:40px 28px">
      <p class="sobre">Pagamento recebido</p>
      <h3 style="font-family:'Instrument Serif',serif;font-weight:400;font-size:clamp(30px,6vw,44px);line-height:1.1;margin:10px 0 16px">Obrigado! O envelope ${nomeP ? "para " + nomeP + " " : ""}está lacrado.</h3>
      <p style="max-width:34em;margin:0 auto 10px">A gente já recebeu as fotos e a carta. O vídeo fica pronto em até 48 horas e chega no WhatsApp ou no e-mail que você deixou.</p>
      <p style="max-width:34em;margin:0 auto;opacity:.75">Alguma dúvida? Fale com a gente no <a href="https://wa.me/41762443776" style="color:inherit">WhatsApp +41 76 244 37 76</a>.</p></div>`;
    const tit = $("#pedido-t"); if (tit) tit.textContent = "Pedido feito.";
    const fx = $("#fixo"); if (fx) fx.style.setProperty("display", "none", "important");
    try { localStorage.removeItem("momentli-pedido"); } catch (e) {}
    history.replaceState(null, "", location.pathname + "#pedido");
    setTimeout(() => $("#pedido")?.scrollIntoView({behavior: "instant", block: "start"}), 60);
  }
})();
