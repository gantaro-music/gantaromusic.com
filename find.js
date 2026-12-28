/* Song search and Surprise me for gantaromusic.com. The songs are in songs.js. */
(function () {
  var C = window.CATALOG; if (!C) return;
  var $ = function (id) { return document.getElementById(id); };
  var YT = 'https://youtu.be/', LIST = 'https://www.youtube.com/playlist?list=', STREAM = 'https://release.landr.com/';

  // lower case, no accents, no punctuation; "K-pop" is found as "k pop" and as "kpop"
  function plain(s) {
    s = s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'"“”]/g, '');
    return s.replace(/[^\p{L}\p{N}\p{M}&]+/gu, ' ').trim();
  }
  function both(s) { var p = plain(s); return ' ' + p + ' ' + plain(s.replace(/[-&\s]+/g, function (m) { return m === '-' || m === '&' ? '' : ' '; })) + ' '; }
  var songs = C.songs.map(function (a, i) {
    var g = a[4].map(function (n) { return C.genres[n]; }), p = a[5].map(function (n) { return C.playlists[n][0]; }), al = a[6].map(function (n) { return C.albums[n]; });
    return { i: i, title: a[0], style: a[1], yt: a[2], st: a[3], g: a[4], p: a[5], albums: al, len: a[7], key: plain(a[0]), t: both(a[0]), all: both([a[0], a[1], g.join(' '), p.filter(function (n) { return /Chibi|Christmas|Halloween/.test(n); }).join(' '), al.join(' '), a[8]].join(' ')) };
  });
  function word(raw) { // "K-Pop" matches k-pop and kpop, "rnb" matches R&B
    var a = plain(raw), b = plain(raw.replace(/[-&]/g, '')), w = a === 'rnb' ? ['r&b'] : a === b ? [a] : [a, b];
    return function (hay) { return w.some(function (x) { return has(hay, x); }); };
  }
  function has(hay, w) { return hay.indexOf(' ' + w) > -1 || (/[^\u0000-\u024f]/.test(w) && hay.indexOf(w) > -1); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function link(href, text, cls, label) { var a = el('a', cls, text); a.href = href; a.target = '_blank'; a.rel = 'noopener'; if (label) a.setAttribute('aria-label', label); return a; }
  function play(s) { return s.st ? STREAM + s.st : YT + s.yt; } // streaming first: it pays, YouTube doesn't

  // Songs on streaming come first in the search. Holiday songs do so only from December 1 to January 7.
  var now = new Date(), season = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() < 8), holiday = C.genres.indexOf('Holiday');
  function last(s) { return s.st && (season || s.g.indexOf(holiday) < 0) ? 0 : 1; }

  var shown = songs;

  /* Surprise me: the button always holds a random song from the songs that are showing. */
  var sb = document.querySelector('[data-surprise]'), said = document.querySelector('[data-picked]'), next;
  function draw() {
    if (!sb) return;
    var from = shown.length ? shown : songs, was = next;
    do { next = from[Math.floor(Math.random() * from.length)]; } while (from.length > 1 && next === was);
    sb.href = play(next);
  }
  function say(s, lead) {
    said.textContent = '';
    said.append(lead + ' ', link(play(s), s.title, '', ''), (s.style ? ', ' + s.style : '') + (s.st && s.albums.length ? ', on ' + s.albums[0] : '') + '. ');
    if (s.st && s.yt) said.append(link(YT + s.yt, 'Hear it on YouTube', ''), '.');
  }
  if (sb) sb.addEventListener('click', function () { var s = next; setTimeout(function () { say(s, 'You got'); draw(); }, 50); });

  if (!$('songs')) { draw(); return; }

  /* The Find a song page */
  var q = $('q'), genre = $('genre'), list = $('playlist'), sort = $('sort'), stream = $('stream'), out = $('songs'), more = $('more'), STEP = 40, upto = STEP, found = [];
  function fill(sel, names, field) {
    names.map(function (n, i) { return [n, songs.filter(function (s) { return s[field].indexOf(i) > -1; }).length]; })
      .filter(function (x) { return x[1]; }).sort(function (a, b) { return a[0].localeCompare(b[0]); })
      .forEach(function (x) { var o = el('option', '', x[0] + ' (' + x[1] + ')'); o.value = x[0]; sel.append(o); });
  }
  fill(genre, C.genres, 'g'); fill(list, C.playlists.map(function (p) { return p[0]; }), 'p');

  function row(s) {
    var li = el('li', 'song');
    var a = link(play(s), '', 'thumb'); a.tabIndex = -1; a.setAttribute('aria-hidden', 'true');
    var im = el('img'); im.alt = ''; im.loading = 'lazy'; im.width = 320; im.height = 180;
    im.src = s.yt ? 'https://i.ytimg.com/vi/' + s.yt + '/mqdefault.jpg' : 'images/clef.webp';
    a.append(im); if (s.len) a.append(el('i', '', s.len));
    var d = el('div'); d.append(el('b', '', s.title), el('span', '', s.style));
    if (s.st && s.albums.length) d.append(el('span', 'on', 'On ' + s.albums.join(' and ')));
    var p = el('p', 'also');
    if (s.st) p.append(link(STREAM + s.st, 'Streaming', 'first', s.title + ' on streaming'));
    if (s.yt) p.append(link(YT + s.yt, 'YouTube', '', s.title + ' on YouTube'));
    d.append(p); li.append(a, d); return li;
  }
  function paint(from) {
    if (!from) out.textContent = '';
    found.slice(from, upto).forEach(function (s) { out.append(row(s)); });
    more.hidden = upto >= found.length;
  }
  function run(keep) {
    var words = q.value.split(/\s+/).filter(plain).map(word), gi = C.genres.indexOf(genre.value), pi = -1, whole = plain(q.value);
    C.playlists.forEach(function (p, i) { if (p[0] === list.value) pi = i; });
    found = songs.filter(function (s) {
      return (gi < 0 || s.g.indexOf(gi) > -1) && (pi < 0 || s.p.indexOf(pi) > -1) && (!stream.checked || s.st) && words.every(function (w) { return w(s.all); });
    });
    var rank = function (s) { return !words.length ? 0 : s.key === whole ? 0 : s.key.indexOf(whole) === 0 ? 1 : words.every(function (w) { return w(s.t); }) ? 2 : 3; };
    var az = sort.value === 'az'; // otherwise songs on streaming come first, then best match, then newest
    found = found.map(function (s) { return [rank(s), s]; }).sort(function (a, b) {
      return az ? a[0] - b[0] || a[1].key.localeCompare(b[1].key) : last(a[1]) - last(b[1]) || a[0] - b[0] || a[1].i - b[1].i;
    }).map(function (x) { return x[1]; });
    shown = found; upto = STEP; paint(0); draw();
    var any = q.value || genre.value || list.value || stream.checked;
    $('count').textContent = found.length ? found.length + (found.length === 1 ? ' song' : ' songs') : 'No songs match. Try fewer words or another genre.';
    $('clear').hidden = !any;
    var o = $('open'); o.hidden = pi < 0; if (pi > -1) { o.href = LIST + C.playlists[pi][1]; o.target = '_blank'; o.rel = 'noopener'; }
    if (!keep) {
      var u = new URLSearchParams();
      if (q.value.trim()) u.set('q', q.value.trim()); if (genre.value) u.set('genre', genre.value); if (list.value) u.set('playlist', list.value);
      if (sort.value) u.set('sort', sort.value); if (stream.checked) u.set('stream', '1');
      history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    }
  }
  function read() {
    var u = new URLSearchParams(location.search);
    q.value = u.get('q') || ''; genre.value = u.get('genre') || ''; list.value = u.get('playlist') || ''; sort.value = u.get('sort') || ''; stream.checked = u.get('stream') === '1';
    [genre, list, sort].forEach(function (s) { if (s.selectedIndex < 0) s.value = ''; });
    return u;
  }
  var wait; q.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(run, 120); });
  [genre, list, sort, stream].forEach(function (e) { e.addEventListener('change', function () { run(); }); });
  $('find').addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(wait); run(); q.blur(); });
  $('clear').addEventListener('click', function () { q.value = genre.value = list.value = ''; stream.checked = false; run(); q.focus(); });
  more.addEventListener('click', function () { var n = upto; upto += STEP; paint(n); var a = out.children[n]; if (a) { var f = a.querySelector('.also a'); if (f) f.focus({ preventScroll: true }); } });
  var u = read(); run(true);
  if (u.get('surprise')) { say(next, 'Your surprise is'); draw(); }
})();
