/* «درس الصفحة»: joins the book and the Noor Al-Bayan lessons. Beside every page: its lesson, how to teach it, the steps, the games and the lesson's own link.
   Lessons = noor/data.js · steps, games and notes = noor/noor.js (asked through a hidden frame) · a step or game opens in the book's own window beside the page. */
window.TQLesson = function(A){
  const N = window.NOOR; if(!N) return {page(){}, map(){}, turned(){}};
  const LS = N.lessons, qs = new URLSearchParams(location.search), IMG = '../assets/img/noor/', info = {}, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const pgs = l => l.pg.slice(), first = l => Math.min(...l.pg), byId = id => LS.find(l => l.id === id);
  /* every page has its lesson: its own pages first, then the explanation and title pages just before a lesson */
  const own = {}; LS.forEach(l => l.pg.forEach(p => (own[p] = own[p] || []).push(l))); Object.values(own).forEach(a => a.sort((x, y) => (x.pg.length > 6) - (y.pg.length > 6) || LS.indexOf(x) - LS.indexOf(y)));
  const of = p => { if(own[p]) return own[p]; for(let q = p + 1; q < p + 14; q++) if(own[q]) return [own[q][0]]; return []; };
  const all = l => { const a = new Set(l.pg); for(let p = first(l) - 1; p > 0 && !own[p] && of(p)[0] === l; p--) a.add(p); return a; };
  let gl = '', L = byId(qs.get('l')) || null, fr = null, ready = false, W = null, lastP = 0;
  const T = A.T, Tt = A.Tt, esc = A.esc, lg = () => A.lang();
  const box = document.createElement('aside'); box.id = 'les'; $('#stage').appendChild(box);
  const tab = document.createElement('button'); tab.id = 'lesTab'; tab.type = 'button'; $('#stage').appendChild(tab);
  const wide = () => innerWidth >= 1200, isOpen = () => wide() ? A.S.les !== false : box.classList.contains('up');
  const url = (l, x) => '../noor/index.html?embed=play&l=' + l.id + '&lg=' + lg() + (x ? '&' + x : '') + (qs.get('k') && !(A.S.players.length > 1 && A.S.gm !== 'one') ? '&k=' + encodeURIComponent(qs.get('k')) : '') + '';
  const inf = () => { if(!L || !ready) return null; const k = L.id + lg(); try{ return info[k] || (info[k] = fr.contentWindow.NOORAPP.info(L.id, lg())); }catch(e){ console.warn('lesson', e); return null; } };
  function win(title, html, cls){ const w = A.win(title); w.el.classList.add('lesw'); if(cls) w.el.classList.add(cls); w.body.innerHTML = html; w.el.onclosed = () => { W = null; draw(); }; W = w.el; draw(); return w; }
  function play(l, x){ L = l; win(Tt(l.ar, l.en), '<iframe title="' + esc(l.ar) + '" src="' + url(l, x) + '" allow="microphone; fullscreen; autoplay"></iframe>', 'fr'); }
  function go(id, start){ const l = byId(id); if(!l) return; L = l; if(!all(l).has(A.page())) { A.go(first(l)); } else draw(); if(start) play(l, 'new=1'); }
  function note(){ const i = inf(); if(i) win(Tt('كيف أشرحه؟', 'How to teach it'), '<div class="lnote" dir="rtl">' + i.note + '</div>'); }
  async function link(){ const u = new URL('index.html?b=menhaj&l=' + L.id, location.href).href; try{ await navigator.clipboard.writeText(u); A.toast(Tt('نسخنا رابط الدرس', 'Lesson link copied')); }catch(_){ win(Tt('رابط الدرس', 'Lesson link'), '<div class="lnote" dir="ltr" style="user-select:text;-webkit-user-select:text;word-break:break-all">' + esc(u) + '</div>'); } }
  function draw(){
    const ls = of(A.page()), op = isOpen() && !(W && W.isConnected && W.dataset.p === 'side'), sp = document.body.dataset.space === 'board'; if(!ls.length || !L || sp){ box.hidden = tab.hidden = true; A.later(); return; }
    box.hidden = !op; tab.hidden = op || !!(W && W.isConnected); tab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h7a2 2 0 012 2v13a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v13a2 2 0 012-2h7z"/></svg>' + Tt('درس الصفحة', 'Page lesson');
    const w = N.worlds.find(z => z.k === L.w), i = inf(), nx = LS[LS.indexOf(L) + 1], pv = LS[LS.indexOf(L) - 1], opt = ls.includes(L) ? ls : [L].concat(ls),
      el = A.errs().filter(x => x.d >= new Date(Date.now() - 12096e5).toLocaleDateString('en-CA'));
    const st0 = ($('.lsc', box) || {}).scrollTop || 0; box.innerHTML = '<header style="background-image:url(' + IMG + w.img + '.jpg)"><button type="button" data-a="hide" aria-label="' + Tt('أخفِ', 'Hide') + '" title="' + Tt('أخفِ', 'Hide') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div class="lb0"><h3>' + T(L.ar, L.en) + '</h3>' + (opt.length > 1 ? '<select aria-label="' + Tt('دروس هذه الصفحة', 'Lessons on this page') + '">' + opt.map(l => '<option value="' + l.id + '"' + (l === L ? ' selected' : '') + '>' + esc(Tt(l.ar, l.en)) + '</option>').join('') + '</select>' : '') +
      '<div class="two"><button type="button" class="go" data-a="play">' + Tt('الدرس', 'Lesson') + '</button><button type="button" class="go g2" data-a="room">' + Tt('الألعاب', 'Games') + '</button></div><div class="two"><button type="button" data-a="note">' + Tt('كيف أشرحه؟', 'How to teach it') + '</button><button type="button" data-a="link">' + Tt('انسخ رابطه', 'Copy its link') + '</button></div></div><div class="lsc">' +
      (i ? (i.steps.length ? '<h4>' + Tt('الشرح والتدريب', 'Explain and practise') + '</h4><div class="stp">' + i.steps.map(x => '<button type="button" data-go="' + esc(x.k) + '">' + x.n + '</button>').join('') + '</div>' : '') +
        '' : '<p>' + Tt('نجهّز الألعاب…', 'Getting the games ready…') + '</p>') +
      (el.length ? '<h4>' + Tt('أخطاء آخر أسبوعين', 'Mistakes, last two weeks') + '</h4><p class="er">' + TQFix.sum(el, lg() === 'en' ? 'en' : 'ar') + '</p>' : '') + '</div>' +
      '<footer><button type="button" data-l="' + (pv ? pv.id : '') + '"' + (pv ? '' : ' disabled') + '>' + Tt('السابق', 'Previous') + '</button><button type="button" data-a="map">' + Tt('الخريطة', 'Map') + '</button><button type="button" data-l="' + (nx ? nx.id : '') + '"' + (nx ? '' : ' disabled') + '>' + Tt('التالي', 'Next') + '</button></footer>'; $('.lsc', box).scrollTop = st0;
    A.later(); }
  box.onchange = e => { if(e.target.matches('select')){ L = byId(e.target.value); draw(); } };
  box.onclick = e => { const b = e.target.closest('button'); if(!b) return; if(b.dataset.l) return go(b.dataset.l); if(b.dataset.go) return play(L, 'go=' + encodeURIComponent(b.dataset.go)); const a = b.dataset.a;
    if(a === 'hide'){ if(wide()){ A.S.les = false; A.save(); } box.classList.remove('up'); draw(); } else if(a === 'play') play(L); else if(a === 'note') note(); else if(a === 'link') link(); else if(a === 'map') A.toc(true); else if(a === 'room') room(true); };
  /* the games room covers the page; the book's own bar stays on top */
  const rm = document.createElement('div'); rm.id = 'lroom'; rm.hidden = true; $('#stage').appendChild(rm); let rk = '';
  function room(on){ if(on && !L) return; rm.hidden = !on; if(on){ const k = L.id + (gl || lg()) + A.age(); if(k !== rk || !rm.firstChild){ rk = k; rm.innerHTML = '<iframe title="' + esc(Tt('الألعاب', 'Games')) + '" src="' + url(L).replace('embed=play', 'embed=room').replace('&lg=' + lg(), '&lg=' + (gl || lg())) + '" allow="microphone; fullscreen; autoplay; clipboard-write"></iframe>'; } } else rm.innerHTML = ''; document.body.classList.toggle('in-room', !!on); A.tabs(); }
  tab.onclick = () => { if(wide()){ A.S.les = true; A.save(); } else box.classList.add('up'); draw(); };
  addEventListener('message', e => { if(e.origin !== location.origin || !e.data) return; if(e.data.tqBook){ if(window.parent !== window) window.parent.postMessage(e.data, '*'); return; }
    const m = e.data.noorBook; if(!m) return; if(m.lang && !rm.hidden) gl = m.lang; else if(m.room === 0) room(false); else if(m.age){ A.S.age = m.age === 'kid' ? 'kid' : m.age === 'mid' ? 'teen' : 'adult'; A.ageOnly(A.S.age); rk = L.id + lg() + A.age(); } else if(m.players){ A.S.players = m.players.length > 1 ? m.players.map(p => ({n: p.n, s: 0, g: p.g || '', id: p.id, db: p.db, age: p.age})) : []; if(m.players.length === 1 && !qs.get('k')) A.S.name = m.players[0].n; A.S.gm = 'grp'; A.save(); } else if(m.err){ A.err(m.err); A.save(); } else if(m.ready){ ready = true; draw(); } else if(m.close){ if(W){ W.remove(); W = null; } draw(); } else if(m.go){ $$('.toc').forEach(x => x.remove()); if(W){ W.remove(); W = null; } go(m.go, m.start); } });
  addEventListener('resize', () => draw());
  setTimeout(() => { fr = document.createElement('iframe'); fr.hidden = true; fr.title = 'lessons'; fr.src = '../noor/index.html?embed=info'; document.body.appendChild(fr); }, 60);
  return {start: L ? first(L) : 0,
    /* after every render of the page */
    page(){ const p = A.page(), c = of(p); if(W && !W.isConnected) W = null; if(p !== lastP || !L){ lastP = p; if(!L || !(c.includes(L) || all(L).has(p))) L = c[0] || null; } draw(); },
    room2: room, inRoom: () => !rm.hidden, keep: p => !!(L && W && W.isConnected && all(L).has(p)), W: () => W,
    width: () => box.hidden || !wide() ? 0 : 262,
    map: el => { el.innerHTML = '<iframe class="lmap" title="' + Tt('خريطة الدروس', 'Lesson map') + '" src="' + url(L || LS[0]).replace('embed=play', 'embed=map') + '"></iframe>'; }};
};
