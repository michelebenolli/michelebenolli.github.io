// La scalata dei livelli di Mate!: tema.js, forme.js e motore.js di app/src/ui/levels/scalata coi mondi di
// app/src/game/worlds.json, come nella pagina della WebView. Non modificare: si rigenera dal repository.
var MATE_WORLDS = {"per":10,"worlds":[{"name":"Prato","board":["#EEF0D8","#93AE6E"],"hour":0.2,"night":"#16353D","moon":"#C4EAE0","gameNight":"#24392B","sign":"albero","fall":"acqua","air":["polline"],"airNight":["lucciole"],"life":["uccelli"],"lights":"lanterne","strata":0.12,"colors":{"sign":["#8DBE68","#B79E7C"],"fall":"#DDF5FB"}},{"name":"Neve","board":["#E6EEF5","#8FAAC4"],"hour":0.4,"night":"#22345A","moon":"#DCE8FF","gameNight":"#262F45","sign":"pino","fall":"ghiaccio","air":["neve"],"life":[],"lights":"lanterne","strata":0.3,"halo":true,"colors":{"sign":["#7FA2B5","#FFFFFF"]}},{"name":"Deserto","board":["#F4E7CB","#C6A06E"],"hour":0.6,"night":"#3A2A4C","moon":"#F0D6CC","gameNight":"#3E3024","sign":"ziggurat","fall":"sabbia","air":["sabbia"],"life":["uccelli"],"lights":"lanterne","strata":0.8,"colors":{"fall":"#FBEBC4"}},{"name":"Foresta","board":["#E2EBDD","#6E957F"],"hour":0.8,"night":"#3E2230","moon":"#FFD0BC","gameNight":"#1F3329","sign":"fusto","fall":"acqua","air":["lucciole"],"life":["uccelli"],"lights":"lanterne","strata":0.6,"colors":{"sign":["#5E8F73","#8A7466"],"fall":"#FFE3D3"}},{"name":"Lava","board":["#F1E2D8","#A87B6E"],"hour":1,"night":"#1F1B42","moon":"#A9B6F2","gameNight":"#392627","sign":"basalto","fall":"lava","air":["braci"],"life":[],"lights":"lanterne","strata":0.7,"colors":{"sign":["#6A5560","#FF9448"]}}]};
var MATE_KING_SVG = "<svg width=\"216\" height=\"216\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 72 72\"><path d=\"M55.96 26.96c-2.17-1.02-4.67-1.85-7.43-2.47.71-.99 1.13-2.2 1.13-3.5v-4.13c0-3.17-2.48-5.78-5.6-5.99v-.37c0-3.31-2.69-6-6-6h-4.13c-3.31 0-6 2.69-6 6v.37c-3.12.21-5.6 2.81-5.6 5.99v4.13c0 1.31.42 2.52 1.13 3.5-2.76.62-5.26 1.45-7.43 2.47-3 1.41-4.58 4.78-3.76 8l4.72 18.42-1.58 1.52c-.16.15-.3.31-.44.48a6.31 6.31 0 0 0-1.51 4.1v2.85c0 2.85 2.32 5.17 5.17 5.17h34.72c2.85 0 5.17-2.32 5.17-5.17v-2.85c0-1.49-.54-2.94-1.51-4.1-.14-.18-.29-.35-.44-.48l-1.58-1.52 4.72-18.42c.83-3.22-.75-6.58-3.75-7.99Z\" fill=\"#1c1b1a\"/><path d=\"M33.93 8.5h4.13c1.1 0 2 .9 2 2v17.32h-8.13V10.5c0-1.1.9-2 2-2\" fill=\"#d2cec5\"/><rect width=\"8.13\" height=\"19.32\" x=\"31.93\" y=\"9.26\" fill=\"#d2cec5\" rx=\"2\" ry=\"2\" transform=\"rotate(90 36 18.93)\"/><path d=\"M54.26 30.58c-4.45-2.1-10.98-3.42-18.26-3.42s-13.8 1.32-18.26 3.42c-1.27.6-1.93 2.02-1.58 3.38l5.3 20.68-3.27 3.14c-.05.05-.09.11-.13.16-.37.43-.59.97-.59 1.54v2.85c0 .65.53 1.17 1.17 1.17h34.71c.65 0 1.17-.53 1.17-1.17v-2.85c0-.57-.22-1.11-.59-1.54-.05-.05-.08-.11-.13-.16l-3.27-3.14 5.3-20.68c.35-1.36-.31-2.78-1.58-3.38Z\" fill=\"#fbfaf7\"/><path d=\"M36 49.35c-6.16 0-11.94-1.53-16.97-4.21l2.44 9.51h29.07l2.44-9.51c-5.03 2.68-10.81 4.21-16.97 4.21Z\" fill=\"#e9e6df\"/><path d=\"M17.47 62.33c0 .65.53 1.17 1.17 1.17h34.71c.65 0 1.17-.53 1.17-1.17v-2.85c0-.57-.22-1.11-.59-1.54H18.06c-.37.43-.59.97-.59 1.54z\" fill=\"#d2cec5\"/></svg>";
// Il tema dei mondi della scalata (13 novembre): da una riga di app/src/game/worlds.json ai valori del disegno
// (motore.js), senza disegni nuovi né codice nuovo per ogni mondo. Un mondo è:
//   - la scacchiera (due colori: sono anche quelli della partita del livello);
//   - l'ora (hour, da 0 l'alba a 1 la notte): dà la luce (da che parte, quanto sono lunghe le ombre, raggi, sole,
//     lanterne) e i colori del cielo, che sono quelli dei cinque mondi del 12 novembre, presi come fotogrammi della
//     giornata (alba, mattino, tarda mattina, pomeriggio, tramonto, notte): un'ora a metà li mescola;
//   - la tinta del cielo (tint, in gradi, e vivid): gira insieme tutta la famiglia del cielo (cielo, nuvole, ombre,
//     luce d'ambiente), così i rapporti fra i colori restano quelli approvati;
//   - la notte (night, un colore): il cielo col tema scuro, da cui viene tutta la scala dei colori di notte (nuvole,
//     ombre, luce d'ambiente); moon, il colore della luce della luna;
//   - le forme, da un catalogo (FORMS): il segno sulle colonne e sulle isole, quello che cade, l'aria (le particelle),
//     il cielo vivo (cose che si muovono nel cielo), le luci vicino alla scala. Le disegna forme.js;
//   - colors: i colori del segno e di quello che cade, se non vanno bene quelli calcolati;
//   - gameNight: il fondo della partita col tema scuro (tools/pelle/scene.js), se non va bene quello calcolato;
//   - fix: ritocchi a mano dei valori calcolati (day, night, dawnNight): li hanno i cinque mondi di prima dove la regola non
//     li ritrova uguali; il configuratore del laboratorio li mostra e li toglie.
// Qui c'è anche quello che serve al configuratore (laboratorio, /configuratore): i vincoli (check) e il generatore
// (generate). Logica pura, senza tela: gira in Node, nell'app e nelle pagine. Senza import né export ES: il generatore
// della pagina della scalata (app/scripts/gen-scalata-html.js) lo copia così com'è, prima di forme.js e motore.js.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MateTema = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

