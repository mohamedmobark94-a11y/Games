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
  /* who a game suits: k = young, o = older, * = both · s = one student, g = group, * = both. [game, age, players]; page: = the book's own games with this page's words */
  const FIT = {build: '**', miss: 'o*', beats: 'k*', sort: '**', pop: 'k*', twin: '**', listen: '**', mem: '**', boxes: '**', wheel: '**', track: '*g', xo: '*g', hid: 'k*', chain: '*s', race: '**', ladder: '**', hot: '*g', dice: '**', gone: '**', popl: 'k*', pic: 'k*',
    'page:flash': 'o*', 'page:find': 'k*', 'page:hide': 'os', 'page:hunt': '**', 'page:balloons': 'k*', 'page:fish': 'k*', 'page:piano': 'ks', 'page:kitchen': 'k*', 'page:train': 'k*', 'page:jigsaw': 'ks'};
  const isG = () => A.S.gm ? A.S.gm === 'grp' : A.group(), isK = () => A.age() === 'kid', fits = k => { const f = FIT[k] || '**'; return (f[0] === '*' || f[0] === (isK() ? 'k' : 'o')) && (f[1] === '*' || f[1] === (isG() ? 'g' : 's')); };
  let every = false;
  let L = byId(qs.get('l')) || null, fr = null, ready = false, W = null, lastP = 0;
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
    const w = N.worlds.find(z => z.k === L.w), i = inf(), PGM = own[A.page()] ? A.games().filter(g => FIT['page:' + g[0]] && !(g[4] && A.S.stars < g[4])).map(g => ({k: 'page:' + g[0], n: Tt(g[2], g[3]), e: g[1]})) : [], gl = i ? i.games.concat(PGM) : PGM, sh = every ? gl : gl.filter(x => fits(x.k)),
      names = A.S.players, el = A.errs().filter(x => x.d >= new Date(Date.now() - 12096e5).toLocaleDateString('en-CA')), seg = (k, a, v) => '<div class="sg">' + a.map(x => '<button type="button" data-f="' + k + ':' + x[0] + '" class="' + (x[0] === v ? 'on' : '') + '">' + Tt(x[1], x[2]) + '</button>').join('') + '</div>', nx = LS[LS.indexOf(L) + 1], pv = LS[LS.indexOf(L) - 1], opt = ls.includes(L) ? ls : [L].concat(ls);
    const st0 = ($('.lsc', box) || {}).scrollTop || 0; box.innerHTML = '<header style="background-image:url(' + IMG + w.img + '.jpg)"><button type="button" data-a="hide" aria-label="' + Tt('أخفِ', 'Hide') + '" title="' + Tt('أخفِ', 'Hide') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div class="lb0"><h3>' + T(L.ar, L.en) + '</h3>' + (opt.length > 1 ? '<select aria-label="' + Tt('دروس هذه الصفحة', 'Lessons on this page') + '">' + opt.map(l => '<option value="' + l.id + '"' + (l === L ? ' selected' : '') + '>' + esc(Tt(l.ar, l.en)) + '</option>').join('') + '</select>' : '') +
      '<button type="button" class="go" data-a="play">' + Tt('ابدأ الدرس', 'Start the lesson') + '</button><div class="two"><button type="button" data-a="note">' + Tt('كيف أشرحه؟', 'How to teach it') + '</button><button type="button" data-a="link">' + Tt('انسخ رابطه', 'Copy its link') + '</button></div></div><div class="lsc">' +
      (i ? (i.steps.length ? '<h4>' + Tt('الشرح والتدريب', 'Explain and practise') + '</h4><div class="stp">' + i.steps.map(x => '<button type="button" data-go="' + esc(x.k) + '">' + x.n + '</button>').join('') + '</div>' : '') +
        '' : '<p>' + Tt('نجهّز الألعاب…', 'Getting the games ready…') + '</p>') +
      '<h4>' + Tt('الألعاب', 'Games') + ' <small>' + sh.length + '</small></h4>' + seg('age', [['kid', 'صغير', 'Young'], ['adult', 'كبير', 'Older']], isK() ? 'kid' : 'adult') + seg('gm', [['one', 'فردي', 'One'], ['grp', 'مجموعة', 'Group']], isG() ? 'grp' : 'one') +
        (isG() && !/,/.test(qs.get('k') || '') ? '<div class="nm">' + names.map((p, k) => '<button type="button" data-rm="' + k + '" title="' + Tt('احذف', 'Remove') + '">' + esc(p.n) + ' ×</button>').join('') + '<input maxlength="20" aria-label="' + Tt('اسم طالب', 'Student name') + '" placeholder="' + Tt(names.length < 2 ? 'أضف اسمين أو أكثر' : 'أضف اسمًا', names.length < 2 ? 'Add two names or more' : 'Add a name') + '"></div>' : '') +
        '<div class="gms">' + sh.map(x => '<button type="button" data-go="' + x.k + '">' + (x.i ? '<img alt="" src="' + x.i + '">' : '<b>' + x.e + '</b>') + x.n + '</button>').join('') + '</div>' + (gl.length > sh.length || every ? '<button type="button" class="all" data-a="all">' + (every ? Tt('المناسبة فقط', 'Only the suitable ones') : Tt('كل الألعاب', 'All games') + ' (' + gl.length + ')') + '</button>' : '') +
        (el.length ? '<h4>' + Tt('أخطاء آخر أسبوعين', 'Mistakes, last two weeks') + '</h4><p class="er">' + TQFix.sum(el, lg() === 'en' ? 'en' : 'ar') + '</p>' : '') + '</div>' +
      '<footer><button type="button" data-l="' + (pv ? pv.id : '') + '"' + (pv ? '' : ' disabled') + '>' + Tt('السابق', 'Previous') + '</button><button type="button" data-a="map">' + Tt('الخريطة', 'Map') + '</button><button type="button" data-l="' + (nx ? nx.id : '') + '"' + (nx ? '' : ' disabled') + '>' + Tt('التالي', 'Next') + '</button></footer>'; $('.lsc', box).scrollTop = st0;
    A.later(); }
  box.onchange = e => { if(e.target.matches('.nm input')) return addN(e.target); if(e.target.matches('select')){ L = byId(e.target.value); draw(); } };
  box.onclick = e => { const b = e.target.closest('button'); if(!b) return; if(b.dataset.l) return go(b.dataset.l); if(b.dataset.f){ const [k, v] = b.dataset.f.split(':'); if(k === 'age') A.setAge(v); else { A.S.gm = v; A.save(); draw(); if(v === 'grp' && A.S.players.length < 2){ const n = $('.nm input', box); if(n) n.focus(); } } return; } if(b.dataset.rm){ A.S.players.splice(+b.dataset.rm, 1); A.save(); A.render(); return; }
    if((b.dataset.go || '').startsWith('page:')) return A.game(b.dataset.go.slice(5)); if(b.dataset.go) return play(L, 'go=' + encodeURIComponent(b.dataset.go)); const a = b.dataset.a;
    if(a === 'hide'){ if(wide()){ A.S.les = false; A.save(); } box.classList.remove('up'); draw(); } else if(a === 'play') play(L); else if(a === 'note') note(); else if(a === 'link') link(); else if(a === 'map') A.toc(true); else if(a === 'all'){ every = !every; draw(); } };
  box.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target.matches('.nm input')) addN(e.target, 1); });
  function addN(el, again){ const v = el.value.trim(); if(!v) return; el.value = ''; A.S.players.push({n: v, s: 0}); A.save(); A.render(); if(again){ const n = $('.nm input', box); if(n) n.focus(); } }
  tab.onclick = () => { if(wide()){ A.S.les = true; A.save(); } else box.classList.add('up'); draw(); };
  addEventListener('message', e => { if(e.origin !== location.origin || !e.data) return; if(e.data.tqBook){ if(window.parent !== window) window.parent.postMessage(e.data, '*'); return; }
    const m = e.data.noorBook; if(!m) return; if(m.err){ A.err(m.err); A.save(); } else if(m.ready){ ready = true; draw(); } else if(m.close){ if(W){ W.remove(); W = null; } draw(); } else if(m.go){ $$('.toc').forEach(x => x.remove()); if(W){ W.remove(); W = null; } go(m.go, m.start); } });
  addEventListener('resize', () => draw());
  setTimeout(() => { fr = document.createElement('iframe'); fr.hidden = true; fr.title = 'lessons'; fr.src = '../noor/index.html?embed=info'; document.body.appendChild(fr); }, 60);
  return {start: L ? first(L) : 0,
    /* after every render of the page */
    page(){ const p = A.page(), c = of(p); if(W && !W.isConnected) W = null; if(p !== lastP || !L){ lastP = p; if(!L || !(c.includes(L) || all(L).has(p))) L = c[0] || null; } draw(); },
    keep: p => !!(L && W && W.isConnected && all(L).has(p)), W: () => W,
    room: () => box.hidden || !wide() ? 0 : 262,
    map: el => { el.innerHTML = '<iframe class="lmap" title="' + Tt('خريطة الدروس', 'Lesson map') + '" src="' + url(L || LS[0]).replace('embed=play', 'embed=map') + '"></iframe>'; }};
};
