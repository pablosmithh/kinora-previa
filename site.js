/* Kinora · o nome é o eixo e os sites giram em volta */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = document.documentElement, mqPC = matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)'), mqCalmo = matchMedia('(prefers-reduced-motion:reduce)');
const pc = () => mqPC.matches, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
const suave = x => x * x * (3 - 2 * x), faixa = (p, a, b) => suave(lim((p - a) / (b - a)));
let calmo = mqCalmo.matches, parado = calmo, u = 1, vw = 0, vh = 0;
raiz.classList.toggle('calmo', calmo);

/* os 14 sites (marcas inventadas pelo estúdio) */
const S = {
  perfume: ['Nácar', 'Perfumes', 'Seis perfumes, seis mundos de cor. Quem escolhe o frasco muda a página inteira.'],
  chocolate: ['Casa Breu', 'Chocolates', 'A barra quebra no clique e dá para ouvir o estalo.'],
  dentista: ['Dente de Leão', 'Clínica odontológica', 'O dente se abre e mostra por dentro o que vai ser tratado.'],
  trancas: ['Makeda', 'Tranças e cabelo', 'Doze estilos na mesma modelo, para comparar antes de marcar.'],
  caneta: ['Lavra', 'Canetas', 'Quem visita assina o próprio nome na folha.'],
  confeitaria: ['Alfenim', 'Confeitaria', 'O bolo se monta andar por andar e, no fim, você sopra as velas.'],
  unhas: ['Dandara', 'Unhas de gala', 'A mão troca de unha a cada toque, sem sair da tela.'],
  creme: ['Vagar', 'Cuidados com a pele', 'A página conta os dois minutos que o sérum leva para secar.'],
  advogado: ['Fiel & Prumo', 'Advogados', 'A balança começa torta e nivela diante de quem chegou.'],
  noiva: ['Véspera', 'Penteados de noiva', 'Doze penteados na mesma noiva, um ao lado do outro.'],
  barbearia: ['Bastião', 'Barbearia', 'A cadeira gira conforme a página desce e a luz da sala acende.'],
  vasos: ['Caolina', 'Cerâmica', 'O vaso se parte e volta inteiro para mostrar como é feito.'],
  perucas: ['Mélisande', 'Perucas', 'O espelho do salão veste a peruca que você escolher.'],
  beleza: ['Antessala', 'Casa de beleza', 'Você diz a hora de sair e o relógio responde a hora de chegar.']
};
const ORDEM = 'perfume chocolate dentista trancas caneta confeitaria unhas creme advogado noiva barbearia vasos beleza perucas'.split(' ');
const poster = (n, g) => pc() ? `img/d-${n}-${g ? 1600 : 960}.webp` : `img/m-${n}.webp`, filme = n => `vid/${pc() ? 'd' : 'm'}-${n}.mp4`;
const VV = '?v=16';                           // muda junto com os vídeos, para ninguém ver o antigo guardado no aparelho
const zap = nome => 'https://wa.me/41762443776?text=' + encodeURIComponent(nome ? `Olá, Kinora! Quero ver a demonstração do site do meu negócio: ${nome}.` : 'Olá, Kinora! Quero ver a demonstração do site do meu negócio.');

/* ── medidas ── */
function medir() { u = $('#regua').getBoundingClientRect().width / 100 || 1; vw = raiz.clientWidth; vh = $('.topo').clientHeight || innerHeight; }

