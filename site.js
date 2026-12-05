/* Kinora · site v3 · a luz do estúdio: entrada do nome, vitrine, ofícios, processo e formulário */
(function () {
  'use strict';
  window.KinoraSite = true;
  var html = document.documentElement;
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var toque = matchMedia('(hover: none)').matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  if (!G || !ST) { html.classList.add('rm'); reduz = true; }

  /* ---------- Granulação de filme e escovado da prata (gerados aqui, sem arquivo) ---------- */
  (function () {
    try {
      var c = document.createElement('canvas'); c.width = c.height = 180;
      var x = c.getContext('2d'), im = x.createImageData(180, 180);
      for (var i = 0; i < im.data.length; i += 4) { var v = Math.random() * 255 | 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
      x.putImageData(im, 0, 0);
      html.style.setProperty('--grao', 'url(' + c.toDataURL('image/png') + ')');
      var e = document.createElement('canvas'); e.width = 256; e.height = 96;
      var ex = e.getContext('2d');
      for (var y = 0; y < 96; y++) {
        var a = Math.random() * 0.09, claro = Math.random() < 0.5;
        ex.fillStyle = claro ? 'rgba(255,255,255,' + a.toFixed(3) + ')' : 'rgba(0,0,0,' + (a * 1.3).toFixed(3) + ')';
        ex.fillRect(0, y, 256, 1);
      }
      for (var k = 0; k < 220; k++) {
        ex.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.09).toFixed(3) + ')';
        ex.fillRect(Math.random() * 256, Math.random() * 96 | 0, 18 + Math.random() * 130, 1);
      }
      html.style.setProperty('--escovado', 'url(' + e.toDataURL('image/png') + ')');
    } catch (err) { /* sem textura */ }
  })();

  /* ---------- O brilho que passa pelas letras de metal (faixa recortada pela máscara do render) ---------- */
  var faixaTopo = $('.nome-brilho .faixa-luz'), faixaFim = $('.rodape-brilho .faixa-luz');
  // p de 0 a 1 atravessa a palavra inteira; a faixa tem 34% da largura da tela
  function brilho(el, p) { if (el) el.style.transform = 'translate3d(' + (-110 + p * 400).toFixed(2) + '%,0,0)'; }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (ST) ST.refresh(); });

  /* ---------- Rolagem macia + relógio único ---------- */
  var lenis = null;
  if (!reduz && window.Lenis) lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
  var tarefas = [];
  if (G && ST) {
    G.registerPlugin(ST);
    if (lenis) lenis.on('scroll', ST.update);
    G.ticker.add(function (t) { if (lenis) lenis.raf(t * 1000); for (var i = 0; i < tarefas.length; i++) tarefas[i](t); });
    G.ticker.lagSmoothing(0);
  }
  function irA(alvo, desloc) {
    if (!alvo) return;
    if (lenis) lenis.scrollTo(alvo, { offset: desloc || 0, duration: 1.4 });
    else alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var alvo = document.getElementById(id.slice(1));
    if (!alvo) return;
    ev.preventDefault();
    fechaMenu();
    irA(alvo, id === '#topo' ? 0 : -20);
    if (history.replaceState) history.replaceState(null, '', id);
  });

  /* ---------- Menu ---------- */
  var menu = $('#menu'), abre = $('.menu-abre'), painel = $('#menu-painel');
  function fechaMenu() {
    if (painel.hidden) return;
    painel.hidden = true; abre.setAttribute('aria-expanded', 'false'); abre.textContent = 'Menu';
    if (lenis) lenis.start();
  }
  abre.addEventListener('click', function () {
    if (!painel.hidden) { fechaMenu(); abre.focus(); return; }
    painel.hidden = false; abre.setAttribute('aria-expanded', 'true'); abre.textContent = 'Fechar';
    if (lenis) lenis.stop();
    var p = $('a', painel); if (p) p.focus();
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !painel.hidden) { fechaMenu(); abre.focus(); } });
  function marcaMenu() { menu.classList.toggle('rolou', window.scrollY > 40); }
  window.addEventListener('scroll', marcaMenu, { passive: true }); marcaMenu();

  /* =========================================================
     1 · TOPO: o estúdio acende e revela o nome
     ========================================================= */
  var estadoTopo = $('#topo-estado'), introPronta = false;
  function topoPronto() { introPronta = true; if (estadoTopo) estadoTopo.textContent = 'pronto'; }
  function entrada() {
    if (reduz) { brilho(faixaTopo, 0.42); topoPronto(); return; }
    var cenaNome = $('.cena-nome'), hz = $('.horizonte');
    // o nome nasce da linha do chão: a máscara abre para cima e para baixo (nome e reflexo) e do centro para os lados
    var abre = { v: 0, h: 0 };
    function mascara() {
      var r = cenaNome.getBoundingClientRect(), y = hz.getBoundingClientRect().top - r.top;
      var cima = y * (1 - abre.v), baixo = (r.height - y) * (1 - abre.v), lado = 50 * (1 - abre.h);
      cenaNome.style.clipPath = 'inset(' + cima.toFixed(1) + 'px ' + lado.toFixed(2) + '% ' + baixo.toFixed(1) + 'px ' + lado.toFixed(2) + '%)';
    }
    mascara();
    var b = { p: 0 };
    var tl = G.timeline({ onComplete: function () { html.classList.add('intro-ok'); cenaNome.style.clipPath = ''; topoPronto(); } });
    tl.fromTo(hz, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.7, ease: 'expo.out' }, 0)
      .fromTo('.cena-fundo, .cena-halo', { opacity: 0 }, { opacity: function (i) { return i ? 0.5 : 1; }, duration: 0.6, ease: 'sine.inOut' }, 0)
      .fromTo('.estudio', { scale: 1.05 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
      .to(abre, { h: 1, duration: 1.3, ease: 'power3.inOut', onUpdate: mascara }, 0.25)
      .to(abre, { v: 1, duration: 1.2, ease: 'expo.out', onUpdate: mascara }, 0.3)
      .to(hz, { opacity: 0, duration: 0.8, ease: 'sine.inOut' }, 1.2)
      .fromTo('.menu > *', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05 }, 0.8)
      .fromTo('.topo-base .olho, .topo-base .lead', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 0.9)
      .fromTo('.acoes .btn', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, 1.0)
      .to(b, { p: 1, duration: 1.3, ease: 'power2.inOut', onUpdate: function () { brilho(faixaTopo, b.p); } }, 1.2)
      .fromTo('.risco', { opacity: 0, scaleX: 0.15 }, { opacity: 0.85, scaleX: 1, duration: 0.3, ease: 'power2.out', immediateRender: false }, 1.95)
      .to('.risco', { opacity: 0, scaleX: 1.25, duration: 0.6, ease: 'sine.out' }, 2.25);
    G.set('.topo-base', { opacity: 1 });

    // rolagem: o estúdio fica para trás devagar e o texto sai antes; a vitrine sobe por cima
    G.to('.estudio', { y: function () { return innerHeight * 0.22; }, opacity: 0.35, ease: 'none',
      scrollTrigger: { trigger: '#topo', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
    G.to('.topo-base', { y: -40, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '#topo', start: 'top top', end: '55% top', scrub: true } });
  }

  // depois da entrada: o brilho segue o cursor; no toque, uma passada de luz a cada 9 s
  var cursorX = 0.5, sAgora = 1, topoNaTela = true, fimNaTela = false, sFim = 0;
  window.addEventListener('pointermove', function (ev) { if (ev.pointerType !== 'touch') cursorX = ev.clientX / innerWidth; }, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { topoNaTela = e[0].isIntersecting; }).observe($('#topo'));
    if ($('.rodape-nome')) new IntersectionObserver(function (e) {
      fimNaTela = e[0].isIntersecting;
      if (fimNaTela && (toque || reduz)) passadaFim();
    }, { threshold: 0.4 }).observe($('.rodape-nome'));
  }

  /* ---------- Poeira no feixe: o primeiro plano na frente do nome (poucas partículas, mais densas no feixe) ---------- */
  (function () {
    var cv = $('.poeira'); if (!cv || reduz || !G) return;
    var cx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = 0, H = 0, ps = [];
    var n = innerWidth < 700 ? 26 : 46;
    function medida() { W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    function nova(p, inicio) {
      var feixe = Math.random() < 0.7;
      p.x = feixe ? W * (0.5 + (Math.random() - 0.5) * 0.34) : Math.random() * W;
      p.y = inicio ? Math.random() * H : H + 10;
      p.r = Math.random() < 0.12 ? 3 + Math.random() * 4 : 0.5 + Math.random() * 1.4;   // umas poucas grandes, fora de foco
      p.a = p.r > 3 ? 0.06 + Math.random() * 0.06 : 0.18 + Math.random() * 0.3;
      p.vy = -(4 + Math.random() * 10); p.vx = (Math.random() - 0.5) * 3; p.f = Math.random() * 6.28;
      return p;
    }
    medida(); for (var i = 0; i < n; i++) ps.push(nova({}, true));
    window.addEventListener('resize', medida);
    var ult = 0;
    tarefas.push(function (t) {
      if (!topoNaTela || document.hidden) { ult = t; return; }
      var dt = Math.min(0.05, t - (ult || t)); ult = t;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.y += p.vy * dt; p.x += (p.vx + Math.sin(t * 0.6 + p.f) * 2) * dt;
        if (p.y < -10) nova(p, false);
        // mais clara dentro do feixe (centro da tela)
        var dentro = 1 - Math.min(1, Math.abs(p.x / W - 0.5) / 0.3);
        var al = p.a * (0.35 + 0.65 * dentro);
        var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, 'rgba(232,238,250,' + al.toFixed(3) + ')'); g.addColorStop(1, 'rgba(232,238,250,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.2832); cx.fill();
      }
    });
  })();
  function passadaFim() {
    if (reduz || !G) return;
    var o = { p: 0 }; G.to(o, { p: 1, duration: 1.6, ease: 'power2.inOut', onUpdate: function () { brilho(faixaFim, o.p); } });
  }
  if (!reduz && G) {
    // no computador a luz acompanha a mão: a faixa de brilho corre pelas letras atrás do cursor
    tarefas.push(function () {
      if (!introPronta || toque) return;
      var alvo = 0.12 + cursorX * 0.76;
      if (topoNaTela) { sAgora += (alvo - sAgora) * 0.07; brilho(faixaTopo, sAgora); }
      if (fimNaTela) { sFim += (alvo - sFim) * 0.07; brilho(faixaFim, sFim); }
    });
    if (toque) {
      setInterval(function () {
        if (!introPronta || !topoNaTela || document.hidden) return;
        var o = { p: 0 }; G.to(o, { p: 1, duration: 1.8, ease: 'power2.inOut', onUpdate: function () { brilho(faixaTopo, o.p); } });
      }, 9000);
      // no toque, arrastar o dedo pelo topo também passa a luz pelas letras
      $('#topo').addEventListener('touchmove', function (ev) {
        if (!introPronta || !ev.touches[0]) return;
        brilho(faixaTopo, 0.12 + ev.touches[0].clientX / innerWidth * 0.76);
      }, { passive: true });
    }
  }

  /* =========================================================
     2 · VITRINE: carrossel em profundidade, vídeo só do site ativo
     ========================================================= */
  var vit = (function () {
    var palco = $('#vit-palco'); if (!palco) return null;
    var itens = $$('.vit-item', palco), N = itens.length, atual = 0;
    var largo = matchMedia('(min-width: 821px)');
    var economia = !!(navigator.connection && navigator.connection.saveData);
    var durs = [11, 12, 11, 12, 10, 10.5, 11, 10, 10, 10, 12, 13];
    var cores = ['rgba(150,120,255,.5)', 'rgba(205,60,50,.5)', 'rgba(60,150,190,.5)', 'rgba(205,160,80,.5)', 'rgba(220,180,70,.5)', 'rgba(205,170,110,.45)',
      'rgba(170,105,60,.5)', 'rgba(70,140,175,.5)', 'rgba(150,45,40,.55)', 'rgba(215,140,70,.5)', 'rgba(190,198,208,.45)', 'rgba(60,100,120,.5)'];
    var nEl = $('#vit-n'), nicho = $('#vit-nicho'), desc = $('#vit-desc'), txt = $('.vit-txt'), piso = $('.vit-piso'), reflexo = $('.vit-reflexo');
    var bPausa = $('#vit-pausa'), estado = $('#vit-estado'), regua = $('.vit-regua');
    // o nome na barra de cada tela é enfeite (a barra é aria-hidden): vira texto de CSS
    $$('.vit-barra span', palco).forEach(function (s) { s.setAttribute('data-nome', s.textContent); s.textContent = ''; });
    var pausado = reduz, visivel = false, modo = 'poster', tInicio = 0, tGasto = 0, timer = null, pan = null, arrasto = 0, segs = [];

    // régua de 12 segmentos (botões no computador) + linha de progresso no celular
    var linha = document.createElement('div'); linha.className = 'vit-linha'; linha.setAttribute('aria-hidden', 'true');
    regua.parentNode.insertBefore(linha, regua.nextSibling);
    var marcasLinha = [];
    itens.forEach(function (it, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.ir = i;
      b.setAttribute('aria-label', 'Ver modelo ' + (i + 1) + ': ' + it.dataset.nicho);
      b.innerHTML = '<span>' + String(i + 1).padStart(2, '0') + '</span><i></i>';
      b.addEventListener('click', function () { ir(i); });
      regua.appendChild(b); segs.push(b);
      var m = document.createElement('i'); linha.appendChild(m); marcasLinha.push(m);
    });

    function dist(i) { var d = i - atual; if (d > N / 2) d -= N; if (d < -N / 2) d += N; return d; }
    function layout() {
      var cw = itens[0].offsetWidth, mob = !largo.matches;
      var sc1 = mob ? 0.88 : 0.8, gap = mob ? 12 : Math.max(28, cw * 0.035);
      itens.forEach(function (it, i) {
        var d = dist(i), ad = Math.abs(d), s = d < 0 ? -1 : 1;
        var x = 0, z = 0, rot = 0, sc = 1, op = 1, dim = 0;
        if (ad === 1) { x = s * (cw / 2 + gap + cw * sc1 / 2); z = -140; rot = -s * 12; sc = sc1; dim = 0.7; }
        else if (ad >= 2) { x = s * (cw / 2 + gap * 2 + cw * sc1 * 1.5); z = -260; rot = -s * 16; sc = sc1; op = 0; dim = 0.85; }
        if (ad <= 1) x += arrasto * (ad === 0 ? 1 : 0.85);
        it.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z + 'px) rotateY(' + rot + 'deg) scale(' + sc + ')';
        $('.vit-tela', it).style.opacity = op; it.style.zIndex = String(10 - ad);
        it.classList.toggle('longe', ad >= 2);
        $('.vit-tela', it).style.setProperty('--dim', dim);
        it.classList.toggle('ativo', d === 0);
        it.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      });
    }
    function marcaEstado(m) { modo = m; if (estado) estado.textContent = m; }
    function srcDe(it) { return it.dataset.v + (largo.matches ? '-1600.mp4' : '-1280.mp4'); }
    function durDe(i, v) { return (v && isFinite(v.duration) && v.duration > 1) ? v.duration : durs[i]; }
    function progresso(p) {
      segs.forEach(function (b, i) {
        var v = i < atual ? 1 : (i === atual ? p : 0);
        $('i', b).style.setProperty('--p', v); marcasLinha[i].style.setProperty('--p', v);
      });
    }
    function paraTudo() {
      clearTimeout(timer); timer = null;
      var it = itens[atual], v = $('video', it);
      if (v && !v.paused) v.pause();
      if (pan) pan.pause();
      if (modo === 'timer' && tInicio) { tGasto += (performance.now() - tInicio) / 1000; tInicio = 0; }
    }
    function iniciaPan(it, alvo, dur, comeco) {
      if (pan) { pan.cancel(); pan = null; }
      if (largo.matches || reduz || !alvo.animate) return;
      var midia = $('.vit-midia', it), dx;
      if (alvo.tagName === 'VIDEO') {
        dx = Math.max(0, alvo.offsetWidth - midia.offsetWidth);
        pan = alvo.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (-dx) + 'px)' }], { duration: dur * 1000, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'both' });
      } else {
        pan = alvo.animate([{ objectPosition: '0% 50%' }, { objectPosition: '100% 50%' }], { duration: dur * 1000, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'both' });
      }
      if (comeco) pan.currentTime = comeco * 1000;
    }
    // sem vídeo (economia de dados, autoplay bloqueado): o pôster faz o papel, com relógio
    function modoRelogio(it, i) {
      marcaEstado('timer');
      var dur = durs[i];
      tInicio = performance.now();
      iniciaPan(it, $('.vit-poster', it), dur, tGasto);
      clearTimeout(timer);
      timer = setTimeout(function () { if (!pausado && visivel) ir(atual + 1); }, Math.max(400, (dur - tGasto) * 1000));
    }
    function toca(desdeInicio) {
      var it = itens[atual], i = atual, v = $('video', it);
      if (pausado || !visivel || document.hidden) return;
      if (desdeInicio) tGasto = 0;
      if (economia) { modoRelogio(it, i); return; }
      if (!v.getAttribute('src')) { v.preload = 'auto'; v.src = srcDe(it); }
      if (desdeInicio && v.readyState > 0) { try { v.currentTime = 0; } catch (e) { /* ainda sem dados */ } }
      var p = v.play();
      var vigia = setTimeout(function () {
        if (i === atual && (v.paused || v.readyState < 3) && modo !== 'video' && !pausado) modoRelogio(it, i);
      }, 4500);
      if (p && p.then) p.then(function () { clearTimeout(vigia); }).catch(function () { clearTimeout(vigia); if (i === atual && !pausado) modoRelogio(it, i); });
    }
    itens.forEach(function (it, i) {
      var v = $('video', it);
      v.addEventListener('playing', function () {
        if (i !== atual) { v.pause(); return; }
        clearTimeout(timer); timer = null;
        v.classList.add('tocando'); marcaEstado('video');
        var resto = durDe(i, v) - v.currentTime;
        if (!pan || pan.playState === 'finished' || pan.effect.target !== v) iniciaPan(it, v, durDe(i, v), v.currentTime);
        else pan.play();
        if (resto < 0) return;
      });
      v.addEventListener('ended', function () { if (i === atual && !pausado) ir(atual + 1); });
      it.addEventListener('click', function () { if (ignoraClique) return; if (i !== atual) ir(i); });
    });
    function solta(it) {
      var v = $('video', it);
      v.pause(); v.classList.remove('tocando');
      if (!largo.matches && v.getAttribute('src')) { v.removeAttribute('src'); v.load(); }
    }
    function ir(n) {
      n = (n % N + N) % N;
      if (n === atual) return;
      paraTudo();
      if (pan) { pan.cancel(); pan = null; }
      solta(itens[atual]);
      atual = n; tGasto = 0; marcaEstado('poster');
      layout(); legenda(); progresso(0);
      var it = itens[atual];
      it.classList.remove('acende'); void it.offsetWidth; it.classList.add('acende');
      toca(true);
    }
    function legenda() {
      var it = itens[atual];
      nEl.textContent = String(atual + 1).padStart(2, '0');
      nicho.textContent = it.dataset.nicho; desc.textContent = it.dataset.desc;
      txt.classList.remove('troca'); void txt.offsetWidth; txt.classList.add('troca');
      segs.forEach(function (b, i) { b.setAttribute('aria-current', i === atual ? 'true' : 'false'); });
      if (piso) piso.style.setProperty('--cor-luz', cores[atual]);
      if (reflexo) {
        var src = $('.vit-poster', it).getAttribute('src');
        reflexo.classList.add('troca');
        setTimeout(function () { reflexo.style.backgroundImage = 'url("' + src + '")'; reflexo.classList.remove('troca'); }, 260);
      }
    }
    // relógio da régua + pré-carga do próximo no computador
    var preCarregado = -1;
    tarefas.push(function () {
      if (!visivel) return;
      var it = itens[atual], v = $('video', it), p = 0, d = durDe(atual, v);
      if (modo === 'video') p = v.currentTime / d;
      else if (modo === 'timer') p = (tGasto + (tInicio ? (performance.now() - tInicio) / 1000 : 0)) / durs[atual];
      p = Math.max(0, Math.min(1, p));
      $('i', segs[atual]).style.setProperty('--p', p.toFixed(4));
      marcasLinha[atual].style.setProperty('--p', p.toFixed(4));
      if (largo.matches && !economia && p > 0.55 && preCarregado !== atual) {
        preCarregado = atual;
        var prox = $('video', itens[(atual + 1) % N]);
        if (!prox.getAttribute('src')) { prox.preload = 'auto'; prox.src = srcDe(itens[(atual + 1) % N]); }
      }
    });
    if (!G) setInterval(function () { tarefas.forEach(function (f) { f(); }); }, 100);

    // controles
    $('#vit-prox').addEventListener('click', function () { ir(atual + 1); });
    $('#vit-ant').addEventListener('click', function () { ir(atual - 1); });
    function rotPausa() { bPausa.textContent = pausado ? 'Tocar' : 'Pausar'; bPausa.setAttribute('aria-pressed', pausado ? 'true' : 'false'); }
    bPausa.addEventListener('click', function () {
      pausado = !pausado; rotPausa();
      if (pausado) paraTudo(); else toca(false);
    });
    rotPausa();
    palco.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); ir(atual + 1); }
      else if (ev.key === 'ArrowLeft') { ev.preventDefault(); ir(atual - 1); }
    });
    // arrastar de lado (dedo ou mouse)
    var x0 = 0, y0 = 0, arrastando = false, ativoPtr = null, ignoraClique = false;
    palco.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 || ev.target.closest('button')) return;
      ativoPtr = ev.pointerId; x0 = ev.clientX; y0 = ev.clientY; arrastando = false; ignoraClique = false;
    });
    palco.addEventListener('pointermove', function (ev) {
      if (ev.pointerId !== ativoPtr) return;
      var dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!arrastando && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        arrastando = true; ignoraClique = true; palco.classList.add('arrastando');
        try { palco.setPointerCapture(ev.pointerId); } catch (e) { /* sem captura */ }
      }
      if (arrastando) { arrasto = dx * 0.75; layout(); }
    });
    function fimArrasto(ev) {
      if (ev.pointerId !== ativoPtr) return;
      ativoPtr = null;
      if (!arrastando) return;
      var dx = ev.clientX - x0;
      palco.classList.remove('arrastando'); arrasto = 0; arrastando = false;
      if (dx < -50) ir(atual + 1); else if (dx > 50) ir(atual - 1); else layout();
      setTimeout(function () { ignoraClique = false; }, 60);
    }
    palco.addEventListener('pointerup', fimArrasto);
    palco.addEventListener('pointercancel', fimArrasto);

    // toca só quando a vitrine está na tela e a aba está à vista
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        var agora = e[0].intersectionRatio >= 0.3;
        if (agora === visivel) return;
        visivel = agora;
        if (visivel) toca(modo === 'poster'); else paraTudo();
      }, { threshold: [0, 0.3, 0.6] }).observe(palco);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) paraTudo(); else if (visivel) toca(false); });
    var largura = innerWidth;
    window.addEventListener('resize', function () {
      if (Math.abs(innerWidth - largura) < 2) return;
      largura = innerWidth; layout();
    });
    largo.addEventListener && largo.addEventListener('change', function () {
      paraTudo(); itens.forEach(function (it) { var v = $('video', it); v.pause(); v.removeAttribute('src'); v.load(); v.classList.remove('tocando'); });
      marcaEstado('poster'); if (visivel) toca(true);
    });
    layout(); legenda(); progresso(0);
    itens[0].classList.add('acende');
    return { layout: layout };
  })();

  /* =========================================================
     3 · OFÍCIOS: cartões empilhados, vídeos que tocam ao aparecer
     ========================================================= */
  var cartoes = $$('.of');
  function pilha() {
    if (reduz || !G || !ST) return;
    cartoes.forEach(function (c, i) {
      var prox = cartoes[i + 1]; if (!prox) return;
      G.fromTo(c, { scale: 1, '--esc': 0 }, { scale: 0.94, '--esc': 0.55, ease: 'none',
        scrollTrigger: { trigger: prox, start: 'top bottom', end: 'top 25%', scrub: true } });
    });
  }
  $$('.of-tela video').forEach(function (v) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pausa mono';
    var parado = reduz;
    function rot() { b.textContent = parado ? 'Tocar' : 'Pausar'; b.setAttribute('aria-label', (parado ? 'Tocar ' : 'Pausar ') + (v.getAttribute('aria-label') || 'vídeo')); }
    rot();
    v.parentNode.appendChild(b);
    if (v.dataset.inicio) v.addEventListener('loadedmetadata', function () { v.currentTime = +v.dataset.inicio; }, { once: true });
    b.addEventListener('click', function () {
      parado = !parado; rot();
      if (parado) v.pause(); else { var p = v.play(); if (p) p.catch(function () {}); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (ents) {
        ents.forEach(function (e) {
          if (e.isIntersecting && !parado) { var p = v.play(); if (p) p.catch(function () {}); }
          else v.pause();
        });
      }, { threshold: 0.35 }).observe(v);
    }
  });
  // sites-modelo da Kinora rolando dentro da janela
  (function () {
    var tela = $('.of-rola'); if (!tela) return;
    var imgs = $$('img', tela), nomeEl = $('#janela-nome');
    var nomes = ['röstwerk', 'maison arc', 'brasa lenta', 'glanzwerk'], i = 0, timer = null;
    function rola() {
      var img = imgs[i], w = tela.clientWidth, h = tela.clientHeight;
      var ih = w * (+img.getAttribute('height')) / (+img.getAttribute('width'));
      img.style.transition = 'none'; img.style.transform = 'translateY(0)';
      void img.offsetWidth;
      img.style.transition = 'transform 7.2s cubic-bezier(.45,0,.55,1), opacity .9s cubic-bezier(.45,0,.55,1)';
      img.style.transform = 'translateY(' + (-Math.max(0, ih - h) * 0.55).toFixed(0) + 'px)';
    }
    function proxima() {
      imgs[i].classList.remove('ativa'); i = (i + 1) % imgs.length;
      imgs[i].classList.add('ativa'); nomeEl.textContent = nomes[i]; rola();
    }
    if (reduz || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting && !timer) { rola(); timer = setInterval(proxima, 7600); }
        else if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
      });
    }, { threshold: 0.3 }).observe(tela);
  })();

  /* =========================================================
     4 · PROCESSO: a luz corre pela linha e acende cada número
     ========================================================= */
  function linhaLuz() {
    var caixa = $('.linha-luz'); if (!caixa) return;
    var passos = $$('.passo', caixa);
    if (reduz || !ST) { caixa.style.setProperty('--pl', 1); passos.forEach(function (p) { p.classList.add('aceso'); }); return; }
    var marcos = [];
    function mede() {
      var r = caixa.getBoundingClientRect(), vert = caixa.hasAttribute('data-vertical') || !matchMedia('(min-width: 821px)').matches;
      marcos = passos.map(function (p) {
        var n = $('.passo-num', p).getBoundingClientRect();
        return vert ? (n.top - r.top) / r.height : (n.left - r.left) / r.width;
      });
    }
    mede(); window.addEventListener('resize', mede);
    ST.create({ trigger: caixa, start: 'top 72%', end: 'bottom 55%', scrub: true,
      onRefresh: mede,
      onUpdate: function (s) {
        var p = s.progress;
        caixa.style.setProperty('--pl', p.toFixed(4));
        caixa.style.setProperty('--po', p > 0.005 && p < 0.995 ? 1 : 0);
        passos.forEach(function (el, i) { el.classList.toggle('aceso', p >= marcos[i] - 0.01); });
      } });
  }

  /* ---------- Entradas das seções ---------- */
  function entradas() {
    if (!G || !ST || reduz) return;
    $$('.sec-cab').forEach(function (c) {
      G.from(c.children, { y: 34, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: c, start: 'top 84%', once: true } });
    });
    // os cartões não escondem nada na entrada (cartão vazio na rolagem parece defeito): só o trabalho cresce um pouco
    cartoes.forEach(function (c) {
      G.from($('.of-tela', c), { scale: 0.94, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 80%', once: true } });
    });
    $$('.passo').forEach(function (p) {
      G.from([$('h4', p), $('p', p)], { y: 26, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: p, start: 'top 84%', once: true } });
    });
    // o formulário e os controles não entram com opacidade: ficam legíveis desde o primeiro quadro
    G.from('.cont-lado > *', { y: 22, duration: 0.9, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.contato', start: 'top 75%', once: true } });
  }

  /* ---------- Formulário: abre WhatsApp ou e-mail com a mensagem pronta ---------- */
  (function () {
    var form = $('#form'); if (!form) return;
    var nome = $('#f-nome'), msg = $('#f-msg'), env = $('#form-enviar'), ok = $('#form-ok'), okTxt = $('#form-ok-txt'), link = $('#form-link');
    var eNome = $('#erro-nome'), eMsg = $('#erro-msg'), conta = $('#f-conta'), resumo = $('#f-resumo');
    var chips = $$('.chip', form);
    function canal() { return $('input[name="canal"]:checked', form).value; }
    function rotulo() { env.textContent = canal() === 'wa' ? 'Enviar pelo WhatsApp' : 'Enviar por e-mail'; }
    $$('input[name="canal"]', form).forEach(function (r) { r.addEventListener('change', function () { rotulo(); ok.hidden = true; }); });
    function marcados() { return chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset.servico; }); }
    function atualizaResumo() { var m = marcados(); resumo.textContent = m.length ? 'Marcado: ' + m.join(', ') : 'Nenhum serviço marcado'; }
    chips.forEach(function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); atualizaResumo(); }); });
    $$('.of-cta').forEach(function (a) {
      a.addEventListener('click', function () {
        chips.forEach(function (c) { if (c.dataset.servico === a.dataset.servico) c.setAttribute('aria-pressed', 'true'); });
        atualizaResumo();
        setTimeout(function () { nome.focus({ preventScroll: true }); }, 1500);
      });
    });
    function marca(campo, erro, ruim) { campo.setAttribute('aria-invalid', ruim ? 'true' : 'false'); erro.hidden = !ruim; }
    msg.addEventListener('input', function () { conta.textContent = msg.value.length + ' / 800'; if (msg.value.trim().length >= 15) marca(msg, eMsg, false); });
    nome.addEventListener('input', function () { if (nome.value.trim().length >= 2) marca(nome, eNome, false); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var n = nome.value.trim(), m = msg.value.trim();
      var nRuim = n.length < 2, mRuim = m.length < 15;
      marca(nome, eNome, nRuim); marca(msg, eMsg, mRuim);
      if (nRuim || mRuim) { (nRuim ? nome : msg).focus(); ok.hidden = true; return; }
      var s = marcados();
      var texto = 'Olá, Kinora! Sou ' + n + '.' + (s.length ? '\nTenho interesse em: ' + s.join(', ') + '.' : '') + '\n\n' + m;
      var url = canal() === 'wa'
        ? 'https://wa.me/41762443776?text=' + encodeURIComponent(texto)
        : 'mailto:hello@kinorastudio.ch?subject=' + encodeURIComponent('Projeto com a Kinora · ' + n) + '&body=' + encodeURIComponent(texto);
      env.disabled = true; env.textContent = 'Abrindo…';
      link.href = url;
      okTxt.textContent = canal() === 'wa' ? 'Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar.' : 'Abrimos o seu e-mail com a mensagem pronta. É só enviar.';
      ok.hidden = false;
      if (canal() === 'wa') window.open(url, '_blank', 'noopener'); else window.location.href = url;
      setTimeout(function () { env.disabled = false; rotulo(); }, 1200);
    });
  })();

  /* ---------- Início ---------- */
  entrada();
  pilha();
  linhaLuz();
  entradas();
  if (ST) window.addEventListener('load', function () { ST.refresh(); if (vit) vit.layout(); });
})();