// ---------- colore ----------
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const toHex = rgb => '#' + rgb.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
const isHex = h => typeof h === 'string' && /^#[0-9a-fA-F]{6}$/.test(h);
/** [tinta 0–360, saturazione 0–1, luce 0–1]. */
function hsl(h) {
  const [r, g, b] = hex(h).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let s = 0, hh = 0;
  if (mx !== mn) {
    const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hh = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  }
  return [hh, s, l];
}
function fromHsl(h, s, l) {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = ((t % 1) + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return toHex([f(h / 360 + 1 / 3), f(h / 360), f(h / 360 - 1 / 3)].map(v => v * 255));
}
/** Gira la tinta di deg gradi e moltiplica la saturazione per sat (i grigi restano grigi). */
function turn(c, deg, sat = 1) {
  if (!deg && sat === 1) return c.toUpperCase();
  const [h, s, l] = hsl(c); return fromHsl(h + deg, s * sat, l);
}
/** La luminanza relativa (WCAG) e il contrasto fra due colori (da 1 a 21). */
const relLum = c => { const [r, g, b] = hex(c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = relLum(a), y = relLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/** La distanza fra due colori come la vede l'occhio (ΔE, CIE76 in Lab): sotto 5 quasi uguali, sopra 20 ben diversi. */
function lab(c) {
  const [r, g, b] = hex(c).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  const f = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047), y = f(r * 0.2126 + g * 0.7152 + b * 0.0722), z = f((r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const deltaE = (a, b) => { const x = lab(a), y = lab(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
/** Più viva: più saturazione e un po' più chiara se è scura. */
const vivid = (c, k = 0.25) => { const [h, s, l] = hsl(c); return fromHsl(h, s + (1 - s) * k, l < 0.45 ? l + 0.05 : l); };

// ---------- l'ora ----------
// I fotogrammi della giornata: le righe dei cinque mondi del 12 novembre (e l'alba sotto il primo), senza i colori
// della scacchiera e delle forme. Fra due fotogrammi i valori si mescolano; fra il tramonto e la notte la luce salta
// dall'altra parte (il sole tramonta, sale la luna) a metà.
const HOURS = [
  { at: 0, name: 'alba', sky: '#FDEBCB', key: '#FFE6BE', shade: '#6B5A78', amb: ['#FFE2B8', 0.06], cl: ['#FFF9EE', '#F7D7B4'], az: 0.95, len: 1.5, night: 0, lamp: 0, rays: 1, sun: 40 },
  { at: 0.2, name: 'mattino', sky: '#BDE3EE', key: '#FFF3D2', shade: '#3F6F74', amb: ['#FFFFFF', 0], cl: ['#FFFFFF', '#D3E6E4'], az: 0.8, len: 0.95, night: 0, lamp: 0, rays: 0.8, sun: 30 },
  { at: 0.4, name: 'tarda mattina', sky: '#DDEAF5', key: '#FFFFFF', shade: '#4A6699', amb: ['#D6E6F6', 0.08], cl: ['#FFFFFF', '#C5D5E8'], az: 0.42, len: 0.5, night: 0, lamp: 0, rays: 0.45, sun: 25 },
  { at: 0.6, name: 'pomeriggio', sky: '#F8D596', key: '#FFE9B5', shade: '#8A5648', amb: ['#FFDCA6', 0.08], cl: ['#FFF7E6', '#F2CF9F'], az: -0.42, len: 0.6, night: 0, lamp: 0, rays: 0.6, sun: 37 },
  { at: 0.8, name: 'tramonto', sky: '#E8997F', key: '#FFC49A', shade: '#553B70', amb: ['#F2A98C', 0.14], cl: ['#FFE0CF', '#F4A584'], az: -0.9, len: 1.3, night: 0.12, lamp: 0.55, rays: 1, sun: 43 },
  { at: 1, name: 'notte', sky: '#29254E', key: '#A9B6F2', shade: '#14122C', amb: ['#3B3372', 0.34], cl: ['#625D9C', '#48437F'], az: 0.6, len: 0.7, night: 1, lamp: 1, rays: 0, sun: 30 },
];
const clamp01 = v => Math.max(0, Math.min(1, +v || 0));
const lerp = (a, b, t) => a + (b - a) * t;
const round = (v, n = 3) => Math.round(v * 10 ** n) / 10 ** n;
/** Il nome dell'ora più vicina (per il configuratore). */
const hourName = u => HOURS.reduce((b, h) => (Math.abs(h.at - u) < Math.abs(b.at - u) ? h : b)).name;
/** La luce e i colori del cielo a un'ora (0–1), mescolando i due fotogrammi intorno. */
function hourAt(u) {
  u = clamp01(u);
  let k = 0; while (k < HOURS.length - 2 && u > HOURS[k + 1].at) k++;
  const a = HOURS[k], b = HOURS[k + 1], t = (u - a.at) / (b.at - a.at);
  const o = {};
  for (const f of ['sky', 'key', 'shade']) o[f] = mix(a[f], b[f], t);
  o.amb = [mix(a.amb[0], b.amb[0], t), round(lerp(a.amb[1], b.amb[1], t))];
  o.cl = [mix(a.cl[0], b.cl[0], t), mix(a.cl[1], b.cl[1], t)];
  for (const f of ['len', 'night', 'lamp', 'rays', 'sun']) o[f] = round(lerp(a[f], b[f], t));
  // fra il tramonto e la notte la luce non passa dal mezzo: resta da sinistra, poi c'è la luna da destra
  o.az = b.night >= 1 && a.night < 1 ? (t < 0.5 ? a.az : b.az) : round(lerp(a.az, b.az, t));
  return o;
}

// ---------- il catalogo delle forme ----------
// clima: freddo, mite, caldo, fuoco, magico (magico sta bene con tutti; freddo con caldo e fuoco stona).
// when: quando si vede bene: giorno, notte o sempre (di notte, col tema scuro, le forme «giorno» dell'aria e del
// cielo vivo si tolgono). colors: i colori di partenza dalla tavolozza del mondo (pal: light, dark, sky, key, shade).
const W = '#A88B6A';                                           // il legno
const FORMS = {
  sign: {
    albero: { label: 'Albero', clima: 'mite', colors: p => [vivid(p.dark), mix(W, p.light, 0.25)] },
    pino: { label: 'Pino con la neve', clima: 'freddo', colors: p => [mix(p.dark, '#5E7F8F', 0.3), '#FFFFFF'] },
    ziggurat: { label: 'Piramide a gradoni', clima: 'caldo', colors: p => [p.light, p.dark] },
    fusto: { label: 'Albero alto', clima: 'mite', colors: p => [mix(p.dark, '#4F7F63', 0.3), mix(W, p.dark, 0.35)] },
    basalto: { label: 'Colonne di basalto', clima: 'fuoco', glow: true, colors: p => [mix(p.dark, '#3A2A35', 0.45), '#FF9448'] },
    cactus: { label: 'Cactus', clima: 'caldo', colors: p => [mix('#6E9F5A', p.dark, 0.2), '#F27A9A'] },
    ciliegio: { label: 'Ciliegio in fiore', clima: 'mite', colors: () => ['#F6B9CB', '#8A6A5A'] },
    fungo: { label: 'Fungo', clima: 'magico', glow: true, colors: () => ['#E0645A', '#F4EBDD'] },
    cristallo: { label: 'Cristalli', clima: 'magico', glow: true, colors: p => [fromHsl(hsl(p.dark)[0] + 160, 0.6, 0.78), '#FFFFFF'] },
    roccia: { label: 'Rocce', clima: 'mite', colors: p => [mix(p.dark, '#8A8478', 0.55), vivid(mix(p.dark, '#7FA05A', 0.4))] },
    obelisco: { label: 'Obelisco', clima: 'caldo', colors: p => [mix(p.light, '#D8CCB0', 0.5), '#F8C630'] },
    torre: { label: 'Torretta', clima: 'mite', glow: true, colors: p => [mix(p.light, p.dark, 0.35), '#B5654A'] },
    dolmen: { label: 'Dolmen', clima: 'mite', colors: p => [mix(p.dark, '#9A968C', 0.6), vivid(mix(p.dark, '#7FA05A', 0.5))] },
    corallo: { label: 'Corallo', clima: 'magico', colors: () => ['#F28C7A', '#FFD3B8'] },
    lanterna: { label: 'Lanterna di pietra', clima: 'mite', glow: true, colors: p => [mix(p.dark, '#A8A397', 0.6), '#FFD27A'] },
  },
  fall: {
    acqua: { label: 'Cascata', clima: 'mite', color: p => mix('#DDF5FB', p.key, 0.25) },
    ghiaccio: { label: 'Ghiaccio', clima: 'freddo', color: () => '#EEF6FC' },
    sabbia: { label: 'Sabbia', clima: 'caldo', color: p => mix(p.light, '#FFF2D0', 0.5) },
    lava: { label: 'Lava', clima: 'fuoco', glow: true, color: () => '#FF9448' },
    miele: { label: 'Miele', clima: 'caldo', color: () => '#F2B33D' },
    luce: { label: 'Luce', clima: 'magico', glow: true, color: p => mix(p.key, '#FFFFFF', 0.4) },
    stelle: { label: 'Polvere di stelle', clima: 'magico', glow: true, color: () => '#FFF4C2' },
    nebbia: { label: 'Nebbia', clima: 'freddo', color: p => mix(p.sky, '#FFFFFF', 0.6) },
    liane: { label: 'Liane', clima: 'mite', color: p => vivid(mix(p.dark, '#5E9A48', 0.5)) },
    glicine: { label: 'Glicine', clima: 'mite', color: () => '#B79AE0' },
    radici: { label: 'Radici', clima: 'mite', color: p => mix('#8A6A50', p.dark, 0.2) },
  },
  air: {
    polline: { label: 'Polline e petali', clima: 'mite', when: 'giorno' },
    neve: { label: 'Neve', clima: 'freddo', when: 'sempre' },
    sabbia: { label: 'Sabbia nel vento', clima: 'caldo', when: 'sempre' },
    lucciole: { label: 'Lucciole', clima: 'mite', when: 'notte' },
    braci: { label: 'Braci', clima: 'fuoco', when: 'sempre' },
    foglie: { label: 'Foglie', clima: 'mite', when: 'sempre' },
    petali: { label: 'Petali', clima: 'mite', when: 'sempre' },
    pioggia: { label: 'Pioggia', clima: 'mite', when: 'sempre' },
    bolle: { label: 'Bolle', clima: 'magico', when: 'sempre' },
    scintille: { label: 'Scintille', clima: 'magico', when: 'sempre' },
    cenere: { label: 'Cenere', clima: 'fuoco', when: 'sempre' },
    spore: { label: 'Spore luminose', clima: 'magico', when: 'notte' },
    farfalle: { label: 'Farfalle', clima: 'mite', when: 'giorno' },
    bruma: { label: 'Bruma', clima: 'freddo', when: 'sempre' },
  },
  life: {
    uccelli: { label: 'Stormi', clima: 'mite', when: 'giorno', flock: true },
    mongolfiere: { label: 'Mongolfiere', clima: 'mite', when: 'giorno', flock: true },
    aquiloni: { label: 'Aquiloni', clima: 'mite', when: 'giorno', flock: true },
    lanterne: { label: 'Lanterne volanti', clima: 'magico', when: 'notte', flock: true },
    aurora: { label: 'Aurora', clima: 'freddo', when: 'notte' },
    arcobaleno: { label: 'Arcobaleno', clima: 'mite', when: 'giorno' },
    pianeta: { label: 'Pianeta', clima: 'magico', when: 'sempre' },
    cometa: { label: 'Cometa', clima: 'magico', when: 'notte' },
    fulmini: { label: 'Fulmini lontani', clima: 'fuoco', when: 'sempre' },
  },
  lights: {
    lanterne: { label: 'Lanterne', clima: 'mite' },
    bracieri: { label: 'Bracieri', clima: 'fuoco' },
    cristalli: { label: 'Cristalli', clima: 'magico' },
    funghi: { label: 'Funghi luminosi', clima: 'magico' },
    lampioni: { label: 'Lampioni', clima: 'mite' },
    nessuna: { label: 'Nessuna', clima: 'mite' },
  },
};
/** I limiti: quante cose diverse nell'aria e nel cielo (di più stona e pesa sui telefoni lenti). */
const MAX_AIR = 2, MAX_LIFE = 2;

// ---------- dal mondo ai valori del disegno ----------
/** La tavolozza di un mondo, da cui vengono i colori di partenza delle forme. */
function palette(w) {
  const h = hourAt(w.hour ?? 0.2), t = w.tint || 0, v = w.vivid ?? 1;
  return { light: w.board[0], dark: w.board[1], sky: turn(h.sky, t, v), key: h.key, shade: turn(h.shade, t, v), hour: h };
}
/** La tinta della notte se il mondo non dice il suo cielo di notte: i cieli freddi tengono la loro, quelli caldi vanno
 * verso il viola e il vino. */
function defaultNightHue(w) {
  const [h] = hsl(palette(w).sky);
  if (h >= 150 && h <= 260) return Math.round(h);
  const warm = h > 300 ? h - 360 : h;                          // da −60 a 150: rosso, arancio, giallo, verde
  return Math.round(((330 - Math.max(-30, Math.min(110, warm - 15)) * 2.58) % 360 + 360) % 360);
}
const nightAir = list => { const l = (list || []).filter(k => FORMS.air[k] && FORMS.air[k].when !== 'giorno'); return l.length ? l : ['lucciole']; };
const nightLife = list => (list || []).filter(k => FORMS.life[k] && FORMS.life[k].when !== 'giorno');
/** Il cielo di notte di un mondo: quello che dice, o uno nella tinta di partenza. */
const nightSky = w => (isHex(w.night) ? w.night.toUpperCase() : fromHsl(defaultNightHue(w), 0.38, 0.2));
/** La luce della luna: quella che il mondo dice, o un bianco freddo appena nella tinta della notte. */
const moonOf = w => (isHex(w.moon) ? w.moon.toUpperCase() : mix('#DCE6FF', fromHsl(hsl(nightSky(w))[0], 0.7, 0.86), 0.35));
/** I colori della notte dal suo cielo, con i rapporti medi dei cinque mondi di notte del 12 novembre: le ombre a poco più
 * di metà della sua luce, la luce d'ambiente un po' sopra, le nuvole più chiare e meno sature. */
function nightOf(sky, moon) {
  const [h, s, l] = hsl(sky);
  return {
    sky, key: moon, shade: fromHsl(h, Math.min(1, s + 0.1), l * 0.56), amb: [fromHsl(h, s, l * 1.4), 0.35],
    cl: [fromHsl(h, s * 0.65, l * 2.38), fromHsl(h, s * 0.75, l * 1.77)],
  };
}

/** La riga del disegno di un mondo, di giorno (night false) o col tema scuro. */
function row(w, night = false) {
  const p = palette(w), h = p.hour, t = w.tint || 0, v = w.vivid ?? 1, T = c => turn(c, t, v);
  const S = FORMS.sign[w.sign] ? w.sign : 'albero', F = w.fall && FORMS.fall[w.fall] ? w.fall : null;
  const r = {
    name: w.name, light: w.board[0], dark: w.board[1],
    sky: p.sky, key: h.key, shade: p.shade, amb: [T(h.amb[0]), h.amb[1]], cl: [T(h.cl[0]), T(h.cl[1])],
    az: h.az, len: h.len, night: h.night, lamp: h.lamp, rays: h.rays, sun: h.sun, ring: w.halo ? 1 : 0, strati: w.strata ?? 0.3,
    sign: S, signCol: (w.colors && w.colors.sign) || FORMS.sign[S].colors(p),
    fall: F ? [F, (w.colors && w.colors.fall) || FORMS.fall[F].color(p)] : null,
    air: (w.air || []).filter(k => FORMS.air[k]).slice(0, MAX_AIR),
    life: (w.life || []).filter(k => FORMS.life[k]).slice(0, MAX_LIFE),
    lights: FORMS.lights[w.lights] ? w.lights : 'lanterne',
  };
  if (w.fix && w.fix.day) Object.assign(r, w.fix.day);
  if (!night) return r;
  const n = nightOf(nightSky(w), moonOf(w));
  Object.assign(r, n, { az: 0.6, len: 0.7, night: 1, lamp: 1, rays: 0, air: (w.airNight || nightAir(w.air)).slice(0, MAX_AIR), life: (w.lifeNight || nightLife(w.life)).slice(0, MAX_LIFE) });
  if (w.fix && w.fix.night) Object.assign(r, w.fix.night);
  return r;
}
/** L'alba sotto il primo mondo: il primo fotogramma, con la tinta del primo mondo; di notte la sua notte, più scura. */
function dawn(first, night = false) {
  const h = HOURS[0], t = first ? first.tint || 0 : 0, v = first ? first.vivid ?? 1 : 1, T = c => turn(c, t, v);
  if (night) {
    const sky = first ? nightSky(first) : '#16353D', [h, s, l] = hsl(sky), n = nightOf(sky, first ? moonOf(first) : '#C4EAE0');
    const d = { ...n, sky: fromHsl(h, s, l * 0.69), cl: [fromHsl(h, s * 0.65, l * 2.1), fromHsl(h, s * 0.75, l * 1.55)], az: 0.6, len: 0.7, night: 1, lamp: 0.9, rays: 0, sun: 30, ring: 0 };
    return first && first.fix && first.fix.dawnNight ? { ...d, ...first.fix.dawnNight } : d;
  }
  return { sky: T(h.sky), key: h.key, shade: T(h.shade), az: h.az, len: h.len, amb: [T(h.amb[0]), h.amb[1]], night: 0, lamp: 0, rays: h.rays, cl: [T(h.cl[0]), T(h.cl[1])], sun: h.sun, ring: 0 };
}
/** Tutte le righe di worlds.json: giorno, notte, e le due albe. */
function rows(spec) {
  const ws = spec.worlds;
  return { day: ws.map(w => row(w, false)), night: ws.map(w => row(w, true)), dawn: dawn(ws[0], false), dawnNight: dawn(ws[0], true) };
}
/** Lo sfondo scuro della partita di un mondo col tema scuro (tools/pelle/scene.js): quello che il mondo dice (gameNight),
 * o lo scuro della scacchiera quasi nero. */
function fondoNotte(w) {
  if (isHex(w.gameNight)) return w.gameNight.toUpperCase();
  const [h, s] = hsl(w.board[1]); return fromHsl(h, Math.min(0.3, s), 0.18);
}
/** I ritocchi di un mondo: quanti valori sono scritti a mano invece che calcolati. */
const fixCount = w => (w.fix ? Object.values(w.fix).reduce((n, v) => n + (v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).length : 1), 0) : 0);

// ---------- i vincoli ----------
// Errori: il mondo non si salva (la partita non si legge, due mondi uguali, troppe cose che si muovono). Avvisi: si
// salva, ma è da guardare (stona, si ripete, si vede poco). Le soglie vengono dai cinque mondi del 12 novembre, tutti
// senza avvisi: contrasto fra le caselle da 1,98 a 2,9, fra la casella scura e i pezzi neri da 4,7 a 7,1, fra la
// chiara e i pezzi bianchi al più 1,21; distanza fra due scacchiere almeno 15.
const PIECE_INK = '#1C1B1A', PIECE_WHITE = '#FBFAF7';
const LIMITS = { squares: [1.6, 1.8], darkInk: [3.2, 4.2], lightWhite: 1.3, near: [6, 12], signOnBoard: 5 };
const climaOf = w => {
  const out = [];
  const add = (cat, k) => { if (k && FORMS[cat][k]) out.push([FORMS[cat][k].clima, FORMS[cat][k].label]); };
  add('sign', w.sign); add('fall', w.fall); (w.air || []).forEach(k => add('air', k)); (w.life || []).forEach(k => add('life', k)); if (w.lights !== 'nessuna') add('lights', w.lights);
  return out;
};
/** I controlli di un mondo k di spec: [{ level: 'errore' | 'avviso', msg }]. */
function check(spec, k) {
  const ws = spec.worlds, w = ws[k], out = [], err = msg => out.push({ level: 'errore', msg }), warn = msg => out.push({ level: 'avviso', msg });
  if (!w.name || !String(w.name).trim()) err('Il mondo non ha un nome.');
  else if (ws.some((o, j) => j !== k && o.name === w.name)) err(`C’è già un mondo che si chiama «${w.name}».`);
  if (!Array.isArray(w.board) || !isHex(w.board[0]) || !isHex(w.board[1])) { err('La scacchiera vuole due colori #RRGGBB.'); return out; }
  const [L, D] = w.board;
  // la partita si deve leggere: le caselle diverse fra loro, i pezzi neri sulle caselle scure, i bianchi sulle chiare
  const cs = contrast(L, D);
  if (relLum(L) <= relLum(D)) err('La casella chiara è più scura di quella scura.');
  else if (cs < LIMITS.squares[0]) err(`Le due caselle sono troppo simili (contrasto ${cs.toFixed(2)}, almeno ${LIMITS.squares[0]}).`);
  else if (cs < LIMITS.squares[1]) warn(`Le due caselle si distinguono poco (contrasto ${cs.toFixed(2)}; i mondi di oggi stanno fra 1,98 e 2,9).`);
  const ci = contrast(D, PIECE_INK);
  if (ci < LIMITS.darkInk[0]) err(`I pezzi neri si perdono sulla casella scura (contrasto ${ci.toFixed(2)}, almeno ${LIMITS.darkInk[0]}).`);
  else if (ci < LIMITS.darkInk[1]) warn(`I pezzi neri si leggono a fatica sulla casella scura (contrasto ${ci.toFixed(2)}).`);
  if (contrast(L, PIECE_WHITE) > LIMITS.lightWhite) warn('La casella chiara è scura per una scacchiera: i pezzi bianchi spiccano meno.');
  // diversi dagli altri mondi
  let best = null;
  ws.forEach((o, j) => { if (j === k || !o.board) return; const d = (deltaE(L, o.board[0]) + deltaE(D, o.board[1])) / 2; if (!best || d < best.d) best = { d, name: o.name }; });
  if (best && best.d < LIMITS.near[0]) err(`La scacchiera è quasi uguale a quella di ${best.name} (distanza ${best.d.toFixed(1)}).`);
  else if (best && best.d < LIMITS.near[1]) warn(`La scacchiera somiglia a quella di ${best.name} (distanza ${best.d.toFixed(1)}; i mondi di oggi stanno sopra 15).`);
  // le forme
  for (const [cat, key] of [['sign', 'sign'], ['fall', 'fall'], ['lights', 'lights']]) if (w[key] && !FORMS[cat][w[key]]) err(`Forma sconosciuta: ${w[key]}.`);
  for (const [cat, key, max, what] of [['air', 'air', MAX_AIR, 'nell’aria'], ['life', 'life', MAX_LIFE, 'nel cielo'], ['air', 'airNight', MAX_AIR, 'nell’aria di notte'], ['life', 'lifeNight', MAX_LIFE, 'nel cielo di notte']]) {
    const l = w[key] || [];
    if (l.length > max) err(`Al più ${max} cose diverse ${what}.`);
    for (const x of l) if (!FORMS[cat][x]) err(`Forma sconosciuta: ${x}.`);
  }
  if ((w.air || []).length + (w.life || []).length > 3) warn('Tante cose che si muovono insieme: la scala rischia di sparire.');
  const cl = climaOf(w), hot = cl.find(c => c[0] === 'caldo' || c[0] === 'fuoco'), cold = cl.find(c => c[0] === 'freddo');
  if (hot && cold) warn(`Freddo e caldo insieme: ${cold[1]} con ${hot[1]}. Può andare (un vulcano sotto la neve), ma guardalo bene.`);
  const hour = w.hour ?? 0.2;
  for (const [cat, key] of [['air', 'air'], ['life', 'life']]) for (const x of w[key] || []) {
    const f = FORMS[cat][x]; if (!f) continue;
    if (f.when === 'giorno' && hour > 0.9) warn(`${f.label} di notte si vedono poco.`);
    if (f.when === 'notte' && hour < 0.7) warn(`${f.label} si vedono bene solo verso sera.`);
  }
  // il segno deve staccarsi dalle colonne, che hanno i colori della scacchiera
  const sc = row(w).signCol;
  if (sc && isHex(sc[0]) && Math.min(deltaE(sc[0], L), deltaE(sc[0], D)) < LIMITS.signOnBoard && w.sign !== 'ziggurat') warn('Il segno ha quasi il colore della scacchiera: sulle colonne si vede poco.');
  // in fila coi mondi vicini
  const prev = ws[k - 1];
  if (prev) {
    if (prev.sign === w.sign) warn(`Lo stesso segno del mondo prima (${FORMS.sign[w.sign] ? FORMS.sign[w.sign].label : w.sign}).`);
    if (prev.fall && prev.fall === w.fall) warn('Cade la stessa cosa del mondo prima.');
    const ph = prev.hour ?? 0.2;
    if (hour < ph - 0.05 && ph < 0.95) warn('La giornata torna indietro rispetto al mondo prima (dopo la notte invece può ricominciare).');
  }
  for (const c of [w.colors && w.colors.fall, ...((w.colors && w.colors.sign) || [])]) if (c !== undefined && !isHex(c)) err('I colori delle forme vogliono #RRGGBB.');
  return out;
}
/** Tutti i controlli di tutti i mondi. */
const checkAll = spec => spec.worlds.map((_, k) => check(spec, k));

// ---------- i biomi e il generatore ----------
// Punti di partenza per un mondo nuovo: forme che stanno bene insieme, un'ora, dove cercare la tinta della scacchiera.
// Il generatore ne prende uno, cerca una scacchiera lontana da quelle degli altri mondi, e controlla.
const BIOMES = [
  { name: 'Ciliegi', sign: 'ciliegio', fall: 'glicine', air: ['petali'], life: ['aquiloni'], lights: 'lanterne', hour: [0.15, 0.3], hue: [320, 350], tint: [-25, -10] },
  { name: 'Oasi', sign: 'cactus', fall: 'acqua', air: ['farfalle'], life: ['uccelli'], lights: 'bracieri', hour: [0.5, 0.62], hue: [160, 185], tint: [0, 10] },
  { name: 'Bosco incantato', sign: 'fungo', fall: 'liane', air: ['spore', 'lucciole'], life: ['cometa'], lights: 'funghi', hour: [0.82, 0.92], hue: [265, 290], tint: [20, 40] },
  { name: 'Cristalli', sign: 'cristallo', fall: 'luce', air: ['scintille'], life: ['pianeta'], lights: 'cristalli', hour: [0.95, 1], hue: [185, 200], tint: [-20, 10] },
  { name: 'Autunno', sign: 'albero', fall: 'acqua', air: ['foglie'], life: ['mongolfiere'], lights: 'lampioni', hour: [0.6, 0.72], hue: [20, 32], tint: [-10, 5], colors: { sign: ['#E07B39', '#7A5A44'] } },
  { name: 'Scogliera', sign: 'roccia', fall: 'acqua', air: ['pioggia'], life: ['fulmini'], lights: 'lampioni', hour: [0.65, 0.75], hue: [200, 215], tint: [150, 175], vivid: 0.55 },
  { name: 'Rovine', sign: 'obelisco', fall: 'radici', air: ['polline'], life: ['aquiloni'], lights: 'bracieri', hour: [0.35, 0.5], hue: [36, 48], tint: [-5, 5] },
  { name: 'Aurora', sign: 'pino', fall: 'ghiaccio', air: ['neve'], life: ['aurora'], lights: 'lanterne', hour: [0.96, 1], hue: [170, 190], tint: [-60, -40] },
  { name: 'Cenere', sign: 'basalto', fall: 'lava', air: ['cenere', 'braci'], life: ['fulmini'], lights: 'bracieri', hour: [0.86, 0.94], hue: [350, 360], tint: [-10, 10], vivid: 0.4 },
  { name: 'Abisso', sign: 'corallo', fall: 'luce', air: ['bolle'], life: [], lights: 'cristalli', hour: [0.4, 0.5], hue: [178, 195], tint: [-30, -15] },
  { name: 'Nuvole', sign: 'torre', fall: 'nebbia', air: ['bruma'], life: ['mongolfiere', 'arcobaleno'], lights: 'lampioni', hour: [0.25, 0.4], hue: [205, 225], tint: [0, 10] },
  { name: 'Alveare', sign: 'dolmen', fall: 'miele', air: ['polline'], life: ['uccelli'], lights: 'lanterne', hour: [0.55, 0.65], hue: [46, 55], tint: [-5, 5] },
  { name: 'Ghiaccio', sign: 'cristallo', fall: 'ghiaccio', air: ['neve', 'bruma'], life: ['uccelli'], lights: 'lanterne', hour: [0.3, 0.4], hue: [195, 210], tint: [0, 10], halo: true },
  { name: 'Festa', sign: 'lanterna', fall: 'stelle', air: ['scintille'], life: ['lanterne'], lights: 'lampioni', hour: [0.85, 0.95], hue: [0, 15], tint: [10, 30] },
];
const rngOf = seed => { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
/** Una scacchiera nella tinta h: la chiara quasi bianca, la scura a metà, col contrasto giusto per la partita. */
function boardAt(h, r) {
  const L = fromHsl(h, 0.35 + r() * 0.25, 0.88 + r() * 0.04);
  for (let l = 0.62; l > 0.36; l -= 0.02) {
    const D = fromHsl(h + (r() - 0.5) * 16, 0.22 + r() * 0.16, l);
    if (contrast(L, D) >= 1.95 && contrast(D, PIECE_INK) >= LIMITS.darkInk[1]) return [L, D];
  }
  return [L, fromHsl(h, 0.28, 0.5)];
}
/** Un mondo nuovo, da solo: un bioma (biome, o uno a caso fra quelli che non ci sono ancora), una scacchiera lontana dalle
 * altre, un'ora che continua la giornata se può; si riprova finché i controlli non danno errori. at: dove andrà. */
function generate(spec, seed = Date.now(), opts = {}) {
  const r = rngOf(seed), ws = spec.worlds, at = opts.at ?? ws.length;
  const used = new Set(ws.map(w => w.sign));
  const pool = opts.biome ? BIOMES.filter(b => b.name === opts.biome) : BIOMES.filter(b => !used.has(b.sign));
  const pickFrom = pool.length ? pool : BIOMES;
  let best = null;
  for (let tries = 0; tries < 40; tries++) {
    const b = pickFrom[Math.floor(r() * pickFrom.length)], span = (x, a) => a[0] + (a[1] - a[0]) * x;
    // la tinta della scacchiera: dentro quella del bioma, la più lontana dagli altri mondi su qualche prova
    let board = null, far = -1;
    for (let q = 0; q < 8; q++) {
      const cand = boardAt(span(r(), b.hue), r), d = Math.min(99, ...ws.filter((_, j) => j !== at).map(o => (deltaE(cand[0], o.board[0]) + deltaE(cand[1], o.board[1])) / 2));
      if (d > far) { far = d; board = cand; }
    }
    const names = new Set(ws.filter((_, j) => j !== at).map(o => o.name));
    let name = b.name; for (let n = 2; names.has(name); n++) name = b.name + ' ' + n;
    const w = { name, board, hour: round(span(r(), b.hour), 2), tint: Math.round(span(r(), b.tint)), sign: b.sign, fall: b.fall, air: [...b.air], life: [...b.life], lights: b.lights, strata: round(0.1 + r() * 0.6, 2) };
    if (b.vivid !== undefined) w.vivid = b.vivid;
    if (b.halo) w.halo = true;
    if (b.colors) w.colors = JSON.parse(JSON.stringify(b.colors));
    const trial = { ...spec, worlds: ws.slice() }; trial.worlds[at] = w;
    const res = check(trial, at), errs = res.filter(x => x.level === 'errore').length, warns = res.length - errs;
    const score = errs * 100 + warns;
    if (!best || score < best.score) best = { w, score };
    if (!errs && warns === 0) break;
  }
  return best.w;
}

/** Un mondo di worlds.json senza i campi vuoti o uguali a quelli di partenza, con le chiavi sempre nello stesso ordine. */
const ORDER = ['name', 'board', 'hour', 'tint', 'vivid', 'night', 'moon', 'gameNight', 'sign', 'fall', 'air', 'airNight', 'life', 'lifeNight', 'lights', 'strata', 'halo', 'colors', 'fix'];
function clean(w) {
  const o = {};
  for (const k of ORDER) {
    const v = w[k];
    if (v === undefined || v === null || (k === 'tint' && !v) || (k === 'vivid' && v === 1) || (k === 'halo' && !v)) continue;
    if (k === 'colors' || k === 'fix') { const c = {}; for (const [kk, vv] of Object.entries(v)) if (vv !== undefined && vv !== null && !(typeof vv === 'object' && !Array.isArray(vv) && !Object.keys(vv).length)) c[kk] = vv; if (Object.keys(c).length) o[k] = c; continue; }
    o[k] = v;
  }
  return o;
}

/** worlds.json come si scrive: un mondo per blocco, una chiave per riga, i valori stretti (come lo scrive il configuratore). */
function stringify(spec) {
  const inline = v => (Array.isArray(v) ? '[' + v.map(inline).join(', ') + ']'
    : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + inline(x)).join(', ') + ' }'
    : JSON.stringify(v));
  const world = w => '    {\n' + Object.entries(clean(w)).map(([k, v]) => '      ' + JSON.stringify(k) + ': ' + inline(v)).join(',\n') + '\n    }';
  return '{\n  "per": ' + spec.per + ',\n  "worlds": [\n' + spec.worlds.map(world).join(',\n') + '\n  ]\n}\n';
}

return {
  HOURS, FORMS, BIOMES, MAX_AIR, MAX_LIFE, LIMITS,
  hourAt, hourName, palette, row, rows, dawn, fondoNotte, defaultNightHue, nightSky, moonOf, nightAir, nightLife, fixCount,
  check, checkAll, generate, clean, stringify,
  color: { hex, toHex, mix, hsl, fromHsl, turn, relLum, contrast, deltaE, vivid, isHex },
};
});

// Le forme dei mondi della scalata (13 novembre), disegnate dal codice negli stessi blocchi della scala: il segno sulle
// colonne, sulle isole e sui cubi (sign), quello che cade dalle isole e dalla scacchiera di fine mondo (fall), l'aria
// (le particelle, air), il cielo vivo (cose che volano o stanno nel cielo, life) e le luci vicino alla scala (light).
// Il catalogo con i nomi, i climi e i colori di partenza è in tema.js; qui c'è solo come si disegna ogni forma. Le forme
// del 12 novembre (albero, pino, piramide, albero alto, basalto; acqua, ghiaccio, sabbia, lava; polline, neve, sabbia,
// lucciole, braci; gli stormi; le lanterne) sono le stesse di prima, spostate qui senza cambiarle.
// make(H) riceve gli attrezzi del disegno da motore.js (block, rhomb, mix, rgba, glow, spark, onFace, A, W e VH della
// tela). Senza import né export ES: il generatore della pagina della scalata lo copia così com'è, prima di motore.js.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MateForme = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function make(H) {
  const { block, rhomb, mix, rgba, glow, spark, onFace } = H;
  const TAU = 6.2832;
  const hashOf = ph => k => { const h = Math.sin((k + 1) * 12.9898 + ph * 7.1) * 43758.5453; return h - Math.floor(h); };
  /** Una punta a piramide: la base è il rombo in (x, y) largo 2a, la cima h più su. Si vedono le due facce davanti. */
  function spire(c, x, y, a, h, col) {
    c.fillStyle = col.l; c.beginPath(); c.moveTo(x - a, y); c.lineTo(x, y + a / 2); c.lineTo(x, y - h); c.closePath(); c.fill();
    c.fillStyle = col.r; c.beginPath(); c.moveTo(x, y + a / 2); c.lineTo(x + a, y); c.lineTo(x, y - h); c.closePath(); c.fill();
  }
  const on = (lights, x, y, r, col, a) => { if (a > 0.01) lights.halo.push([x, y, r, col, a]); };

  // ---------- i segni ----------
  // Ognuno sta in piedi sulla casella (x, y) larga 2a; mk(sopra, fianco) dà i tre colori di un blocco sotto la luce del
  // mondo (sbiaditi nell'aria quando è lontano); cl e cd i colori della scacchiera; col i due colori del segno;
  // lights: lamp (quanto fanno luce le cose, 0 di giorno), halo (gli aloni da accendere), t (il tempo).
  const e = null;
  const SIGNS = {
    albero(c, x, y, a, mk, cl, cd, L, [c1, c2]) {             // un albero: fusto e chioma a cubo
      block(c, x, y - a * 0.6, a * 0.2, a * 0.6, mk(c2), 3, null, 0, e);
      block(c, x, y - a * 1.45, a * 0.62, a * 0.9, mk(mix(c1, '#FFFFFF', 0.12), c1));
    },
    pino(c, x, y, a, mk, cl, cd, L, [c1, c2]) {               // un pino con la neve: tre piani che si stringono
      block(c, x, y - a * 0.3, a * 0.16, a * 0.3, mk(c1), 3, null, 0, e);
      for (let k = 0; k < 3; k++) block(c, x, y - a * (0.28 + 0.42 * (k + 1)), a * (0.68 - 0.19 * k), a * 0.42, mk(c2, c1), 3, null, 0, e);
    },
    ziggurat(c, x, y, a, mk, cl, cd) {                        // una piramide a gradoni
      for (let k = 0; k < 3; k++) block(c, x, y - a * 0.34 * (k + 1), a * (0.92 - 0.28 * k), a * 0.34, k & 1 ? cd : cl, 3, null, 0, e);
    },
    fusto(c, x, y, a, mk, cl, cd, L, [c1, c2]) {              // un albero alto, due chiome
      block(c, x, y - a * 1.4, a * 0.15, a * 1.4, mk(c2), 3, null, 0, e);
      block(c, x, y - a * 1.95, a * 0.6, a * 0.75, mk(mix(c1, '#FFFFFF', 0.1), c1), 3, null, 0, e);
      block(c, x, y - a * 2.4, a * 0.38, a * 0.45, mk(mix(c1, '#FFFFFF', 0.1), c1), 3, null, 0, e);
    },
    basalto(c, x, y, a, mk, cl, cd, L, [c1, c2]) {            // colonne di basalto con la lava in cima
      for (const [dx, dy, h] of [[-0.4, -0.14, 1.25], [0.36, -0.06, 0.8], [0, 0.2, 0.5]]) {
        const bx = x + dx * a, by = y + dy * a - h * a, col = mk(c1);
        block(c, bx, by, a * 0.3, h * a, col, 3, null, 0, e);
        rhomb(c, bx, by, a * 0.22); c.fillStyle = mix(col.top, c2, 0.35 + 0.65 * L.lamp); c.fill();
        L.halo.push([bx, by, a * 1.5, c2, 0.5 * L.lamp]);
      }
    },
    cactus(c, x, y, a, mk, cl, cd, L, [c1, c2]) {             // un cactus a candelabro, col fiore in cima
      const g = mk(c1, mix(c1, '#2F3A22', 0.12));
      block(c, x - a * 0.42, y - a * 1.05, a * 0.12, a * 0.42, g, 3, null, 0, e);
      block(c, x - a * 0.26, y - a * 0.66, a * 0.2, a * 0.12, g, 3, null, 0, e);
      block(c, x + a * 0.4, y - a * 1.3, a * 0.12, a * 0.5, g, 3, null, 0, e);
      block(c, x + a * 0.24, y - a * 0.84, a * 0.2, a * 0.12, g, 3, null, 0, e);
      block(c, x, y - a * 1.5, a * 0.22, a * 1.5, g, 3, null, 0, e);
      block(c, x, y - a * 1.6, a * 0.12, a * 0.1, mk(c2), 3, null, 0, e);
    },
    ciliegio(c, x, y, a, mk, cl, cd, L, [c1, c2]) {           // un ciliegio: il fusto e tre nuvole di fiori a cubo
      block(c, x, y - a * 0.7, a * 0.17, a * 0.7, mk(c2), 3, null, 0, e);
      const f = mk(mix(c1, '#FFFFFF', 0.18), c1);
      block(c, x - a * 0.34, y - a * 1.12, a * 0.42, a * 0.42, f, 3, null, 0, e);
      block(c, x + a * 0.32, y - a * 1.04, a * 0.4, a * 0.4, f, 3, null, 0, e);
      block(c, x, y - a * 1.42, a * 0.52, a * 0.48, f, 3, null, 0, e);
      c.fillStyle = rgba('#FFFFFF', 0.85); for (const [dx, dy] of [[-0.2, -1.5], [0.18, -1.36], [-0.42, -1.16]]) { c.beginPath(); c.arc(x + dx * a, y + dy * a, a * 0.05, 0, TAU); c.fill(); }
    },
    fungo(c, x, y, a, mk, cl, cd, L, [c1, c2]) {              // un fungo: il gambo chiaro, il cappello coi puntini; di sera fa luce
      const pulse = 0.85 + 0.15 * Math.sin(L.t * 1.6 + x * 0.1), lit = L.lamp * pulse;
      block(c, x, y - a * 0.62, a * 0.2, a * 0.62, mk(c2), 3, null, 0, e);
      const cap = mk(mix(c1, '#FFFFFF', 0.08 + 0.2 * lit), c1);
      block(c, x, y - a * 0.86, a * 0.66, a * 0.26, cap, 3, null, 0, e);
      block(c, x, y - a * 1.02, a * 0.4, a * 0.16, cap, 3, null, 0, e);
      c.fillStyle = mix(c2, '#FFFFFF', 0.4 + 0.6 * lit);
      for (const [dx, dy, r] of [[-0.36, -0.84, 0.07], [0.3, -0.86, 0.06], [0.02, -0.74, 0.06], [-0.1, -1.04, 0.05]]) { c.beginPath(); c.ellipse(x + dx * a, y + dy * a, a * r * 1.4, a * r * 0.75, 0, 0, TAU); c.fill(); }
      on(L, x, y - a * 0.9, a * 1.9, mix(c1, '#FFFFFF', 0.3), 0.45 * lit);
    },
    cristallo(c, x, y, a, mk, cl, cd, L, [c1, c2]) {          // tre cristalli a punta, che luccicano e di sera fanno luce
      const lit = Math.max(0.25, L.lamp);
      for (const [dx, dy, h, w] of [[-0.34, -0.12, 0.85, 0.16], [0.3, -0.04, 0.6, 0.15], [0, 0.14, 1.25, 0.21]]) {
        const bx = x + dx * a, by = y + dy * a - h * a, col = mk(mix(c1, c2, 0.15 * lit), mix(c1, '#2A3550', 0.1));
        block(c, bx, by, a * w, h * a, col, 3, null, 0, 'rgba(255,255,255,0.6)');
        spire(c, bx, by, a * w, a * w * 2.1, col);
      }
      const u = (L.t * 0.35 + x * 0.013) % 1;
      if (u < 0.2) { c.globalAlpha = Math.sin(u / 0.2 * Math.PI); spark(c, x, y - a * 1.55, a * 0.22); c.fillStyle = '#FFFFFF'; c.fill(); c.globalAlpha = 1; }
      on(L, x, y - a * 0.8, a * 2.1, c1, 0.4 * lit);
    },
    roccia(c, x, y, a, mk, cl, cd, L, [c1, c2]) {             // tre massi uno sull'altro, col muschio sopra
      block(c, x - a * 0.3, y - a * 0.34, a * 0.4, a * 0.34, mk(c1), 3, null, 0, e);
      block(c, x + a * 0.26, y - a * 0.46, a * 0.48, a * 0.46, mk(c2, c1), 3, null, 0, e);
      block(c, x - a * 0.02, y - a * 0.82, a * 0.3, a * 0.3, mk(c2, mix(c1, '#FFFFFF', 0.08)), 3, null, 0, e);
    },
    obelisco(c, x, y, a, mk, cl, cd, L, [c1, c2]) {           // un obelisco con la punta d'oro, che ogni tanto luccica
      block(c, x, y - a * 0.16, a * 0.42, a * 0.16, mk(c1), 3, null, 0, e);
      block(c, x, y - a * 0.96, a * 0.22, a * 0.8, mk(c1), 3, null, 0, e);
      block(c, x, y - a * 1.46, a * 0.17, a * 0.5, mk(c1), 3, null, 0, e);
      spire(c, x, y - a * 1.46, a * 0.17, a * 0.32, mk(c2));
      const u = (L.t * 0.25 + x * 0.017) % 1;
      if (u < 0.16) { c.globalAlpha = Math.sin(u / 0.16 * Math.PI); spark(c, x + a * 0.04, y - a * 1.74, a * 0.24); c.fillStyle = '#FFFFFF'; c.fill(); c.globalAlpha = 1; }
    },
    torre(c, x, y, a, mk, cl, cd, L, [c1, c2]) {              // una torretta col tetto a punta e la finestra che si accende
      const body = mk(c1);
      block(c, x, y - a * 1.05, a * 0.38, a * 1.05, body, 3, null, 0, e);
      onFace(c, x, y - a * 1.05, a * 0.38, false, () => { c.fillStyle = mix(mix(body.r, '#2A2430', 0.55), '#FFD27A', L.lamp); c.beginPath(); c.roundRect(a * 0.12, a * 0.3, a * 0.13, a * 0.22, a * 0.06); c.fill(); });
      block(c, x, y - a * 1.12, a * 0.46, a * 0.07, mk(mix(c1, '#FFFFFF', 0.1)), 3, null, 0, e);
      spire(c, x, y - a * 1.12, a * 0.46, a * 0.62, mk(c2));
      on(L, x + a * 0.18, y - a * 0.6, a * 1.1, '#FFD27A', 0.45 * L.lamp);
    },
    dolmen(c, x, y, a, mk, cl, cd, L, [c1, c2]) {             // due pietre in piedi e una sopra, col muschio
      const s = mk(c1);
      block(c, x - a * 0.36, y - a * 0.72, a * 0.15, a * 0.72, s, 3, null, 0, e);
      block(c, x + a * 0.36, y - a * 0.72, a * 0.15, a * 0.72, s, 3, null, 0, e);
      block(c, x, y - a * 0.88, a * 0.56, a * 0.16, mk(c2, c1), 3, null, 0, e);
    },
    corallo(c, x, y, a, mk, cl, cd, L, [c1, c2]) {            // un corallo a rami, con le punte chiare
      const b = mk(c1), tip = mk(c2, c1);
      for (const [dx, dy, h] of [[-0.36, -0.42, 0.42], [0.34, -0.3, 0.52], [-0.14, -0.86, 0.3], [0.18, -0.96, 0.36]]) {
        block(c, x + dx * a, y + dy * a - h * a, a * 0.1, h * a, b, 3, null, 0, e);
        block(c, x + dx * a, y + dy * a - h * a - a * 0.08, a * 0.1, a * 0.08, tip, 3, null, 0, e);
      }
      block(c, x, y - a * 0.78, a * 0.14, a * 0.78, b, 3, null, 0, e);
      block(c, x - a * 0.18, y - a * 0.42, a * 0.2, a * 0.08, b, 3, null, 0, e);
      block(c, x + a * 0.18, y - a * 0.3, a * 0.2, a * 0.08, b, 3, null, 0, e);
    },
    lanterna(c, x, y, a, mk, cl, cd, L, [c1, c2]) {           // una lanterna di pietra: la base, il palo, la casetta della luce, il tetto
      const s = mk(c1);
      block(c, x, y - a * 0.12, a * 0.32, a * 0.12, s, 3, null, 0, e);
      block(c, x, y - a * 0.6, a * 0.12, a * 0.48, s, 3, null, 0, e);
      block(c, x, y - a * 0.88, a * 0.28, a * 0.28, s, 3, null, 0, e);
      const lit = mix(mix(s.l, '#2A2430', 0.4), c2, 0.25 + 0.75 * L.lamp);
      for (const left of [true, false]) onFace(c, x, y - a * 0.88, a * 0.28, left, () => { c.fillStyle = lit; c.fillRect(a * 0.07, a * 0.05, a * 0.14, a * 0.16); });
      block(c, x, y - a * 0.96, a * 0.44, a * 0.08, s, 3, null, 0, e);
      spire(c, x, y - a * 0.96, a * 0.44, a * 0.2, s);
      on(L, x, y - a * 0.72, a * 1.3, c2, 0.5 * L.lamp);
    },
  };
  /** Il segno di un mondo: kind = { sign, col }. */
  function sign(c, kind, x, y, a, mk, cl, cd, lights) {
    const f = SIGNS[kind.sign] || SIGNS.albero, L = lights.t === undefined ? { ...lights, t: H.time() } : lights;
    f(c, x, y, a, mk, cl, cd, L, kind.col);
  }

  // ---------- quello che cade ----------
  /** Quello che cade dal bordo di un fianco della casella (x, y) larga 2a: l'acqua (una lama che si stringe, i fili chiari
   * che scendono, la nebbia in fondo), il ghiaccio (la cascata ferma, a punte, con un luccichio), la sabbia (un filo che si
   * apre, coi granelli), la lava (lenta, coi grumi e le gocce), il miele, la luce, la polvere di stelle, la nebbia, le
   * liane, il glicine, le radici. o: kind, col, len, t, ph; left il fianco; u0 e wd dove sta e quanto è larga lungo il
   * fianco; top da dove parte, dal bordo in giù. */
  function fall(c, x, y, a, o) {
    const { kind, col, len, t, ph, left = true, u0 = 0.3, wd = 0.42, top = 0 } = o, x0 = a * u0, w = a * wd;
    const hash = hashOf(ph);
    onFace(c, x, y, a, left, () => {
      const g = c.createLinearGradient(0, top, 0, top + len);
      if (kind === 'ghiaccio') {
        const l2 = len * 0.6;
        g.addColorStop(0, rgba(col, 0.98)); g.addColorStop(1, rgba(mix(col, '#A5C8E8', 0.7), 0.92)); c.fillStyle = g;
        c.beginPath(); c.moveTo(x0, top); c.lineTo(x0 + w, top);
        for (const [u, v] of [[1, 0.5], [0.84, 0.7 + 0.22 * hash(1)], [0.68, 0.48], [0.5, 0.84 + 0.16 * hash(2)], [0.32, 0.48], [0.16, 0.64 + 0.22 * hash(3)], [0, 0.5]]) c.lineTo(x0 + w * u, top + l2 * v);
        c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(x0 + w * 0.16, top + 1.5, Math.max(1, w * 0.11), l2 * 0.36);
        const u = (t * 0.2 + ph) % 1;
        if (u < 0.3) { c.globalAlpha = Math.sin(u / 0.3 * Math.PI); spark(c, x0 + w * 0.62, top + l2 * (0.08 + u * 1.5), Math.max(2.4, w * 0.34)); c.fillStyle = '#fff'; c.fill(); c.globalAlpha = 1; }
        return;
      }
      if (kind === 'sabbia') {
        const w0 = w * 0.4, xc = x0 + w / 2, gr = Math.max(1, a * 0.05);
        g.addColorStop(0, rgba(col, 0.96)); g.addColorStop(0.55, rgba(col, 0.5)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
        c.beginPath(); c.moveTo(xc - w0 / 2, top); c.lineTo(xc + w0 / 2, top); c.lineTo(xc + w * 0.72, top + len); c.lineTo(xc - w * 0.72, top + len); c.closePath(); c.fill();
        c.fillStyle = mix(col, '#FFFFFF', 0.55);
        for (let k = 0; k < 10; k++) { const u = (t * (0.5 + 0.3 * hash(k)) + hash(k + 20)) % 1; c.globalAlpha = (1 - u) * 0.9; c.fillRect(xc + (hash(k + 40) - 0.5) * (w0 + u * w * 1.1), top + u * len, gr, gr); }
        c.globalAlpha = 1; return;
      }
      if (kind === 'lava' || kind === 'miele') {
        const honey = kind === 'miele', core = mix(col, honey ? '#FFF1C2' : '#FFE08A', 0.6), l2 = len * (honey ? 0.5 : 0.68), sp = honey ? 0.6 : 1;
        g.addColorStop(0, col); g.addColorStop(0.68, col); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
        c.beginPath(); c.moveTo(x0, top); c.lineTo(x0 + w, top); c.lineTo(x0 + w * 0.78, top + l2); c.lineTo(x0 + w * 0.22, top + l2); c.closePath(); c.fill();
        c.fillStyle = core; c.fillRect(x0 + w * 0.36, top, w * 0.28, l2 * 0.82);
        for (let k = 0; k < 3; k++) { const u = (t * 0.15 * sp + k / 3 + ph) % 1; c.fillStyle = col; c.beginPath(); c.ellipse(x0 + w / 2, top + u * l2, w * (0.56 - 0.12 * u), w * 0.5, 0, 0, TAU); c.fill(); }
        for (let k = 0; k < 3; k++) { const u = (t * 0.42 * sp + k / 3 + ph * 2) % 1; c.globalAlpha = 1 - u; c.fillStyle = core; c.beginPath(); c.ellipse(x0 + w / 2, top + l2 + u * u * len * 0.3, w * 0.2 * (1 - u * 0.5), w * 0.3, 0, 0, TAU); c.fill(); }
        if (honey) { c.globalAlpha = 0.7; c.fillStyle = '#FFFFFF'; c.fillRect(x0 + w * 0.24, top + 2, Math.max(1, w * 0.08), l2 * 0.5); }
        c.globalAlpha = 1; return;
      }
      if (kind === 'luce') {                                   // una lama di luce che si allarga, con i fili che corrono giù
        g.addColorStop(0, rgba(col, 0.95)); g.addColorStop(0.6, rgba(col, 0.45)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
        c.beginPath(); c.moveTo(x0, top); c.lineTo(x0 + w, top); c.lineTo(x0 + w * 1.25, top + len); c.lineTo(x0 - w * 0.25, top + len); c.closePath(); c.fill();
        c.globalCompositeOperation = 'lighter'; c.fillStyle = '#FFFFFF';
        for (let k = 0; k < 6; k++) { const u = (t * (0.6 + 0.3 * hash(k)) + hash(k + 10)) % 1; c.globalAlpha = (1 - u) * 0.7; c.fillRect(x0 + w * (0.1 + 0.8 * hash(k + 30)) - 0.5, top + u * len, 1.2, len * 0.12); }
        for (let k = 0; k < 3; k++) { const u = (t * 0.3 + k / 3 + ph) % 1; c.globalAlpha = Math.sin(u * Math.PI); spark(c, x0 + w * (0.2 + 0.6 * hash(k + 60)), top + u * len * 0.9, Math.max(2, w * 0.22)); c.fill(); }
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; return;
      }
      if (kind === 'stelle') {                                 // polvere di stelle: un velo appena, e le scintille che scendono
        g.addColorStop(0, rgba(col, 0.4)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
        c.beginPath(); c.moveTo(x0, top); c.lineTo(x0 + w, top); c.lineTo(x0 + w * 1.1, top + len); c.lineTo(x0 - w * 0.1, top + len); c.closePath(); c.fill();
        c.fillStyle = col;
        for (let k = 0; k < 9; k++) { const u = (t * (0.25 + 0.2 * hash(k)) + hash(k + 20)) % 1, tw = 0.5 + 0.5 * Math.sin(t * 6 + k); c.globalAlpha = (1 - u) * tw; spark(c, x0 + w * (hash(k + 40) * 1.2 - 0.1) + Math.sin(t + k) * 2, top + u * len, Math.max(1.6, w * (0.12 + 0.12 * hash(k + 50)))); c.fill(); }
        c.globalAlpha = 1; return;
      }
      if (kind === 'nebbia') {                                 // la nebbia che scivola giù dal bordo e si apre
        g.addColorStop(0, rgba(col, 0.85)); g.addColorStop(0.5, rgba(col, 0.4)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
        c.beginPath(); c.moveTo(x0 - w * 0.1, top); c.lineTo(x0 + w * 1.1, top); c.quadraticCurveTo(x0 + w * 1.6, top + len * 0.6, x0 + w * 1.9, top + len); c.lineTo(x0 - w * 0.9, top + len); c.quadraticCurveTo(x0 - w * 0.6, top + len * 0.6, x0 - w * 0.1, top); c.fill();
        c.fillStyle = col;
        for (let k = 0; k < 4; k++) { const u = (t * 0.12 + k / 4 + ph) % 1; c.globalAlpha = 0.3 * Math.sin(u * Math.PI); c.beginPath(); c.ellipse(x0 + w / 2 + (hash(k) - 0.5) * w, top + u * len, w * (0.5 + u), w * (0.3 + u * 0.4), 0, 0, TAU); c.fill(); }
        c.globalAlpha = 1; return;
      }
      if (kind === 'liane' || kind === 'radici') {             // fili che pendono e ondeggiano: liane con le foglie, radici che si ramificano
        const roots = kind === 'radici', n = roots ? 5 : 4;
        c.lineCap = 'round'; c.lineJoin = 'round';
        for (let k = 0; k < n; k++) {
          const sx = x0 + w * (k + 0.5) / n + (hash(k) - 0.5) * w * 0.2, l = len * (roots ? 0.25 + 0.35 * hash(k + 7) : 0.4 + 0.45 * hash(k + 7));
          const sw = u => Math.sin(t * (roots ? 0.6 : 1.1) + k * 1.7 + ph) * Math.pow(u, 1.5) * a * (roots ? 0.05 : 0.16);
          c.strokeStyle = roots ? mix(col, '#2A1E14', 0.15 * (k & 1)) : mix(col, '#2F4A22', 0.25 * (k & 1));
          c.lineWidth = Math.max(1, a * (roots ? 0.07 : 0.05));
          c.beginPath(); c.moveTo(sx, top);
          for (let q = 1; q <= 8; q++) { const u = q / 8; c.lineTo(sx + sw(u) + (roots ? (hash(k * 9 + q) - 0.5) * a * 0.08 : 0), top + l * u); if (roots) c.lineWidth = Math.max(0.6, a * 0.07 * (1 - u * 0.7)); }
          c.stroke();
          if (roots && hash(k + 3) > 0.4) { const u = 0.4 + 0.2 * hash(k + 4), bx = sx + sw(u), by = top + l * u; c.lineWidth = Math.max(0.6, a * 0.035); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + (hash(k + 5) - 0.5) * a * 0.3, by + l * 0.35); c.stroke(); }
          if (!roots) { c.fillStyle = mix(col, '#FFFFFF', 0.12); for (let q = 1; q < 7; q++) { const u = q / 7; c.beginPath(); c.ellipse(sx + sw(u) + (q & 1 ? 1 : -1) * a * 0.07, top + l * u, a * 0.08, a * 0.045, (q & 1 ? 0.6 : -0.6), 0, TAU); c.fill(); } }
        }
        return;
      }
      if (kind === 'glicine') {                                // grappoli di glicine che dondolano; ogni tanto cade un fiore
        for (let k = 0; k < 4; k++) {
          const sx = x0 + w * (k + 0.5) / 4, l = len * (0.3 + 0.25 * hash(k + 3)), sw = Math.sin(t * 0.9 + k * 1.9 + ph) * a * 0.08;
          for (let q = 0; q < 7; q++) { const u = q / 7, r = a * 0.13 * (1 - u * 0.65); c.fillStyle = mix(mix(col, '#FFFFFF', 0.25), mix(col, '#5E3C8A', 0.3), u); c.beginPath(); c.arc(sx + sw * u + (q & 1 ? 1 : -1) * r * 0.4, top + l * u, r, 0, TAU); c.fill(); }
          const u = (t * 0.2 + hash(k + 11)) % 1; if (u < 0.5) { c.globalAlpha = 1 - u * 2; c.fillStyle = mix(col, '#FFFFFF', 0.3); c.beginPath(); c.ellipse(sx + Math.sin(t * 2 + k) * a * 0.2, top + l + u * len, a * 0.05, a * 0.03, t + k, 0, TAU); c.fill(); c.globalAlpha = 1; }
        }
        return;
      }
      g.addColorStop(0, rgba(col, 0.97)); g.addColorStop(0.5, rgba(col, 0.76)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
      c.beginPath(); c.moveTo(x0, top); c.lineTo(x0 + w, top); c.lineTo(x0 + w * 0.84, top + len); c.lineTo(x0 + w * 0.16, top + len); c.closePath(); c.fill();
      c.fillStyle = '#FFFFFF';
      for (let k = 0; k < 7; k++) {                              // i fili chiari che scendono, più radi verso il fondo
        const u = (t * (0.34 + 0.2 * hash(k)) + hash(k + 10)) % 1, lane = 0.14 + 0.72 * hash(k + 30);
        c.globalAlpha = (1 - u) * 0.82; c.fillRect(x0 + w * (0.5 + (lane - 0.5) * (1 - 0.3 * u)) - w * 0.05, top + u * len, Math.max(1, w * 0.1), len * (0.06 + 0.07 * hash(k + 50)));
      }
      c.globalAlpha = 0.95; c.fillRect(x0 - w * 0.07, top - 1, w * 1.14, 2);       // il labbro
      c.globalAlpha = 1;
    });
    if (kind !== 'acqua') return;
    // la nebbia dove l'acqua si perde: sbuffi che si allargano e svaniscono
    const xm = x0 + w / 2, fx = left ? x - a + xm : x + xm, fy = (left ? y + xm * 0.5 : y + a / 2 - xm * 0.5) + top + len * 0.8;
    c.fillStyle = mix(col, '#FFFFFF', 0.5);
    for (let k = 0; k < 4; k++) { const u = (t * 0.4 + k / 4 + ph) % 1; c.globalAlpha = 0.34 * (1 - u) * Math.min(1, u * 5); c.beginPath(); c.arc(fx + (hash(k) - 0.5) * w * 2.2 * u, fy + (0.1 - u * 0.16) * len, w * (0.3 + 0.75 * u), 0, TAU); c.fill(); }
    c.globalAlpha = 1;
  }

  // ---------- l'aria ----------
  // Le particelle: m = { u, v, s, ph } (dove sta, quanto è grande e vicina, la fase), n il suo numero. env: t, W, VH, gust
  // (il vento), wrapX, wrapY, night, lamp. Una particella che non tocca a questa forma si salta (return).
  const AIR = {
    neve(c, m, n, env) {                                       // la neve scende a folate
      const { t, gust, wrapX, wrapY, VH, W } = env, near = m.s > 1.1, y0 = m.v * VH;
      const y = wrapY(y0 + t * (16 + 22 * m.s)), x = wrapX(m.u * W + Math.sin(t * 0.8 + m.ph) * 12 + gust * 26 * m.s + t * 6);
      c.globalAlpha = near ? 0.92 : 0.6; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, near ? 1.5 + m.s : 0.9 + m.s * 0.5, 0, TAU); c.fill();
    },
    sabbia(c, m, n, env) {                                     // fili di sabbia nel vento
      const { t, wrapX, VH, W } = env, near = m.s > 1.1, y0 = m.v * VH;
      const x = wrapX(m.u * W + t * (34 + 46 * m.s)), y = y0 + Math.sin(t * 0.7 + m.ph) * 9 + x * 0.05;
      const len = n % 3 ? 0.5 : 6 + 8 * m.s;
      c.globalAlpha = (n % 3 ? 0.7 : 0.5) * (0.35 + 0.65 * Math.max(0, Math.sin(x * 0.012 - t * 0.7 + m.ph * 0.3))); c.strokeStyle = '#FFF6DE'; c.lineWidth = n % 3 ? (near ? 2.4 : 1.6) : 1.1; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - len, y - len * 0.05); c.stroke();
    },
    lucciole(c, m, n, env) {                                   // le lucciole lasciano una scia e si accendono a turno
      if (m.s < 0.9) return;
      const { t, VH, W } = env, y0 = m.v * VH;
      const pos = tt => [m.u * W + Math.sin(tt * 0.4 + m.ph) * 28 + Math.sin(tt * 1.1 + m.ph * 2) * 6, y0 + Math.cos(tt * 0.33 + m.ph * 2) * 22 + Math.sin(tt * 0.9 + m.ph) * 5];
      const a = 0.2 + 0.75 * Math.max(0, Math.sin(t * 1.4 + m.ph * 3));
      c.fillStyle = '#FFF3A6';
      for (let k = 4; k >= 1; k--) { const [px, py] = pos(t - k * 0.09); c.globalAlpha = a * 0.24 * (1 - k / 5); c.beginPath(); c.arc(px, py, 1.8 - k * 0.25, 0, TAU); c.fill(); }
      const [x, y] = pos(t); c.globalAlpha = 1; glow(c, x, y, 11, '#FFF3A6', a * 0.5);
      c.globalAlpha = a; c.fillStyle = '#FFFBD8'; c.beginPath(); c.arc(x, y, 1.9, 0, TAU); c.fill();
    },
    braci(c, m, n, env) {                                      // le braci salgono, si spengono e rimpiccioliscono; le scintille corrono
      const { t, wrapY, VH, W } = env, y0 = m.v * VH;
      const fast = m.s < 0.8, yy = y0 - t * (fast ? 70 : 20 + 14 * m.s), y = wrapY(yy);
      const u = 1 - y / VH, a = (0.5 + 0.4 * Math.sin(t * 3 + m.ph)) * (1 - u * 0.7), col = mix('#FFD98A', '#FF6B35', u), r = (fast ? 1 : 1.3 + m.s * 0.7) * (1 - u * 0.5);
      const x = m.u * W + Math.sin(t * 1.1 + m.ph) * (fast ? 5 : 12) + u * 30 * (m.ph > 3.14 ? 1 : -1);
      if (fast) { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 1.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 9); c.stroke(); }
      else { glow(c, x, y, r * 5, col, a * 0.5); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    },
    polline(c, m, n, env) {
      const { t, wrapX, wrapY, VH, W } = env, near = m.s > 1.1, y0 = m.v * VH;
      if (n % 5 === 0) {                                       // nel Prato i petali scendono girando…
        const y = wrapY(y0 + t * (11 + 8 * m.s)), x = wrapX(m.u * W - t * (9 + 6 * m.s) + Math.sin(t * 0.9 + m.ph) * 14);
        c.save(); c.translate(x, y); c.rotate(t * (0.8 + m.s * 0.5) + m.ph); c.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(t * (1.6 + m.s) + m.ph)));
        c.globalAlpha = 0.88; c.fillStyle = n % 10 ? '#FFFFFF' : '#D9EDB4'; c.beginPath(); c.moveTo(-3, 0); c.quadraticCurveTo(0, -2.1, 3, 0); c.quadraticCurveTo(0, 2.1, -3, 0); c.fill(); c.restore();
        return;
      }
      const y = wrapY(y0 - t * (5 + 5 * m.s)), x = wrapX(m.u * W + t * 5 * m.s + Math.sin(t * 0.6 + m.ph) * 8);   // …e il polline sale
      c.globalAlpha = near ? 0.55 : 0.8; c.fillStyle = '#FFFBEA'; c.beginPath(); c.arc(x, y, near ? 2.3 : 1.3, 0, TAU); c.fill();
    },
    petali(c, m, n, env) {                                     // petali rosa che scendono girando
      if (n % 2) return;
      const { t, wrapX, wrapY, VH, W } = env, y0 = m.v * VH, s = 1 + m.s * 0.6;
      const y = wrapY(y0 + t * (12 + 9 * m.s)), x = wrapX(m.u * W - t * (12 + 8 * m.s) + Math.sin(t * 0.9 + m.ph) * 16);
      c.save(); c.translate(x, y); c.rotate(t * (0.8 + m.s * 0.5) + m.ph); c.scale(s, s * (0.25 + 0.75 * Math.abs(Math.cos(t * (1.5 + m.s) + m.ph))));
      c.globalAlpha = 0.92; c.fillStyle = n % 6 ? '#F4A3BA' : '#FBD3DF'; c.beginPath(); c.moveTo(-3.2, 0); c.quadraticCurveTo(0, -2.6, 3.2, 0); c.quadraticCurveTo(0, 2.6, -3.2, 0); c.fill(); c.restore();
    },
    foglie(c, m, n, env) {                                     // foglie d'autunno che cadono dondolando
      if (n % 2) return;
      const { t, wrapX, wrapY, VH, W, gust } = env, y0 = m.v * VH, s = 0.9 + m.s * 0.6, sw = Math.sin(t * 1.2 + m.ph);
      const y = wrapY(y0 + t * (14 + 10 * m.s)), x = wrapX(m.u * W + sw * 22 + gust * 18 * m.s - t * 6);
      c.save(); c.translate(x, y); c.rotate(sw * 0.9 + m.ph); c.scale(s, s * (0.35 + 0.65 * Math.abs(Math.cos(t * 1.3 + m.ph))));
      c.globalAlpha = 0.95; c.fillStyle = ['#E07B39', '#D9A441', '#B5522E', '#C9B458'][n % 4];
      c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(-1, -3.2, 4, 0); c.quadraticCurveTo(-1, 3.2, -4, 0); c.fill();
      c.strokeStyle = 'rgba(80,40,20,0.35)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.stroke(); c.restore();
    },
    pioggia(c, m, n, env) {                                    // la pioggia: fili storti che cadono veloci
      const { t, wrapX, wrapY, VH, W, night } = env, y0 = m.v * VH, near = m.s > 1.1;
      const y = wrapY(y0 + t * (300 + 160 * m.s)), x = wrapX(m.u * W - y * 0.18 - t * 20), l = 9 + 7 * m.s;
      c.globalAlpha = near ? 0.5 : 0.32; c.strokeStyle = night > 0.5 ? '#E8F2FA' : '#7D93AC'; c.lineWidth = near ? 1.3 : 0.9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - l * 0.18, y + l); c.stroke();
    },
    bolle(c, m, n, env) {                                      // bolle che salgono ondeggiando
      if (n % 2) return;
      const { t, wrapY, VH, W } = env, y0 = m.v * VH, r = 1.6 + m.s * 2.4;
      const y = wrapY(y0 - t * (16 + 14 * m.s)), x = m.u * W + Math.sin(t * 1.3 + m.ph) * 8;
      c.globalAlpha = 0.6; c.strokeStyle = '#FFFFFF'; c.lineWidth = 0.9; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
      c.globalAlpha = 0.18; c.fillStyle = '#FFFFFF'; c.fill();
      c.globalAlpha = 0.85; c.beginPath(); c.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, TAU); c.fill();
    },
    scintille(c, m, n, env) {                                  // scintille che si accendono e si spengono, quasi ferme
      if (n % 2) return;
      const { t, wrapY, VH, W } = env, y = wrapY(m.v * VH - t * 4 * m.s), x = m.u * W + Math.sin(t * 0.3 + m.ph) * 10, tw = Math.max(0, Math.sin(t * 1.7 + m.ph * 3));
      const col = env.night > 0.5 ? '#FFFBE6' : '#F2BC3A';
      glow(c, x, y, 10, col, tw * 0.4);
      c.globalAlpha = tw * 0.95; c.fillStyle = col; spark(c, x, y, 2.4 + m.s * 2.4 * tw); c.fill();
    },
    cenere(c, m, n, env) {                                     // la cenere scende piano, girando
      const { t, wrapX, wrapY, VH, W, gust } = env, y0 = m.v * VH;
      const y = wrapY(y0 + t * (7 + 8 * m.s)), x = wrapX(m.u * W + Math.sin(t * 0.5 + m.ph) * 14 + gust * 10);
      c.save(); c.translate(x, y); c.rotate(t * 0.7 + m.ph); c.globalAlpha = 0.55; c.fillStyle = n % 3 ? '#B8B0A8' : '#7E7670';
      const s = 1 + m.s; c.fillRect(-s, -s * 0.6, s * 2, s * 1.2); c.restore();
    },
    spore(c, m, n, env) {                                      // spore luminose che salgono lentissime
      if (n % 2) return;
      const { t, wrapY, VH, W, lamp } = env, y = wrapY(m.v * VH - t * (4 + 4 * m.s)), x = m.u * W + Math.sin(t * 0.5 + m.ph) * 16 + Math.sin(t * 1.3 + m.ph) * 4;
      const a = 0.4 + 0.5 * Math.max(0, Math.sin(t * 0.9 + m.ph * 2)), col = '#C8F7A0';
      glow(c, x, y, 7 + 5 * lamp, col, a * (0.25 + 0.4 * lamp));
      c.globalAlpha = a; c.fillStyle = mix(col, '#FFFFFF', 0.5); c.beginPath(); c.arc(x, y, 1.2 + m.s * 0.5, 0, TAU); c.fill();
    },
    farfalle(c, m, n, env) {                                   // poche farfalle che girano sbattendo le ali
      if (n % 6) return;
      const { t, VH, W } = env, y0 = m.v * VH;
      const x = m.u * W + Math.sin(t * 0.35 + m.ph) * 40 + Math.sin(t * 1.3 + m.ph) * 8, y = y0 + Math.cos(t * 0.27 + m.ph * 2) * 30 + Math.sin(t * 2.1 + m.ph) * 4;
      const fl = 0.25 + 0.75 * Math.abs(Math.sin(t * 11 + m.ph)), col = ['#F4C542', '#F28C7A', '#6FA8F0', '#FFFFFF'][(n / 6) % 4], s = 4.6 + m.s * 1.6;
      c.save(); c.translate(x, y); c.rotate(Math.sin(t * 0.8 + m.ph) * 0.3); c.globalAlpha = 0.95; c.fillStyle = col;
      for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(d * s * fl, -s * 0.9); c.lineTo(d * s * 0.8 * fl, s * 0.3); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, 0); c.lineTo(d * s * 0.7 * fl, s * 0.9); c.lineTo(d * s * 0.2 * fl, s * 0.3); c.closePath(); c.fill(); }
      c.fillStyle = '#3A2E2A'; c.fillRect(-0.5, -s * 0.5, 1, s); c.restore();
    },
    bruma(c, m, n, env) {                                      // banchi di bruma che passano piano
      if (n % 6) return;
      const { t, wrapX, VH, W } = env, x = wrapX(m.u * W + t * (5 + 4 * m.s)), y = m.v * VH + Math.sin(t * 0.2 + m.ph) * 10, rx = 70 + 50 * m.s;
      const g = c.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, 'rgba(255,255,255,0.34)'); g.addColorStop(0.5, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.save(); c.translate(x, y); c.scale(1, 0.32); c.translate(-x, -y); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(x - rx, y - rx, rx * 2, rx * 2); c.restore();
    },
  };
  function air(c, kind, m, n, env) { const f = AIR[kind]; if (f) f(c, m, n, env); }

  // ---------- il cielo vivo ----------
  // Gli stormi (flock): cose che attraversano il cielo a gruppi, nei posti degli stormi del piano (P.birds): b = { n, v, ph },
  // in (x, y) sullo schermo, dir la direzione. Gli sfondi: cose grandi del cielo, accese quanto conta il loro mondo
  // sullo schermo (a da 0 a 1). env: t, W, VH, shade, sky, night, lamp, board (la scacchiera del mondo), halo.
  const FLOCK = {
    uccelli(c, b, x, y, dir, env) {                            // gli stormi: poche virgole che battono le ali
      const { t } = env;
      c.strokeStyle = rgba(mix(env.shade, env.sky, 0.25), 0.8); c.lineWidth = 1.5; c.lineCap = 'round'; c.lineJoin = 'round';
      for (let k = 0; k < b.n; k++) {
        const row = Math.ceil(k / 2), side = k % 2 ? 1 : -1, bx = x - dir * row * 12, by = y + side * row * 6.5 + Math.sin(t * 1.3 + k) * 1.5, fl = Math.sin(t * 8 + k * 1.3), wg = 5.2;
        c.beginPath(); c.moveTo(bx - wg, by - 1 - fl * 2.6); c.quadraticCurveTo(bx - wg * 0.45, by - 2.2 - fl, bx, by); c.quadraticCurveTo(bx + wg * 0.45, by - 2.2 - fl, bx + wg, by - 1 - fl * 2.6); c.stroke();
      }
    },
    mongolfiere(c, b, x, y, dir, env) {                        // una mongolfiera a spicchi che sale e scende piano
      const { t } = env, r = 11 + b.n * 1.6, yy = y + Math.sin(t * 0.5 + b.ph * 6) * 6, xx = x * 0.5 + env.W * 0.25;
      const c1 = mix(mix(env.board[1], '#E05A47', 0.55), env.sky, 0.15), c2 = mix('#FFF4E0', env.sky, 0.15);
      c.save(); c.beginPath(); c.ellipse(xx, yy, r, r * 1.15, 0, 0, TAU); c.clip();
      c.fillStyle = c1; c.fillRect(xx - r, yy - r * 1.2, r * 2, r * 2.4);
      c.fillStyle = c2; for (const d of [-0.55, 0.05]) { c.beginPath(); c.ellipse(xx + d * r + r * 0.25, yy, r * 0.22, r * 1.2, 0, 0, TAU); c.fill(); }
      const g = c.createRadialGradient(xx - r * 0.4, yy - r * 0.5, r * 0.1, xx, yy, r * 1.2); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, rgba(env.shade, 0.25)); c.fillStyle = g; c.fillRect(xx - r, yy - r * 1.2, r * 2, r * 2.4);
      c.restore();
      c.strokeStyle = rgba(env.shade, 0.5); c.lineWidth = 0.8; c.beginPath(); c.moveTo(xx - r * 0.5, yy + r * 0.95); c.lineTo(xx - r * 0.22, yy + r * 1.5); c.moveTo(xx + r * 0.5, yy + r * 0.95); c.lineTo(xx + r * 0.22, yy + r * 1.5); c.stroke();
      c.fillStyle = mix('#8A6A4A', env.sky, 0.15); c.fillRect(xx - r * 0.24, yy + r * 1.5, r * 0.48, r * 0.32);
    },
    aquiloni(c, b, x, y, dir, env) {                           // un aquilone a rombo che danza, con la coda a fiocchi e il filo
      const { t } = env, xx = env.W * (0.15 + 0.7 * b.ph) + Math.sin(t * 0.4 + b.ph * 9) * 24, yy = y + Math.sin(t * 0.7 + b.ph * 5) * 10, s = 9 + b.n, rot = Math.sin(t * 0.9 + b.ph * 3) * 0.25;
      const c1 = mix(env.board[1], '#F2B33D', 0.4), c2 = mix('#E05A47', env.board[1], 0.2);
      c.strokeStyle = rgba(env.shade, 0.3); c.lineWidth = 0.7; c.beginPath(); c.moveTo(xx, yy + s); c.quadraticCurveTo(xx + 30, yy + 90, xx + 50 * dir, yy + 220); c.stroke();
      c.strokeStyle = rgba(env.shade, 0.55); c.lineWidth = 1; c.beginPath(); c.moveTo(xx, yy + s);
      for (let k = 1; k <= 6; k++) c.lineTo(xx + Math.sin(t * 3 + k * 0.9) * 4 * k * 0.5, yy + s + k * 6);
      c.stroke();
      c.fillStyle = c2; for (let k = 2; k <= 6; k += 2) { const bx = xx + Math.sin(t * 3 + k * 0.9) * 2 * k, by = yy + s + k * 6; c.beginPath(); c.moveTo(bx - 3, by - 2); c.lineTo(bx + 3, by + 2); c.lineTo(bx + 3, by - 2); c.lineTo(bx - 3, by + 2); c.closePath(); c.fill(); }
      c.save(); c.translate(xx, yy); c.rotate(rot);
      c.fillStyle = c1; c.beginPath(); c.moveTo(0, -s * 1.2); c.lineTo(s * 0.8, 0); c.lineTo(0, s); c.lineTo(-s * 0.8, 0); c.closePath(); c.fill();
      c.fillStyle = c2; c.beginPath(); c.moveTo(0, -s * 1.2); c.lineTo(s * 0.8, 0); c.lineTo(0, 0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, s); c.lineTo(-s * 0.8, 0); c.lineTo(0, 0); c.closePath(); c.fill();
      c.restore();
    },
    lanterne(c, b, x, y, dir, env) {                           // lanterne di carta che salgono nel cielo, accese
      const { t } = env, lit = Math.max(0.35, env.lamp);
      for (let k = 0; k < b.n + 3; k++) {
        const h = Math.sin((k + 1) * 78.233 + b.ph * 99) * 43758.5453, r = h - Math.floor(h);
        const xx = env.W * ((b.ph + k * 0.29 + r * 0.13) % 1) + Math.sin(t * 0.4 + k * 2) * 10, yy = ((y + 200 - t * (7 + 5 * r) - k * 61) % 420 + 420) % 420 + y - 210, s = 5.5 + r * 3.5;
        glow(c, xx, yy, s * 5, '#FFB54A', 0.4 * lit);
        c.fillStyle = mix('#E8823A', '#FFD27A', lit * 0.6); c.beginPath(); c.roundRect(xx - s * 0.6, yy - s, s * 1.2, s * 1.6, s * 0.3); c.fill();
        c.fillStyle = rgba('#FFF1C2', 0.85 * lit); c.beginPath(); c.roundRect(xx - s * 0.3, yy - s * 0.4, s * 0.6, s * 0.8, s * 0.2); c.fill();
      }
    },
  };
  const BACK = {
    aurora(c, a, env) {                                        // l'aurora: due nastri verdi e viola che ondeggiano
      const { t, W } = env, k = a * (0.3 + 0.7 * env.night); if (k < 0.02) return;
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const [base, ph, c1, c2] of [[110, 0, '#7CF2B8', '#6A8CFF'], [180, 2.4, '#9BFFCF', '#B07CFF']]) {
        const top = x => base + Math.sin(x * 0.012 + t * 0.22 + ph) * 26 + Math.sin(x * 0.031 - t * 0.37 + ph) * 9;
        const g = c.createLinearGradient(0, base - 40, 0, base + 140); g.addColorStop(0, rgba(c1, 0)); g.addColorStop(0.25, rgba(c1, 0.55 * k)); g.addColorStop(0.6, rgba(c2, 0.3 * k)); g.addColorStop(1, rgba(c2, 0));
        c.fillStyle = g; c.beginPath(); c.moveTo(-20, top(-20));
        for (let x = -20; x <= W + 20; x += 12) c.lineTo(x, top(x));
        for (let x = W + 20; x >= -20; x -= 12) c.lineTo(x, top(x) + 70 + 34 * Math.sin(x * 0.02 + t * 0.5 + ph));
        c.closePath(); c.fill();
      }
      c.restore();
    },
    arcobaleno(c, a, env) {                                    // un arcobaleno lontano, appena accennato
      const k = a * (1 - env.night); if (k < 0.02) return;
      const { W, VH } = env, cx = W * 0.72, cy = VH * 0.62, R = W * 0.62;
      c.save(); c.lineWidth = 6;
      ['#F07A6A', '#F6B25A', '#F4E27A', '#8ED39A', '#7BB8F0', '#A88BE0'].forEach((col, i) => { c.globalAlpha = 0.2 * k; c.strokeStyle = col; c.beginPath(); c.arc(cx, cy, R - i * 6, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); });
      c.restore();
    },
    pianeta(c, a, env) {                                       // un pianeta grande con l'anello, nel colore opposto al cielo
      if (a < 0.02) return;
      const { W, t } = env, x = W * 0.2, y = 150 + Math.sin(t * 0.05) * 3, r = 30, col = env.planet;
      c.save(); c.globalAlpha = a * 0.9;
      const ring = front => { c.save(); c.translate(x, y); c.rotate(-0.32); c.beginPath(); c.rect(-r * 2.2, front ? 0 : -r * 2.2, r * 4.4, r * 2.2); c.clip(); c.strokeStyle = rgba(mix(col, '#FFFFFF', 0.4), 0.8); c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, r * 1.85, r * 0.42, 0, 0, TAU); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, 0, r * 2.05, r * 0.5, 0, 0, TAU); c.stroke(); c.restore(); };
      ring(false);
      const g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, mix(col, '#FFFFFF', 0.45)); g.addColorStop(1, mix(col, env.shade, 0.35));
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      c.globalAlpha = a * 0.25; c.fillStyle = env.shade; for (const [dy, h] of [[-0.3, 0.12], [0.15, 0.1]]) { c.fillRect(x - r, y + dy * r, r * 2, h * r); }
      c.globalAlpha = a * 0.9; ring(true);
      c.restore();
    },
    cometa(c, a, env) {                                        // una cometa che attraversa il cielo piano, con la coda lunga
      if (a < 0.02) return;
      const { W, t } = env, span = W + 400, u = (t * 9) % span, x = W + 200 - u, y = 90 + u * 0.18;
      const g = c.createLinearGradient(x, y, x + 150, y - 30); g.addColorStop(0, rgba('#FFFFFF', 0.75 * a)); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(x, y - 2.5); c.lineTo(x + 150, y - 34); c.lineTo(x + 150, y - 22); c.lineTo(x, y + 2.5); c.closePath(); c.fill();
      c.globalAlpha = a; glow(c, x, y, 14, '#E6F0FF', 0.8); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(x, y, 2.4, 0, TAU); c.fill(); c.restore();
    },
    fulmini(c, a, env) {                                       // un lampo lontano ogni tanto, e il cielo che si illumina
      if (a < 0.02) return;
      const { W, t } = env, cyc = Math.floor(t / 4.7), u = (t - cyc * 4.7) / 0.35; if (u > 1) return;
      const h1 = Math.sin(cyc * 12.9898) * 43758.5453, r1 = h1 - Math.floor(h1), x0 = W * (0.15 + 0.7 * r1), f = u < 0.3 ? 1 : 1 - (u - 0.3) / 0.7;
      c.save(); c.globalAlpha = 0.14 * a * f; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, env.VH);
      c.globalAlpha = 0.85 * a * f; c.strokeStyle = '#FFFBEA'; c.lineWidth = 1.6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0, 110);
      let x = x0, y = 110; for (let k = 1; k < 8; k++) { const hh = Math.sin((cyc + k) * 78.233) * 12543.21, r = hh - Math.floor(hh); x += (r - 0.5) * 26; y += 22 + r * 10; c.lineTo(x, y); }
      c.stroke(); c.restore();
    },
  };
  function life(c, kind, b, x, y, dir, env) { const f = FLOCK[kind]; if (f) f(c, b, x, y, dir, env); }
  function backdrop(c, kind, a, env) { const f = BACK[kind]; if (f) f(c, a, env); }

  // ---------- le luci vicino alla scala ----------
  // Un cubetto che galleggia accanto alla scala e fa luce quando viene sera (k = lamp): nel colore chiaro del mondo
  // (cl) quando è spento. Le luci sulla scala (pool) e gli aloni (halo) li accende render.
  const e2 = 'rgba(255,255,255,0.4)';
  const LIGHTS = {
    lanterne(c, x, y, a, cl, k, lights) {                      // una lanterna: un cubetto che fa luce quando viene sera
      const col = { top: mix(cl.top, '#FFF0C2', k), l: mix(cl.l, '#FFD27A', k), r: mix(cl.r, '#F2B45A', k) };
      block(c, x, y, a, a * 1.1, col, 3, null, 0, e2);
      lights.pool.push([x, y + a, 105, '#FFCB80', 0.5 * k]); lights.halo.push([x, y + a * 0.5, 46, '#FFD08A', 0.55 * k]);
    },
    bracieri(c, x, y, a, cl, k, lights) {                      // un braciere: la coppa scura e la fiamma che guizza (sempre accesa)
      const t = lights.t, f = 0.5 + 0.5 * k;
      block(c, x, y + a * 0.5, a * 1.15, a * 0.7, { top: mix(cl.top, '#4A3A34', 0.6), l: mix(cl.l, '#2E2420', 0.6), r: mix(cl.r, '#3A2E2A', 0.6) }, 3, null, 0, e2);
      for (let q = 0; q < 3; q++) {
        const fx = x + (q - 1) * a * 0.42, h = a * (1.4 + 0.5 * Math.sin(t * 9 + q * 2.1) + 0.3 * Math.sin(t * 13 + q)), w = a * 0.42;
        c.fillStyle = q === 1 ? '#FFD36A' : '#FF8A3A'; c.beginPath(); c.moveTo(fx - w, y + a * 0.3); c.quadraticCurveTo(fx - w * 0.6, y - h * 0.4, fx + Math.sin(t * 7 + q) * w * 0.4, y - h); c.quadraticCurveTo(fx + w * 0.6, y - h * 0.4, fx + w, y + a * 0.3); c.closePath(); c.fill();
      }
      lights.pool.push([x, y + a, 110, '#FFB060', 0.45 * f]); lights.halo.push([x, y - a * 0.4, 50, '#FFB060', 0.5 * f]);
    },
    cristalli(c, x, y, a, cl, k, lights) {                     // un cristallo che galleggia e si accende
      const col = '#9BE3F0', lit = { top: mix(cl.top, '#E8FBFF', 0.3 + 0.6 * k), l: mix(cl.l, col, 0.3 + 0.6 * k), r: mix(cl.r, mix(col, '#4A6A9A', 0.3), 0.3 + 0.6 * k) };
      block(c, x, y, a * 0.6, a * 1.3, lit, 3, null, 0, 'rgba(255,255,255,0.7)');
      spire(c, x, y, a * 0.6, a * 1.1, lit);
      c.fillStyle = lit.top; c.beginPath(); c.moveTo(x - a * 0.6, y + a * 1.3); c.lineTo(x, y + a * 1.3 + a * 0.3 + a * 0.9); c.lineTo(x + a * 0.6, y + a * 1.3); c.lineTo(x, y + a * 1.6); c.closePath(); c.fill();
      lights.pool.push([x, y + a, 100, col, 0.45 * k]); lights.halo.push([x, y + a * 0.4, 44, col, 0.55 * k]);
    },
    funghi(c, x, y, a, cl, k, lights) {                        // un funghetto che galleggia, col cappello che fa luce
      const col = '#7FE0D0';
      block(c, x, y + a * 0.4, a * 0.35, a * 0.9, { top: '#F4EBDD', l: mix('#F4EBDD', '#8A8070', 0.3), r: mix('#F4EBDD', '#8A8070', 0.15) }, 3, null, 0, e2);
      block(c, x, y, a * 1.1, a * 0.45, { top: mix(cl.top, mix(col, '#FFFFFF', 0.4), 0.4 + 0.6 * k), l: mix(cl.l, col, 0.4 + 0.6 * k), r: mix(cl.r, mix(col, '#2A6A60', 0.3), 0.4 + 0.6 * k) }, 3, null, 0, e2);
      lights.pool.push([x, y + a, 95, col, 0.42 * k]); lights.halo.push([x, y, 42, col, 0.5 * k]);
    },
    lampioni(c, x, y, a, cl, k, lights) {                      // un lampione: la base, il palo e la lanterna in cima
      const iron = { top: mix(cl.top, '#3A3A40', 0.55), l: mix(cl.l, '#26262C', 0.6), r: mix(cl.r, '#303036', 0.6) };
      block(c, x, y + a * 2.6, a * 0.8, a * 0.4, iron, 3, null, 0, e2);
      block(c, x, y + a * 0.9, a * 0.18, a * 1.7, iron, 3, null, 0, null);
      block(c, x, y, a * 0.7, a * 0.9, { top: mix(cl.top, '#FFF0C2', k), l: mix(cl.l, '#FFD27A', k), r: mix(cl.r, '#F2B45A', k) }, 3, null, 0, e2);
      spire(c, x, y, a * 0.8, a * 0.5, iron);
      lights.pool.push([x, y + a * 2, 110, '#FFCB80', 0.5 * k]); lights.halo.push([x, y + a * 0.5, 46, '#FFD08A', 0.55 * k]);
    },
  };
  function light(c, kind, x, y, a, cl, k, lights) { (LIGHTS[kind] || LIGHTS.lanterne)(c, x, y, a, cl, k, lights); }

  return { sign, fall, air, life, backdrop, light, spire, SIGNS, AIR, FLOCK, BACK, LIGHTS };
}
/** Le forme che si sanno disegnare, per categoria (i test controllano che siano quelle del catalogo di tema.js). */
const KINDS = {
  sign: ['albero', 'pino', 'ziggurat', 'fusto', 'basalto', 'cactus', 'ciliegio', 'fungo', 'cristallo', 'roccia', 'obelisco', 'torre', 'dolmen', 'corallo', 'lanterna'],
  fall: ['acqua', 'ghiaccio', 'sabbia', 'lava', 'miele', 'luce', 'stelle', 'nebbia', 'liane', 'glicine', 'radici'],
  air: ['polline', 'neve', 'sabbia', 'lucciole', 'braci', 'foglie', 'petali', 'pioggia', 'bolle', 'scintille', 'cenere', 'spore', 'farfalle', 'bruma'],
  life: ['uccelli', 'mongolfiere', 'aquiloni', 'lanterne', 'aurora', 'arcobaleno', 'pianeta', 'cometa', 'fulmini'],
  lights: ['lanterne', 'bracieri', 'cristalli', 'funghi', 'lampioni', 'nessuna'],
};
return { make, KINDS };
});

