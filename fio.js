/* Kinora · O fio de prata
   Oito tubos cromados (Three.js r181, sem CDN) que mudam de forma pela página:
   nó → KINORA → fios soltos → símbolo de cada serviço → linha do processo → nó.
   O objeto fica preso a "vagas" do HTML ([data-vaga]) e anda junto com a página. */
(function () {
  'use strict';
  var T = window.THREE;
  var tela = document.getElementById('fio');
  var html = document.documentElement;
  function sem3d() { html.classList.add('sem-3d'); window.KinoraFio = null; }
  if (!T || !tela) { sem3d(); return; }
  var gl;
  try {
    gl = new T.WebGLRenderer({ canvas: tela, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    if (!gl.getContext()) throw new Error('sem contexto');
  } catch (e) { sem3d(); return; }

  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gl.outputColorSpace = T.SRGBColorSpace;
  gl.toneMapping = T.ACESFilmicToneMapping;
  gl.toneMappingExposure = reduz ? 1.05 : 0;
  gl.setClearColor(0x000000, 0);

  var cena = new T.Scene();
  var cam = new T.PerspectiveCamera(30, 1, 0.1, 80);
  cam.position.set(0, 0, 10);
  var VIS_H = 2 * 10 * Math.tan(15 * Math.PI / 180);

  /* ---------- Estúdio de luz (ambiente próprio para o cromo) ---------- */
  function ambiente() {
    var e = new T.Scene();
    // céu cinza-claro em cima, faixa escura no horizonte, chão cinza-escuro: o contraste que faz o cromo
    var g = new T.SphereGeometry(30, 64, 32), p = g.attributes.position, cor = [];
    for (var i = 0; i < p.count; i++) {
      var y = p.getY(i) / 30;
      var v = y > 0 ? 0.05 + 0.46 * Math.pow(y, 0.9) : 0.03 + 0.09 * Math.pow(-y, 1.2);
      if (Math.abs(y) < 0.07) v *= 0.25;
      cor.push(v * 0.92, v * 0.97, v * 1.1);
    }
    g.setAttribute('color', new T.Float32BufferAttribute(cor, 3));
    e.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    function luz(w, h, hex, k, x, y, z) {
      var m = new T.Mesh(new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(k), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m);
    }
    luz(20, 4, 0xffffff, 4.2, 0, 12, 2);       // caixa larga em cima
    luz(1.6, 18, 0xe4ecff, 6.5, -12, 0, 5);    // tira fria à esquerda
    luz(1.1, 18, 0xdce6ff, 4.2, 12, 0, -3);    // tira fria à direita
    luz(24, 0.8, 0xffffff, 3.0, 0, 3, -13);    // recorte fino atrás
    luz(2.4, 2.4, 0xffffff, 10, 7, 6, 10);     // brilho alto na frente
    luz(0.7, 14, 0xffffff, 3.6, -6, 0, -11);   // tira de recorte
    luz(0.7, 14, 0xffffff, 3.0, 8, 0, 9);      // tira de frente
    luz(16, 8, 0x8d99ad, 0.7, 0, -1, 14);      // preenchimento
    luz(5, 18, 0x000000, 1, 4, 0, 13);         // bandeira preta (faixa escura no cromo)
    luz(3, 18, 0x000000, 1, -5, 0, 12);        // bandeira preta
    var pm = new T.PMREMGenerator(gl);
    var tex = pm.fromScene(e, 0.01).texture;
    pm.dispose();
    return tex;
  }
  cena.environment = ambiente();
  if (cena.environmentRotation) cena.environmentRotation.set(0, 0, 0);

  var cromo = new T.MeshPhysicalMaterial({ color: 0xe2e6ec, metalness: 1, roughness: 0.065, envMapIntensity: 1.0 });
  var cromoEsp = cromo.clone();
  cromoEsp.transparent = true; cromoEsp.depthWrite = false; cromoEsp.envMapIntensity = 0.55;
  var uEsp = { uPiso: { value: 0 }, uFaixa: { value: 1 }, uForca: { value: 0 } };
  cromoEsp.onBeforeCompile = function (sh) {
    sh.uniforms.uPiso = uEsp.uPiso; sh.uniforms.uFaixa = uEsp.uFaixa; sh.uniforms.uForca = uEsp.uForca;
    sh.vertexShader = 'varying float vMundoY;\n' + sh.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\n vMundoY = (modelMatrix * vec4(transformed, 1.0)).y;');
    sh.fragmentShader = 'uniform float uPiso;\nuniform float uFaixa;\nuniform float uForca;\nvarying float vMundoY;\n' +
      sh.fragmentShader.replace('#include <dithering_fragment>',
        '#include <dithering_fragment>\n float fEsp = clamp(1.0 - (uPiso - vMundoY) / uFaixa, 0.0, 1.0);\n gl_FragColor.a *= fEsp * fEsp * uForca;');
  };

  /* ---------- Malha: 8 tubos com pontas arredondadas ---------- */
  var NS = 8, NP = 96, RS = 22, CAP = 6, NR = NP + 2 * CAP, NV = NS * NR * RS;
  var posA = new Float32Array(NV * 3), norA = new Float32Array(NV * 3);
  var geo = new T.BufferGeometry();
  var aPos = new T.BufferAttribute(posA, 3), aNor = new T.BufferAttribute(norA, 3);
  aPos.setUsage(T.DynamicDrawUsage); aNor.setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position', aPos); geo.setAttribute('normal', aNor);
  (function () {
    var idx = [];
    for (var s = 0; s < NS; s++) {
      var b0 = s * NR * RS;
      for (var j = 0; j < NR - 1; j++) for (var k = 0; k < RS; k++) {
        var a = b0 + j * RS + k, b = b0 + j * RS + (k + 1) % RS, c = a + RS, d = b + RS;
        idx.push(a, b, c, b, d, c);
      }
    }
    geo.setIndex(idx);
  })();
  var malha = new T.Mesh(geo, cromo); malha.frustumCulled = false;
  var espelho = new T.Mesh(geo, cromoEsp); espelho.frustumCulled = false;
  espelho.matrixAutoUpdate = false; espelho.visible = false; espelho.renderOrder = -1;
  var pivo = new T.Group(), inclina = new T.Group(), giro = new T.Group();
  pivo.add(inclina); inclina.add(giro); giro.add(malha);
  cena.add(pivo); cena.add(espelho);

  var cT = new Float32Array(RS), sT = new Float32Array(RS), cF = [], sF = [];
  for (var k0 = 0; k0 < RS; k0++) { cT[k0] = Math.cos(k0 / RS * Math.PI * 2); sT[k0] = Math.sin(k0 / RS * Math.PI * 2); }
  for (var q0 = 0; q0 <= CAP; q0++) { var f0 = q0 / CAP * Math.PI / 2; cF[q0] = Math.cos(f0); sF[q0] = Math.sin(f0); }

  var cur = new Float32Array(NS * NP * 3), curR = new Float32Array(NS * NP);
  var de = new Float32Array(NS * NP * 3), deR = new Float32Array(NS * NP);
  var vivoBuf = new Float32Array(NS * NP * 3);
  var tan = new Float32Array(NP * 3), nrm = new Float32Array(NP * 3), bin = new Float32Array(NP * 3);

  function constroi() {
    var v = 0;
    for (var s = 0; s < NS; s++) {
      var o = s * NP * 3, i, l, tx, ty, tz;
      var px = 1, py = 0, pz = 0;
      for (i = 0; i < NP; i++) {
        var i0 = i > 0 ? i - 1 : 0, i1 = i < NP - 1 ? i + 1 : NP - 1;
        tx = cur[o + i1 * 3] - cur[o + i0 * 3]; ty = cur[o + i1 * 3 + 1] - cur[o + i0 * 3 + 1]; tz = cur[o + i1 * 3 + 2] - cur[o + i0 * 3 + 2];
        l = Math.sqrt(tx * tx + ty * ty + tz * tz);
        if (l < 1e-9) { tx = px; ty = py; tz = pz; } else { tx /= l; ty /= l; tz /= l; }
        tan[i * 3] = tx; tan[i * 3 + 1] = ty; tan[i * 3 + 2] = tz; px = tx; py = ty; pz = tz;
      }
      tx = tan[0]; ty = tan[1]; tz = tan[2];
      var ax = 0, ay = 0, az = 1; if (Math.abs(tz) > 0.85) { ay = 1; az = 0; }
      var d = ax * tx + ay * ty + az * tz;
      var nx = ax - tx * d, ny = ay - ty * d, nz = az - tz * d;
      l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
      for (i = 0; i < NP; i++) {
        tx = tan[i * 3]; ty = tan[i * 3 + 1]; tz = tan[i * 3 + 2];
        d = nx * tx + ny * ty + nz * tz; nx -= tx * d; ny -= ty * d; nz -= tz * d;
        l = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (l < 1e-6) { nx = -ty; ny = tx; nz = 0; l = Math.sqrt(nx * nx + ny * ny) || 1; }
        nx /= l; ny /= l; nz /= l;
        nrm[i * 3] = nx; nrm[i * 3 + 1] = ny; nrm[i * 3 + 2] = nz;
        bin[i * 3] = ty * nz - tz * ny; bin[i * 3 + 1] = tz * nx - tx * nz; bin[i * 3 + 2] = tx * ny - ty * nx;
      }
      for (var j = 0; j < NR; j++) {
        var q, sg;
        if (j < CAP) { i = 0; q = CAP - j; sg = -1; } else if (j < CAP + NP) { i = j - CAP; q = 0; sg = 0; } else { i = NP - 1; q = j - CAP - NP + 1; sg = 1; }
        var r = curR[s * NP + i], i3 = i * 3;
        var cx = cur[o + i3], cy = cur[o + i3 + 1], cz = cur[o + i3 + 2];
        var Tx = tan[i3], Ty = tan[i3 + 1], Tz = tan[i3 + 2], Nx = nrm[i3], Ny = nrm[i3 + 1], Nz = nrm[i3 + 2], Bx = bin[i3], By = bin[i3 + 1], Bz = bin[i3 + 2];
        var ka = sg * sF[q], kr = cF[q];
        for (var k = 0; k < RS; k++) {
          var ux = (Nx * cT[k] + Bx * sT[k]) * kr + Tx * ka;
          var uy = (Ny * cT[k] + By * sT[k]) * kr + Ty * ka;
          var uz = (Nz * cT[k] + Bz * sT[k]) * kr + Tz * ka;
          posA[v] = cx + ux * r; posA[v + 1] = cy + uy * r; posA[v + 2] = cz + uz * r;
          norA[v] = ux; norA[v + 1] = uy; norA[v + 2] = uz; v += 3;
        }
      }
    }
    aPos.needsUpdate = true; aNor.needsUpdate = true;
  }

  /* ---------- Desenho das formas ---------- */
  function suaviza(pts, rr, fechado) {
    var n = pts.length, out = [];
    if (n < 3) return pts.map(function (p) { return [p[0], p[1], p[2] || 0]; });
    for (var i = 0; i < n; i++) {
      var p = pts[i], P = [p[0], p[1], p[2] || 0];
      if (!fechado && (i === 0 || i === n - 1)) { out.push(P); continue; }
      var a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
      var A0 = [a[0], a[1], a[2] || 0], B0 = [b[0], b[1], b[2] || 0];
      var d1 = [P[0] - A0[0], P[1] - A0[1], P[2] - A0[2]], d2 = [B0[0] - P[0], B0[1] - P[1], B0[2] - P[2]];
      var l1 = Math.hypot(d1[0], d1[1], d1[2]), l2 = Math.hypot(d2[0], d2[1], d2[2]);
      var r = Math.min(p[3] != null ? p[3] : rr, l1 * 0.5, l2 * 0.5);
      if (r < 1e-4) { out.push(P); continue; }
      var A = [P[0] - d1[0] / l1 * r, P[1] - d1[1] / l1 * r, P[2] - d1[2] / l1 * r];
      var B = [P[0] + d2[0] / l2 * r, P[1] + d2[1] / l2 * r, P[2] + d2[2] / l2 * r];
      for (var k = 0; k <= 8; k++) {
        var t = k / 8, u = 1 - t;
        out.push([u * u * A[0] + 2 * u * t * P[0] + t * t * B[0], u * u * A[1] + 2 * u * t * P[1] + t * t * B[1], u * u * A[2] + 2 * u * t * P[2] + t * t * B[2]]);
      }
    }
    if (fechado) out.push(out[0].slice());
    return out;
  }
  function arco(cx, cy, r, a0, a1, n, zy) {
    var p = [];
    for (var i = 0; i <= n; i++) {
      var a = a0 + (a1 - a0) * i / n;
      p.push(zy ? [0, cy + Math.sin(a) * r, Math.cos(a) * r] : [cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0]);
    }
    return p;
  }
  function anel(cx, cy, r) { return arco(cx, cy, r, Math.PI / 2, Math.PI / 2 + Math.PI * 2, 40); }
  function compr(p) { var L = 0; for (var i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]); return L; }
  function reamostra(p, n) {
    var L = [0], i;
    for (i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]));
    var tot = L[L.length - 1] || 1e-6, out = new Float32Array(n * 3), j = 0;
    for (i = 0; i < n; i++) {
      var s = tot * i / (n - 1);
      while (j < p.length - 2 && L[j + 1] < s) j++;
      var t = (s - L[j]) / ((L[j + 1] - L[j]) || 1); t = Math.max(0, Math.min(1, t));
      out[i * 3] = p[j][0] + (p[j + 1][0] - p[j][0]) * t;
      out[i * 3 + 1] = p[j][1] + (p[j + 1][1] - p[j][1]) * t;
      out[i * 3 + 2] = p[j][2] + (p[j + 1][2] - p[j][2]) * t;
    }
    return { p: out, len: tot };
  }
  function metades(p) {
    var L = compr(p), acc = 0, a = [p[0]], i;
    for (i = 1; i < p.length; i++) {
      var d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]);
      if (acc + d >= L / 2) break;
      acc += d; a.push(p[i]);
    }
    var b = [a[a.length - 1]].concat(p.slice(i));
    return [a, b];
  }
  function retRed(cx, cy, w, h, r) {
    var x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
    return suaviza([[cx, y1], [x1, y1], [x1, y0], [x0, y0], [x0, y1]], r, true);
  }
  function estrela(cx, cy, R, ky) {
    var p = [];
    for (var i = 0; i <= 64; i++) {
      var a = Math.PI / 2 + i / 64 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      p.push([cx + R * c * c * c, cy + R * ky * s * s * s, 0]);
    }
    return p;
  }

  var E = {};
  function estado(nome, fios, raio, o) {
    o = o || {};
    var pts = new Float32Array(NS * NP * 3), rr = new Float32Array(NS * NP), lens = [];
    var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], rmax = 0, s, i;
    for (s = 0; s < NS; s++) {
      var res = reamostra(fios[s].map(function (q) { return [q[0], q[1], q[2] || 0]; }), NP); pts.set(res.p, s * NP * 3); lens.push(res.len);
      for (i = 0; i < NP; i++) {
        var r = typeof raio === 'function' ? raio(s, i / (NP - 1)) : raio;
        rr[s * NP + i] = r; if (r > rmax) rmax = r;
        for (var a = 0; a < 3; a++) { var v = res.p[i * 3 + a]; if (v < mn[a]) mn[a] = v; if (v > mx[a]) mx[a] = v; }
      }
    }
    var c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
    for (i = 0; i < NS * NP; i++) { pts[i * 3] -= c[0]; pts[i * 3 + 1] -= c[1]; pts[i * 3 + 2] -= c[2]; }
    E[nome] = {
      nome: nome, pts: pts, raios: rr, lens: lens, c: c,
      bb: { x0: mn[0] - c[0] - rmax, x1: mx[0] - c[0] + rmax, y0: mn[1] - c[1] - rmax, y1: mx[1] - c[1] + rmax },
      caixa: { w: mx[0] - mn[0] + 2 * rmax, h: mx[1] - mn[1] + 2 * rmax },
      rot: o.rot || [0, 0, 0], gira: o.gira || null, vaga: o.vaga || nome, ajuste: o.ajuste || 1,
      espelho: o.espelho || 0, vivo: o.vivo || null, flutua: o.flutua == null ? 1 : o.flutua, moldura: !!o.moldura
    };
    return E[nome];
  }

  /* KINORA: letras de um traço só, altura 1 */
  var RL = 0.072;
  var letras = [
    [[0, -0.5], [0, 0.5]],
    suaviza([[0.62, 0.5], [0.1, 0.0], [0.64, -0.5]], 0.12),
    [[0.94, -0.5], [0.94, 0.5]],
    suaviza([[1.24, -0.5], [1.24, 0.5], [1.94, -0.5], [1.94, 0.5]], 0.17),
    arco(2.74, 0, 0.5, Math.PI / 2, Math.PI / 2 + Math.PI * 2, 96),
    suaviza([[3.54, -0.5], [3.54, 0.5], [3.96, 0.5]].concat(arco(3.96, 0.25, 0.25, Math.PI / 2, -Math.PI / 2, 24).slice(1)).concat([[3.63, 0.0], [4.25, -0.5]]), 0.11),
    suaviza([[4.54, -0.5], [4.94, 0.5], [5.34, -0.5]], 0.08),
    [[4.70, -0.1], [5.18, -0.1]]
  ].map(function (p) { return p.map(function (q) { return [q[0], q[1], q[2] || 0]; }); });
  var eK = estado('kinora', letras, RL, { vaga: 'topo', espelho: 1, flutua: 1 });

  /* O nó: um laço contínuo (nó de quatro cruzamentos, laços concêntricos como na referência) cortado em 8 tubos, na proporção das letras */
  var NO_M = 3000, noPts = [], noL = [0];
  for (var m = 0; m <= NO_M; m++) {
    var tt0 = m / NO_M * Math.PI * 2, rn = 2 + Math.cos(2 * tt0);
    noPts.push([rn * Math.cos(3 * tt0) * 0.66, rn * Math.sin(3 * tt0) * 0.46, Math.sin(4 * tt0) * 0.62]);
    if (m) noL.push(noL[m - 1] + Math.hypot(noPts[m][0] - noPts[m - 1][0], noPts[m][1] - noPts[m - 1][1], noPts[m][2] - noPts[m - 1][2]));
  }
  var noTot = noL[NO_M], somaL = eK.lens.reduce(function (a, b) { return a + b; }, 0);
  var noFios = [], noIni = [], acc = 0, jj = 0;
  for (var s0 = 0; s0 < NS; s0++) {
    var a0 = acc / somaL * noTot, b0 = (acc + eK.lens[s0]) / somaL * noTot;
    noIni.push(acc / somaL); acc += eK.lens[s0];
    var seg = [];
    while (jj < NO_M && noL[jj + 1] < a0) jj++;
    var ta = (a0 - noL[jj]) / ((noL[jj + 1] - noL[jj]) || 1);
    seg.push([noPts[jj][0] + (noPts[jj + 1][0] - noPts[jj][0]) * ta, noPts[jj][1] + (noPts[jj + 1][1] - noPts[jj][1]) * ta, noPts[jj][2] + (noPts[jj + 1][2] - noPts[jj][2]) * ta]);
    var kk = jj + 1;
    while (kk < NO_M && noL[kk] < b0) { seg.push(noPts[kk]); kk++; }
    var k2 = Math.min(kk, NO_M), k1 = k2 - 1, tb = (b0 - noL[k1]) / ((noL[k2] - noL[k1]) || 1);
    seg.push([noPts[k1][0] + (noPts[k2][0] - noPts[k1][0]) * tb, noPts[k1][1] + (noPts[k2][1] - noPts[k1][1]) * tb, noPts[k1][2] + (noPts[k2][2] - noPts[k1][2]) * tb]);
    noFios.push(seg);
  }
  function fracNo(s, u) { return noIni[s] + u * eK.lens[s] / somaL; }
  function raioNo(s, u) { var g = fracNo(s, u); return 0.1 + 0.075 * (0.5 + 0.5 * Math.sin(g * Math.PI * 6 + 0.6)); }
  function vivoNo(base) {
    return function (t, out) {
      for (var s = 0; s < NS; s++) for (var i = 0; i < NP; i++) {
        var g = fracNo(s, i / (NP - 1)) * Math.PI * 2, o = (s * NP + i) * 3;
        out[o] = base[o] + 0.045 * Math.sin(t * 0.9 + g * 5);
        out[o + 1] = base[o + 1] + 0.04 * Math.cos(t * 0.7 + g * 4);
        out[o + 2] = base[o + 2] + 0.05 * Math.sin(t * 1.1 + g * 6);
      }
    };
  }
  var eNo = estado('no', noFios, raioNo, { vaga: 'topo', rot: [0.35, 0, 0], gira: [0.12, 0.42, 0.05], espelho: 1, ajuste: 0.96 });
  eNo.vivo = vivoNo(eNo.pts);
  var eNo2 = estado('no2', noFios, raioNo, { vaga: 'contato', rot: [0.5, 0.4, 0.1], gira: [0.08, 0.3, 0.03], ajuste: 0.92 });
  eNo2.vivo = vivoNo(eNo2.pts);

  /* Fios soltos (manifesto) */
  var linhas = [];
  for (var s1 = 0; s1 < NS; s1++) linhas.push([[-3.5, (s1 - 3.5) * 0.17, 0], [3.5, (s1 - 3.5) * 0.17, 0]]);
  var eFios = estado('fios', linhas, 0.05, { vaga: 'fios', flutua: 0 });
  eFios.caixa.h = 1.9;
  eFios.vivo = function (t, out) {
    for (var s = 0; s < NS; s++) for (var i = 0; i < NP; i++) {
      var u = i / (NP - 1), x = -3.5 + 7 * u, o = (s * NP + i) * 3, env = Math.sin(Math.PI * u);
      out[o] = x;
      out[o + 1] = (s - 3.5) * 0.15 * (0.55 + 0.45 * env) + env * (0.38 * Math.sin(x * 0.85 + t * 0.55 + s * 0.2) + 0.1 * Math.sin(x * 2.1 - t * 0.8 + s * 0.5));
      out[o + 2] = env * 0.35 * Math.cos(x * 0.7 + s * 0.45 + t * 0.5);
    }
  };

  /* Os seis ofícios: o fio vira a MOLDURA de um trabalho real (o vídeo/site fica no HTML, dentro da moldura) */
  function retXY(xa, ya, xb, yb, r, z) {
    var p = suaviza([[(xa + xb) / 2, yb], [xb, yb], [xb, ya], [xa, ya], [xa, yb]], r, true);
    if (z) p = p.map(function (q) { return [q[0], q[1], z]; });
    return p;
  }
  function losango(x, y, d) { return suaviza([[x, y + d], [x + d, y], [x, y - d], [x - d, y]], 0.015, true); }
  // Mw × Mh: tamanho da tela do trabalho; F: distância do eixo do tubo até a borda da tela
  function moldura(nome, Mw, Mh, F, canto, topo, extras, raios) {
    var x0 = -Mw / 2, x1 = Mw / 2, y0 = -Mh / 2, y1 = Mh / 2;
    var q = metades(retXY(x0 - F, y0 - F, x1 + F, y1 + F + topo, canto));
    var fios = [q[0], q[1]].concat(extras(x0, y0, x1, y1));
    var e = estado(nome, fios, function (s) { return raios ? raios[s] : (s < 2 ? 0.05 : 0.03); }, { vaga: nome, flutua: 0, moldura: true });
    e.tela = { l: (x0 - e.c[0] - e.bb.x0) / e.caixa.w, t: (e.bb.y1 - (y1 - e.c[1])) / e.caixa.h, w: Mw / e.caixa.w, h: Mh / e.caixa.h };
    e.aspecto = e.caixa.w / e.caixa.h;
  }
  (function () {
    var F = 0.11;
    // 01 Web: janela de navegador em volta do site que rola
    moldura('srv1', 3.2, 2.0, F, 0.12, 0.38, function (x0, y0, x1, y1) {
      var yh = y1 + F + 0.19;
      return [[[x0 - F, y1 + F], [x1 + F, y1 + F]], anel(x0 + 0.1, yh, 0.045), anel(x0 + 0.26, yh, 0.045), anel(x0 + 0.42, yh, 0.045),
        retXY(-0.72, yh - 0.075, 0.72, yh + 0.075, 0.075), anel(-0.92, yh, 0.05)];
    });
    // 02 Apps: tablet (moldura, borda interna, câmera, botões, entrada)
    moldura('srv2', 3.2, 1.8, 0.26, 0.26, 0, function (x0, y0, x1, y1) {
      return [retXY(x0 - 0.07, y0 - 0.07, x1 + 0.07, y1 + 0.07, 0.08), anel(x0 - 0.16, 0, 0.03),
        [[0.6, y1 + 0.37], [1.0, y1 + 0.37]], [[1.14, y1 + 0.37], [1.34, y1 + 0.37]], [[x1 + 0.37, 0.25], [x1 + 0.37, 0.7]], [[-0.2, y0 - 0.37], [0.2, y0 - 0.37]]];
    }, [0.05, 0.05, 0.018, 0.02, 0.035, 0.035, 0.035, 0.035]);
    // 03 Filmes: película com perfurações dos dois lados
    moldura('srv3', 1.8, 3.2, F, 0.08, 0, function (x0, y0, x1, y1) {
      var f = [], xs = [x0 - F - 0.24, x1 + F + 0.24];
      xs.forEach(function (x) { [1.1, 0, -1.1].forEach(function (y) { f.push(retXY(x - 0.08, y - 0.12, x + 0.08, y + 0.12, 0.05)); }); });
      return f;
    });
    // 04 Motion: linha do tempo com cursor e quadros-chave
    moldura('srv4', 1.8, 3.2, F, 0.08, 0, function (x0, y0, x1, y1) {
      var yt = y0 - F - 0.34;
      return [[[x0 - F, yt], [x1 + F, yt]], [[0.25, yt - 0.17], [0.25, yt + 0.24]], losango(-0.68, yt, 0.09), losango(-0.3, yt, 0.09), losango(0.55, yt, 0.09), losango(0.82, yt, 0.09)];
    });
    // 05 CGI & 3D: caixa 3D cuja face da frente é o render
    var D = 0.7;
    moldura('srv5', 3.2, 1.8, F, 0.05, 0, function (x0, y0, x1, y1) {
      var a = x0 - F, b = x1 + F, c = y0 - F, d = y1 + F, tras = metades(retXY(a, c, b, d, 0.05, -D));
      return [tras[0], tras[1], [[a, d, 0], [a, d, -D]], [[b, d, 0], [b, d, -D]], [[b, c, 0], [b, c, -D]], [[a, c, 0], [a, c, -D]]];
    }, [0.05, 0.05, 0.04, 0.04, 0.035, 0.035, 0.035, 0.035]);
    // 06 IA: balão de conversa com faíscas
    var b6 = function (x0, y0, x1, y1) {
      return [anel(x1 - 0.52, y0 - F - 0.3, 0.055), anel(x1 - 0.32, y0 - F - 0.3, 0.055), anel(x1 - 0.12, y0 - F - 0.3, 0.055),
        estrela(x1 + 0.5, y1 + 0.36, 0.32, 1.15), estrela(x1 + 0.84, y1 - 0.14, 0.15, 1.15), estrela(x1 + 0.2, y1 + 0.74, 0.11, 1.15)];
    };
    (function () {
      var Mw = 2.8, Mh = 2.1, x0 = -Mw / 2, x1 = Mw / 2, y0 = -Mh / 2, y1 = Mh / 2, a = x0 - F, b = x1 + F, c = y0 - F, d = y1 + F;
      var balao = suaviza([[0, d], [b, d], [b, c], [a + 0.78, c, 0, 0.04], [a + 0.18, c - 0.42, 0, 0.03], [a + 0.36, c, 0, 0.04], [a, c], [a, d]], 0.18, true);
      var q = metades(balao), fios = [q[0], q[1]].concat(b6(x0, y0, x1, y1));
      var e = estado('srv6', fios, function (s) { return s < 2 ? 0.05 : 0.03; }, { vaga: 'srv6', flutua: 0, moldura: true });
      e.tela = { l: (x0 - e.c[0] - e.bb.x0) / e.caixa.w, t: (e.bb.y1 - (y1 - e.c[1])) / e.caixa.h, w: Mw / e.caixa.w, h: Mh / e.caixa.h };
      e.aspecto = e.caixa.w / e.caixa.h;
    })();
    // Processo contado pelo próprio fio: 01 o nó · 02 o desenho (storyboard) · 03 a montagem · 04 a estreia (play)
    var p1 = estado('p1', noFios, raioNo, { vaga: 'proc', rot: [0.45, 0.25, 0], gira: [0.1, 0.32, 0.04], ajuste: 0.82 });
    p1.vivo = vivoNo(p1.pts);
    var qs = [[-0.7, 0.62], [0.7, 0.62], [-0.7, -0.5], [0.7, -0.5]], sb = [];
    qs.forEach(function (q) { sb.push(retXY(q[0] - 0.6, q[1] - 0.33, q[0] + 0.6, q[1] + 0.33, 0.07)); });
    qs.forEach(function (q, k) { sb.push([[q[0] - 0.55, q[1] - 0.5], [q[0] + (k % 2 ? 0.1 : 0.3), q[1] - 0.5]]); });
    estado('p2', sb, 0.045, { vaga: 'proc', rot: [0.06, -0.3, 0], ajuste: 0.86 });
    estado('p3', [retXY(-1.25, -0.85, 1.25, 0.85, 0.12), [[-1.25, 0.55], [1.25, 0.55]], retXY(-1.05, -0.65, -0.05, 0.35, 0.06),
      retXY(0.15, -0.05, 1.05, 0.35, 0.06), retXY(0.15, -0.65, 1.05, -0.25, 0.06),
      [[-1.05, 0.71], [-0.5, 0.71]], [[0.55, 0.71], [0.75, 0.71]], [[0.88, 0.71], [1.05, 0.71]]], 0.045, { vaga: 'proc', rot: [0.06, -0.3, 0], ajuste: 0.86 });
    var raios = [];
    for (var rr = 0; rr < 5; rr++) { var an = Math.PI / 2 + (rr - 2) * 0.5; raios.push([[Math.cos(an) * 1.2, Math.sin(an) * 1.2], [Math.cos(an) * 1.5, Math.sin(an) * 1.5]]); }
    var circ = metades(arco(0, 0, 0.95, -Math.PI / 2, Math.PI * 1.5, 96));
    estado('p4', [circ[0], circ[1], suaviza([[-0.28, 0.44], [0.5, 0], [-0.28, -0.44]], 0.1, true)].concat(raios), 0.05, { vaga: 'proc', rot: [0.04, -0.28, 0], ajuste: 0.86 });
    // Contato: o nó se desata em OLÁ!
    estado('ola', [arco(0.5, 0, 0.5, Math.PI / 2, Math.PI * 1.5, 48), arco(0.5, 0, 0.5, Math.PI * 1.5, Math.PI * 2.5, 48),
      suaviza([[1.3, 0.5], [1.3, -0.5], [1.85, -0.5]], 0.1), suaviza([[2.15, -0.5], [2.55, 0.5], [2.95, -0.5]], 0.08), [[2.31, -0.1], [2.79, -0.1]],
      [[2.5, 0.66], [2.78, 0.9]], [[3.3, 0.5], [3.3, -0.16]], anel(3.3, -0.42, 0.05)], RL, { vaga: 'contato', flutua: 1, ajuste: 0.8 });
    // Processo: linha com quatro anéis (alinhados às colunas)
    estado('proc', [[[-4.25, 0], [-3.2, 0]], [[-2.8, 0], [-1.2, 0]], [[-0.8, 0], [0.8, 0]], [[1.2, 0], [2.8, 0]],
      anel(-3, 0, 0.18), anel(-1, 0, 0.18), anel(1, 0, 0.18), anel(3, 0, 0.18)], 0.05, { vaga: 'proc', flutua: 0 });
    E.proc.caixa = { w: 8, h: 0.5 };
  })();

  /* ---------- Movimento ---------- */
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ioCub(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function ioSen(x) { return -(Math.cos(Math.PI * x) - 1) / 2; }

  var alvo = null, tr = { ativo: false, t0: 0, dur: 1, passo: 0, ao: 0, bojo: 0, viagem: 1, total: 0, sobra: 0 };
  var vagaEl = null, vagaDeEl = null;
  var pose = { x: 0, y: 0, s: 1, vis: true }, poseDe = { x: 0, y: 0, s: 1 }, poseAlvo = { x: 0, y: 0, s: 1, vis: true };
  var rot = [0, 0, 0], rotDe = [0, 0, 0], giroAc = [0, 0, 0], esp = 0, espDe = 0;
  var tempo = 0, ultimo = 0, rel0 = performance.now();
  var mx = 0, my = 0, smx = 0, smy = 0, expo = gl.toneMappingExposure, expoAlvo = 1.05, ambIntro = 0;
  var marca = document.getElementById('fio-estado');
  var kInc = 1, pisoUlt = -1, pisoOp = -1;

  function agora() { return (performance.now() - rel0) / 1000; }
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }

  function lerVaga(e, el, out) {
    el = el || document.querySelector('[data-vaga="' + e.vaga + '"]');
    if (!el) { out.vis = false; return; }
    var r = el.getBoundingClientRect(), h = H(), wpp = VIS_H / h;
    out.x = (r.left + r.width / 2 - W() / 2) * wpp;
    out.y = -(r.top + r.height / 2 - h / 2) * wpp;
    out.s = Math.max(0.01, Math.min(r.width * wpp / e.caixa.w, r.height * wpp / e.caixa.h) * e.ajuste);
    out.vis = r.bottom > -h * 0.6 && r.top < h * 1.6;
  }

  function irPara(nome, o) {
    var e = E[nome]; o = o || {};
    if (!e) return;
    if (e === alvo && !o.forca && (!o.vaga || o.vaga === vagaEl)) return;
    var primeiro = !alvo;
    de.set(cur); deR.set(curR);
    poseDe.x = pose.x; poseDe.y = pose.y; poseDe.s = pose.s;
    for (var a = 0; a < 3; a++) {
      var d = rot[a] - e.rot[a];
      d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      rotDe[a] = e.rot[a] + d; giroAc[a] = 0;
    }
    espDe = esp;
    alvo = e; vagaDeEl = vagaEl; vagaEl = o.vaga || null;
    tr = {
      ativo: true, t0: agora(), dur: o.dur || 1.25, passo: o.passo != null ? o.passo : 0.045, ao: o.ao != null ? o.ao : 0.3,
      bojo: o.bojo != null ? o.bojo : 0.45, viagem: o.viagem || 1.1, sobra: o.sobra || 0
    };
    if (reduz || primeiro || o.ja || window.KINORA_INST) { tr.dur = 0.001; tr.passo = 0; tr.ao = 0; tr.bojo = 0; tr.viagem = 0.001; tr.sobra = 0; }
    tr.total = tr.dur + tr.passo * (NS - 1) + tr.ao;
    if (primeiro) {
      lerVaga(e, vagaEl, poseAlvo); poseDe.x = poseAlvo.x; poseDe.y = poseAlvo.y; poseDe.s = poseAlvo.s;
      for (a = 0; a < 3; a++) rotDe[a] = e.rot[a];
    }
    if (marca) marca.textContent = nome;
    html.setAttribute('data-fio', nome);
  }

  function quadro() {
    var t = agora(), dt = Math.min(0.05, t - ultimo); ultimo = t; tempo += reduz ? 0 : dt;
    if (!alvo) return;
    var tt = t - tr.t0, mudou = false, i, s;
    var alvoPts = alvo.pts;
    if (alvo.vivo && !reduz) { alvo.vivo(tempo, vivoBuf); alvoPts = vivoBuf; }
    if (tr.ativo) {
      for (s = 0; s < NS; s++) {
        var bs = 0.6 + 0.4 * Math.sin(s * 1.7 + 0.4), sw = Math.cos(s * 2.3);
        for (i = 0; i < NP; i++) {
          var u = i / (NP - 1), x = cl((tt - s * tr.passo - u * tr.ao) / tr.dur);
          var e = ioCub(x); if (tr.sobra) e += tr.sobra * Math.sin(Math.PI * x) * Math.max(0, x - 0.45) * 1.8;
          var bump = Math.sin(Math.PI * x) * tr.bojo, o = (s * NP + i) * 3, ir = s * NP + i;
          cur[o] = de[o] + (alvoPts[o] - de[o]) * e + bump * 0.22 * sw * Math.sin(u * Math.PI * 2 + s);
          cur[o + 1] = de[o + 1] + (alvoPts[o + 1] - de[o + 1]) * e + bump * 0.3 * sw * Math.cos(u * Math.PI * 3 + s);
          cur[o + 2] = de[o + 2] + (alvoPts[o + 2] - de[o + 2]) * e + bump * bs;
          // as pontas afinam enquanto se soltam (metal puxado, não cano)
          var ponta = Math.max(0, 1 - Math.min(u, 1 - u) * 7);
          curR[ir] = (deR[ir] + (alvo.raios[ir] - deR[ir]) * cl(e)) * (1 - 0.5 * Math.sin(Math.PI * x) * ponta);
        }
      }
      if (tt >= tr.total) { tr.ativo = false; cur.set(alvoPts); curR.set(alvo.raios); }
      mudou = true;
    } else if (alvo.vivo && !reduz) { cur.set(alvoPts); mudou = true; }
    if (mudou) constroi();

    // pose (presa à vaga do HTML)
    lerVaga(alvo, vagaEl, poseAlvo);
    var ev = ioSen(cl(tt / tr.viagem));
    if (vagaDeEl === null && !tr.ativo && tt > tr.viagem) ev = 1;
    pose.x = poseDe.x + (poseAlvo.x - poseDe.x) * ev;
    pose.y = poseDe.y + (poseAlvo.y - poseDe.y) * ev;
    pose.s = poseDe.s + (poseAlvo.s - poseDe.s) * ev;
    var bob = reduz ? 0 : Math.sin(tempo * 0.9) * 0.025 * pose.s * alvo.flutua;
    pivo.position.set(pose.x, pose.y + bob, 0);
    pivo.scale.setScalar(pose.s);
    for (var a = 0; a < 3; a++) {
      if (alvo.gira && !reduz) giroAc[a] += alvo.gira[a] * dt * ev;
      rot[a] = rotDe[a] + (alvo.rot[a] - rotDe[a]) * ev + giroAc[a];
    }
    giro.rotation.set(rot[0], rot[1], rot[2]);
    smx += (mx - smx) * 0.06; smy += (my - smy) * 0.06;
    // molduras ficam de frente (alinhadas ao trabalho); o resto inclina com o cursor
    kInc += ((alvo.moldura || reduz ? 0 : 1) - kInc) * 0.08;
    inclina.rotation.set(-smy * 0.12 * kInc, smx * 0.2 * kInc, 0);

    // luz do estúdio: acende na entrada e segue o cursor
    expo += (expoAlvo - expo) * (reduz ? 1 : 0.035);
    gl.toneMappingExposure = expo;
    ambIntro += (0 - ambIntro) * 0.025;
    if (cena.environmentRotation) cena.environmentRotation.set(smy * 0.3, tempo * 0.035 + smx * 0.55 + ambIntro, 0);

    // reflexo no chão (só no topo)
    esp = espDe + (alvo.espelho - espDe) * ev;
    var visivel = poseAlvo.vis || tr.ativo || tt < tr.viagem;
    if (esp > 0.01) {
      var piso = pose.y - (alvo.caixa.h * 0.5 + 0.2) * pose.s;
      pivo.updateMatrixWorld(true);
      var R = new T.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * piso, 0, 0, 1, 0, 0, 0, 0, 1);
      espelho.matrix.multiplyMatrices(R, malha.matrixWorld);
      espelho.matrixWorldNeedsUpdate = true;
      uEsp.uPiso.value = piso; uEsp.uFaixa.value = 0.75 * pose.s; uEsp.uForca.value = esp * 0.42;
      espelho.visible = true;
      // o chão do estúdio no HTML (linha de horizonte e brilho) fica na altura exata do reflexo
      var pisoPx = H() / 2 - piso * H() / VIS_H;
      if (Math.abs(pisoPx - pisoUlt) > 0.5) { pisoUlt = pisoPx; html.style.setProperty('--piso', pisoPx.toFixed(1) + 'px'); }
    } else espelho.visible = false;
    var op = Math.round(esp * 100) / 100;
    if (op !== pisoOp) { pisoOp = op; html.style.setProperty('--piso-op', op); }

    if (!visivel) { if (!quadro.limpo) { gl.clear(); quadro.limpo = true; } return; }
    quadro.limpo = false;
    gl.render(cena, cam);
    if (!quadro.pronto) { quadro.pronto = true; tela.setAttribute('data-pronto', '1'); }
  }

  function tamanho() {
    var w = W(), h = H();
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 820 ? 1.75 : 2));
    gl.setSize(w, h, true);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  tamanho();
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(tamanho, 120); });
  window.addEventListener('pointermove', function (ev) {
    if (ev.pointerType === 'touch') return;
    mx = ev.clientX / W() * 2 - 1; my = ev.clientY / H() * 2 - 1;
  }, { passive: true });

  // primeira forma: o nó (ou KINORA pronto, com movimento reduzido)
  var inicial = reduz ? 'kinora' : 'no';
  irPara(inicial, { ja: true });
  cur.set(E[inicial].pts); curR.set(E[inicial].raios); constroi();
  ambIntro = reduz ? 0 : -1.6;

  var introTimer = null;
  function intro(espera) {
    if (reduz || window.KINORA_INST) { irPara('kinora', { ja: true }); return; }
    clearTimeout(introTimer);
    introTimer = setTimeout(function () {
      // um tubo de cada vez, do K ao A: em qualquer quadro, parte já é letra e parte ainda é nó
      if (alvo === E.no) irPara('kinora', { dur: 0.85, passo: 0.09, ao: 0.3, bojo: 0.5, sobra: 0.06, viagem: 1.2 });
    }, espera == null ? 1300 : espera);
  }
  function rever() {
    if (reduz) return;
    irPara('no', { dur: 1.1, passo: 0.05, ao: 0.35, bojo: 0.6, viagem: 1.0, forca: true });
    ambIntro = -1.2;
    intro(2300);
  }

  var proprio = !window.gsap;
  if (proprio) (function laco() { if (!document.hidden) quadro(); requestAnimationFrame(laco); })();

  window.KinoraFio = {
    irPara: irPara, intro: intro, rever: rever, quadro: quadro, estados: E,
    estado: function () { return alvo && alvo.nome; },
    ocupado: function () { return tr.ativo; }
  };
})();
