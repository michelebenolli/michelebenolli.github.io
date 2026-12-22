// Il retro della scatola, vivo: le scacchiere del retro (board-game/sorgenti/scatola/scene_box.js, con gli attrezzi
// della scalata dell'app: blocchi in assonometria, luce, fianchi che sfumano nel foglio) disegnate su una tela e animate
// con la partita controllata col motore (retro-dati.js). Ogni scena parte da sola quando entra nello schermo, gira in
// loop con una pausa sulla posizione finale e torna all'inizio in dissolvenza; con «riduci il movimento» sta ferma sulla
// posizione finale. Una tela per scena: <canvas data-retro="eroe|passo1|passo2|passo3|scalini" data-stile="mano|cielo">.
(function () {
  'use strict';
  var G = window.MateScalata, D = window.MATE_RETRO;
  if (!G || !D) return;
  var BL = '#F0EAD0', BD = '#86A95E';
  // le luci del retro (LUCE_G) e della notte pulita (LUCE_N), come in scene_box.js; di notte la scacchiera del tema scuro
  var LUCE_G = { az: 0.7, con: 1, key: '#FFF3D2', shade: '#3F6F74', len: 0.9, ambCol: '#ffffff', ambAmt: 0, night: 0, lamp: 0, rays: 0 };
  var LUCE_N = { az: 0.7, con: 1, key: '#FFF6E0', shade: '#0B1D17', len: 0.9, ambCol: '#2E5A47', ambAmt: 0.18, night: 0, lamp: 0, rays: 0 };
  var NT = { sqL: '#E0DAC1', sqD: '#7D9D58' };
  var PI = Math.PI, clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ease = function (u) { u = clamp(u, 0, 1); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
  var easeIn = function (u) { u = clamp(u, 0, 1); return u * u; }, easeOut = function (u) { u = clamp(u, 0, 1); return 1 - (1 - u) * (1 - u); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var reduce = function () { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };

  // --- le immagini: pezzi e carte dell'app
  var IMG = {}, CARTE = {}, pronte = null;
  function carica() {
    if (pronte) return pronte;
    var load = function (svg) { return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); };
    var tutti = [];
    Object.keys(D.pezzi).forEach(function (k) { tutti.push(load(D.pezzi[k]).then(function (im) { IMG[k] = im; })); });
    Object.keys(D.carte).forEach(function (k) { tutti.push(load(D.carte[k]).then(function (im) { CARTE[k] = im; })); });
    var f = document.fonts && document.fonts.load ? document.fonts.load('20px AlegreyaSans_800ExtraBold').catch(function () {}) : Promise.resolve();
    tutti.push(f);
    return (pronte = Promise.all(tutti));
  }

  // --- gli attrezzi del retro (scene_box.js)
  var toni = function (L, light, dark) { return [G.lit(L, light, G.mix(light, dark, 0.54)), G.lit(L, dark, G.mix(dark, L.shade, 0.05))]; };
  /** La scacchiera n×n sul foglio: i fianchi sfumano nel foglio. (cx, cy) il centro del piano. */
  function tavola(c, cols, sheet, cx, cy, n, a, th, edge) {
    var k = n - 1, at = function (f, r) { return { x: cx + (f - r) * a, y: cy - (f + r - k) * a / 2 }; };
    for (var s = 2 * k; s >= 0; s--) for (var f = k; f >= 0; f--) {
      var r = s - f; if (r < 0 || r > k) continue;
      var p = at(f, r), dark = (f + r) % 2 === 0;
      G.block(c, p.x, p.y, a, th, dark ? cols[1] : cols[0], (r === 0 ? 2 : 0) | (f === 0 ? 1 : 0), sheet, 1, edge);
    }
    return at;
  }
  /** Il raggio dalla carta alla casella: una lama di luce che scende e il rombo della casella acceso. */
  function raggio(c, x0, y0, x1, y1, a, col, al) {
    if (al <= 0.01) return;
    var g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, G.rgba(col, 0)); g.addColorStop(1, G.rgba(col, al));
    c.fillStyle = g; c.beginPath(); c.moveTo(x0 - a * 0.25, y0); c.lineTo(x0 + a * 0.25, y0); c.lineTo(x1 + a * 0.75, y1); c.lineTo(x1 - a * 0.75, y1); c.closePath(); c.fill();
    c.globalAlpha = al; G.rhomb(c, x1, y1, a); c.fillStyle = col; c.fill(); c.globalAlpha = 1;
    c.globalAlpha = Math.min(1, al * 1.4); G.rhomb(c, x1, y1, a * 0.86); c.strokeStyle = '#FFFFFF'; c.lineWidth = 1.2; c.stroke(); c.globalAlpha = 1;
  }
  /** Una carta: centro (x, y), larga w, girata di rot gradi, con l'ombra morbida e, volendo, un chiarore dietro. */
  function carta(c, im, x, y, w, rot, al, glow, notte) {
    if (!im || al <= 0.01) return;
    var h = w * 1.4;
    c.save(); c.globalAlpha = al; c.translate(x, y); c.rotate(rot * PI / 180);
    if (glow) { c.globalCompositeOperation = notte ? 'lighter' : 'source-over'; G.glow(c, 0, 0, w * 1.6, notte ? '#D8FFB0' : '#FFF7D6', (notte ? 0.5 : 0.65) * glow); c.globalCompositeOperation = 'source-over'; }
    c.fillStyle = 'rgba(40,50,30,0.18)'; c.beginPath(); c.roundRect(-w / 2 + w * 0.05, -h / 2 + w * 0.09, w, h, w * 0.06); c.fill();
    c.drawImage(im, -w / 2, -h / 2, w, h);
    c.restore();
  }
  /** Un podio dei livelli come nella scalata: blocco verde col numero sul fianco (scene_box.js). */
  function podio(c, L, sheet, x, y, a, h, n, col) {
    var top = col || BD;
    G.block(c, x, y, a, h, G.lit(L, top, G.mix(top, L.shade, 0.1)), 3, sheet, 0.75, 'rgba(255,255,255,0.4)');
    if (n != null) {
      c.save(); c.transform(1, -0.5, 0, 1, x + a * 0.5, y + a * 0.25 + Math.min(h * 0.42, a * 1.1));
      c.fillStyle = 'rgba(255,255,255,0.92)'; c.font = (a * 0.62) + 'px AlegreyaSans_800ExtraBold'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(String(n), 0, 0); c.restore();
    }
  }
  /** La scala del retro (app_scalini_pulita): cinque podi che salgono, il Re sul quarto. 190 × 110. */
  function scalini(c, tema) {
    var L = tema.L, a = 15, sheet = tema.sheet;
    var st = [[32, 84, 1], [60, 70, 2], [88, 56, 3], [116, 42, 4], [144, 28, 5]];
    st.slice().reverse().forEach(function (s, j) { var i = st.length - 1 - j; podio(c, L, sheet, s[0], s[1], a, 60, s[2], i < 3 ? BD : i === 3 ? '#9CC46E' : '#CFC8B2'); });
    G.piece(c, IMG, 'wK', 116, 42 + a * 0.06, a * 1.9, 0.3, L);
  }

  // --- il tema: il colore del foglio è quello della pagina
  function tema(el) {
    var pg = el.closest('.pg') || document.documentElement, cs = getComputedStyle(pg);
    var notte = cs.getPropertyValue('--notte').trim() === '1';
    var sheet = (cs.getPropertyValue('--surface').trim() || '#FFFAEE');
    if (!/^#[0-9a-f]{6}$/i.test(sheet)) sheet = notte ? '#2C2821' : '#FFFAEE';
    var L = notte ? LUCE_N : LUCE_G;
    return { notte: notte, sheet: sheet, L: L, cols: notte ? toni(L, NT.sqL, NT.sqD) : toni(L, BL, BD), edge: notte ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.45)', luce: notte ? '#F6E7A8' : '#FFE680' };
  }

  // --- la partita in scena: le posizioni e i turni
  var sqi = function (n) { return ['abcde'.indexOf(n[0]), +n[1] - 1]; };
  /** La sceneggiatura di una scena: i pezzi (con le loro tracce), le carte, gli effetti, la durata. */
  function sceneggia(kind, stile) {
    var P = D.partite[kind], T = P.turni, pz = [], cards = [], fx = [], hand = null, fine = 0, chiave = 0, dopo = 0;
    var idn = 0, vivi = {};
    var nuovo = function (k, sq, t0) { var f = sqi(sq); var p = { id: idn++, k: k, tr: [{ t: t0 || 0, f: f[0], r: f[1], air: 0 }], dal: t0 || 0, al: 1e9, fall: null, trema: [] }; pz.push(p); return p; };
    var scelta = stile === 'cielo' || kind === 'passo2';
    // i turni uno dopo l'altro, secondo quanto dura ognuno
    var tt = kind === 'eroe' ? 0.7 : 0.5;
    var tempi = T.map(function (tu) { var t0 = tt, d = 0; if (tu.carta) d += tu.carta === 'X' ? 1.5 : 1.45; if (tu.da) d += (scelta ? 0.75 : 0) + 0.55; if (tu.scacco && !tu.matto) d += 0.8; tt = t0 + d + 0.45; return t0; });
    Object.keys(P.inizio).forEach(function (sq) { vivi[sq] = nuovo(P.inizio[sq], sq, 0); });
    if (kind === 'eroe' && stile === 'mano') hand = { slots: P.mani[0].map(function (n) { return [{ k: /^[PNBRQ]$/.test(n) ? 'w' + n : n, nome: n, dal: 0, al: 1e9 }]; }) };
    var nomeCarta = function (c, n) { return /^[PNBRQ]$/.test(n) ? (c ? 'b' : 'w') + n : n; };
    T.forEach(function (tu, i) {
      var t0 = tempi[i], tm = t0;
      if (tu.carta) {
        var cn = nomeCarta(tu.c, tu.carta), slot = -1;
        if (hand && tu.c === 0) {
          for (var s = 0; s < hand.slots.length; s++) { var cur = hand.slots[s][hand.slots[s].length - 1]; if (cur.nome === tu.carta && cur.al > 1e8) { slot = s; cur.al = t0; break; } }
          if (tu.pesca) hand.slots[slot].push({ k: nomeCarta(0, tu.pesca), nome: tu.pesca, dal: t0 + 1.9, al: 1e9 });
        }
        var da = stile === 'cielo' ? { tipo: 'fluttua' } : hand && tu.c === 0 ? { tipo: 'mano', slot: slot } : tu.c === 1 ? { tipo: 'sopra' } : { tipo: 'basso' };
        cards.push({ k: cn, sq: tu.csq, t0: t0, da: da, nero: tu.c === 1 });
        fx.push({ tipo: 'luce', sq: tu.csq, t0: t0 + 0.62, t1: t0 + 1.9 });
        if (/^[PNBRQ]$/.test(tu.carta)) {
          var p = nuovo((tu.c ? 'b' : 'w') + tu.carta, tu.csq, t0 + 0.8); p.tr[0].air = 0.55; p.tr.push({ t: t0 + 1.2, f: p.tr[0].f, r: p.tr[0].r, air: 0, e: 'in' });
          vivi[tu.csq] = p; tm = t0 + 1.45;
          if (kind === 'passo1') { chiave = t0 + 0.95; dopo = 1.0; }
        } else if (tu.carta === 'X') {
          var via = vivi[tu.csq]; via.al = t0 + 1.25; via.esce = [t0 + 0.95, t0 + 1.25]; delete vivi[tu.csq];
          fx.push({ tipo: 'lampo', sq: tu.csq, t0: t0 + 0.9, t1: t0 + 1.4 });
          tm = t0 + 1.5;
        }
      }
      if (tu.da) {
        var q = vivi[tu.da]; delete vivi[tu.da]; vivi[tu.a] = q;
        var ff = sqi(tu.a), dur = 0.55, salto = stile === 'mano' ? 0.32 : 0, resta = kind === 'passo2';
        if (scelta) { fx.push({ tipo: 'scelta', sq: tu.da, a: tu.a, punti: tu.bersagli, t0: tm, t1: tm + 0.75 + dur, resta: resta }); tm += 0.75; }
        var last = q.tr[q.tr.length - 1];
        q.tr.push({ t: tm, f: last.f, r: last.r, air: 0 });
        q.tr.push({ t: tm + dur, f: ff[0], r: ff[1], air: 0, salto: salto, e: 'io' });
        if (resta) {
          // come nell'app: la casella di partenza e quella d'arrivo restano gialle, e la scia sulle caselle attraversate
          fx.push({ tipo: 'ultima', da: tu.da, a: tu.a, t0: tm + dur - 0.05 });
          var d0 = sqi(tu.da), d1 = ff, n = Math.max(Math.abs(d1[0] - d0[0]), Math.abs(d1[1] - d0[1]));
          for (var k = 1; k < n; k++) fx.push({ tipo: 'scia', sq: 'abcde'[d0[0] + Math.sign(d1[0] - d0[0]) * k] + (d0[1] + Math.sign(d1[1] - d0[1]) * k + 1), t0: tm + dur * k / n });
          chiave = tm + dur + 0.35;
        }
        tm += dur;
      }
      if (tu.scacco) {
        var rk = tu.c ? 'wK' : 'bK', rsq = Object.keys(tu.dopo).filter(function (s) { return tu.dopo[s] === rk; })[0], re = vivi[rsq];
        if (tu.matto) {
          var rq = sqi(rsq), dir = rq[0] - rq[1] <= 0 ? -1 : 1;
          fx.push({ tipo: 'scacco', sq: rsq, t0: tm + 0.05, t1: 1e9 });
          re.trema.push([tm + 0.1, tm + 0.6]);
          re.fall = [tm + 0.75, tm + 1.2, dir];
          fx.push({ tipo: 'scintille', sq: rsq, dir: dir, t0: tm + 1.25 });
          chiave = tm + 1.9;
        } else {
          var fino = tempi[i + 1] !== undefined ? tempi[i + 1] + 1.15 : tm + 1.5;
          fx.push({ tipo: 'scacco', sq: rsq, t0: tm + 0.05, t1: fino });
          re.trema.push([tm + 0.1, tm + 0.6]);
        }
      }
      fine = Math.max(fine, tm + 0.3, tu.carta && tu.pesca && hand ? t0 + 2.4 : 0);
    });
    if (!chiave) chiave = fine;
    return { pz: pz, cards: cards, fx: fx, hand: hand, fine: chiave, dopo: dopo, pausa: kind === 'eroe' ? 3.2 : 2.6, dissolvi: 0.55 };
  }
  /** Dov'è un pezzo al tempo t: casella (anche a metà strada), quanto è in aria, se c'è. */
  function posa(p, t) {
    if (t < p.dal || t >= p.al) return null;
    var tr = p.tr, a = tr[0], i;
    for (i = 1; i < tr.length && tr[i].t <= t; i++) a = tr[i];
    var o = { f: a.f, r: a.r, air: a.air, al: 1, rot: 0, dx: 0 };
    if (i < tr.length) {
      var b = tr[i], u0 = (t - a.t) / (b.t - a.t);
      if (u0 > 0) {
        var u = b.e === 'in' ? easeIn(u0) : ease(u0);
        o.f = a.f + (b.f - a.f) * u; o.r = a.r + (b.r - a.r) * u; o.air = a.air + (b.air - a.air) * u;
        if (b.salto) o.air += b.salto * Math.sin(PI * u0);
      }
    }
    if (tr[0].air > 0 && t < p.dal + 0.15) o.al = seg(t, p.dal, p.dal + 0.15);
    if (p.esce) { var v = seg(t, p.esce[0], p.esce[1]); o.al = 1 - v; o.sc = 1 + 0.15 * Math.sin(PI * v); }
    p.trema.forEach(function (w) { if (t > w[0] && t < w[1]) o.dx = Math.sin((t - w[0]) * 40) * 0.07 * (1 - seg(t, w[0], w[1])); });
    if (p.fall) {
      var w0 = p.fall[0], w1 = p.fall[1], dir = p.fall[2] || -1;
      if (t > w0 - 0.55 && t < w0) o.rot = dir * Math.sin((t - w0 + 0.55) / 0.55 * PI * 4) * 0.09 * (1 - seg(t, w0 - 0.55, w0) * 0.6);
      if (t >= w0) { var uf = seg(t, w0, w1), th = (PI / 2 + 0.05) * easeIn(uf); if (t > w1) th = (PI / 2 + 0.05) * (1 - 0.06 * Math.sin(seg(t, w1, w1 + 0.2) * PI)); o.rot = dir * th; o.caduto = uf; o.dir = dir; }
    }
    return o;
  }

  // --- una scena su una tela
  function Scena(cv) {
    this.cv = cv; this.kind = cv.getAttribute('data-retro'); this.stile = cv.getAttribute('data-stile') || 'mano';
    this.t = 0; this.raf = 0; this.vista = false; this.last = 0; this.cache = null;
    if (this.kind !== 'scalini') this.sc = sceneggia(this.kind, this.stile);
  }
  Scena.prototype.durata = function () { return this.sc.fine + this.sc.pausa + this.sc.dopo + this.sc.dissolvi; };
  Scena.prototype.misura = function () {
    var w = this.cv.clientWidth; if (!w) return false;
    var dpr = Math.min(2, window.devicePixelRatio || 1), k = this.kind, h, g = {};
    if (k === 'scalini') { h = w * 110 / 190; g.k = w / 190; }
    else {
      var mano = k === 'eroe' && this.stile === 'mano';
      var pieno = k === 'eroe' && this.stile === 'cielo';
      g.a = Math.min(k === 'eroe' ? (pieno ? (w < 500 ? 58 : 52) : 46) : 30, (w - (pieno ? 4 : 14)) / 10);
      g.th = g.a * (pieno ? (w < 500 ? 3.3 : 2.4) : k === 'eroe' ? 2.5 : 2.1); g.ps = pieno ? 1.85 : 1.7;
      g.cx = w / 2; g.cy = g.a * (k === 'eroe' ? 2.5 : 2.2) + 2.5 * g.a;
      g.cw = Math.min(w * 0.17, 74);
      g.manoY = g.cy + 2.5 * g.a + g.th * 0.42;
      h = mano ? g.manoY + g.cw * 1.75 + 18 : g.cy + 2.5 * g.a + g.th + 4;
      g.at = function (f, r) { return { x: g.cx + (f - r) * g.a, y: g.cy - (f + r - 4) * g.a / 2 }; };
    }
    this.g = g; this.w = w; this.h = h; this.dpr = dpr;
    this.cv.style.height = h + 'px';
    var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (this.cv.width !== pw || this.cv.height !== ph) { this.cv.width = pw; this.cv.height = ph; }
    this.cache = null;
    return true;
  };
  Scena.prototype.tavola = function () {
    if (this.cache && this.cacheNotte === this.tm.notte) return this.cache;
    var b = document.createElement('canvas'); b.width = this.cv.width; b.height = this.cv.height;
    var c = b.getContext('2d'), g = this.g, tm = this.tm; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.fillStyle = tm.sheet; c.fillRect(0, 0, this.w, this.h);
    tavola(c, tm.cols, tm.sheet, g.cx, g.cy, 5, g.a, g.th, tm.edge);
    this.cache = b; this.cacheNotte = tm.notte; return b;
  };
  /** Le pose delle carte della mano (stile «mano»): un ventaglio come nella schermata iniziale dell'app. */
  Scena.prototype.slot = function (i) { var g = this.g, n = 5, d = i - (n - 1) / 2; return { x: g.cx + d * g.cw * 0.86, y: g.manoY + g.cw * 0.7 + Math.abs(d) * 4, w: g.cw, rot: d * 6 }; };
  /** Disegna la scena al tempo t (dentro il giro). */
  Scena.prototype.disegna = function (c, t) {
    var g = this.g, tm = this.tm, a = g.a, self = this;
    c.drawImage(this.tavola(), 0, 0, this.w, this.h);
    var fx = this.sc.fx;
    // sulle caselle: la scelta (giallo), lo scacco (rosso), i puntini, la luce
    var giallo = function (sq, al) { var q = sqi(sq), p = g.at(q[0], q[1]); c.globalAlpha = al; c.fillStyle = 'rgba(255,236,60,0.55)'; G.rhomb(c, p.x, p.y, a); c.fill(); c.globalAlpha = 1; };
    fx.forEach(function (e) {
      if (t < e.t0) return;
      // l'ultima mossa come nell'app: la casella d'arrivo gialla (quella di partenza la tiene la scelta), e la scia
      if (e.tipo === 'ultima') { giallo(e.a, seg(t, e.t0, e.t0 + 0.15)); return; }
      if (e.tipo === 'scia') { var qs = sqi(e.sq), ps = g.at(qs[0], qs[1]), as = 1 - 0.5 * seg(t, e.t0, e.t0 + 0.5); c.globalAlpha = as; c.fillStyle = 'rgba(255,236,60,0.45)'; c.beginPath(); c.ellipse(ps.x, ps.y, a * 0.42, a * 0.21, 0, 0, 6.2832); c.fill(); c.globalAlpha = 1; return; }
      if (t > e.t1 + 0.3 && !e.resta) return;
      var q = sqi(e.sq), p = g.at(q[0], q[1]);
      if (e.tipo === 'scelta') {
        var al = seg(t, e.t0, e.t0 + 0.15) * (e.resta ? 1 : 1 - seg(t, e.t1, e.t1 + 0.2));
        giallo(e.sq, al);
        // i puntini: spariscono quando il pezzo parte; nella scena del passo 2 restano, più chiari
        var ap = e.resta ? (t < e.t1 - 0.55 ? 1 : 0.55) : 1 - seg(t, e.t1 - 0.75, e.t1 - 0.55);
        if (ap > 0) e.punti.forEach(function (s) { if (e.resta && s === e.a && t > e.t1 - 0.2) return; var qq = sqi(s), pp = g.at(qq[0], qq[1]); c.globalAlpha = al * ap; c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.ellipse(pp.x, pp.y, a * 0.32, a * 0.16, 0, 0, 6.2832); c.fill(); c.globalAlpha = 1; });
      } else if (e.tipo === 'scacco') {
        var u = t - e.t0, puls = u < 0.9 ? 0.75 + 0.25 * Math.sin(u / 0.9 * PI * 4) : 0.85;
        var a2 = seg(t, e.t0, e.t0 + 0.12) * (1 - seg(t, e.t1, e.t1 + 0.2));
        c.globalAlpha = a2 * puls; c.fillStyle = 'rgba(240,70,60,0.85)'; G.rhomb(c, p.x, p.y, a); c.fill();
        c.globalAlpha = a2; G.rhomb(c, p.x, p.y, a * 0.9); c.strokeStyle = 'rgba(225,50,40,0.95)'; c.lineWidth = 1.6; c.stroke(); c.globalAlpha = 1;
      } else if (e.tipo === 'luce') {
        var al2 = seg(t, e.t0, e.t0 + 0.18) * (1 - seg(t, e.t1 - 0.4, e.t1));
        raggio(c, p.x, p.y - a * 5.2, p.x, p.y, a, tm.luce, 0.5 * al2);
      }
    });
    // i pezzi, da dietro in avanti
    var vis = [];
    this.sc.pz.forEach(function (p) { var o = posa(p, t); if (o) { o.k = p.k; vis.push(o); } });
    vis.sort(function (p, q) { return (q.f + q.r) - (p.f + p.r); });
    var s = a * (g.ps || 1.7);
    vis.forEach(function (o) {
      var p = g.at(o.f + o.dx, o.r), gy = p.y + a * 0.06;
      c.save(); c.globalAlpha = o.al;
      if (o.rot) {
        // il Re che cade, come reCaduto di scene_box.js: gira intorno al piede verso sinistra; l'ombra si allunga
        var down = o.caduto || 0;
        c.save(); c.fillStyle = G.mix(tm.L.shade, '#1c1b1a', 0.35); c.globalAlpha = 0.26 * down; c.beginPath(); c.ellipse(p.x + (o.dir || -1) * s * 0.42, gy + 3, s * 0.5, s * 0.12, 0, 0, 6.2832); c.fill(); c.restore();
        if (down < 1) { c.save(); c.globalAlpha = 1 - down; G.piece(c, {}, o.k, p.x, gy, s, 0.28, tm.L); c.restore(); }
        c.translate(p.x, gy); c.rotate(o.rot); c.drawImage(IMG[o.k], -s / 2, -s * 0.925, s, s);
      } else {
        if (o.sc) { c.translate(p.x, gy); c.scale(o.sc, o.sc); c.translate(-p.x, -gy); }
        G.piece(c, IMG, o.k, p.x, gy - o.air * a * 1.5, s, 0.28, tm.L, null, o.air, gy);
      }
      c.restore();
    });
    // il lampo dell'Eliminazione e le scintille
    fx.forEach(function (e) {
      if (e.tipo !== 'lampo' && e.tipo !== 'scintille') return;
      var q = sqi(e.sq), p = g.at(q[0], q[1]);
      if (e.tipo === 'lampo' && t > e.t0 && t < e.t1) { var u = seg(t, e.t0, e.t1); c.save(); c.globalCompositeOperation = tm.notte ? 'lighter' : 'source-over'; G.glow(c, p.x, p.y - a * 0.6, a * (1.2 + u), '#F75D59', 0.55 * (1 - u)); c.restore(); }
      if (e.tipo === 'scintille' && t > e.t0) {
        [[1.55, -1.0, 3.4, 0], [0.6, -1.55, 2.6, 0.12], [2.1, -1.7, 2.1, 0.24]].forEach(function (sp, j) {
          var u = seg(t, e.t0 + sp[3], e.t0 + sp[3] + 0.3), tw = 1 + 0.12 * Math.sin((t - e.t0) * 5 + j);
          if (u <= 0) return; var r = sp[2] * (a / 17) * (u < 1 ? 0.4 + 0.9 * easeOut(u) : tw);
          G.spark(c, p.x + (e.dir || -1) * sp[0] * a, p.y + sp[1] * a, r); c.fillStyle = '#F8C630'; c.fill();
        });
      }
    });
    // la mano (stile «mano»): le carte nei loro posti, quella pescata arriva da sotto
    if (this.sc.hand) this.sc.hand.slots.forEach(function (list, i) {
      list.forEach(function (cd) {
        if (t < cd.dal || t >= cd.al) return;
        var sl = self.slot(i), u = cd.dal > 0 ? easeOut(seg(t, cd.dal, cd.dal + 0.4)) : 1;
        carta(c, CARTE[cd.k], sl.x, sl.y - (1 - u) * 10, sl.w * (0.9 + 0.1 * u), sl.rot, u, 0, tm.notte);
      });
    });
    // le carte in volo: dalla mano (o da sopra, o ferme nel cielo) con l'arco e il giro, fin sopra la casella
    this.sc.cards.forEach(function (cd) {
      var t0 = cd.t0; if (t < t0 - (cd.da.tipo === 'fluttua' ? 0.3 : 0) || t > t0 + 1.25) return;
      var q = sqi(cd.sq), p = g.at(q[0], q[1]), fin = { x: p.x, y: Math.max(p.y - a * 3.1, a * 1.25 * 0.75 + 6), w: a * 1.25, rot: 360 + 6 };
      var st, x, y, w, rot, al = 1, glow = 0;
      if (cd.da.tipo === 'fluttua') {
        // ferma nel cielo come sul retro (passo 1), poi scende nella luce
        var fw = a * (self.kind === 'eroe' ? 1.7 : 1.4); st = { x: clamp(p.x + a * 1.5, fw * 0.75, self.w - fw * 0.75), y: Math.max(fw * 0.8, p.y - a * 4.4), w: fw, rot: 8 };
        var u1 = seg(t, t0 - 0.25, t0 + 0.2), u2 = ease(seg(t, t0 + 0.35, t0 + 0.8));
        x = st.x + (p.x - st.x) * u2; y = st.y + (p.y - a * 2.6 - st.y) * u2 - Math.sin(u2 * PI) * a * 0.6;
        w = st.w * (1 - 0.35 * u2); rot = st.rot - 368 * u2; al = u1; glow = 1 - u2 * 0.5;
      } else {
        st = cd.da.tipo === 'mano' ? self.slot(cd.da.slot) : cd.da.tipo === 'sopra' ? { x: clamp(p.x - a * 2.6, a * 1.4, self.w - a * 1.4), y: a * 1.5 * 0.75 + 6, w: a * 1.5, rot: -24, entra: true } : { x: self.w + a, y: p.y + a * 2, w: a * 1.6, rot: 20 };
        var lift = cd.da.tipo === 'mano' ? easeOut(seg(t, t0, t0 + 0.18)) : 1;
        var u = ease(seg(t, t0 + 0.12, t0 + 0.75));
        var mx = (st.x + fin.x) / 2, my = Math.max(Math.min(st.y, fin.y) - a * 2.4, st.w * 0.8 + 4);
        if (st.entra) al = seg(t, t0, t0 + 0.18);
        x = (1 - u) * (1 - u) * st.x + 2 * (1 - u) * u * mx + u * u * fin.x;
        y = (1 - u) * (1 - u) * (st.y - 12 * lift) + 2 * (1 - u) * u * my + u * u * fin.y;
        w = st.w * (1 + 0.08 * lift) + (fin.w - st.w) * u; rot = st.rot + (fin.rot - st.rot) * u;
        glow = seg(t, t0 + 0.6, t0 + 0.8);
      }
      // arrivata: si accende e si scioglie nella luce
      var dopo = seg(t, t0 + 0.9, t0 + 1.2); al *= 1 - dopo; w *= 1 - 0.3 * dopo;
      carta(c, CARTE[cd.k], x, y, w, rot, al, glow, tm.notte);
    });
  };
  Scena.prototype.frame = function (t) {
    var c = this.cv.getContext('2d'); c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.tm = tema(this.cv);
    if (this.kind === 'scalini') {
      c.fillStyle = this.tm.sheet; c.fillRect(0, 0, this.w, this.h);
      c.save(); c.scale(this.g.k, this.g.k); scalini(c, this.tm); c.restore(); return;
    }
    var sc = this.sc, L = this.durata(), tt = t % L, k = sc.fine, x0 = k + sc.pausa, x1 = x0 + sc.dopo;
    if (tt <= x0) this.disegna(c, Math.min(tt, k));
    else if (tt <= x1) this.disegna(c, k + (tt - x0));
    else {
      // la dissolvenza: dalla posizione finale torna l'inizio, mai un fotogramma vuoto
      this.disegna(c, 0);
      var u = (tt - x1) / sc.dissolvi;
      if (!this.buf || this.buf.width !== this.cv.width || this.buf.height !== this.cv.height) { this.buf = document.createElement('canvas'); this.buf.width = this.cv.width; this.buf.height = this.cv.height; }
      var b = this.buf.getContext('2d'); b.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); this.disegna(b, k + sc.dopo);
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1 - ease(u); c.drawImage(this.buf, 0, 0); c.globalAlpha = 1;
    }
  };
  Scena.prototype.fermo = function () { return this.kind === 'scalini' ? 0 : this.sc.fine; };

  // --- il motore delle scene: partono quando entrano nello schermo, si fermano quando escono
  var scene = [], forzato = null;
  function tick(now) {
    var attive = 0;
    scene.forEach(function (s) {
      if (!s.vista || s.kind === 'scalini' || forzato !== null) return;
      attive++;
      var dt = s.last ? Math.min(0.05, (now - s.last) / 1000) : 0; s.last = now; s.t += dt;
      s.frame(s.t);
    });
    raf = attive ? requestAnimationFrame(tick) : 0;
  }
  var raf = 0;
  function avvia() { if (!raf && !reduce() && forzato === null) { scene.forEach(function (s) { s.last = 0; }); raf = requestAnimationFrame(tick); } }
  function ridisegna() { scene.forEach(function (s) { if (!s.w) return; s.frame(forzato !== null ? forzato : reduce() ? s.fermo() : s.t); }); }
  // le tele: si cercano all'avvio e ogni volta che qualcuno lo chiede (nelle tavole le disegna React dopo lo script)
  var io = null, ro = null, ascolta = false;
  function cerca() {
    return carica().then(function () {
      if (!io && 'IntersectionObserver' in window) io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { var s = scene.filter(function (x) { return x.cv === e.target; })[0]; if (s) s.vista = e.isIntersecting; });
        avvia();
      }, { threshold: 0.2 });
      if (!ro && 'ResizeObserver' in window) ro = new ResizeObserver(function () { scene.forEach(function (s) { if (s.cv.clientWidth && s.cv.clientWidth !== s.w) s.misura(); }); ridisegna(); });
      document.querySelectorAll('canvas[data-retro]').forEach(function (cv) {
        if (cv.__retro) return; cv.__retro = true;
        var s = new Scena(cv); scene.push(s); s.misura();
        s.frame(reduce() || s.kind === 'scalini' ? s.fermo() : 0);
        if (io) io.observe(cv); else s.vista = true;
        if (ro) ro.observe(cv.parentElement);
      });
      if (!io) avvia();
      if (!ascolta) {
        ascolta = true;
        var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
        if (mq && mq.addEventListener) mq.addEventListener('change', function () { ridisegna(); avvia(); });
        var mqd = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
        if (mqd && mqd.addEventListener) mqd.addEventListener('change', ridisegna);
        new MutationObserver(ridisegna).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      }
      document.documentElement.setAttribute('data-retro-pronto', '1');
    });
  }
  function init() { cerca(); }
  window.MateRetro = {
    /** per le fotografie: tutte le scene ferme al secondo t del loro giro (null: riparte) */
    seek: function (t) { forzato = t; if (raf) { cancelAnimationFrame(raf); raf = 0; } if (t === null) { avvia(); return; } scene.forEach(function (s) { if (s.w) s.frame(t); }); },
    scene: function () { return scene; },
    /** cerca le tele nuove (le tavole del design le disegnano dopo lo script) */
    cerca: cerca,
    /** per le fotografie: ogni scena ferma sulla sua posizione finale */
    fermi: function () { forzato = -1; if (raf) { cancelAnimationFrame(raf); raf = 0; } scene.forEach(function (s) { if (s.w) s.frame(s.fermo()); }); },
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