/* ── reserva de vídeos: só tocam os que estão à vista, com teto; quem sai devolve a memória ── */
const pool = {
  itens: [], preso: false,
  add(el, src, peso, dono) { this.itens.push({ el, src, peso, dono, v: null }); },
  limpa(dono) { this.itens = this.itens.filter(i => { if (i.dono !== dono) return true; this.solta(i); return false; }); },
  solta(i) { if (!i.v) return; i.v.pause(); i.v.removeAttribute('src'); i.v.load(); i.v.remove(); i.v = null; },
  liga(i, toca = true) {
    const v = document.createElement('video'); v.className = 'vid'; v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true; v.preload = 'auto';
    v.addEventListener(toca ? 'playing' : 'loadeddata', () => v.classList.add('vivo'), { once: true }); v.src = i.src + VV; i.el.append(v); i.v = v; if (toca) { const p = v.play(); if (p) p.catch(() => {}); }
  },
  roda() {
    const teto = this.preso || calmo ? 0 : pc() ? 10 : 6;
    const ps = this.itens.map(i => [i, i.peso()]), l = ps.filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, teto).map(x => x[0]);
    const prontos = teto ? ps.filter(x => x[1] < 0).sort((a, b) => a[1] - b[1]).slice(0, pc() ? 5 : 1).map(x => x[0]) : [];   // carregados e parados no começo, esperando a vez
    for (const i of this.itens) if (i.v && !l.includes(i)) { if (!prontos.includes(i)) this.solta(i); else if (!i.v.paused) { i.v.pause(); i.v.currentTime = 0; } }
    for (const i of prontos) if (!i.v) this.liga(i, false);
    for (const i of l) if (!i.v) this.liga(i); else if (i.v.paused && !parado) i.v.play().catch(() => {});
    if (parado) for (const i of l) i.v && i.v.pause();
  }
};
const aVista = (el, folga = 0) => { const r = el.getBoundingClientRect(); if (!r.width || r.right < -folga || r.left > vw + folga || r.bottom < -folga || r.top > innerHeight + folga) return 0; const cx = (r.left + r.right) / 2 - vw / 2, cy = (r.top + r.bottom) / 2 - innerHeight / 2; return 2 - lim(Math.hypot(cx / vw, cy / innerHeight), 0, 1.5); };