// La scalata: la schermata dei livelli di Mate!, generata dal codice (nuova pelle, 12 novembre). Tre parti:
//  1. il piano (plan): logica pura col seme → gradini del percorso, scacchiere 3×3 di fine mondo, quello che sta intorno;
//  2. il disegno (render): cielo, luce, strati lontani, la scala in assonometria, il Re, nebbia, particelle;
//  3. l'ospite (createHost): la tela, lo scorrimento col dito, il Re che avanza quando superi un livello, i tocchi.
// Disegna su un canvas 2D: sul telefono dentro una WebView (ScalataView.tsx; la pagina la fa scripts/gen-scalata-html.js),
// sul web direttamente nella pagina (ScalataView.web.tsx). Le figure delle altre schermate (fondi, fine partita) vengono
// dagli stessi attrezzi: tools/build_pelle.js. Senza import né export ES: il generatore lo copia così com'è nella pagina.
// I mondi sono in app/src/game/worlds.json, gli stessi dell'app: quanti livelli l'uno, e per ognuno la scacchiera, l'ora,
// la tinta del cielo, la notte e le forme (13 novembre). tema.js ne fa le righe del disegno, di giorno e col tema scuro
// (di notte); forme.js disegna le forme. In Node e con Metro si leggono con require, nella pagina della WebView e in
// build_pelle da MATE_WORLDS, MateTema e MateForme, che il generatore mette prima del motore.
// Una riga del disegno: due colori di scacchiera, il cielo, la luce (colore, lato, lunghezza delle ombre), il colore
// delle ombre, il segno fatto di blocchi, quello che cade dalle isole, l'aria (le particelle), il cielo vivo, le luci.
// Dalla versione 2: il numero è stampato sul fianco libero della colonna, dritto lungo i lati del blocco, nel colore
// chiaro della scacchiera del mondo (come le coordinate della scacchiera); la luce gira col giorno (da destra il mattino,
// da sinistra al tramonto, la luna di notte), ombre colorate e ombre dei gradini, raggi, ombre delle nuvole che passano,
// lanterne e lava che fanno luce; intorno alla scala due strati di colonne, archi e isole coi segni del mondo.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../../../game/worlds.json'), require('./tema.js'), require('./forme.js'));
  else root.MateScalata = factory(root.MATE_WORLDS, root.MateTema, root.MateForme);
})(typeof self !== 'undefined' ? self : this, function (MONDI, Tema, Forme) {
'use strict';
const A = 36, HA = A / 2, DZ = 17;         // mezza larghezza di una casella sullo schermo, mezza altezza, salita per gradino
const STEP_H = DZ + 14, RAISE = 8, COL_H = 96, TOP_UP = 46;   // spessore di un gradino; quanto sporge un podio; la sua colonna; il podio di fine mondo
let W = 360, VH = 780;                     // la tela in unità del disegno: larga 360 sui telefoni (l'S22 è 360 × 780)
/** Cambia la misura della tela (in unità del disegno); il piano va rifatto, perché quello che sta intorno dipende da lei. */
function setView(w, h) { W = w; VH = h; }
const PER_WORLD = MONDI.per, N_LEVELS = PER_WORLD * MONDI.worlds.length, SEED = 20261112;
const GREEN = '#62A336', GOLD = '#F8C630', GOLD_D = '#B98510';
/** I caratteri dei numeri e del fumetto: quelli dell'app, coi nomi con cui li carica (F in ui/theme.ts). */
const FONT_NUM = 'AlegreyaSans_800ExtraBold', FONT_TITLE = 'Alegreya_800ExtraBold';

// Le righe dei mondi (tema.js): cl le nuvole (il corpo e il sotto); strati quante sono strisce; sun il raggio del sole;
// ring l'anello del freddo; az da che parte sta la luce (1 destra, −1 sinistra); len quanto sono lunghe le ombre; lamp
// quanto fanno luce le lanterne; rays i raggi del sole; sign il segno del mondo coi suoi due colori (signCol); fall quello
// che cade dalle isole (cosa, colore); air l'aria; life il cielo vivo; lights le luci vicino alla scala.
// Col tema scuro i mondi sono gli stessi, di notte: ognuno tiene la sua scacchiera, il suo segno e quello che cade;
// cambiano il cielo, la luce (la luna), le lanterne accese, l'aria e il cielo vivo (via quelli che si vedono solo di giorno).
let ROWS = Tema.rows(MONDI);
/** I mondi e l'alba che valgono adesso: quelli del giorno, o di notte col tema scuro (setNight). Chi vuole altre righe
 * (le figure delle altre schermate) le cambia qui e poi le rimette. */
const WORLDS = ROWS.day.map(w => ({ ...w })), DAWN = { ...ROWS.dawn };
let NIGHT_ON = false;
function setNight(on) {
  NIGHT_ON = !!on;
  WORLDS.length = 0; (on ? ROWS.night : ROWS.day).forEach(w => WORLDS.push({ ...w }));
  for (const k of Object.keys(DAWN)) delete DAWN[k];
  Object.assign(DAWN, on ? ROWS.dawnNight : ROWS.dawn);
}
/** Altri mondi (la forma di worlds.json): il configuratore del laboratorio li cambia mentre li guardi. */
function setWorlds(spec) { ROWS = Tema.rows(spec); setNight(NIGHT_ON); }
/** Quello che cade fa luce da sé (la lava, la luce, le stelle). */
const fallGlows = k => !!(Tema.FORMS.fall[k] && Tema.FORMS.fall[k].glow);

// ---------- colore ----------
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const rgba = (h, a) => { const [r, g, b] = hex(h); return `rgba(${r},${g},${b},${a})`; };
const lum = h => { const [r, g, b] = hex(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const rng = seed => { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

// ---------- 1. il piano ----------
/** L'altezza sulla mappa di una casella (dal basso) e la sua x dal centro. */
const wyOf = c => (c.i + c.j) * HA + c.z, wxOf = c => (c.i - c.j) * A;
/** Quanto sta più su il piano di una casella del percorso: i podi sporgono. */
const lift = q => (q.kind === 'level' ? (q.onBoard ? TOP_UP : RAISE) : 0);
const hkey = (i, j) => i * 4096 + j;

function plan(seed, nLevels = N_LEVELS, per = PER_WORLD) {
  const rnd = rng(seed), path = [], idx = [], boards = [], worldBase = [], worldTop = [];
  const worlds = Math.ceil(nLevels / per), LIM = 3;
  let i = 0, j = 0, z = 0, dir = rnd() < 0.5 ? 0 : 1, run = 2 + Math.floor(rnd() * 2), w = 0;
  const put = (kind, more) => path.push({ i, j, z, kind, w, par: (i + j) & 1, ...more });
  const go = d => { if (d === 0) i++; else j++; z += DZ; };
  // un gradino lungo il percorso: si gira a fine tratto o al bordo
  const walk = () => {
    const x = i - j;
    if (run <= 0 || (dir === 0 && x >= LIM) || (dir === 1 && x <= -LIM)) { dir ^= 1; run = 3 + Math.floor(rnd() * 3); }
    go(dir); run--;
  };
  put('step');
  worldBase[0] = -260;
  for (w = 0; w < worlds; w++) {
    const first = w * per, last = Math.min(nLevels, first + per) - 1;
    for (let lv = first; lv < last; lv++) {
      walk(); put('step'); walk(); put('step'); walk();
      idx[lv] = path.length; put('level', { lv });
    }
    // verso il centro, poi la scacchiera 3×3 di fine mondo: l'ultimo livello del mondo sta nella casella centrale
    for (let n = Math.floor(rnd() * 4); n > 0; n--) { walk(); put('step'); }
    for (let n = 0; n < 2 || Math.abs(i - j) !== 1; n++) { const x = i - j; go(x > 0 ? 1 : x < 0 ? 0 : rnd() < 0.5 ? 0 : 1); put('step'); }
    go(i - j > 0 ? 1 : 0);
    const bi = i, bj = j, bz = z, firstI = rnd() < 0.5;
    const route = firstI ? [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]] : [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]];
    for (const [di, dj] of route) {
      i = bi + di; j = bj + dj;
      if (di === 1 && dj === 1) { idx[last] = path.length; put('level', { lv: last, onBoard: true }); } else put('board');
    }
    boards.push({ i: bi, j: bj, z: bz, w });
    worldTop[w] = (bi + bj + 4) * HA + bz + HA;
    worldBase[w + 1] = worldTop[w];
    dir = rnd() < 0.5 ? 0 : 1; run = 2 + Math.floor(rnd() * 2);
  }
  // da dove si arriva a ogni livello: il fianco che guarda quel gradino è coperto (e lì sta il Re), l'altro è libero
  for (let k = 1; k < path.length; k++) if (path[k].kind === 'level') path[k].free = path[k - 1].i < path[k].i ? 'r' : 'l';
  // le altezze, per le ombre che un gradino fa su quello sotto
  const hmap = new Map();
  for (const b of boards) for (let di = 0; di < 3; di++) for (let dj = 0; dj < 3; dj++) hmap.set(hkey(b.i + di, b.j + dj), b.z);
  for (const c of path) hmap.set(hkey(c.i, c.j), c.z + lift(c));
  // quello che è occupato, per profondità: i blocchi ai lati non devono coprire la scala
  const occ = new Map();
  const mark = (d, x, half) => { if (!occ.has(d)) occ.set(d, []); occ.get(d).push([x, half]); };
  for (const c of path) if (c.kind !== 'board') mark(c.i + c.j, c.i - c.j, 1);
  for (const b of boards) for (let d = 0; d <= 4; d++) mark(b.i + b.j + d, b.i - b.j, 3);
  const free = (d0, d1, x, half, gap) => {
    for (let d = d0; d <= d1; d++) for (const [ox, oh] of occ.get(d) || []) if (Math.abs(x - ox) < half + oh + gap) return false;
    return true;
  };
  const worldOf = wy => { let wd = 0; while (wd < worlds - 1 && wy > worldTop[wd]) wd++; return wd; };
  // vicino alla scala, sullo stesso piano: cubi, pezzi di scala, piccole scacchiere, lanterne; chiari, del colore dell'aria
  const decos = [], dmax = path[path.length - 1].i + path[path.length - 1].j;
  for (let d = -4; d < dmax + 6; d++) {
    for (let tries = 0; tries < 4; tries++) {
      if (rnd() > 0.36) continue;
      const base = d * DZ, dz = -50 + rnd() * 120, wd = worldOf(d * HA + base + dz), r = rnd();
      const kind = r < 0.2 && WORLDS[wd].lamp > 0 && WORLDS[wd].lights !== 'nessuna' ? 'lantern' : r < 0.6 ? 'cube' : r < 0.84 ? 'stair' : 'mini';
      const s = kind === 'lantern' ? 0.2 + rnd() * 0.06 : kind === 'mini' ? 0.5 + rnd() * 0.14 : kind === 'stair' ? 0.5 + rnd() * 0.2 : 0.42 + rnd() * 0.5;
      const half = kind === 'cube' || kind === 'lantern' ? s : s * 2.1, x = Math.round((rnd() * 2 - 1) * 6.2);
      if ((x + d) & 1) continue;                               // i e j interi
      if (!free(d - 2, d + 3, x, half, kind === 'lantern' ? 0.6 : 0.35)) continue;
      decos.push({ kind, i: (d + x) / 2, j: (d - x) / 2, z: base + dz, w: wd, s, ph: rnd() * 6.28, amp: 2 + rnd() * 3.5, par: Math.floor(rnd() * 2),
        pale: 0.42 + rnd() * 0.22, tall: 0.5 + rnd() * 0.9, n: 2 + Math.floor(rnd() * 2), turn: rnd() < 0.5 ? 1 : -1, sign: rnd() < 0.3, fall: rnd() < 0.55 });
      for (let q = -2; q <= 3; q++) mark(d + q, x, half + 0.3);
    }
  }
  const top = worldTop[worlds - 1];
  // dietro la scala, due strati che scorrono più piano: colonne che salgono dal basso, archi, isole coi segni del mondo.
  // Stanno in coordinate dello schermo; il mondo di ognuno è quello che ha intorno quando passa a metà schermo.
  const mid = [];
  for (const [p, stepY, sMin, sMax, pl] of [[0.62, 84, 0.3, 0.42, 0.7], [0.82, 120, 0.44, 0.62, 0.5]]) {
    for (let y = -260; y < top * p + VH + 200; y += stepY) {
      const r = rnd(), kind = r < 0.14 ? null : r < 0.42 ? 'pillar' : r < 0.86 ? 'isle' : 'arch', x = rnd() * (W + 60) - 30, yy = y + rnd() * stepY * 0.6;
      const o = { p, x, y: yy, kind, w: worldOf((yy - VH / 2) / p + VH / 2), s: sMin + rnd() * (sMax - sMin), pale: pl + rnd() * 0.12, h: 110 + rnd() * 190,
        sign: rnd() < 0.5, fall: rnd() < 0.42, len: 90 + rnd() * 110, par: rnd() < 0.5 ? 1 : 0, ph: rnd() * 6.28, n: 2 + (rnd() < 0.4 ? 1 : 0), cap: rnd() < 0.55, turn: rnd() < 0.5 ? 1 : -1,
        grp: rnd() < 0.6 ? (rnd() < 0.5 ? 1 : 2) : 0, gd: [18 + rnd() * 46, 26 + rnd() * 60] };
      if (kind) mid.push(o);
    }
  }
  mid.sort((a, b) => a.p - b.p || b.y - a.y);
  // gli strati lontani, in coordinate dello schermo: blocchi e nuvole, sempre dietro la scala
  const far = [], clouds = [], shadows = [], massifs = [], birds = [];
  // lontanissimi, grandi e quasi del colore dell'aria: massicci a gradoni
  for (let y = -240; y < top * 0.3 + VH + 300; y += 360) massifs.push({ x: rnd() < 0.5 ? rnd() * 70 - 12 : W - 58 + rnd() * 70, y: y + rnd() * 220, s: 1.1 + rnd() * 0.75, n: 2 + Math.floor(rnd() * 3), tall: 0.5 + rnd() * 0.6, sign: rnd() < 0.5, par: rnd() < 0.5 ? 1 : 0 });
  // gli stormi che ogni tanto attraversano il cielo
  for (let y = 240; y < top * 0.5 + VH; y += 560) birds.push({ y: y + rnd() * 320, n: 3 + Math.floor(rnd() * 3), v: (rnd() < 0.5 ? -1 : 1) * (15 + rnd() * 10), ph: rnd() });
  for (let y = -200; y < top * 0.45 + VH; y += 110) far.push({ x: rnd() * W, y: y + rnd() * 90, s: 0.26 + rnd() * 0.2, n: 1 + Math.floor(rnd() * 3), ph: rnd() * 6.28 });
  for (const [p, stepY, sMin, sMax, a] of [[0.22, 130, 46, 90, 0.55], [0.6, 210, 90, 150, 0.8]]) {
    for (let y = -300; y < top * p + VH + 300; y += stepY) clouds.push({ p, x: rnd() * W, y: y + rnd() * stepY * 0.7, w: sMin + rnd() * (sMax - sMin), a: a * (0.7 + rnd() * 0.3), v: (rnd() < 0.5 ? -1 : 1) * (2 + rnd() * 4) * p, k: Math.floor(rnd() * 6), st: rnd() });
  }
  // le ombre delle nuvole che passano sulla scala
  for (let y = -100; y < top + 300; y += 560) shadows.push({ x: rnd() * W, y: y + rnd() * 380, w: 210 + rnd() * 120, v: (rnd() < 0.5 ? -1 : 1) * (9 + rnd() * 8), k: Math.floor(rnd() * 3) });
  const stars = Array.from({ length: 90 }, () => ({ x: rnd() * W, y: rnd() * VH, r: 0.5 + rnd() * 1.15, ph: rnd() * 6.28 }));
  const motes = Array.from({ length: 60 }, () => ({ u: rnd(), v: rnd(), s: 0.5 + rnd(), ph: rnd() * 6.28 }));
  return { seed, path, idx, boards, decos, mid, hmap, worldBase, worldTop, worlds, top, far, massifs, birds, clouds, shadows, stars, motes, nLevels, per };
}

// ---------- 2. il disegno ----------
const worldAt = (P, wy) => { let w = 0; while (w < P.worlds - 1 && wy > P.worldTop[w]) w++; return w; };
/** Il colore del cielo a un'altezza della mappa. */
function skyAt(P, wy) {
  for (let w = 0; w < P.worlds; w++) if (wy < P.worldTop[w]) {
    const t = clamp((wy - P.worldBase[w]) / (P.worldTop[w] - P.worldBase[w]), 0, 1);
    return mix(w ? WORLDS[w - 1].sky : DAWN.sky, WORLDS[w].sky, smooth(t));
  }
  return WORLDS[P.worlds - 1].sky;
}
/** La luce a un'altezza della mappa: ogni mondo arriva alla sua in cima, partendo da quella del mondo sotto. Nell'ultimo
 * mondo il sole tramonta (il contrasto va a zero) e poi sale la luna, dall'altra parte. */
function lightAt(P, wy) {
  const w = worldAt(P, wy), t = smooth(clamp((wy - P.worldBase[w]) / (P.worldTop[w] - P.worldBase[w]), 0, 1));
  const a = w ? WORLDS[w - 1] : DAWN, b = WORLDS[w];
  let az = lerp(a.az, b.az, t), con = 1;
  if (b.night >= 1 && a.night < 1) { if (t < 0.5) { az = a.az - 0.1 * t * 2; con = 1 - t * 2; } else { az = b.az; con = (t - 0.5) * 2 * 0.8; } }
  // dalla notte al giorno (un mondo dopo la notte ricomincia la giornata): la luna tramonta, poi sale il sole
  else if (a.night >= 1 && b.night < 1) { if (t < 0.5) { az = a.az; con = (1 - t * 2) * 0.8; } else { az = b.az + 0.1 * (1 - t) * 2; con = (t - 0.5) * 2; } }
  return { w, az, con, key: mix(a.key, b.key, t), shade: mix(a.shade, b.shade, t), len: lerp(a.len, b.len, t), ambCol: mix(a.amb[0], b.amb[0], t), ambAmt: lerp(a.amb[1], b.amb[1], t),
    night: lerp(a.night, b.night, t), lamp: lerp(a.lamp, b.lamp, t), clB: mix(a.cl[0], b.cl[0], t), clU: mix(a.cl[1], b.cl[1], t), sunR: lerp(a.sun, b.sun, t), ring: lerp(a.ring, b.ring, t), rays: lerp(a.rays, b.rays, t) * (b.night >= 1 ? clamp(1 - t * 2.4, 0, 1) : 1) };
}
/** Quanto conta il cielo vivo grande di ogni mondo all'altezza wy della mappa (come il colore del cielo: in fondo a un
 * mondo c'è ancora quello di sotto), e il colore del pianeta. */
function lifeWeights(P, wy) {
  const w = worldAt(P, wy), t = smooth(clamp((wy - P.worldBase[w]) / (P.worldTop[w] - P.worldBase[w]), 0, 1)), out = {};
  const add = (ww, k) => { if (!ww) return; for (const x of ww.life || []) if (Tema.FORMS.life[x] && !Tema.FORMS.life[x].flock) out[x] = (out[x] || 0) + k; };
  add(WORLDS[w], t); if (w > 0) add(WORLDS[w - 1], 1 - t);
  const pw = out.pianeta ? (t > 0.5 || !w ? WORLDS[w] : WORLDS[w - 1]) : null;
  if (pw) Object.defineProperty(out, '_planet', { value: Tema.color.turn(mix(pw.dark, '#FFFFFF', 0.15), 150, 1.3), enumerable: false });
  return out;
}
/** I tre colori di un blocco sotto la luce L: il sopra prende un po' del colore della luce, i fianchi il colore
 * dell'ombra, di più quello che non guarda la luce. */
function lit(L, top, side = top, keep = 0) {
  const sunR = (L.az + 1) / 2, aL = 0.29 + (lerp(0.1, 0.48, sunR) - 0.29) * L.con, aR = 0.29 + (lerp(0.48, 0.1, sunR) - 0.29) * L.con;
  const amb = (c, k = 1) => mix(c, L.ambCol, L.ambAmt * k);
  return { top: amb(mix(top, L.key, 0.14 * (1 - keep)), 1 - keep), l: amb(mix(side, L.shade, aL)), r: amb(mix(side, L.shade, aR)) };
}
/** I colori delle caselle del mondo w sotto la luce L (una tabellina per fotogramma). */
function tones(L) {
  const cache = {};
  return (w, kind) => {
    const key = w + kind; if (cache[key]) return cache[key];
    const { light, dark } = WORLDS[w], grey = '#C9C4B8'; let t;
    if (kind === 'light') t = lit(L, light, mix(light, dark, 0.54));
    else if (kind === 'dark') t = lit(L, dark, mix(dark, L.shade, 0.05));
    else if (kind === 'done') t = lit(L, mix(light, '#FFFFFF', 0.6), mix(dark, L.shade, 0.1), 0.5);
    else if (kind === 'now') t = lit(L, GREEN, '#4F8E2B', 1);
    else t = lit(L, mix(light, grey, 0.42), mix(mix(light, dark, 0.42), grey, 0.5));   // chiuso
    return (cache[key] = t);
  };
}
const pale = (t, air, p) => ({ top: mix(t.top, air, p), l: mix(t.l, air, p), r: mix(t.r, air, p) });

function rhomb(c, x, y, a) { c.beginPath(); c.moveTo(x, y - a / 2); c.lineTo(x + a, y); c.lineTo(x, y + a / 2); c.lineTo(x - a, y); c.closePath(); }

/** Un blocco pieno: il sopra in (x, y), largo 2a; fianchi alti h. Con `air` i fianchi prendono verso il fondo il colore
 * dell'aria (restano pieni: niente si vede attraverso); `fade` dice quanto (1: fino a sparire nell'aria). */
function block(c, x, y, a, h, col, faces = 3, air = null, fade = 0.62, edge = 'rgba(255,255,255,0.5)') {
  const side = (col0, x0, y0, x1, y1) => {
    if (air) { const g = c.createLinearGradient(0, Math.min(y0, y1), 0, Math.max(y0, y1) + h); g.addColorStop(0, col0); g.addColorStop(fade >= 1 ? 0.12 : 0.3, col0); g.addColorStop(1, mix(col0, air, fade)); c.fillStyle = g; } else c.fillStyle = col0;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineTo(x1, y1 + h); c.lineTo(x0, y0 + h); c.closePath(); c.fill();
  };
  if (faces & 1) side(col.l, x - a, y, x, y + a / 2);
  if (faces & 2) side(col.r, x, y + a / 2, x + a, y);
  rhomb(c, x, y, a); c.fillStyle = col.top; c.fill();
  // un filo di luce sugli spigoli in alto
  if (edge) { c.beginPath(); c.moveTo(x - a, y); c.lineTo(x, y - a / 2); c.lineTo(x + a, y); c.strokeStyle = edge; c.lineWidth = 1; c.stroke(); }
}
/** L'ombra che fanno su una casella le due caselle dietro, se sono più alte (dhI, dhJ): si allunga dalla parte opposta
 * alla luce. Il punto (u, v) della casella: u cresce verso destra in alto, v verso sinistra in alto. */
function castOn(c, x, y, a, L, dhI, dhJ) {
  if (L.con < 0.03 || (dhI <= 0 && dhJ <= 0)) return;
  const th = (70 - 50 * (L.az + 1) / 2) * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th);
  const poly = pts => { c.beginPath(); pts.forEach(([u, v], k) => c[k ? 'lineTo' : 'moveTo'](x + (u - v) * a, y + a / 2 - (u + v) * a / 2)); c.closePath(); c.fill(); };
  c.fillStyle = rgba(L.shade, 0.2 * L.con);
  if (dhI > 0) { const l = Math.min(0.44, 0.08 + Math.min(dhI, 26) / DZ * 0.3 * L.len * cs); poly([[1, 0], [1, 1], [1 - l, 1], [1 - l, 0]]); }
  if (dhJ > 0) { const l = Math.min(0.44, 0.08 + Math.min(dhJ, 26) / DZ * 0.3 * L.len * sn); poly([[0, 1], [1, 1], [1, 1 - l], [0, 1 - l]]); }
}
/** La direzione delle ombre sullo schermo (lunga 1). */
function shadowDir(L) { const th = (70 - 50 * (L.az + 1) / 2) * Math.PI / 180, x = (Math.sin(th) - Math.cos(th)) * A, y = (Math.cos(th) + Math.sin(th)) * HA, n = Math.hypot(x, y); return [x / n, y / n]; }

function starPath(c, x, y, r) {
  c.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.5 : r; c[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath();
}
function lockGlyph(c, col, s = 1) {
  c.strokeStyle = col; c.lineWidth = 2.2 * s; c.lineCap = 'round'; c.beginPath(); c.arc(0, -3 * s, 3.8 * s, Math.PI, 0); c.stroke();
  c.fillStyle = col; c.beginPath(); c.roundRect(-6 * s, -3 * s, 12 * s, 9 * s, 2.4 * s); c.fill();
}
// Le forme delle nuvole, in unità di larghezza, con la base in y = 0: sei cumuli (palle su una base piatta) e tre strati
// (fili staccati e sfalsati). d: quanto scende il tono del sotto, che riprende in alto il profilo della nuvola.
let CLOUD_SHAPES = null;
const cloudShapes = () => CLOUD_SHAPES || (CLOUD_SHAPES = (() => {
  const r = rng(4242), out = [];
  for (let k = 0; k < 6; k++) {
    const n = 4 + (k % 3), p = new Path2D(), g = 0.75 + r() * 0.7; let top = 0;
    p.roundRect(-0.5, -0.115, 1, 0.115, 0.057);
    for (let q = 0; q < n; q++) {
      const u = (q + 0.5) / n, bell = Math.sin(Math.PI * Math.pow(u, g)), rad = 0.062 + 0.125 * bell * (0.78 + r() * 0.42), x = -0.4 + u * 0.8 + (r() - 0.5) * 0.04;
      p.moveTo(x + rad, -rad - 0.012); p.arc(x, -rad - 0.012, rad, 0, 6.2832); top = Math.max(top, rad * 2);
    }
    out.push({ p, d: top * 0.44 });
  }
  for (let k = 0; k < 3; k++) {
    const p = new Path2D(), hh = 0.03, ws = [[1, 0.6, 0.34], [0.62, 1, 0.4], [0.4, 1, 0.66]][k];
    ws.forEach((w, q) => p.roundRect(-0.5 + r() * (1 - w), -hh - q * 0.052, w, hh, hh / 2));
    out.push({ p, d: 2 });
  }
  return out;
})());
/** Una nuvola larga w con la base in y: k sceglie la forma (0–5 cumuli, 6–8 strati); under è il tono del sotto. */
function cloud(c, x, y, w, col, a, k = 0, under = null) {
  const all = cloudShapes(), s = all[k % all.length];
  c.save(); c.translate(x, y + w * 0.1); c.scale(w, w); c.globalAlpha = a; c.fillStyle = col; c.fill(s.p);
  if (under) { c.clip(s.p); c.translate(0, s.d); c.fillStyle = under; c.fill(s.p); }
  c.restore(); c.globalAlpha = 1;
}
/** Un alone di luce. */
function glow(c, x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(0.5, rgba(col, a * 0.35)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }

/** Dipinto su un fianco: l'orizzontale segue lo spigolo del blocco, la verticale resta verticale. L'origine è lo spigolo
 * in alto a sinistra del fianco; x da 0 alla larghezza della casella, y in giù. */
function onFace(c, x, y, a, left, draw) { c.save(); if (left) c.translate(x - a, y); else c.translate(x, y + a / 2); c.transform(1, left ? 0.5 : -0.5, 0, 1, 0, 0); draw(); c.restore(); }

/** Una scintilla a quattro punte. */
function spark(c, x, y, r) { c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? r * 0.28 : r; c[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); }

// Le forme dei mondi (forme.js): il segno, quello che cade, l'aria, il cielo vivo, le luci. NOW è il tempo del disegno
// di adesso, per le forme che si muovono.
let NOW = 0;
const FM = Forme.make({ A, block, rhomb, mix, rgba, glow, spark, onFace, time: () => NOW });
const sign = FM.sign, fall = FM.fall;

/** Una cosa degli strati dietro la scala: colonne a canne d'organo che salgono dal basso, un arco, un'isola che vola. */
function drawMid(c, o, x, y, P, cam, tn, L, t, lights) {
  const a = A * o.s * (o.kind === 'pillar' ? 0.78 : 1), air = skyAt(P, cam + VH - y), pc = col => pale(col, air, o.pale);
  const cl = pc(tn(o.w, 'light')), cd = pc(tn(o.w, 'dark')), mk = (top, side) => pc(lit(L, top, side));
  const kind = { sign: WORLDS[o.w].sign, col: WORLDS[o.w].signCol }, edge = rgba('#ffffff', 0.35);
  // una colonna sfuma nell'aria in basso; le righe dei blocchi di cui è fatta si perdono con lei
  const column = (px, py, h, col) => {
    block(c, px, py, a, h, col, 3, skyAt(P, cam + VH - (py + h)), 1, edge);
    c.lineWidth = 1;
    for (let d = a * 1.6, k = 0; d < h * 0.7 && k < 7; d += a * 1.6, k++) { c.strokeStyle = rgba(L.shade, 0.2 * (1 - d / (h * 0.7)) * (1 - o.pale * 0.5)); c.beginPath(); c.moveTo(px - a, py + d); c.lineTo(px, py + a / 2 + d); c.lineTo(px + a, py + d); c.stroke(); }
  };
  if (o.kind === 'pillar') {
    if (o.grp === 2) column(x - o.turn * a, y - a / 2 - o.gd[1], o.h + o.gd[1], cd);      // dietro, più alta
    column(x, y, o.h, o.par ? cd : cl);
    let top = y;
    if (o.cap) { top = y - a * 0.3; block(c, x, top, a * 1.24, a * 0.3, o.par ? cl : cd, 3, null, 0, edge); }
    if (o.sign) sign(c, kind, x, top, a, mk, cl, cd, lights);
    if (o.grp >= 1) column(x + o.turn * a, y + a / 2 + o.gd[0], o.h - o.gd[0] * 0.4, o.par ? cl : cd);   // davanti, più bassa
  } else if (o.kind === 'arch') {                             // due colonne e un architrave di tre blocchi
    const dx = o.turn * a, th = a * 0.62;
    column(x + 2 * dx, y - a, o.h, cd); column(x, y, o.h * 0.8, cd);
    for (let k = 2; k >= 0; k--) block(c, x + k * dx, y - k * a / 2 - th, a, th, k & 1 ? cd : cl, 3, null, 0, edge);
  } else {                                                    // un'isola: sotto la roccia a gradoni, sopra la scacchiera, il segno, qualcosa che cade
    const n = o.n, th = a * 0.6, F = WORLDS[o.w].fall;
    const ix = x + ((n - 1) / 2 - 0.5) * a, iy = y - ((n - 1) / 2 + 0.5) * a / 2, rock = pc(lit(L, mix(WORLDS[o.w].dark, L.shade, 0.16)));
    block(c, ix, iy + th + a * 0.9, a * 0.62, a * 0.85, rock, 3, air, 0.75, null);
    block(c, ix, iy + th, a * 1.24, a * 0.9, rock, 3, air, 0.3, null);
    for (let k = n * 2 - 1; k >= 0; k--) {
      const di = k >> 1, dj = k & 1, px = x + (di - dj) * a, py = y - (di + dj) * a / 2;
      block(c, px, py, a, th, (di + dj + o.par) & 1 ? cd : cl, (di === 0 ? 1 : 0) | (dj === 0 ? 2 : 0), null, 0, edge);
    }
    if (o.fall && F) {
      const emis = fallGlows(F[0]) ? lights.lamp : 0, col = mix(mix(F[1], air, o.pale * 0.45), F[1], emis);
      fall(c, x - a * (o.par ? 1 : 0), y - a / 2 * (o.par ? 1 : 0), a, { kind: F[0], col, len: o.len * o.s * 1.7, t, ph: o.ph });
      if (emis > 0) lights.halo.push([x - a * 0.6, y + o.len * o.s * 0.5, a * 2.6, F[1], 0.4 * emis]);
    }
    if (o.sign) sign(c, kind, x + (n - 2) * a, y - (n - 1) * a / 2 - (n > 2 ? 0 : a / 2), a * 0.9, mk, cl, cd, lights);
  }
}

/** Un pezzo in piedi al centro della casella (x, y), alto s. L'ombra sta sul piano della casella: è tonda sul piano
 * (larga il doppio di quanto è alta), più scura sotto la base e più chiara intorno, appena spostata dalla parte opposta
 * alla luce. Con `tile` (centro e mezza larghezza della casella) non esce mai dal piano; `air` (0–1) dice quanto il
 * pezzo è in volo (l'ombra si stringe e schiarisce), `gy` dov'è il piano sotto di lui. */
function piece(c, IMG, name, x, y, s, shadow, L, tile = null, air = 0, gy = y) {
  const im = IMG[name], [dx, dy] = shadowDir(L), off = 3.2 * L.len * L.con, col = mix(L.shade, '#1c1b1a', 0.35), k = 1 - air * 0.45, by = gy + s * 0.035;
  c.save();
  if (tile) { rhomb(c, tile.x, tile.y, tile.a); c.clip(); }
  c.fillStyle = col;
  c.globalAlpha = shadow * 0.42 * (1 - air * 0.5); c.beginPath(); c.ellipse(x + dx * off, by + dy * off * 0.5, s * 0.43 * k, s * 0.215 * k, 0, 0, 6.2832); c.fill();
  c.globalAlpha = shadow * (1 - air * 0.6); c.beginPath(); c.ellipse(x + dx * off * 0.3, by + dy * off * 0.15, s * 0.33 * k, s * 0.165 * k, 0, 0, 6.2832); c.fill();
  c.restore();
  if (im) c.drawImage(im, x - s / 2, y - s * 0.925, s, s);
}

/** Dove riposa il Re: sul gradino prima del livello di adesso (in cima, sull'ultimo livello). */
const restIdx = (P, cur) => (cur < P.nLevels ? P.idx[cur] - 1 : P.idx[P.nLevels - 1]);
/** Fin dove si può salire: la nebbia sta sopra la scacchiera del mondo di adesso. */
const fogY = (P, w) => P.worldTop[w] + 118;
/** Il mondo più alto che si vede: quello del livello di adesso, o S.topW se l'app lo dice (coi livelli tutti aperti). */
const topWorld = (P, S) => S.topW ?? Math.min(P.worlds - 1, Math.floor(Math.min(S.cur, P.nLevels - 1) / P.per));
const camMax = (P, S) => { const w = topWorld(P, S); return (w < P.worlds - 1 ? fogY(P, w) + 205 : P.top + 250) - VH; };

/** Il foglio su cui si disegna la scala, a parte: così le ombre delle nuvole e le luci cadono solo sui blocchi. */
function layerOf(c) {
  const cv = c.canvas; let l = cv._layer;
  if (!l || l.width !== cv.width || l.height !== cv.height) { l = cv._layer = document.createElement('canvas'); l.width = cv.width; l.height = cv.height; }
  const lc = l.getContext('2d'); lc.setTransform(1, 0, 0, 1, 0, 0); lc.globalCompositeOperation = 'source-over'; lc.globalAlpha = 1; lc.clearRect(0, 0, l.width, l.height); lc.setTransform(c.getTransform());
  return lc;
}

function render(c, P, S, IMG, t) {
  const cam = S.cam, sy = wy => VH - (wy - cam), cx = W / 2;
  const mid = cam + VH / 2, prog = clamp(mid / P.top, 0, 1), L = lightAt(P, mid), tn = tones(L), night = L.night;
  const lights = { lamp: L.lamp, halo: [], pool: [], spark: [], t };     // gli aloni sopra tutto e le luci che cadono sui blocchi
  NOW = t;
  // --- il cielo: l'altezza della mappa dà il colore
  const g = c.createLinearGradient(0, 0, 0, VH);
  for (let k = 0; k <= 6; k++) g.addColorStop(k / 6, skyAt(P, cam + VH * (1 - k / 6)));
  c.fillStyle = g; c.fillRect(0, 0, W, VH);
  S.sky = skyAt(P, cam + VH - 40);
  // le stelle e la luna, di notte; il sole di giorno, dalla parte della luce (tramonta prima che esca la luna)
  const moon = clamp((night - 0.5) / 0.35, 0, 1), sun = 1 - clamp((night - 0.12) / 0.3, 0, 1);
  if (night > 0.05) {
    for (const s of P.stars) {
      const tw = 0.45 + 0.4 * Math.sin(t * 1.3 + s.ph); c.globalAlpha = night * tw; c.fillStyle = '#fff';
      if (s.r > 1.4) { spark(c, s.x, s.y, s.r * 2.5 * (0.7 + 0.3 * tw)); c.fill(); } else { c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.2832); c.fill(); }
    }
    const cyc = Math.floor(t / 6.5), su = (t - cyc * 6.5) / 0.7;       // una stella cadente ogni tanto
    if (su < 1 && night > 0.6) {
      const h1 = Math.sin(cyc * 12.9898) * 43758.5453, r1 = h1 - Math.floor(h1), h2 = Math.sin(cyc * 78.233) * 12543.21, r2 = h2 - Math.floor(h2);
      const x0 = W * (0.3 + 0.7 * r1) - su * 120, y0 = 70 + 230 * r2 + su * 62, a = Math.sin(Math.PI * su);
      const sg = c.createLinearGradient(x0, y0, x0 + 56, y0 - 29); sg.addColorStop(0, rgba('#FFFFFF', 0.9 * a)); sg.addColorStop(1, 'rgba(255,255,255,0)');
      c.globalAlpha = night; c.strokeStyle = sg; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + 56, y0 - 29); c.stroke();
    }
    c.globalAlpha = moon; const mx = S.moonAt ? S.moonAt[0] : W * 0.76, my = (S.moonAt ? S.moonAt[1] : 215) + (1 - moon) * 40;
    glow(c, mx, my, 130, '#DCE2FF', 0.3);
    c.strokeStyle = rgba('#DCE2FF', 0.2); c.lineWidth = 1.5; c.beginPath(); c.arc(mx, my, 48 + Math.sin(t * 0.5) * 1.2, 0, 6.2832); c.stroke();   // l'alone
    c.fillStyle = rgba('#C9CEF5', 0.14); c.beginPath(); c.arc(mx, my, 24, 0, 6.2832); c.fill();                                           // la parte in ombra, appena visibile
    const ph = Math.atan2(-7, 11);                             // la falce: l'arco della luna, poi indietro lungo il morso
    c.fillStyle = '#FFF4D6'; c.beginPath(); c.arc(mx, my, 24, ph + 1.062, ph - 1.062 + 6.2832); c.arc(mx + 11, my - 7, 21, ph - 1.635 + 6.2832, ph + 1.635, true); c.closePath(); c.fill();
    c.globalAlpha = 1;
  }
  if (sun > 0 && !S.noSun) {
    const R = L.sunR, sx = S.sunAt ? S.sunAt[0] : W * (0.5 + 0.36 * L.az), syy = S.sunAt ? S.sunAt[1] : 300 - 120 * Math.sin(Math.PI * Math.min(1, prog * 1.15));
    const col = S.sunCol || mix(L.key, '#FFFFFF', 0.2), hot = mix(col, '#FFFFFF', 0.6), low = clamp((L.len - 1) / 0.3, 0, 1);
    c.globalAlpha = sun;
    // il chiarore intorno
    const h = c.createRadialGradient(sx, syy, R * 0.5, sx, syy, R * 6.5); h.addColorStop(0, rgba(hot, 0.7)); h.addColorStop(0.3, rgba(col, 0.28)); h.addColorStop(1, rgba(col, 0)); c.fillStyle = h; c.fillRect(sx - R * 6.5, syy - R * 6.5, R * 13, R * 13);
    // i raggi: ventagli di luce tutt'intorno, larghi e stretti, che girano piano e respirano
    if (L.rays > 0.02) for (let k = 0; k < 11; k++) {
      const a0 = k * 6.2832 / 11 + t * 0.016 + Math.sin(k * 2.7) * 0.12, wd = 0.045 + 0.05 * ((k * 0.61) % 1), len = 560;
      const rg = c.createRadialGradient(sx, syy, R, sx, syy, len); rg.addColorStop(0, rgba(hot, 0.24 * L.rays)); rg.addColorStop(1, rgba(hot, 0));
      c.fillStyle = rg; c.globalAlpha = sun * (0.6 + 0.4 * Math.sin(t * 0.3 + k * 2.1));
      c.beginPath(); c.moveTo(sx, syy); c.lineTo(sx + Math.cos(a0 - wd) * len, syy + Math.sin(a0 - wd) * len); c.lineTo(sx + Math.cos(a0 + wd) * len, syy + Math.sin(a0 + wd) * len); c.closePath(); c.fill();
    }
    c.globalAlpha = sun;
    // tre anelli pieni che respirano, uno dopo l'altro, e il disco
    for (const [k, rr, al] of [[2, 2.3, 0.09], [1, 1.78, 0.16], [0, 1.36, 0.3]]) { c.fillStyle = rgba(hot, al); c.beginPath(); c.arc(sx, syy, R * rr * (1 + 0.03 * Math.sin(t * 0.8 - k * 0.9)), 0, 6.2832); c.fill(); }
    const dg = c.createRadialGradient(sx - R * 0.3, syy - R * 0.35, R * 0.1, sx, syy, R); dg.addColorStop(0, mix(hot, '#FFFFFF', 0.6)); dg.addColorStop(1, mix(col, hot, 0.35)); c.fillStyle = dg; c.beginPath(); c.arc(sx, syy, R, 0, 6.2832); c.fill();
    // quando è basso, tre strisce di cielo gli passano davanti
    if (low > 0.05) { c.save(); c.beginPath(); c.arc(sx, syy, R * 1.02, 0, 6.2832); c.clip(); c.fillStyle = skyAt(P, cam + VH - syy - R); c.globalAlpha = sun * low * 0.9; for (let k = 0; k < 3; k++) c.fillRect(sx - R * 1.1, syy + R * (0.22 + 0.27 * k), R * 2.2, R * (0.055 + 0.04 * k)); c.restore(); }
    // l'anello del freddo, coi due riflessi ai lati
    if (L.ring > 0.03) {
      c.globalAlpha = sun * L.ring; c.strokeStyle = rgba('#FFFFFF', 0.55); c.lineWidth = 2; c.beginPath(); c.arc(sx, syy, R * 3.6, 0, 6.2832); c.stroke();
      for (const sg of [-1, 1]) glow(c, sx + sg * R * 3.6, syy, R * 0.9, '#FFFFFF', 0.75);
    }
    c.globalAlpha = 1;
  }
  // il cielo vivo grande (aurora, arcobaleno, pianeta, cometa, fulmini): acceso quanto conta il suo mondo sullo schermo
  if (!S.noLife) {
    const wt = lifeWeights(P, mid);
    for (const [kind, a] of Object.entries(wt)) FM.backdrop(c, kind, a, { t, W, VH, night, lamp: L.lamp, shade: L.shade, sky: S.sky, planet: wt._planet });
  }
  // le nuvole stanno solo dietro la scala
  const drawClouds = p => {
    for (const q of P.clouds) if (q.p === p) {
      const y = VH - (q.y - cam * p); if (y < -140 || y > VH + 140) continue;
      const wy = cam + VH - y, Lc = lightAt(P, wy), air = skyAt(P, wy), far = p < 0.4 ? 0.34 : 0.1, strato = q.st < WORLDS[Lc.w].strati;
      const w = q.w * (strato ? 1.3 : 1.15), x = ((q.x + q.v * t) % (W + 500) + W + 500) % (W + 500) - 250;
      cloud(c, x, y, w, mix(Lc.clB, air, far), 1, strato ? 6 + q.k % 3 : q.k, mix(Lc.clU, air, far + 0.1));
    }
  };
  // col disegno leggero (S.lite) si saltano le cose più lontane: nuvole di fondo, massicci, blocchi lontani, stormi
  if (!S.lite) drawClouds(0.22);
  // --- lontanissimi: i massicci a gradoni, quasi del colore dell'aria
  if (!S.lite) for (const m of P.massifs) {
    const y = VH - (m.y - cam * 0.3); if (y < -280 || y > VH + 220) continue;
    const wy = cam + VH - y, w = S.farW ?? worldAt(P, wy), air = skyAt(P, wy), a = A * m.s, th = a * m.tall, pl = 0.84;
    const cl = pale(tn(w, 'light'), air, pl), cd = pale(tn(w, 'dark'), air, pl);
    for (let k = 0; k < m.n; k++) block(c, m.x, y + (m.n - 1 - k) * th, a * (1 - 0.68 * k / m.n), k ? th : 320, (k + m.par) & 1 ? cd : cl, 3, k ? null : skyAt(P, wy - 240), 1, 'rgba(255,255,255,0.25)');
    if (m.sign) sign(c, { sign: WORLDS[w].sign, col: WORLDS[w].signCol }, m.x, y, a * (1 - 0.68 * (m.n - 1) / m.n) * 0.8, (top, side) => pale(lit(L, top, side), air, pl), cl, cd, { lamp: 0, halo: [], t });
  }
  // --- i blocchi lontani, nel colore dell'aria
  if (!S.lite) for (const f of P.far) {
    const y = VH - (f.y - cam * 0.45) + Math.sin(t * 0.5 + f.ph) * 3; if (y < -80 || y > VH + 80) continue;
    const wy = cam + VH - y, w = S.farW ?? worldAt(P, wy), air = skyAt(P, wy), a = A * f.s;
    const col = pale(tn(w, 'light'), air, 0.72), colD = pale(tn(w, 'dark'), air, 0.72);
    for (let k = f.n - 1; k >= 0; k--) block(c, f.x + (k === 1 ? a : k === 2 ? -a : 0), y - (k ? a * 0.5 + a * 0.45 : 0), a, a * 0.45, (k + (f.n & 1)) % 2 ? colD : col, 3, null, 0, null);
  }
  // --- i due strati dietro la scala: colonne, archi, isole
  const drawMids = p => { for (const o of P.mid) if (o.p === p) { const y = VH - (o.y - cam * p) + Math.sin(t * 0.45 + o.ph) * (o.kind === 'isle' ? 3 : 0); if (y > -140 && y < VH + 160) drawMid(c, S.farW === undefined ? o : { ...o, w: S.farW }, o.x, y, P, cam, tn, L, t, lights); } };
  drawMids(0.62);
  drawClouds(0.6);
  drawMids(0.82);
  // gli stormi, e le altre cose del cielo vivo che passano a gruppi (mongolfiere, aquiloni, lanterne volanti), nei loro posti
  if (!S.lite && !S.noLife) for (let bi = 0; bi < P.birds.length; bi++) {
    const b = P.birds[bi], y = VH - (b.y - cam * 0.5); if (y < -40 || y > VH + 40) continue;
    const wy = cam + VH - y, ww = WORLDS[worldAt(P, wy)], fl = (ww.life || []).filter(k => Tema.FORMS.life[k] && Tema.FORMS.life[k].flock); if (!fl.length) continue;
    const span = W * 2.8, x = ((b.ph * span + b.v * t) % span + span) % span - W * 0.9, dir = b.v > 0 ? 1 : -1;
    FM.life(c, fl[bi % fl.length], b, x, y, dir, { t, W, VH, shade: L.shade, sky: skyAt(P, wy), lamp: L.lamp, board: [ww.light, ww.dark] });
  }
  for (const [x, y, r, col, a] of lights.halo) if (a > 0.01) { c.globalCompositeOperation = 'lighter'; glow(c, x, y, r, col, a); c.globalCompositeOperation = 'source-over'; }
  lights.halo.length = 0;

  // --- il mondo: tutto in ordine di profondità (prima il lontano), su un foglio a parte
  const lc = layerOf(c);
  const curW = topWorld(P, S);
  const items = [];
  const vis = wy => wy > cam - 160 && wy < cam + VH + 200;
  if (!S.noPath) for (let k = 0; k < P.path.length; k++) { const q = P.path[k]; if (q.kind !== 'board' && q.w <= curW && vis(wyOf(q))) items.push({ d: q.i + q.j, o: 1, q }); }
  if (!S.noPath) for (const b of P.boards) {
    if (b.w > curW || (!vis((b.i + b.j) * HA + b.z) && !vis((b.i + b.j + 4) * HA + b.z))) continue;
    for (let di = 0; di < 3; di++) for (let dj = 0; dj < 3; dj++) items.push({ d: b.i + b.j + di + dj, o: 0, b, di, dj });
  }
  if (!S.noPath) for (const dc of P.decos) if (dc.w <= curW && vis(wyOf(dc))) items.push({ d: dc.i + dc.j, o: 1, dc });
  // il Re: fra due caselle durante il salto
  const K = S.king, ka = P.path[K.a], kb = P.path[K.b], ku = K.a === K.b ? 0 : smooth(clamp((t - K.t0) / K.dur, 0, 1));
  if (!S.noPath && !S.noKing) items.push({ d: Math.min(ka.i + ka.j, kb.i + kb.j) - 0.5, o: 3, king: true });
  items.sort((p, q) => q.d - p.d || p.o - q.o);
  const edge = rgba(mix('#ffffff', L.key, 0.4), 0.5 * (1 - 0.55 * night));
  const dh = (i, j, h) => [(P.hmap.get(hkey(i + 1, j)) ?? -1e9) - h, (P.hmap.get(hkey(i, j + 1)) ?? -1e9) - h];
  let beacon = null;

  for (const it of items) {
    if (it.q) {
      const q = it.q, x = cx + wxOf(q), y = sy(wyOf(q));
      // un gradino: pieno, attaccato a quello sotto (la scala è continua); sopra, l'ombra del gradino dopo
      if (q.kind === 'step') { block(lc, x, y, A, STEP_H, tn(q.w, q.par ? 'dark' : 'light'), 3, null, 0, edge); castOn(lc, x, y, A, L, ...dh(q.i, q.j, q.z)); continue; }
      // un livello: un podio che sporge dalla scala, su una colonna piena; numero e stelle stampati sul fianco libero
      // lo stato del livello: fatto, di adesso, chiuso; «aperto» (coi livelli tutti aperti) si disegna come fatto, senza stelle
      const lv = q.lv, st0 = S.state ? S.state[lv] : lv < S.cur ? 'done' : lv === S.cur ? 'now' : 'lock', st = st0 === 'open' ? 'done' : st0, col = tn(q.w, st), up = lift(q), yy = y - up, left = q.free === 'l', face = left ? col.l : col.r;
      block(lc, x, yy, A, q.onBoard ? up : COL_H, col, 3, q.onBoard ? null : skyAt(P, wyOf(q) - COL_H), 0.62, edge);
      castOn(lc, x, yy, A, L, ...dh(q.i, q.j, q.z + up));
      // la cornice sul piano del podio, come una casella premuta
      rhomb(lc, x, yy, A * 0.7); lc.strokeStyle = st === 'now' ? 'rgba(255,255,255,0.45)' : rgba(face, st === 'done' ? 0.32 : 0.22); lc.lineWidth = 1.5; lc.stroke();
      // il podio appena toccato si accende un momento
      if (S.tap && S.tap.lv === lv && t - S.tap.t < 0.3) { lc.globalAlpha = 0.5 * (1 - (t - S.tap.t) / 0.3); rhomb(lc, x, yy, A); lc.fillStyle = '#FFFFFF'; lc.fill(); lc.globalAlpha = 1; }
      if (st === 'now') {
        for (let h = 0; h < 2; h++) {                         // l'alone del livello di adesso: due anelli che si allargano
          const u = (t * 0.55 + h * 0.5) % 1; lc.globalAlpha = (1 - u) * (1 - u) * 0.8; rhomb(lc, x, yy, A * (1.04 + u * 0.7)); lc.strokeStyle = '#fff'; lc.lineWidth = 2.5 - u * 1.5; lc.stroke(); lc.globalAlpha = 1;
        }
        beacon = { x, y: yy }; lights.pool.push([x, yy + 10, 120, '#D9F7B0', 0.14 + 0.3 * L.lamp]);
      }
      const paint = st === 'now' ? '#F4FAE6' : st === 'done' ? tn(q.w, 'done').top : mix(face, L.shade, 0.2);   // il colore chiaro della scacchiera, o inciso
      const under = st === 'lock' ? mix(face, '#FFFFFF', 0.22) : mix(face, L.shade, 0.32);
      const n = st === 'done' ? S.stars[lv] || 0 : 0, born = S.pop[lv] ?? -9;
      if (!S.noLabel) onFace(lc, x, yy, A, left, () => {
        const s = String(lv + 1), fs = s.length > 1 ? 25 : 29, by = 25.5;
        lc.font = fs + 'px ' + FONT_NUM + ', sans-serif'; lc.textAlign = 'center'; lc.textBaseline = 'alphabetic';
        lc.fillStyle = under; lc.fillText(s, A / 2 + 0.7, by + 0.9);
        lc.fillStyle = paint; lc.fillText(s, A / 2, by);
        if (st === 'lock') return;
        for (let k = 0; k < 3; k++) {                         // le tre stelle sotto il numero: dorate se prese, incise se no
          const u = clamp((t - born - k * 0.16) / 0.3, 0, 1), sc = k < n && u < 1 ? u * (1 + 0.7 * Math.sin(u * Math.PI)) : 1, fx = A / 2 + (k - 1) * 10.6, r = 4.9;
          starPath(lc, fx, by + 9.3, r * (k < n ? sc : 1));
          if (k < n) { lc.fillStyle = GOLD; lc.fill(); lc.lineJoin = 'round'; lc.lineWidth = 0.9; lc.strokeStyle = GOLD_D; lc.stroke(); } else { lc.fillStyle = mix(face, L.shade, 0.26); lc.fill(); }
        }
        const gu = (t * 0.3 + lv * 0.37) % 1;
        if (n > 0 && gu < 0.14) { const k = (lv + Math.floor(t * 0.3)) % n; lc.globalAlpha = Math.sin(gu / 0.14 * Math.PI); spark(lc, A / 2 + (k - 1) * 10.6 + 1.7, by + 7.7, 4.4); lc.fillStyle = '#FFFFFF'; lc.fill(); lc.globalAlpha = 1; }
      });
      if (n > 0) {                                           // l'oro fa luce: un lampo quando le stelle arrivano, un lumino di notte
        const fxm = left ? x - A / 2 : x + A / 2, fym = yy + HA / 2 + 34, flash = Math.exp(-Math.max(0, t - born) * 2.2) * (t - born < 3 ? 1 : 0);
        if (flash > 0.02) lights.pool.push([fxm, fym, 110, '#FFE38A', 0.55 * flash]);
        if (t - born < 0.9) lights.spark.push([fxm, fym, born]);
        if (L.lamp > 0.05) lights.halo.push([fxm, fym, 30, '#FFD86A', 0.3 * L.lamp]);
      }
      continue;
    }
    if (it.b) {                                              // una casella della scacchiera 3×3 di fine mondo
      const b = it.b, x = cx + (b.i + it.di - b.j - it.dj) * A, y = sy((b.i + b.j + it.di + it.dj) * HA + b.z);
      const bc = tn(b.w, (it.di + it.dj) & 1 ? 'dark' : 'light');
      block(lc, x, y, A, 128, bc, (it.di === 0 ? 1 : 0) | (it.dj === 0 ? 2 : 0), skyAt(P, (b.i + b.j) * HA + b.z - 128), 0.62, edge);
      castOn(lc, x, y, A, L, ...dh(b.i + it.di, b.j + it.dj, b.z));
      // dalla cima di ogni mondo cade qualcosa: una bocca sul fianco in luce della scacchiera
      const F = WORLDS[b.w].fall, right = WORLDS[b.w].az > 0;
      if (F && (right ? it.di === 2 && it.dj === 0 : it.di === 0 && it.dj === 2)) {
        onFace(lc, x, y, A, !right, () => { lc.fillStyle = mix(right ? bc.r : bc.l, L.shade, 0.55); lc.beginPath(); lc.roundRect(A * 0.3, 9, A * 0.4, 7, 2); lc.fill(); });
        fall(lc, x, y, A, { kind: F[0], col: F[1], len: 122, t, ph: 1.3 + b.w * 1.7, left: !right, u0: 0.35, wd: 0.3, top: 12 });
        if (fallGlows(F[0])) { const hx = right ? x + A / 2 : x - A / 2, hy = y + HA / 2 + 50; lights.halo.push([hx, hy, 70, F[1], 0.45]); lights.pool.push([hx, hy, 90, F[1], 0.3]); }
      }
      continue;
    }
    if (it.dc) {                                             // un blocco chiaro vicino alla scala
      const dc = S.farW === undefined ? it.dc : { ...it.dc, w: S.farW }, x = cx + wxOf(dc), y = sy(wyOf(dc)) + Math.sin(t * 0.7 + dc.ph) * dc.amp, a = A * dc.s, air = skyAt(P, wyOf(dc));
      const pc = col => pale(col, air, dc.pale), cl = pc(tn(dc.w, 'light')), cd = pc(tn(dc.w, 'dark')), e2 = rgba('#ffffff', 0.4);
      if (dc.kind === 'lantern') FM.light(lc, WORLDS[dc.w].lights, x, y, a, cl, L.lamp, lights);   // una luce: fa luce quando viene sera
      else if (dc.kind === 'cube') {
        block(lc, x, y, a, a * dc.tall, dc.par ? cd : cl, 3, null, 0, e2);
        if (dc.sign && dc.s > 0.6) sign(lc, { sign: WORLDS[dc.w].sign, col: WORLDS[dc.w].signCol }, x, y, a * 0.8, (top, side) => pc(lit(L, top, side)), cl, cd, lights);
      } else if (dc.kind === 'stair') { for (let k = dc.n - 1; k >= 0; k--) block(lc, x + dc.turn * k * a, y - k * (a / 2 + DZ * dc.s), a, (DZ + 12) * dc.s, (k + dc.par) & 1 ? cd : cl, 3, null, 0, e2); }
      else {
        for (let k = 3; k >= 0; k--) { const di = k >> 1, dj = k & 1; block(lc, x + (di - dj) * a, y - (di + dj) * a / 2, a, a * 0.5, (di + dj + dc.par) & 1 ? cd : cl, (di === 0 ? 1 : 0) | (dj === 0 ? 2 : 0), null, 0, e2); }
        const F = WORLDS[dc.w].fall;
        if (dc.fall && F) { const gl = fallGlows(F[0]); fall(lc, x, y, a, { kind: F[0], col: gl ? F[1] : mix(F[1], air, dc.pale * 0.3), len: a * 3.4, t, ph: dc.ph }); if (gl) lights.halo.push([x - a / 2, y + a * 1.4, a * 2.4, F[1], 0.4 * L.lamp]); }
      }
      continue;
    }
    if (it.king) {
      const xa = cx + wxOf(ka), ya = sy(wyOf(ka)) - lift(ka), xb = cx + wxOf(kb), yb = sy(wyOf(kb)) - lift(kb);
      const hop = Math.sin(ku * Math.PI), x = xa + (xb - xa) * ku, y = ya + (yb - ya) * ku - hop * 24 - (K.a === K.b ? Math.abs(Math.sin(t * 2.2)) * 2.5 : 0);
      // l'ombra resta sul piano: sulla casella di partenza fino a metà salto, poi su quella d'arrivo
      const on = ku < 0.5 ? ka : kb, gy = ku < 0.5 ? ya - HA * ku : yb + HA * (1 - ku);
      if (K.land !== undefined && t - K.land < 0.38) {         // la polvere dell'atterraggio
        const u = (t - K.land) / 0.38, q = P.path[K.landAt], qx = cx + wxOf(q), qy = sy(wyOf(q)) - lift(q);
        lc.fillStyle = '#FFFFFF';
        for (const sg of [-1, 1]) for (let k = 0; k < 2; k++) { lc.globalAlpha = 0.55 * (1 - u); lc.beginPath(); lc.ellipse(qx + sg * (10 + u * (12 + k * 7)), qy + 5 - k * 3 - u * 3, 2 + u * 3.4 - k * 0.6, 1.5 + u * 2.3 - k * 0.5, 0, 0, 6.2832); lc.fill(); }
        lc.globalAlpha = 1;
      }
      piece(lc, IMG, 'wK', x, y, 58, 0.3, L, { x: cx + wxOf(on), y: sy(wyOf(on)) - lift(on), a: A }, hop, gy);
    }
  }
  // la luce che cade solo sui blocchi: le ombre delle nuvole che passano, poi le luci (lanterne, lava, il livello di adesso)
  lc.globalCompositeOperation = 'source-atop';
  if (L.con > 0.05) for (const s of P.shadows) {
    const y = sy(s.y), x = ((s.x + s.v * t) % (W + 500) + W + 500) % (W + 500) - 250;
    if (y > -200 && y < VH + 200) cloud(lc, x, y, s.w, L.shade, 0.2 * L.con * (1 - 0.6 * night), s.k);
  }
  for (const [x, y, r, col, a] of lights.pool) if (a > 0.01) glow(lc, x, y, r, col, a);
  lc.globalCompositeOperation = 'source-over';
  c.drawImage(lc.canvas, 0, 0, W, VH);
  // gli aloni sopra tutto, e il fascio di luce sul livello di adesso
  c.globalCompositeOperation = 'lighter';
  for (const [x, y, r, col, a] of lights.halo) if (a > 0.01) glow(c, x, y, r, col, a);
  if (beacon && S.cur < P.nLevels) {
    const { x, y } = beacon, hgt = 190, a = (0.13 + 0.07 * L.lamp) * (0.85 + 0.15 * Math.sin(t * 1.6));
    const bg = c.createLinearGradient(0, y, 0, y - hgt); bg.addColorStop(0, rgba('#F1FFD8', a)); bg.addColorStop(1, rgba('#F1FFD8', 0));
    c.fillStyle = bg; c.beginPath(); c.moveTo(x - A, y); c.lineTo(x, y + HA); c.lineTo(x + A, y); c.lineTo(x + A * 0.8, y - hgt); c.lineTo(x - A * 0.8, y - hgt); c.closePath(); c.fill();
    c.fillStyle = '#F4FFE0';                                  // le faville che salgono nel fascio
    for (let k = 0; k < 5; k++) { const u = (t * 0.3 + k / 5) % 1; c.globalAlpha = Math.sin(u * Math.PI) * 0.85; c.beginPath(); c.arc(x + Math.sin(k * 2.4 + t * 0.7) * A * 0.55, y - 4 - u * hgt * 0.8, 1.5, 0, 6.2832); c.fill(); }
    c.globalAlpha = 1;
  }
  c.globalCompositeOperation = 'source-over';
  for (const [x, y, born] of lights.spark) {                  // le scintille delle stelle appena prese
    const u = (t - born) / 0.9; if (u < 0 || u > 1) continue;
    c.fillStyle = '#FFF2B8';
    for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.4, d = 10 + 30 * (1 - (1 - u) * (1 - u)); c.globalAlpha = 1 - u; spark(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, 4.6 * (1 - u * 0.5)); c.fill(); }
    c.globalAlpha = 1;
  }

  // --- la nebbia sopra il mondo di adesso: una sfumatura del colore dell'aria, piena in alto e che si perde verso la scala,
  // col lucchetto dentro (13 novembre: prima era un banco di nuvole). Quando il mondo è finito si alza e svanisce.
  for (let w = 0; w < (S.noFog ? 0 : P.worlds - 1); w++) {
    const open = w < curW ? clamp((t - (S.fogAt[w] ?? -9)) / 1.6, 0, 1) : 0; if (open >= 1) continue;
    const e = smooth(open), y = sy(fogY(P, w)) - e * 160; if (y < -500 || y > VH + 300) continue;
    const air = mix(skyAt(P, fogY(P, w) + 200), '#FFFFFF', night > 0.5 ? 0.1 : 0.5), a = 1 - e;
    // pochi passi di una curva morbida: niente gradini nella sfumatura, e un bordo che non si vede
    const veil = c.createLinearGradient(0, y - 150, 0, y + 70);
    for (const [u, k] of [[0, 1], [0.22, 0.97], [0.42, 0.86], [0.6, 0.62], [0.76, 0.34], [0.89, 0.12], [1, 0]]) veil.addColorStop(u, rgba(air, a * k));
    c.fillStyle = veil; c.fillRect(0, y - 2000, W, 2070);
    if (open === 0) {
      const ly = y - 70;
      c.fillStyle = rgba(L.shade, 0.16); c.beginPath(); c.arc(cx, ly + 3, 23, 0, 6.2832); c.fill();
      c.fillStyle = night > 0.5 ? mix(air, '#FFFFFF', 0.16) : '#FFFAEE'; c.beginPath(); c.arc(cx, ly, 23, 0, 6.2832); c.fill();
      c.save(); c.translate(cx, ly + 2); lockGlyph(c, night > 0.5 ? '#2F2A22' : '#6B6253', 0.9); c.restore();
    }
    if (y > 150) S.sky = air;                                // sotto l'intestazione c'è la nebbia: prende il suo colore
  }
  // --- le particelle del mondo, vicine (grandi) e lontane (piccole)
  const gust = Math.sin(t * 0.23) * 0.5 + Math.sin(t * 0.61 + 1.3) * 0.5;
  const wrapY = v => ((v % VH) + VH) % VH, wrapX = v => ((v % (W + 40)) + W + 40) % (W + 40) - 20;
  const env = { t, W, VH, gust, wrapX, wrapY, night, lamp: L.lamp };
  for (let n = 0; n < P.motes.length; n++) {
    if (S.lite && n & 1) continue;                            // col disegno leggero, metà delle particelle
    const m = P.motes[n], air = S.noMotes ? null : WORLDS[worldAt(P, cam + VH - m.v * VH)].air;
    if (!air || !air.length) continue;
    c.globalAlpha = 1;
    FM.air(c, air[n % air.length], m, n, env);
  }
  c.globalAlpha = 1;
  // --- il fumetto «Gioca» sopra il livello di adesso
  if (S.cur < P.nLevels && !S.busy && !S.noPath) {
    // compare con un piccolo rimbalzo dalla punta (13 novembre): all'apertura, finita la salita, e quando il Re è arrivato
    if (!S.bubble && !S.still) S.bubbleAt = t;
    const pu = S.bubbleAt === undefined ? 1 : clamp((t - S.bubbleAt) / 0.34, 0, 1), pk = 1 + 2.70158 * Math.pow(pu - 1, 3) + 1.70158 * Math.pow(pu - 1, 2);
    const label = S.label || 'Gioca';
    c.font = '18px ' + FONT_TITLE + ', serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    const tw = c.measureText(label).width, bw = Math.max(92, tw + 56), bh = 38;
    const q = P.path[P.idx[S.cur]], px = cx + wxOf(q), x = clamp(px, bw / 2 + 12, W - bw / 2 - 12), y = sy(wyOf(q)) - lift(q) - 52 + Math.sin(t * 2) * 2.5;
    c.save(); c.globalAlpha = Math.min(1, pu * 3); c.translate(px, y + bh / 2 + 8); c.scale(pk, pk); c.translate(-px, -(y + bh / 2 + 8));
    c.fillStyle = 'rgba(60,50,20,0.28)'; c.beginPath(); c.roundRect(x - bw / 2, y - bh / 2 + 3, bw, bh, 19); c.fill();
    c.fillStyle = '#FFFAEE'; c.beginPath(); c.roundRect(x - bw / 2, y - bh / 2, bw, bh, 19); c.fill();
    c.beginPath(); c.moveTo(px - 7, y + bh / 2 - 1); c.lineTo(px, y + bh / 2 + 8); c.lineTo(px + 7, y + bh / 2 - 1); c.closePath(); c.fill();
    const x0 = x - (tw + 20) / 2;                             // il triangolo e la parola, insieme al centro
    c.fillStyle = '#4F8027'; c.beginPath(); c.moveTo(x0, y - 7); c.lineTo(x0 + 12, y); c.lineTo(x0, y + 7); c.closePath(); c.fill();
    c.fillStyle = '#2F2A22'; c.fillText(label, x0 + 20, y + 1);
    c.restore();
    S.bubble = { x, y, w: bw, h: bh };
  } else S.bubble = null;
  // --- sotto l'intestazione dell'app (alta S.head) il cielo si vela del suo colore, così titolo e stelle si leggono
  if (S.head) {
    const dk = lum(S.sky) < 0.42, col = dk ? S.sky : mix(S.sky, '#FFFFFF', 0.3), hh = S.head + 44, hg = c.createLinearGradient(0, 0, 0, hh);
    hg.addColorStop(0, rgba(col, 0.96)); hg.addColorStop(S.head / hh, rgba(col, 0.78)); hg.addColorStop(1, rgba(col, 0));
    c.fillStyle = hg; c.fillRect(0, 0, W, hh); S.headDark = dk;
  }
}

// ---------- 3. l'ospite ----------
/** I browser vecchi (la WebView di un telefono non aggiornato) non hanno roundRect: un rettangolo con gli angoli tondi. */
function polyfill() {
  const rr = function (x, y, w, h, r) {
    const k = Math.min(Array.isArray(r) ? r[0] : r || 0, Math.abs(w) / 2, Math.abs(h) / 2);
    this.moveTo(x + k, y); this.arcTo(x + w, y, x + w, y + h, k); this.arcTo(x + w, y + h, x, y + h, k); this.arcTo(x, y + h, x, y, k); this.arcTo(x, y, x + w, y, k); this.closePath();
  };
  for (const C of [typeof CanvasRenderingContext2D !== 'undefined' && CanvasRenderingContext2D, typeof Path2D !== 'undefined' && Path2D]) if (C && !C.prototype.roundRect) C.prototype.roundRect = rr;
}

/** Uno stato di prova: i livelli prima di cur fatti (con stelle di fantasia), cur quello di adesso. Per le figure. */
const STAR_SEQ = [3, 2, 2, 3, 2, 3, 1, 2, 3, 2, 2, 3, 3, 2, 1, 2, 3, 2];
function stateAt(P, cur) {
  const S = { cur, stars: [], pop: {}, fogAt: {}, king: { a: restIdx(P, cur), b: restIdx(P, cur), t0: 0, dur: 1, queue: [] }, busy: false, cam: 0, vel: 0, follow: false, bubble: null, sky: DAWN.sky, still: true };
  for (let lv = 0; lv < cur; lv++) S.stars[lv] = STAR_SEQ[lv % STAR_SEQ.length];
  S.cam = homeCam(P, S);
  return S;
}
/** Dove sta la telecamera quando si apre: il livello di adesso un po' sotto la metà dello schermo. */
const homeCam = (P, S) => clamp(wyOf(P.path[P.idx[Math.min(S.cur, P.nLevels - 1)]]) - VH * 0.42, -150, Math.max(-150, camMax(P, S)));

/** La scalata su una tela. L'app manda lo stato con msg({ k: 'set', s, animate, id }): s = { n, per, cur, st, stars, label,
 * dark, head, reduce } (st: una lettera per livello, d fatto, n di adesso, o aperto, l chiuso; stars: una cifra per
 * livello; label: la parola del fumetto; head: quanto è alta l'intestazione dell'app, in dp; reduce: niente movimento).
 * Con animate, se dall'ultimo stato è stato superato il livello di adesso, il Re sale sul podio, arrivano le stelle e va
 * avanti. { k: 'pause' } e { k: 'resume' } fermano e riprendono il disegno (la schermata coperta). Risponde con
 * post({ t: 'ready' }) al primo disegno, { t: 'level', lv } quando si tocca un livello aperto o il fumetto,
 * { t: 'head', dark } quando il cielo sotto l'intestazione diventa scuro o chiaro, { t: 'settled', id } quando la scala
 * è ferma sullo stato id del messaggio set (subito, o quando il Re è arrivato). Il configuratore dei mondi manda anche
 * { k: 'worlds', spec } (altri mondi) e { k: 'goto', w } (la telecamera su un mondo). */
function createHost(canvas, opts) {
  polyfill();
  const post = opts.post || (() => {}), IMG = {}, c = canvas.getContext('2d');
  if (!c) throw new Error('la tela non si può disegnare');
  if (opts.kingSvg) { const im = new Image(); im.onload = () => { IMG.wK = im; dirty = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(opts.kingSvg); }
  let P = null, S = null, cfg = null, t = 3.4, last = 0, raf = 0, paused = false, dead = false, ready = false, dirty = true;
  let unit = 1, qi = 0, slow = 0, seen = 0, drag = null, headDark = null, gen = 0, setId = 0, idleId = -1, idleLater = false, lite = false;
  // la tela ha al più due pixel per dp; se il telefono non ce la fa (un fotogramma oltre 26 ms in media) scende
  const dpr = Math.min(2, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1), ratios = [dpr, 1.5, 1].filter((r, k) => k === 0 || r < dpr);

  /** La misura: larga 360 unità fino a 480 dp, oltre resta la stessa scala e si vede più mondo ai lati. */
  function measure() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return false;
    unit = Math.min(w, 480) / 360;
    const vw = w / unit, vh = h / unit, pw = Math.round(w * ratios[qi]), ph = Math.round(h * ratios[qi]);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    c.setTransform(pw / vw, 0, 0, ph / vh, 0, 0);
    if (!P || Math.abs(vw - W) > 0.5 || Math.abs(vh - VH) > 0.5) { setView(vw, vh); if (cfg) rebuild(!!P); }
    dirty = true;
    return true;
  }
  /** Lo stato dell'app sul disegno: gli stati dei livelli, le stelle, il mondo più alto che si vede. */
  function load(n) {
    S.cur = n.cur; S.label = n.label; S.head = n.head / unit; S.still = !!n.reduce;
    S.state = Array.from(n.st, ch => (ch === 'd' ? 'done' : ch === 'n' ? 'now' : ch === 'o' ? 'open' : 'lock'));
    S.stars = Array.from(n.stars, Number);
    let top = 0; for (let lv = 0; lv < P.nLevels; lv++) if (S.state[lv] !== 'lock') top = lv;
    S.topW = Math.min(P.worlds - 1, Math.floor(top / P.per));
  }
  function rebuild(keep) {
    const cam = S ? S.cam : 0; gen++;
    setNight(cfg.dark);
    P = plan(SEED, cfg.n, cfg.per);
    S = stateAt(P, cfg.cur); load(cfg);
    S.cam = clamp(keep ? cam : homeCam(P, S), -150, Math.max(-150, camMax(P, S)));
    // aprendo la pagina la telecamera arriva dal basso fino al livello di adesso, rallentando (13 novembre)
    if (!keep && !cfg.reduce) { const to = S.cam; S.glide = { from: Math.max(-150, to - GLIDE_DY), to, t0: t + GLIDE_DELAY }; S.cam = S.glide.from; S.busy = true; }
  }
  /** Ferma il Re dov'è arrivato, se stava camminando. */
  function settle() { gen++; const K = S.king; K.queue = []; K.then = null; K.a = K.b; S.busy = false; S.follow = false; S.glide = null; }

  /** La scala è ferma sull'ultimo stato ricevuto (id): il Re non cammina più. L'app lo usa per aprire il livello dopo
   * quando il Re è arrivato. Si dice una volta per stato; se la tela non c'è ancora, al primo disegno. */
  function idle() { if (!P) { idleLater = true; return; } idleLater = false; if (setId !== idleId) { idleId = setId; post({ t: 'settled', id: setId }); } }
  function set(n, animate, id) {
    const prev = cfg; cfg = n; setId = id ?? setId + 1;
    if (!P) { measure(); idle(); return; }
    if (!prev || prev.n !== n.n || prev.per !== n.per || prev.dark !== n.dark) { rebuild(!!prev && prev.n === n.n && prev.cur === n.cur); dirty = true; idle(); return; }
    if (S.busy && !S.glide) settle();                         // la salita dell'apertura continua (la ferma solo il Re)
    const was = prev.cur, now = n.cur;
    if (animate && !n.reduce && now > was && prev.st[was] === 'n' && n.st[was] === 'd') { win(was, n); return; }
    // senza il Re che cammina: le stelle nuove arrivano scoppiando, il Re si sposta
    const old = S.stars; load(n);
    if (animate && !n.reduce) for (let lv = 0; lv < P.nLevels; lv++) if (S.stars[lv] > (old[lv] || 0)) S.pop[lv] = t;
    if (now !== was) { S.king.a = S.king.b = restIdx(P, now); S.cam = homeCam(P, S); }
    dirty = true; idle();
  }
  /** Il livello lv è appena stato superato: il Re sale un gradino alla volta fino al podio, arrivano le stelle, la nebbia
   * si apre se il mondo è finito, poi il Re va al gradino prima del livello dopo. */
  function win(lv, n) {
    const K = S.king, w = Math.floor(lv / P.per), endOfWorld = lv === Math.min(P.nLevels, (w + 1) * P.per) - 1, my = ++gen, topW = S.topW;
    S.busy = true; S.follow = true; S.vel = 0; S.glide = null; S.label = n.label; S.head = n.head / unit; S.hold = t + 0.45;   // un momento, poi parte
    S.cam = clamp(wyOf(P.path[K.a]) + 60 - VH * 0.42, -150, Math.max(-150, camMax(P, S)));   // si riparte dal Re
    K.queue = []; for (let k = K.a + 1; k <= P.idx[lv]; k++) K.queue.push(k);
    K.then = () => {
      load(n); S.pop[lv] = t;
      if (S.topW > topW) S.fogAt[topW] = t + 0.3;
      const rest = restIdx(P, n.cur);
      setTimeout(() => {
        if (my !== gen || dead) return;
        if (rest > K.a && rest - K.a <= 14) { for (let k = K.a + 1; k <= rest; k++) K.queue.push(k); K.then = () => { S.busy = false; idle(); }; }
        else { K.a = K.b = rest; S.busy = false; dirty = true; idle(); }
      }, endOfWorld ? 1300 : 750);
    };
  }
  const HOP = 0.26;
  /** La salita all'apertura: da quanto più in basso, dopo quanto, in quanto (in unità e secondi). */
  const GLIDE_DY = 320, GLIDE_DELAY = 0.2, GLIDE_DUR = 0.75;
  /** La finestra del lancio, in ms. */
  const FLING_MS = 100;
  function stepKing() {
    const K = S.king;
    if (K.a !== K.b && t - K.t0 >= K.dur) { K.a = K.b; K.land = t; K.landAt = K.a; }
    if (t < (S.hold || 0)) return;
    if (K.a === K.b && K.queue.length) { K.b = K.queue.shift(); K.t0 = t; K.dur = HOP; }
    else if (K.a === K.b && K.then) { const f = K.then; K.then = null; f(); }
  }

  // --- il dito: si scorre trascinando (con l'inerzia) o con la rotella; un tocco su un livello aperto o sul fumetto lo sceglie
  const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * VH]; };
  function levelAt(x, y) {
    const b = S.bubble;
    if (b && S.cur < P.nLevels && Math.abs(x - b.x) < b.w / 2 + 6 && Math.abs(y - b.y) < b.h / 2 + 8) return S.cur;
    let best = -1, bd = 1e9;
    for (let lv = 0; lv < P.nLevels; lv++) {
      const q = P.path[P.idx[lv]]; if (S.state[lv] === 'lock' || q.w > S.topW) continue;
      // il piano del podio e, sotto, il fianco col numero e le stelle
      const dx = Math.abs(x - (W / 2 + wxOf(q))), dy = y - (VH - (wyOf(q) - S.cam) - lift(q)), d = dx + Math.abs(dy - 16) * 0.6;
      if (dx <= A + 4 && dy >= -HA - 6 && dy <= 60 && d < bd) { bd = d; best = lv; }
    }
    return best;
  }
  // Lo scorrimento (13 novembre: sul telefono sembrava scorrere poco o bloccarsi). La velocità del lancio è quella del dito
  // negli ultimi 100 ms, contando anche il punto in cui si alza: se il dito si era fermato viene piccola da sé, e se il
  // telefono manda pochi movimenti non si perde (prima contava solo l'ultimo, e a volte il lancio non partiva). L'inerzia
  // va col tempo vero anche quando i fotogrammi sono lenti e rallenta piano; oltre i bordi un elastico riporta indietro;
  // la rotella scorre verso dove deve arrivare.
  const camLo = () => -150, camHi = () => Math.max(-150, camMax(P, S));
  /** Quanto si sposta la scala tirando di `over` oltre il bordo: sempre meno, mai oltre dim. */
  const rubber = (over, dim) => Math.sign(over) * (1 - 1 / (Math.abs(over) * 0.55 / dim + 1)) * dim;
  const pull = raw => { const lo = camLo(), hi = camHi(); return raw > hi ? hi + rubber(raw - hi, VH) : raw < lo ? lo + rubber(raw - lo, VH) : raw; };
  const onWheel = e => {
    if (!S) return; e.preventDefault();
    if (S.glide) { S.glide = null; S.busy = false; }
    S.wheel = clamp((S.wheel ?? S.cam) - e.deltaY, camLo(), camHi()); S.vel = 0; S.follow = false; dirty = true;
  };
  const onDown = e => {
    if (!S) return; const now = performance.now();
    drag = { y: e.clientY, cam: S.cam, moved: 0, pts: [[now, e.clientY]] };
    try { canvas.setPointerCapture(e.pointerId); } catch { /* il puntatore non c'è più */ }
    S.vel = 0; S.wheel = null; if (S.glide) { S.glide = null; S.busy = false; }
  };
  const onMove = e => {
    if (!drag || !S) return; const k = VH / canvas.getBoundingClientRect().height, now = performance.now();
    S.cam = pull(drag.cam + (e.clientY - drag.y) * k); drag.moved = Math.max(drag.moved, Math.abs(e.clientY - drag.y));
    drag.pts.push([now, e.clientY]); while (drag.pts.length > 2 && now - drag.pts[1][0] > FLING_MS) drag.pts.shift();
    if (drag.moved > 4) S.follow = false; dirty = true;
  };
  const onUp = (e, cancel = false) => {
    if (!drag || !S) return;
    const now = performance.now(), k = VH / canvas.getBoundingClientRect().height, pts = drag.pts;
    // il lancio: dal punto più vecchio degli ultimi FLING_MS (o dall'ultimo prima) a dove il dito si alza
    let i = pts.length - 1; while (i > 0 && now - pts[i - 1][0] <= FLING_MS) i--;
    if (i > 0 && now - pts[i][0] < 16) i--;
    const [t0, y0] = pts[i], span = Math.max(16, now - t0);
    S.vel = drag.moved >= 6 && span < 250 ? clamp((e.clientY - y0) * k / span * 1000, -4200, 4200) : 0;
    if (drag.moved < 6 && !cancel) { S.vel = 0; const [x, y] = at(e), lv = levelAt(x, y); if (lv >= 0) { S.tap = { lv, t }; dirty = true; post({ t: 'level', lv }); } }
    drag = null; dirty = true;
  };
  // il telefono si è preso il dito a metà: si fa come se si fosse alzato (con lo slancio), ma senza toccare un livello
  const onCancel = e => onUp(e, true);
  const onResize = () => { measure(); };
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onCancel);
  window.addEventListener('resize', onResize);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
  if (ro) ro.observe(canvas);

  function frame(now) {
    raf = 0; if (dead || paused) return;
    const real = now - last, dt = Math.min(0.05, real / 1000); last = now;
    if (!P && cfg) measure();
    if (P && S) {
      const still = !!cfg.reduce;
      if (!still) t += dt;
      stepKing();
      // la telecamera: segue il Re mentre avanza, se no la rotella, l'inerzia del dito e l'elastico ai bordi
      const before = S.cam, lo = camLo(), hi = camHi(), cdt = Math.min(0.1, real / 1000);
      if (S.glide) {
        const g = S.glide, u = clamp((t - g.t0) / GLIDE_DUR, 0, 1);
        S.cam = g.from + (g.to - g.from) * (1 - Math.pow(1 - u, 3));
        if (u >= 1) { S.glide = null; S.busy = false; }
      } else if (S.follow && !drag) {
        const K = S.king, a = P.path[K.a], b = P.path[K.b], u = K.a === K.b ? 0 : clamp((t - K.t0) / K.dur, 0, 1), ky = wyOf(a) + (wyOf(b) - wyOf(a)) * u;
        S.cam += (ky + 60 - VH * 0.42 - S.cam) * Math.min(1, cdt * 3.2);
        S.cam = clamp(S.cam, lo, hi);
      } else if (!drag) {
        if (S.wheel != null) { S.cam += (S.wheel - S.cam) * Math.min(1, cdt * 14); if (Math.abs(S.wheel - S.cam) < 0.3) { S.cam = S.wheel; S.wheel = null; } }
        if (S.vel) {
          S.cam += S.vel * cdt;
          // oltre il bordo l'inerzia si spegne in fretta, se no rallenta piano
          S.vel *= Math.exp(-(S.cam > hi || S.cam < lo ? 28 : 2) * cdt);
          if (Math.abs(S.vel) < 6) S.vel = 0;
        }
        const edge = S.cam > hi ? hi : S.cam < lo ? lo : null;
        if (edge !== null) {                                    // l'elastico: torna al bordo, sempre più piano
          if (Math.abs(S.vel) < 60) { S.vel = 0; S.cam += (edge - S.cam) * Math.min(1, cdt * 9); if (Math.abs(edge - S.cam) < 0.3) S.cam = edge; }
          S.cam = clamp(S.cam, lo - VH * 0.2, hi + VH * 0.2);
        }
      }
      if (!still || dirty || S.cam !== before) {
        render(c, P, S, IMG, t); dirty = false;
        if (S.headDark !== headDark) { headDark = S.headDark; post({ t: 'head', dark: !!headDark }); }
        if (!ready) { ready = true; post({ t: 'ready' }); }
        if (idleLater) idle();
        // la tela scende di qualità se i fotogrammi sono lenti: si guarda la media di 15, dopo i primi 10 (prima 40 dopo
        // 20: su un telefono lento la mappa restava a scatti per due secondi buoni)
        // e se anche alla risoluzione più bassa resta lenta, passa al disegno leggero (S.lite), che resta finché la tela c'è
        if (++seen > 10 && real < 250) { slow += real; if (seen === 25) { if (slow / 15 > 24) { if (qi < ratios.length - 1) { qi++; measure(); } else lite = true; } seen = 10; slow = 0; } }
        S.lite = lite;
      }
    }
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf && !dead && !paused) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  start();

  return {
    msg(m) {
      if (dead || !m) return;
      if (m.k === 'set') set(m.s, !!m.animate, m.id);
      else if (m.k === 'pause') { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
      else if (m.k === 'resume') { paused = false; dirty = true; start(); }
      // per il configuratore del laboratorio: altri mondi (la forma di worlds.json), ridisegnati senza spostare la
      // telecamera; la telecamera a metà del mondo w
      else if (m.k === 'worlds') { setWorlds(m.spec); if (P && cfg) rebuild(true); dirty = true; }
      else if (m.k === 'goto' && P && S) { S.glide = null; S.vel = 0; S.wheel = null; S.follow = false; S.cam = clamp((P.worldBase[m.w] + P.worldTop[m.w]) / 2 - VH / 2, camLo(), camHi()); dirty = true; }
    },
    destroy() {
      dead = true; if (raf) cancelAnimationFrame(raf);
      canvas.removeEventListener('wheel', onWheel); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('resize', onResize); if (ro) ro.disconnect();
    },
  };
}

return {
  A, HA, SEED, WORLDS, DAWN, view: () => ({ W, VH }), setView, setNight, setWorlds, plan, Tema, FM, stateAt, render, createHost, polyfill,
  wyOf, wxOf, lift, lightAt, skyAt, lit, tones, pale, block, rhomb, cloud, onFace, starPath, spark, sign, fall, piece, glow, mix, rgba, lum,
};
});

