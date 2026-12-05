/* Kinora · site · coreografia, rolagem, molduras, vídeos e formulário */
(function () {
  'use strict';
  window.KinoraSite = true;
  var html = document.documentElement;
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var F = window.KinoraFio;
  var G = window.gsap, ST = window.ScrollTrigger;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  if (!G || !ST) html.classList.add('rm');

  /* ---------- Granulação de filme (gerada aqui, sem arquivo) ---------- */
  (function () {
    try {
      var c = document.createElement('canvas'); c.width = c.height = 180;
      var x = c.getContext('2d'), im = x.createImageData(180, 180);
      for (var i = 0; i < im.data.length; i += 4) { var v = Math.random() * 255 | 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
      x.putImageData(im, 0, 0);
      html.style.setProperty('--grao', 'url(' + c.toDataURL('image/png') + ')');
    } catch (e) { /* sem granulação */ }
  })();

  /* ---------- Luz do estúdio que segue o cursor (atrás do cromo) ---------- */
  var luz = $('.luz'), ponto = $('.luz-ponto'), lx = 0.5, ly = 0.33, alx = 0.5, aly = 0.33, opLuz = -1;
  window.addEventListener('pointermove', function (ev) {
    if (ev.pointerType === 'touch' || reduz) return;
    alx = 0.5 + (ev.clientX / innerWidth - 0.5) * 0.4; aly = 0.33 + (ev.clientY / innerHeight - 0.5) * 0.24;
  }, { passive: true });
  function luzQuadro() {
    if (!ponto) return;
    lx += (alx - lx) * 0.05; ly += (aly - ly) * 0.05;
    ponto.style.transform = 'translate3d(' + (lx * innerWidth).toFixed(1) + 'px,' + (ly * innerHeight).toFixed(1) + 'px,0)';
    var op = Math.max(0, 1 - window.scrollY / (innerHeight * 0.9));
    if (Math.abs(op - opLuz) > 0.004) { opLuz = op; luz.style.opacity = op.toFixed(3); }
  }

  /* ---------- Rolagem macia + relógio único (rolagem → 3D) ---------- */
  var lenis = null;
  if (!reduz && window.Lenis) lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
  if (G && ST) {
    G.registerPlugin(ST);
    if (lenis) lenis.on('scroll', ST.update);
    G.ticker.add(function (t) { if (lenis) lenis.raf(t * 1000); if (F && !document.hidden) F.quadro(); luzQuadro(); });
    G.ticker.lagSmoothing(0);
  } else {
    (function laco() { if (F) F.quadro(); luzQuadro(); requestAnimationFrame(laco); })();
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
    irA(alvo, id === '#contato' || id === '#processo' ? -10 : 0);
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

  /* ---------- Entrada do topo: o texto chega enquanto o nó gira ---------- */
  function entrada() {
    if (F) F.intro(1300);
    if (reduz || !G) return;
    var tl = G.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.marca, .menu-links a, .menu-wa, .menu-abre', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.15)
      .fromTo('.topo .olho', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9 }, 0.3)
      .fromTo('.h1 .l', { opacity: 0, yPercent: 70, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, yPercent: 0, clipPath: 'inset(0 0 -10% 0)', duration: 1.1, stagger: 0.12 }, 0.4)
      .fromTo('.topo-lado .lead', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.0 }, 0.65)
      .fromTo('.acoes .btn', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.8)
      .fromTo('.regua a', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07 }, 2.3)
      .fromTo('.rever', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 3.2);
    G.to('.topo-base, .regua', {
      y: -60, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '#topo', start: 'top top', end: 'bottom 25%', scrub: true }
    });
  }
  var rever = $('.rever');
  if (rever) rever.addEventListener('click', function () { if (F) F.rever(); });

  /* ---------- Molduras: a vaga de cada ofício tem a proporção exata da moldura de cromo ---------- */
  var artigos = $$('.srv');
  function montaMolduras() {
    if (!F) return;
    artigos.forEach(function (art, i) {
      var e = F.estados['srv' + (i + 1)], vaga = $('.srv-vaga', art);
      if (!e || !vaga) return;
      vaga.style.setProperty('--a', e.aspecto.toFixed(4));
      vaga.style.setProperty('--tl', (e.tela.l * 100).toFixed(3) + '%');
      vaga.style.setProperty('--tt', (e.tela.t * 100).toFixed(3) + '%');
      vaga.style.setProperty('--tw', (e.tela.w * 100).toFixed(3) + '%');
      vaga.style.setProperty('--th', (e.tela.h * 100).toFixed(3) + '%');
    });
  }
  montaMolduras();

  function ativaServico(art, i) {
    artigos.forEach(function (a) { a.classList.toggle('com-fio', a === art); });
    if (F) F.irPara('srv' + (i + 1), { dur: 0.75, passo: 0.02, ao: 0.16, bojo: 0.4, viagem: 0.85 });
  }

  /* ---------- O fio muda de forma em cada parte ---------- */
  var desatar = $('#desatar');
  function contatoNo() {
    if (desatar) { desatar.textContent = 'Desatar o nó'; desatar.setAttribute('aria-pressed', 'false'); }
    if (F) F.irPara('no2', { dur: 0.8, passo: 0.02, ao: 0.16, bojo: 0.6, viagem: 0.9 });
  }
  function estados() {
    if (!F || !ST) return;
    ST.create({ trigger: '#topo', start: 'top top', end: 'bottom 45%',
      onEnterBack: function () { artigos.forEach(function (a) { a.classList.remove('com-fio'); }); F.irPara('kinora', { dur: 0.8, passo: 0.025, ao: 0.2, bojo: 0.6, viagem: 0.9 }); } });
    ST.create({ trigger: '#manifesto', start: 'top 55%', end: 'bottom 45%',
      onToggle: function (s) { if (s.isActive) { artigos.forEach(function (a) { a.classList.remove('com-fio'); }); F.irPara('fios', { dur: 0.75, passo: 0.02, ao: 0.18, bojo: 0.5, viagem: 0.9 }); } } });
    artigos.forEach(function (art, i) {
      ST.create({ trigger: art, start: 'top 55%', end: 'bottom 55%', onToggle: function (s) { if (s.isActive) ativaServico(art, i); } });
    });
    // processo: o fio conta os 4 passos (nó → desenho → montagem → estreia)
    $$('.passo').forEach(function (p, i) {
      ST.create({ trigger: p, start: 'top 58%', end: 'bottom 42%', onToggle: function (s) {
        if (!s.isActive) return;
        artigos.forEach(function (a) { a.classList.remove('com-fio'); });
        F.irPara('p' + (i + 1), { vaga: matchMedia('(max-width: 820px)').matches ? $('.passo-vaga', p) : null, dur: 0.8, passo: 0.03, ao: 0.2, bojo: 0.45, viagem: 0.9 });
      } });
    });
    ST.create({ trigger: '#contato', start: 'top 50%', end: 'bottom top',
      onToggle: function (s) { if (s.isActive) contatoNo(); } });
  }
  // Contato: o visitante desata o nó (vira OLÁ!) e pode dar o nó de novo
  if (desatar) {
    if (!F) desatar.hidden = true;
    desatar.addEventListener('click', function () {
      if (!F) return;
      var solto = desatar.getAttribute('aria-pressed') === 'true';
      if (solto) { contatoNo(); return; }
      desatar.textContent = 'Dar o nó'; desatar.setAttribute('aria-pressed', 'true');
      F.irPara('ola', { dur: 0.85, passo: 0.07, ao: 0.3, bojo: 0.5, sobra: 0.06, viagem: 0.6 });
    });
  }

  /* ---------- Manifesto: as palavras acendem com a rolagem ---------- */
  var mt = $('#manifesto-texto');
  if (mt && G && ST && !reduz) {
    mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    G.fromTo('.manifesto .w', { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.06,
      scrollTrigger: { trigger: mt, start: 'top 80%', end: 'bottom 42%', scrub: true } });
  }

  /* ---------- Entradas das seções ---------- */
  function entradas() {
    if (!G || !ST || reduz) return;
    $$('.sec-cab').forEach(function (c) {
      G.from(c.children, { y: 34, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: c, start: 'top 82%', once: true } });
    });
    artigos.forEach(function (art) {
      var t = $('.srv-texto', art), partes = [$('.srv-num', t), $('.h3', t)].concat($$('.srv-itens li', t)).concat([$('.srv-cta', t)]);
      G.from(partes, { y: 26, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: art, start: 'top 70%', once: true } });
      // a tela do trabalho abre como um obturador dentro da moldura
      G.from($('.srv-tela', art), { clipPath: 'inset(50% 0% 50% 0%)', duration: 1.3, ease: 'expo.out', clearProps: 'clipPath', scrollTrigger: { trigger: art, start: 'top 62%', once: true } });
    });
    $$('.passo').forEach(function (p) {
      G.from([$('.mono', p), $('h3', p), $('p', p)], { y: 28, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: p, start: 'top 75%', once: true } });
    });
    G.from('.cont-texto .form > *', { y: 22, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: '.form', start: 'top 85%', once: true } });
  }

  /* ---------- Vídeos: tocam só quando aparecem, com botão de pausa ---------- */
  $$('.srv-tela video').forEach(function (v) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pausa mono';
    var parado = reduz;
    function rot() { b.textContent = parado ? 'Tocar' : 'Pausar'; b.setAttribute('aria-label', (parado ? 'Tocar ' : 'Pausar ') + (v.getAttribute('aria-label') || 'vídeo')); }
    rot();
    v.parentNode.appendChild(b);
    // começa num quadro limpo quando o filme pede (ex.: cartão)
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

  /* ---------- Sites-modelo rolando dentro da janela de cromo ---------- */
  (function () {
    var tela = $('.srv-tela-web'); if (!tela) return;
    var imgs = $$('img', tela), nomeEl = $('#janela-nome');
    var nomes = ['Röstwerk', 'Maison Arc', 'Brasa Lenta', 'Glanzwerk'], i = 0, timer = null;
    function rola() {
      var img = imgs[i], w = tela.clientWidth, h = tela.clientHeight;
      var ih = w * (+img.getAttribute('height')) / (+img.getAttribute('width'));
      img.style.transition = 'none'; img.style.transform = 'translateY(0)';
      void img.offsetWidth;
      img.style.transition = 'transform 7.2s cubic-bezier(.45,0,.55,1), opacity .9s cubic-bezier(.5,0,.5,1)';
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
    $$('.srv-cta').forEach(function (a) {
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
  estados();
  entradas();
  if (ST) window.addEventListener('load', function () { ST.refresh(); });
})();