/* ── o anel com o nome em bronze ── */
class Anel {
  constructor(el, texto, comBrilho) { this.el = el; this.t = 0; this.giro = 0; this.vel = 0; this.texto = texto; this.q0 = 0; this.monta(); this.arrasta(); }
  camadas() {
    const [linhas, fs] = this.ajuste(this.texto), tx = linhas.join('\n'), k = (c, s = '') => `<div class="k ${c}" style="${s}">${esc(tx)}</div>`;
    let h = k('som'); for (let i = 6; i > 0; i--) h += k('lado', `--i:${i * (.45 + .55 * fs / 470)}`);
    this.nome.style.setProperty('--fs', fs); this.nome.style.setProperty('--ls', linhas.length); this.nome.innerHTML = h + k('luz') + k('face') + k('reflexo'); this.desenhaNome();
  }
  ajuste(t) {                                   // KINORA ocupa 1554 de largura a 470: outros nomes crescem ou se dividem para ocupar o mesmo lugar
    if (t === 'KINORA') return [[t], 470];
    const c = (Anel.c ||= document.createElement('canvas').getContext('2d')); c.font = '400 470px Italiana'; const L = s => c.measureText(s).width + 6 * s.length, alvo = 1580;
    const uma = Math.min(470, 470 * alvo / L(t)); let melhor = [[t], uma]; const p = t.split(' ');
    for (let i = 1; i < p.length; i++) { const a = p.slice(0, i).join(' '), b = p.slice(i).join(' '), f = Math.min(330, 470 * alvo / Math.max(L(a), L(b))); if (f > melhor[1] * 1.12) melhor = [[a, b], f]; }
    return melhor;
  }
  monta() {
    pool.limpa(this); this.pc = pc(); this.el.textContent = ''; this.nome = document.createElement('div'); this.nome.className = 'bronze';
    if (this.pc) {
      this.el.innerHTML = '<div class="cena"><div class="tilt"><div class="veu"></div><div class="pal"></div><div class="roda"></div></div></div>'; this.tilt = $('.tilt', this.el); this.roda = $('.roda', this.el); $('.pal', this.el).append(this.nome);
      this.roda.innerHTML = ORDEM.map((n, i) => `<div class="p" style="--i:${i};--o:${(i + 6) % 14}"><img src="${poster(n)}" alt="" decoding="async"><img src="${poster(n)}" alt="" decoding="async"></div>`).join('');
      this.cards = $$('.p', this.roda);
    } else {
      this.nome.classList.add('no-meio'); this.el.innerHTML = ORDEM.map((n, i) => `<div class="c" style="--o:${i}"><img src="${poster(n)}" alt="" decoding="async"></div>`).join(''); this.cards = $$('.c', this.el); this.el.append(this.nome);
    }
    this.cards.forEach((c, i) => pool.add(c, `vid/${this.pc ? 'a' : 'b'}-${ORDEM[i]}${this.pc && ORDEM[i] === 'chocolate' ? '-v3' : ''}.mp4`, () => { if (!this.vivo) return 0; const d = Math.abs(((i * 360 / 14 + this.ang()) % 360 + 540) % 360 - 180); return d < (this.pc ? 46 : 42) ? 1.6 - d / 100 : 0; }, this));
    this.camadas(); this.desenha();
  }
  ang() { return (this.pc ? 12 - this.t * 9 : 14 - this.t * 10) + this.giro; }
  anda(dt) { this.passo = mix(this.passo ?? 1, this.sobre ? .12 : 1, .06); if (!parado) { this.t += dt * this.passo; this.q0 += dt; } if (Math.abs(this.vel) > .01 && !this.preso) { this.giro += this.vel * dt; this.vel *= Math.pow(.05, dt); } this.desenha(); this.desenhaNome(); }
  desenhaNome() { const t = this.q0; this.nome.style.setProperty('--b', `${100 - (t * 14) % 100}%`); this.nome.style.setProperty('--q', ((t * 430) + 500) % 3000 - 300); }
  desenha() {
    const a0 = this.ang();
    if (this.pc) { this.roda.style.transform = `translateZ(${-82 * u}px) rotateY(${a0}deg)`; return; }
    const H = this.el.clientHeight / u, aperto = lim((770 - H) / 110), Y0 = (384 - 22 * aperto) + (this.dy || 0), R = 322, PS = 1000, K = .56 - .05 * aperto;
    this.nome.style.top = `${(Y0 + 15) * u}px`;
    this.cards.forEach((e, i) => {
      const g = i * 360 / 14 + a0, a = g * Math.PI / 180, z = R * Math.cos(a), x = R * Math.sin(a), s = PS / (PS - z), y = Y0 + z * K * s, d = ((g % 360) + 540) % 360 - 180, ad = Math.abs(d), ry = d > 90 ? d - 180 : d < -90 ? d + 180 : d;
      e.style.transform = `translate(${x * s * u}px,${y * u}px) scale(${s / 1.5}) perspective(${1050 * u}px) rotateY(${ry * (ad > 90 ? .9 : .8)}deg)`;
      e.style.zIndex = z > 0 ? 600 + Math.round(z) + (this.frente ? 300 : 0) : 100 + Math.round(z + R); e.style.setProperty('--v', z > 0 ? 0 : Math.min(.55, .2 - z / R * .4)); e.style.visibility = ad > 76 && ad < 104 ? 'hidden' : '';
    });
  }
  arrasta() {
    let x0 = null, xa, ta, xc = 0; const el = this.el; el.style.touchAction = 'pan-y';
    el.addEventListener('pointerover', e => { this.sobre = e.pointerType === 'mouse' && !!e.target.closest('.p,.c'); }); el.addEventListener('pointerleave', () => { this.sobre = false; });
    el.addEventListener('click', e => { const c = e.target.closest('.p,.c'); if (c && Math.abs(e.clientX - xc) < 8) abreSite(ORDEM[this.cards.indexOf(c)]); });
    el.addEventListener('dragstart', e => e.preventDefault());
    el.addEventListener('pointerdown', e => { xc = e.clientX; if (calmo) return; x0 = xa = e.clientX; ta = performance.now(); this.preso = true; });
    addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - xa, k = (this.pc ? .055 : .19) / u, n = performance.now(); this.giro += dx * k; this.vel = dx * k / Math.max(.008, (n - ta) / 1000); xa = e.clientX; ta = n; });
    const fim = () => { if (x0 === null) return; x0 = null; this.preso = false; this.vel = lim(this.vel, -160, 160); }; addEventListener('pointerup', fim); addEventListener('pointercancel', fim);
  }
  inclina(mx, my) { if (this.pc && this.tilt) { this.tilt.style.setProperty('--mx', `${mx * 4.5}deg`); this.tilt.style.setProperty('--my', `${-my * 2.2}deg`); } }
}
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ── fileiras do carrossel ── */
class Fila {
  constructor(el, lista, lado) { this.el = el; this.lado = lado; this.lista = lista; this.x = 0; this.v = 0; this.monta(); this.eventos(); }
  monta() {
    pool.limpa(this); this.passo = pc() ? 661 : 170; this.L = this.lista[pc() ? 'pc' : 'cel'].length * this.passo; const l = this.lista[pc() ? 'pc' : 'cel'];
    this.el.innerHTML = l.map(n => `<button class="cartao" type="button" data-ver="${n}" aria-label="Ver o site ${esc(S[n][0])}, ${S[n][1].toLowerCase()}"><img src="${poster(n)}" alt="" loading="lazy" decoding="async" draggable="false"><span class="nm"><b translate="no">${esc(S[n][0])}</b><span>${S[n][1]}</span></span></button>`).join('');
    this.cards = $$('.cartao', this.el); this.cards.forEach((c, i) => pool.add(c, filme(l[i]), () => this.vivo ? aVista(c, -30 * u) : 0, this)); this.x = this.lado < 0 ? -120 : 260; this.desenha();
  }
  desenha() { const w = this.passo - (pc() ? 28 : 12); this.cards.forEach((c, i) => { const p = ((i * this.passo + this.x) % this.L + this.L + w) % this.L - w; c.style.transform = `translate3d(${p * u}px,0,0)`; c.style.visibility = p * u > vw + 40 ? 'hidden' : ''; }); }
  anda(dt, impulso) { const base = pc() ? 58 : 30; if (!this.preso && !this.foco) { if (!parado) this.x += this.lado * (base + impulso) * dt; this.x += this.v * dt; this.v *= Math.pow(.04, dt); } this.desenha(); }
  eventos() {
    let x0 = null, xa, ta, andou = 0; const el = this.el;
    el.addEventListener('pointerdown', e => { if (e.button) return; x0 = xa = e.clientX; ta = performance.now(); andou = 0; this.preso = true; this.v = 0; });
    addEventListener('pointermove', e => { if (x0 === null) return; const dx = (e.clientX - xa) / u, n = performance.now(); this.x += dx; andou += Math.abs(dx); this.v = dx / Math.max(.008, (n - ta) / 1000); xa = e.clientX; ta = n; if (calmo || parado) this.desenha(); });
    const fim = () => { if (x0 === null) return; x0 = null; this.preso = false; this.v = lim(this.v, -2600, 2600); }; addEventListener('pointerup', fim); addEventListener('pointercancel', fim);
    el.addEventListener('click', e => { if (andou > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('focusin', e => { const c = e.target.closest('.cartao'); if (!c || !c.matches(':focus-visible')) return; this.foco = true; const i = this.cards.indexOf(c); this.x = vw / u / 2 - this.passo / 2 - i * this.passo; this.desenha(); });
    el.addEventListener('focusout', () => { this.foco = false; });
  }
}

/* ── 4 · cinco ofícios, um palco ── */
const ATOS = [
  ['caneta', 'A caneta', 'assina.', '#3d2214', 'o-caneta', 'Na Lavra, quem visita escreve o próprio nome na folha antes de escolher a caneta.'],
  ['dentista', 'O dente', 'se abre.', '#0b2a49', 'o-dentista-v2', 'Na Dente de Leão, dá para ver por dentro o que vai ser tratado. O medo diminui.'],
  ['vasos', 'O vaso', 'se parte.', '#3c3828', 'o-vasos', 'E volta inteiro. A Caolina mostra como uma peça grande é feita, em vez de explicar.'],
  ['confeitaria', 'As velas', 'apagam.', '#511f0f', 'o-confeitaria', 'Na Alfenim, a festa começa na página: é quem visita que sopra.'],
  ['advogado', 'A balança', 'nivela.', '#13233c', 'o-advogado', 'Na Fiel & Prumo, ela começa torta. Quem chegou com um problema entende sem ler.']
];
let ato = -1, atoAntes = -1, atoHora = 0;
function montaAtos() {
  $('#quadro').innerHTML = ATOS.map((a, i) => `<figure style="--cor:${a[3]};--f:${i ? .5 : .92}"><div><img src="img/${a[4]}.webp${VV}" alt="" loading="lazy" decoding="async"></div></figure>`).join('');
  $('#frases').innerHTML = ATOS.map(a => `<h3 class="frase"><span class="l l1"><span>${a[1]} </span></span><span class="l l2"><span>${a[2]}</span></span></h3>`).join('');
  $('#sobres').innerHTML = ATOS.map(a => `<div class="sobre"><p>${esc(a[5])}</p><button class="linha-a" type="button" data-ver="${a[0]}">Ver o site da ${esc(S[a[0]][0])}</button></div>`).join('');
  $('#minis').innerHTML = ATOS.map((a, i) => `<li><button type="button" data-ato="${i}" aria-label="${S[a[0]][1]}: ${a[1].toLowerCase()} ${a[2]}"><img src="img/${a[4]}.webp${VV}" alt="" loading="lazy" decoding="async"></button></li>`).join('');
  $$('#quadro figure>div').forEach((d, i) => pool.add(d, `vid/${ATOS[i][4]}${pc() ? '' : '-cel'}.mp4`, () => { const o = aVista($('#oficio'), vh * .8); if (!o) return 0; return aVista(d) && (i === ato || i === atoAntes && performance.now() - atoHora < 1100) ? 1.9 : -(9 - Math.abs(i - ato) + (i > ato ? .5 : 0)); }, 'atos'));
}
function trocaAto(n) {
  if (n === ato) return; atoAntes = ato; atoHora = performance.now(); ato = n; pool.roda(); $('#oficio').style.backgroundColor = ATOS[n][3];
  $$('#quadro figure').forEach((f, i) => f.classList.toggle('aberto', i <= n)); $$('.frase').forEach((f, i) => { f.classList.toggle('agora', i === n); f.classList.toggle('foi', i < n); f.setAttribute('aria-hidden', i !== n); });
  $$('.sobre').forEach((s, i) => s.classList.toggle('agora', i === n)); $$('#minis button').forEach((b, i) => b.setAttribute('aria-current', i === n));
}

/* ── 3 · a sala: a tela enche a janela e recua até ser só uma tela ── */
const SALA = { pc: { w: 3200, h: 2000, x0: .37732, x1: .79268, y0: .33315, y1: .70697, ax: .45, ay: .52, r: 0, img: 'img/mesa-pc.webp', f: 'filme-pc', s: ['img/d-chocolate-1920.webp', 'vid/d-chocolate.mp4'] }, cel: { w: 1300, h: 2568, x0: .23502, x1: .76498, y0: .28205, y1: .81862, ax: .5, ay: .3, r: .129, img: 'img/mesa-cel.webp', f: 'filme-cel', s: ['img/m-chocolate.webp', 'vid/m-chocolate.mp4'] } };
let sl, pSala = -1;
function montaSala() {
  const c = SALA[pc() ? 'pc' : 'cel'], k = Math.max(vw / c.w, vh / c.h), iw = c.w * k, ih = c.h * k, fx = (vw - iw) * c.ax, fy = (vh - ih) * c.ay, sw = (c.x1 - c.x0) * iw, sh = (c.y1 - c.y0) * ih, cx = c.x0 * iw + sw / 2, cy = c.y0 * ih + sh / 2;
  sl = { ...c, fx, fy, cx, cy, s0: Math.max(vw / sw, vh / sh) * 1.03 }; const sala = $('#sala'), t = $('#tela'); sala.style.width = iw + 'px'; sala.style.height = ih + 'px';
  Object.assign(t.style, { left: c.x0 * iw - .6 + 'px', top: c.y0 * ih - .6 + 'px', width: sw + 1.2 + 'px', height: sh + 1.2 + 'px', borderRadius: c.r * sw + 'px' });
  if (sala.dataset.modo !== c.f) {
    sala.dataset.modo = c.f; $('#mesa').src = c.img; $('#filme-img').src = `img/${c.f}${pc() ? '-v2' : ''}.webp`; $('#site-img').src = c.s[0]; pool.limpa('sala');
    const perto = () => { const r = $('.cinema').getBoundingClientRect(); return r.top < vh * .7 && r.bottom > vh * .3; };
    const cx1 = document.createElement('span'); cx1.style.cssText = 'position:absolute;inset:0'; $$('#tela>span:not(.site)').forEach(e => e.remove()); $('#filme-img').after(cx1);
    pool.add(cx1, `vid/${c.f}.mp4`, () => perto() && pSala < .62 ? 1.95 : 0, 'sala'); pool.add($('#tela-site'), c.s[1], () => perto() && pSala > .4 ? 1.94 : 0, 'sala');
  }
  pSala = -1;
}
function desenhaSala(p) {
  if (Math.abs(p - pSala) < .0002) return; pSala = p;
  const r = calmo ? 1 : faixa(p, .16, .70), s = Math.exp(mix(Math.log(sl.s0), 0, r)), k = (s - 1) / (sl.s0 - 1), X = mix(sl.fx + sl.cx, vw / 2, k), Y = mix(sl.fy + sl.cy, vh / 2, k);
  $('#sala').style.transform = `translate(${X - sl.cx * s}px,${Y - sl.cy * s}px) scale(${s})`;
  $('#tela-site').style.setProperty('--s', calmo ? 1 : faixa(p, .44, .56)); $('.veuzinho').style.opacity = 1 - faixa(p, .05, .3);
  const a = calmo ? 1 : faixa(p, .15, .27), b = calmo ? 1 : faixa(p, .56, .72); $$('#dito1 .masc>span').forEach((e, i) => e.style.setProperty('--m', -115 * lim(a * 1.25 - i * .25))); $('#dito1').style.visibility = a > .99 ? 'hidden' : '';
  $('#eum').style.setProperty('--m', 115 * (1 - b)); $('#dito2').style.visibility = b < .01 ? 'hidden' : ''; $$('#dito2 p,#dito2 .linha-a').forEach(e => { e.style.opacity = faixa(p, .66, .78) || (calmo ? 1 : 0); });
}

/* ── 5 · vídeos encaixados nas telas do render (cantos projetados do Blender) ── */
const TELAS = {
  pc: [[[.37372, .4432], [.4929, .4414], [.50349, .82899], [.3828, .83546]], [[.57385, .32971], [.69224, .32956], [.69698, .71051], [.57738, .71209]], [[.78609, .44303], [.90766, .44396], [.90829, .83019], [.78459, .82689]]],
  cel: [[[.03302, .32373], [.31178, .32527], [.31933, .6739], [.0352, .67836]], [[.33938, .4609], [.66324, .46077], [.67131, .87954], [.33661, .88101]], [[.68861, .2393], [.96365, .23726], [.96499, .58473], [.6846, .58277]]]
};
function matriz(w, h, q) {                      // retângulo w×h → quatro cantos
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, hh = (dx1 * sy - sx * dy1) / d;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, dd = y1 - y0 + g * y1, e = y3 - y0 + hh * y3; return `matrix3d(${a / w},${dd / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
}
function montaFones() {
  const m = pc() ? 'pc' : 'cel', f = $('#foto'), w = f.offsetWidth, h = f.offsetHeight, src = `img/fones-${m}.webp`; if (f.dataset.modo !== m) {
    f.dataset.modo = m; $('#fones').src = src; pool.limpa('fones'); $$('.tl').forEach(t => { t.style.backgroundImage = `url(img/m-${t.dataset.tl}.webp)`; pool.add(t, `vid/m-${t.dataset.tl}.mp4`, () => aVista(t) ? 1.85 : 0, 'fones'); });
  }
  $$('.tl').forEach((t, i) => { t.style.transform = matriz(300, 600, TELAS[m][i].map(p => [p[0] * w, p[1] * h])); t.style.borderRadius = '38px'; });
}

/* ── 6 · traço, foto, site ── */
function desenhaComo() {
  const li = $$('#passos li'), y = innerHeight * (pc() ? .55 : .72), pr = $('#prancha'); if (calmo) { pr.style.setProperty('--t1', '100%'); pr.style.setProperty('--t2', '100%'); pr.classList.add('no-ar'); li.forEach(l => l.classList.add('agora')); return; }
  const c = li.map(l => { const r = l.getBoundingClientRect(); return (y - r.top) / r.height; }), n = Math.max(0, c.findLastIndex(x => x > 0)); li.forEach((l, i) => l.classList.toggle('agora', i === n));
  const t1 = pc() ? faixa(c[0], -.15, .55) : faixa(c[0], -.35, .3), t2 = faixa(c[1], 0, .75); pr.style.setProperty('--t1', 26 + 74 * t1 + '%'); pr.style.setProperty('--t2', 100 * t2 + '%'); pr.style.setProperty('--of', t2 > 0 && t2 < 1 ? 1 : 0); pr.classList.toggle('no-ar', c[3] > .02); como.vivo = c[2] > -.02; como.duplo = c[3] > 0;
}
const como = { vivo: false, duplo: false };

/* ── janelas ── */
let aberto = null, aba = 'pc';
function mostra() { const m = $('#mostra'), v = document.createElement('video'); $$('video', m).forEach(x => { x.pause(); x.removeAttribute('src'); x.load(); }); v.src = aba === 'pc' ? `vid/${aberto}-1080.mp4` : `vid/m-${aberto}.mp4${VV}`; v.poster = aba === 'pc' ? `img/d-${aberto}-1600.webp` : `img/m-${aberto}.webp`; v.controls = true; v.muted = v.playsInline = v.loop = v.autoplay = true; v.setAttribute('playsinline', ''); if (aba === 'cel') v.style.height = '100%'; m.replaceChildren(v); v.play().catch(() => {}); $$('[data-aba]').forEach(b => b.setAttribute('aria-pressed', b.dataset.aba === aba)); }
function abreSite(n) { aberto = n; aba = pc() ? 'pc' : 'cel'; $('#v-nome').textContent = S[n][0]; $('#v-ramo').textContent = S[n][1] + ' · marca inventada pelo estúdio'; $('#v-frase').textContent = S[n][2]; pool.preso = true; pool.roda(); $('#ver').showModal(); mostra(); }
$('#ver').addEventListener('close', () => { $$('#mostra video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }); pool.preso = false; });
document.addEventListener('click', e => {
  const v = e.target.closest('[data-ver]'); if (v) return abreSite(v.dataset.ver); const f = e.target.closest('[data-fecha]'); if (f) f.closest('dialog').close();
  const a = e.target.closest('[data-aba]'); if (a) { aba = a.dataset.aba; mostra(); } if (e.target.nodeName === 'DIALOG') e.target.close();
  const t = e.target.closest('[data-ato]'); if (t) { const i = +t.dataset.ato, o = $('#oficio'), total = o.offsetHeight - 2 * vh; if (calmo) trocaAto(i); else scrollTo({ top: o.getBoundingClientRect().top + scrollY + total * (i + .5) / ATOS.length, behavior: 'smooth' }); }
});
$('#tela').addEventListener('click', () => abreSite('chocolate')); $('#men').addEventListener('click', () => $('#menu').showModal()); $$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').close())); $('#priv-abre').addEventListener('click', () => $('#priv').showModal());
$('#para').addEventListener('click', e => { parado = !parado; e.currentTarget.setAttribute('aria-pressed', parado); e.currentTarget.textContent = parado ? 'Voltar a mover' : 'Parar o movimento'; pool.roda(); });

/* ── montagem ── */
medir(); montaAtos(); trocaAto(0);
const A1 = new Anel($('#anel1'), 'KINORA'), A2 = new Anel($('#anel2'), 'SEU NOME');
const F1 = new Fila($('#fa'), { pc: 'perfume dentista chocolate caneta trancas beleza vasos'.split(' '), cel: 'noiva chocolate unhas dentista vasos beleza perfume'.split(' ') }, -1), F2 = new Fila($('#fb'), { pc: 'creme unhas advogado confeitaria perucas noiva barbearia'.split(' '), cel: 'caneta trancas creme advogado confeitaria perucas barbearia'.split(' ') }, 1);
/* a prancha mostra a tela do aparelho de quem visita; a outra chega na entrega */
let modoComo = '';
function montaComo() {
  const m = pc() ? 'd' : 'm', o = pc() ? 'm' : 'd', foto = t => t === 'd' ? 'img/d-confeitaria-1600.webp' : 'img/m-confeitaria.webp'; if (modoComo === m) return; modoComo = m; pool.limpa('como');
  $('#traco').src = `img/traco-${m}.webp`; $('#pronto img').src = foto(m); $('#telinha img').src = foto(o);
  pool.add($('#pronto'), `vid/${m}-confeitaria.mp4`, () => como.vivo && aVista($('#prancha')) ? 1.9 : 0, 'como'); pool.add($('#telinha'), `vid/${o}-confeitaria.mp4`, () => como.duplo && aVista($('#prancha')) ? 1.88 : 0, 'como');
}
montaSala(); montaFones(); montaComo(); desenhaSala(0);
document.fonts && document.fonts.load('400 100px Italiana').then(() => { A2.camadas(); });

/* o nome de quem visita vira bronze */
const campo = $('#negocio'); let espera;
campo.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => { const t = campo.value.trim().replace(/\s+/g, ' ').toLocaleUpperCase('pt-BR') || 'SEU NOME'; if (t === A2.texto) return; A2.texto = t; A2.camadas(); A2.q0 = Math.floor(A2.q0 / 6.98) * 6.98 + .1; const n = A2.nome; n.classList.remove('funde'); void n.offsetWidth; n.classList.add('funde'); }, 140); });
const falta = sim => { $('#erro').hidden = !sim; campo.setAttribute('aria-invalid', sim); };
campo.addEventListener('input', () => falta(false));
$('#pedido').addEventListener('submit', e => { e.preventDefault(); if (!campo.value.trim()) { falta(true); campo.focus(); return; } open(zap(campo.value.trim()), '_blank', 'noopener'); });

/* entradas */
const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -12% 0px' }); $$('.sobe').forEach(e => io.observe(e));

/* ── o relógio da página ── */
let antes = 0, ySuave = scrollY, yAntes = scrollY, impulso = 0, tPool = 0, mx = 0, my = 0, mxs = 0, mys = 0;
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / vw * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
const progresso = (el, folga) => { const r = el.getBoundingClientRect(); return lim(-r.top / (r.height - vh * folga)); };
const cinema = $('.cinema'), oficio = $('#oficio'), painel = $('#sites'), topo = $('.topo'), dentro = $('.topo .dentro'), noite1 = $('#noite1'), fecho = $('#seu'), cta = $('#cta'), celular = $('#celular'), foto = $('#foto');
let pS = 0, soAntes = '';
function quadro(agora) {
  const dt = Math.min(.05, (agora - antes) / 1000 || 0), y = scrollY; antes = agora; impulso = mix(impulso, Math.min(900, Math.abs(y - yAntes) / Math.max(dt, .008) * .22 / u), .12); yAntes = y;
  mxs = mix(mxs, mx, .06); mys = mix(mys, my, .06);
  const rp = painel.getBoundingClientRect(), s = lim(1 - rp.top / vh); topo.style.visibility = s >= 1 && rp.top < -40 ? 'hidden' : '';
  A1.vivo = s < .98; if (A1.vivo) { A1.anda(dt); A1.inclina(mxs, mys); if (!calmo) dentro.style.transform = s > 0 ? `translateY(${-.28 * vh * s}px) scale(${1 - .04 * s})` : ''; noite1.style.opacity = .5 * s; const so = lim(s * 5).toFixed(2); if (so !== soAntes) painel.style.setProperty('--so', soAntes = so); }
  const c = rp.top < vh && rp.bottom > 0; F1.vivo = F2.vivo = c; if (c) { if (!calmo) { F1.anda(dt, impulso); F2.anda(dt, impulso); } $('#luzinha').style.transform = `translate3d(${(pc() ? 19 : 15) * Math.sin(agora / 1000 * .55 - 1.6)}%,0,0)`; }
  const rc = cinema.getBoundingClientRect(); if (rc.top < vh && rc.bottom > 0) { const p = progresso(cinema, 2); pS = Math.abs(p - pS) > .4 ? p : mix(pS, p, calmo ? 1 : .16); desenhaSala(Math.abs(p - pS) < .0004 ? p : pS); }
  const ro = oficio.getBoundingClientRect(); if (ro.top < vh && ro.bottom > 0 && !calmo) trocaAto(Math.min(ATOS.length - 1, Math.floor(progresso(oficio, 2) * ATOS.length)));
  const rl = celular.getBoundingClientRect(); if (pc() && !calmo && rl.top < vh && rl.bottom > 0) foto.style.setProperty('--py', `${lim((rl.top) / vh, -1, 1) * -2.4}vh`);
  const rk = $('#como').getBoundingClientRect(); if (rk.top < innerHeight && rk.bottom > 0) desenhaComo(); else como.vivo = como.duplo = false;
  const rf = fecho.getBoundingClientRect(); A2.vivo = rf.top < vh * .95 && rf.bottom > 0; if (A2.vivo) { A2.anda(dt); A2.inclina(mxs, mys); }
  if (agora - tPool > 220) { tPool = agora; pool.roda(); const yb = innerHeight - 50; cta.classList.toggle('ouro', $$('[data-escuro]').some(e => { const r = e.getBoundingClientRect(); return r.top < yb && r.bottom > yb; }) && !(rl.top < yb && rl.bottom > yb)); cta.classList.toggle('some', rf.top < innerHeight * .72); }
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);

let modo = pc(), larg = innerWidth;
function refaz() { medir(); if (pc() !== modo) { modo = pc(); A1.monta(); A2.monta(); F1.monta(); F2.monta(); } else { F1.desenha(); F2.desenha(); } montaSala(); desenhaSala(pS); montaFones(); montaComo(); }
addEventListener('resize', () => { if (innerWidth === larg && !pc()) return; larg = innerWidth; refaz(); }); addEventListener('load', refaz);
mqCalmo.addEventListener('change', e => { calmo = parado = e.matches; raiz.classList.toggle('calmo', calmo); refaz(); });
if (calmo) $('#para').hidden = true;
})();
