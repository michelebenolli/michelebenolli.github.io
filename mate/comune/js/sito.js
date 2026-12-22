// Le pagine del sito di Mate!: la lingua (cinque, come l'app), il tema e «riduci il movimento» per chi li chiede.
// La lingua: ?lang= nell'indirizzo, poi #en / #it (i collegamenti di prima), poi l'ultima scelta, poi quella del
// browser, altrimenti l'italiano. Senza JavaScript la pagina resta in italiano (e le pagine legali in tutte e due).
(function () {
  var LANGS = ['it', 'en', 'es', 'de', 'fr'], html = document.documentElement, T = window.MATE_TESTI || {};
  var cur = 'it', cbLang = [], cbTheme = [], cbReduce = [];
  function pick() {
    var q = null; try { q = new URLSearchParams(location.search).get('lang'); } catch (e) { /* niente */ }
    if (LANGS.indexOf(q) >= 0) return q;
    var h = location.hash.slice(1); if (h === 'en' || h === 'it') return h;
    try { var s = localStorage.getItem('mate-lingua'); if (LANGS.indexOf(s) >= 0) return s; } catch (e) { /* niente */ }
    var n = navigator.languages || [navigator.language || 'it'];
    for (var i = 0; i < n.length; i++) { var c = String(n[i]).slice(0, 2).toLowerCase(); if (LANGS.indexOf(c) >= 0) return c; }
    return 'it';
  }
  function get(l, key) { var o = T[l]; key.split('.').forEach(function (k) { o = o == null ? o : o[k]; }); return o; }
  // il poco markdown dei testi, costruito come nodi (mai come HTML): **grassetto**, *corsivo*, [testo](indirizzo)
  function render(el, s) {
    el.textContent = '';
    var re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g, at = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > at) el.appendChild(document.createTextNode(s.slice(at, m.index)));
      var n;
      if (m[1]) { n = document.createElement('strong'); n.textContent = m[1]; }
      else if (m[2]) { n = document.createElement('em'); n.textContent = m[2]; }
      else { n = document.createElement('a'); n.textContent = m[3]; n.setAttribute('href', withLang(m[4])); }
      el.appendChild(n); at = re.lastIndex;
    }
    if (at < s.length) el.appendChild(document.createTextNode(s.slice(at)));
  }
  // i collegamenti fra le pagine portano la lingua scelta, se non è quella del browser
  function withLang(href) {
    if (!/^(\.\/|[a-z-]+(\.html)?)([?#].*)?$/.test(href) || cur === auto) return href;
    var p = href.split('#'); return p[0].split('?')[0] + '?lang=' + cur + (p[1] ? '#' + p[1] : '');
  }
  var auto = (function () { var n = navigator.languages || [navigator.language || 'it']; for (var i = 0; i < n.length; i++) { var c = String(n[i]).slice(0, 2).toLowerCase(); if (LANGS.indexOf(c) >= 0) return c; } return 'it'; })();
  function apply(l) {
    cur = l;
    html.lang = l; html.setAttribute('data-lang', l); html.setAttribute('data-testo', l === 'it' ? 'it' : 'en');
    document.querySelectorAll('[data-t]').forEach(function (el) {
      var s = get(l, el.getAttribute('data-t')); if (s == null) s = get('it', el.getAttribute('data-t'));
      if (typeof s === 'string') render(el, s);
    });
    document.querySelectorAll('[data-t-alt]').forEach(function (el) { var s = get(l, el.getAttribute('data-t-alt')); if (typeof s === 'string') el.alt = s; });
    document.querySelectorAll('[data-t-aria]').forEach(function (el) { var s = get(l, el.getAttribute('data-t-aria')); if (typeof s === 'string') el.setAttribute('aria-label', s); });
    document.querySelectorAll('img[data-badge]').forEach(function (el) { el.src = el.src.replace(/badge\/[a-z]{2}\.png/, 'badge/' + l + '.png'); });
    document.querySelectorAll('img[data-foto]').forEach(function (el) { el.src = el.src.replace(/foto\/[a-z]{2}\//, 'foto/' + l + '/'); });
    document.querySelectorAll('.lingue .lc').forEach(function (el) { el.textContent = l.toUpperCase(); });
    document.querySelectorAll('.lingue [data-lang]').forEach(function (a) { if (a.getAttribute('data-lang') === l) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    document.querySelectorAll('a[href]').forEach(function (a) { var h = a.getAttribute('data-href') || a.getAttribute('href'); if (/^(\.\/|[a-z-]+(\.html)?)([?#].*)?$/.test(h)) { a.setAttribute('data-href', h); a.setAttribute('href', withLang(h)); } });
    var tk = document.body.getAttribute('data-titolo'); if (tk) { var t = get(l, tk); if (t) document.title = tk === 'titolo' ? t : 'Mate! – ' + t; }
    cbLang.forEach(function (f) { f(l); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.lingue [data-lang]'); if (!a) return;
    e.preventDefault(); var l = a.getAttribute('data-lang');
    try { localStorage.setItem('mate-lingua', l); } catch (err) { /* niente */ }
    apply(l); var d = a.closest('details'); if (d) d.open = false;
  });
  // il menu delle lingue si chiude toccando fuori o con Esc
  document.addEventListener('click', function (e) { document.querySelectorAll('.lingue[open]').forEach(function (d) { if (!d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') document.querySelectorAll('.lingue[open]').forEach(function (d) { d.open = false; d.querySelector('summary').focus(); }); });

  var pg = document.querySelector('.pg');
  var dark = function () { return pg && getComputedStyle(pg).getPropertyValue('--notte').trim() === '1'; };
  var mqD = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null, mqR = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var lastDark = null; function themeChanged() { var d = dark(); if (d !== lastDark) { lastDark = d; cbTheme.forEach(function (f) { f(d); }); } }
  if (mqD && mqD.addEventListener) mqD.addEventListener('change', themeChanged);
  new MutationObserver(themeChanged).observe(html, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  if (mqR && mqR.addEventListener) mqR.addEventListener('change', function () { cbReduce.forEach(function (f) { f(mqR.matches); }); });

  window.MateSito = window.MateSito || {};
  var M = window.MateSito;
  M.lang = function () { return cur; }; M.testo = function (k) { var v = get(cur, k); return typeof v === 'string' ? v : get('it', k); }; M.dark = dark; M.reduce = function () { return !!(mqR && mqR.matches); };
  M.onLang = function (f) { cbLang.push(f); }; M.onTheme = function (f) { cbTheme.push(f); }; M.onReduce = function (f) { cbReduce.push(f); };
  apply(pick()); lastDark = dark();
})();
