/* «رحلة الحلقة» — one continuous journey of short rounds (5–7 questions) for hw/halaqa.html.
   The game types are mixed at random; after each right answer a short celebration, then the next question comes by itself
   (no «next» button). One progress bar + stars collected along the way. Quran.com look: the ayat in the mushaf font (QCF v2,
   word by word) and every word says itself when tapped. Text/audio from api.quran.com, ayah audio al-Husary al-Muʿallim.
   Modes: 'read'  («بيقرأ»)        reads and picks, a timer on each question.
          'learn' («لسه بيتعلم»)   hears first, the key word pops up big, no timer.
   Teacher: pause (Space), next (→ / ←), end. Lives inside the ayah board (ayah/), which brings the pen, the encouragement and the tools; the reactions are assets/tq-react.js.
   TQJ.run({s, from, to, types:['next','prev','first','end','hear','hunt','miss','order','hide','balloon','match','rule','mem','write'], n:6|'all', rounds:2, mode, wmode, theme, name, xo, onExit})
   How the questions are picked (plan): types come from a shuffled bag (every picked game appears before any repeats; the journey grows
   when fewer questions than games were asked for), and inside a game the least-asked ayah / word / question wins. What was asked is kept
   per student + surah in localStorage «tq-jh», so the next journey carries on with what has not been asked yet. */
(function(){
  const API = 'https://api.quran.com/api/v4/', WBW = 'https://audio.qurancdn.com/', HUS = 'https://everyayah.com/data/Husary_Muallim_128kbps/';
  const CSS = `
.jr{--j1:#1E78E0;--j2:#E8F2FF;--jok:#1FA463;--jbad:#D5402F;--jink:#1F2A37;--jmut:#5B6B7C;color:var(--jink);--jz:1.4}
.jr.girl{--j1:#C2457F;--j2:#FDEAF4}.jr.teen{--j1:#137F80;--j2:#E3F4F3}
.jall{height:100%;display:flex;flex-direction:column;gap:10px;padding:8px 10px 10px}.jhd{display:flex;gap:10px;align-items:stretch}
.jdk{background:#fff;border-radius:16px;box-shadow:0 4px 12px rgba(25,35,55,.2);display:flex;align-items:center;padding:0 6px}.jdk:empty{display:none}.jdk .tqr-h{background:none!important}
.jtop{flex:1;min-width:0;display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;box-shadow:0 4px 12px rgba(25,35,55,.2);padding:5px 14px}
.jbar{flex:1;min-width:60px;height:14px;background:#E6ECF3;border-radius:99px;overflow:hidden;position:relative}.jbar i{position:absolute;inset-block:0;inset-inline-start:0;background:linear-gradient(90deg,#FFC84A,#F29A00);border-radius:99px;transition:width .5s}.jbar u{position:absolute;inset-block:0;width:3px;background:#fff}
.jrd{font-weight:900;white-space:nowrap}.jctl{display:flex;gap:6px}.jctl button{border:0;background:var(--j2);color:var(--jink);border-radius:12px;width:44px;height:44px;cursor:pointer;display:grid;place-items:center}.jctl button.on{background:var(--j1);color:#fff}.jctl svg{width:22px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.jbd{flex:1;min-height:0;overflow:auto;scrollbar-width:none;display:flex}.jcard{margin:auto;width:100%;position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;padding:8px}
.jtype{background:var(--j1);color:#fff;font-weight:900;font-size:1.35rem;border-radius:16px;padding:5px 26px;box-shadow:0 5px 14px rgba(25,35,55,.28)}
.jq{font-weight:800;font-size:1.15rem;background:#fff;border-radius:14px;padding:4px 20px;text-align:center;margin:0}
.jtime{width:min(520px,80%);height:10px;border-radius:99px;background:#fff;overflow:hidden;box-shadow:0 2px 6px rgba(25,35,55,.2)}.jtime i{display:block;height:100%;background:#F2A100;width:100%}
/* the ayah on its board, like the board of the lesson */
.jay{direction:rtl;text-align:center;width:100%;background:#FFFDF6;border-radius:22px;box-shadow:0 0 0 4px #fff,0 0 0 7px #E2B85C,0 14px 30px rgba(25,35,55,.3);padding:10px 20px;line-height:2}
.jw{display:inline-block;font-size:calc(1.9rem * var(--jz));padding:0 .08em;border-radius:.2em;cursor:pointer;color:#14202C;transition:background .2s}
.jw:hover{background:#FFF3D0}.jw.say{background:#FFE7A3}.jw.hit{background:#CDF1DC;color:#0C6B3F}.jw.no{background:#FBD9D5}
.jw.blank{min-width:2.4em;background:#F3E6C4;box-shadow:inset 0 -.09em #C98F3A;color:transparent;cursor:default}.jw.blank *{color:transparent}.jw.blank.fill{color:#0C6B3F;background:#CDF1DC;box-shadow:none}.jw.blank.fill *{color:inherit}.jw.ghost{background:#EADDBB;color:transparent}.jw.ghost *{color:transparent}
.jtxt{font-family:"QHafs","Amiri Quran","Amiri",serif}
/* the choices: thick tiles that can be held */
.jopts,.jpool{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;direction:rtl;width:100%}.jopts .jopt{flex:1 1 30%;max-width:560px;display:grid;place-items:center}.jopts:has(>:nth-child(4)) .jopt{flex-basis:44%}
.jopt,.jmc{direction:rtl;font:400 calc(1.6rem * var(--jz))/1.8 "QHafs","Amiri Quran","Amiri",serif;background:linear-gradient(#FFFFFF,#FFF6E0);color:#14202C;border:0;border-radius:20px;box-shadow:0 0 0 3px #E2B85C,0 9px 0 #B98A33,0 16px 22px rgba(25,35,55,.3);padding:4px 24px;cursor:pointer;text-align:center;transition:translate .12s,box-shadow .12s;touch-action:manipulation}
.jopt:hover,.jmc:hover{translate:0 -3px}.jopt:active,.jmc:active{translate:0 6px;box-shadow:0 0 0 3px #E2B85C,0 3px 0 #B98A33}
.jopt.ok,.jmc.got{background:#DDF6E7;box-shadow:0 0 0 4px var(--jok),0 9px 0 #137344}.jopt.bad,.jmc.no{background:#FBE1DE;box-shadow:0 0 0 4px var(--jbad),0 9px 0 #9C2A1D}.jopt.bad{opacity:.75}
.jopt.lt{font:800 1.3rem/1.6 var(--f-ui);direction:inherit;padding:14px 20px}
.jbtns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.jbig,.jlisten{font:900 1.2rem/1.4 var(--f-ui);border:0;border-radius:18px;min-height:58px;padding:0 28px;cursor:pointer;background:var(--j1);color:#fff;box-shadow:0 6px 14px rgba(25,35,55,.3)}.jbig.alt{background:#fff;color:var(--jink)}.jbig.ok{background:#1B8F55}.jlisten{min-width:220px;min-height:66px;font-size:1.4rem}
.jfb{text-align:center;font-weight:900;font-size:1.2rem;background:#fff;border-radius:14px;padding:4px 22px;box-shadow:0 4px 12px rgba(25,35,55,.2)}.jfb:empty{visibility:hidden;min-height:38px}
.jpause{position:absolute;inset:0;background:rgba(255,255,255,.9);border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;z-index:5;font-weight:900;font-size:1.5rem}
.jbigw{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;pointer-events:none}.jbigw span{font:400 min(30vw,190px)/1.4 "QHafs","Amiri Quran",serif;color:#0C6B3F;background:#FFFDF6;border:6px solid #E2B85C;border-radius:36px;padding:0 .4em;box-shadow:0 18px 50px rgba(0,0,0,.25);direction:rtl;animation:jin .3s ease-out}
.jend{text-align:center;background:#FFFDF6;border-radius:24px;box-shadow:0 0 0 4px #fff,0 0 0 7px #E2B85C,0 18px 40px rgba(25,35,55,.34);padding:16px 36px 24px;display:grid;gap:12px;justify-items:center;max-width:860px}.jend h2{margin:0;font-size:1.9rem;line-height:1.4}.sts3{display:flex;gap:12px}.sts3 img{height:72px}.sts3 .no{filter:grayscale(1);opacity:.35}
.jres,.jmap{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.jres span{background:var(--j2);border-radius:99px;padding:4px 14px}.jmap span{min-width:42px;border-radius:12px;padding:4px 8px;font-weight:900;background:#E6ECF3;color:#48586A}.jmap .g{background:#CDF1DC;color:#0C6B3F}.jmap .r{background:#FBD9D5;color:#8F1D14}
.jkey{font-size:.95rem;color:var(--jmut)}.jkey i{display:inline-block;width:14px;height:14px;border-radius:4px;background:#CBD6E2;margin:0 6px -2px}.jkey .g{background:#1FA463}.jkey .r{background:#D5402F}
/* balloons, memory cards, tajweed mark, writing pad */
.jsky{position:relative;height:44vh;min-height:230px;width:100%;overflow:hidden;border-radius:22px;direction:ltr;container-type:size}
.jbal{position:absolute;bottom:-190px;width:150px;height:170px;margin-left:-75px;border:0;border-radius:50% 50% 48% 48%;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.8),transparent 26%),radial-gradient(circle at 50% 40%,transparent 40%,rgba(0,0,0,.18) 100%),var(--c);color:#fff;font:400 2.5rem/1.3 "QHafs","Amiri Quran",serif;text-shadow:0 2px 5px rgba(0,0,0,.55);cursor:pointer;animation:jfloat var(--d) linear var(--dl) infinite;direction:rtl;padding:0 6px}.jbal:after{content:"";position:absolute;left:50%;top:100%;width:2px;height:40px;background:rgba(0,0,0,.3)}
@keyframes jfloat{to{transform:translateY(calc(-100cqh - 220px))}}
.jcards{display:grid;grid-template-columns:repeat(var(--cc,3),1fr);gap:18px;width:100%}.jmc{font-size:calc(1.15rem * var(--jz));min-height:120px;padding:6px 14px}
.jmc:not(.up){background:url(../assets/img/play/lamp1.webp) center/auto 74% no-repeat,linear-gradient(#FFF3D2,#F3DCA4);color:transparent}.jmc.sel{box-shadow:0 0 0 5px var(--j1),0 9px 0 #B98A33}
.jay .jmk{background:#FFE08A;color:#7A3E00;border-radius:4px}
.jdots{display:flex;gap:10px}.jdots i{width:22px;height:22px;border-radius:50%;background:#fff}.jdots i.on{background:#F2A100}
.jpad{position:relative;height:min(30vh,300px);width:100%;border-radius:22px;background:#FFFEFA;box-shadow:0 0 0 4px #E2B85C,0 12px 24px rgba(25,35,55,.25);overflow:hidden}
.jpad span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font:400 clamp(2.6rem,9vw,6.4rem)/1.6 "QHafs","Amiri Quran",serif;direction:rtl;color:#C9D3DD;padding:0 14px}.jpad.mem span{visibility:hidden}.jpad canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
@keyframes jin{from{transform:scale(.5);opacity:0}}
@media (max-width:700px){.jctl [data-z]{display:none}.jcards{grid-template-columns:1fr 1fr}.jbal{width:92px;height:106px;margin-left:-46px;font-size:1.4rem}.jctl button{width:38px;height:40px}.jopts .jopt{flex-basis:100%}.jtop{gap:6px;padding:4px 8px}}`;

  /* ---------- data: word-by-word ayat (Uthmani + QCF v2 glyphs + word audio) ---------- */
  const cache = {};
  const letters = t => /[ء-ي]/.test(t);
  const ayah = (s, a) => cache[s + ':' + a] = cache[s + ':' + a] || fetch(API + 'verses/by_key/' + s + ':' + a + '?words=true&word_fields=code_v2,text_uthmani,page_number')
    .then(r => r.json()).then(j => { const W = [], v = j.verse; let end = null;
      v.words.forEach(w => { if(w.char_type_name === 'end'){ end = {g: w.code_v2, p: w.page_number}; return; }
        if(w.char_type_name !== 'word') return; const t = w.text_uthmani;
        if(!letters(t) && W.length){ W[W.length - 1].t += ' ' + t; W[W.length - 1].g += w.code_v2; return; }
        W.push({t, g: w.code_v2, p: w.page_number, au: w.audio_url}); });
      return {s, n: a, words: W, end}; });
  const FL = {}, FOK = {};
  const qcf = pg => { if(FL[pg]) return FL[pg];
    try{ const f = new FontFace('qcf2p' + pg, 'url(https://static.qurancdn.com/fonts/quran/hafs/v2/woff2/p' + pg + '.woff2)', {display: 'block'}); document.fonts.add(f);
      FL[pg] = f.load().then(() => { FOK[pg] = 1; }).catch(() => null); }catch(_){ FL[pg] = Promise.resolve(); } return FL[pg]; };
  try{ if(!window.__qhf){ window.__qhf = 1; const f = new FontFace('QHafs', 'url(https://static.qurancdn.com/fonts/quran/hafs/uthmanic_hafs/UthmanicHafs1Ver18.woff2)'); document.fonts.add(f); f.load().catch(() => {}); } }catch(_){}
  const mus = t => window.TQFix ? TQFix.mus(t) : t;   /* Qur'an text spelled as the QHafs font expects (assets/tq-fix.js) */
  const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

  /* how many questions: what the teacher asked for, but never fewer than the games he picked ('all' = every game and every ayah) */
  const count = (types, ayat, n, rounds) => { const all = n === 'all', t = Math.min(40, all ? Math.max(5, types, ayat) : Math.max((n || 6) * (rounds || 1), types)); return {total: t, rounds: all ? Math.max(1, Math.ceil(t / 7)) : (rounds || 1)}; };
  const HK = 'tq-jh', hload = () => { try{ return JSON.parse(localStorage.getItem(HK)) || {}; }catch(_){ return {}; } };

  function run(o){
    if(!document.getElementById('tqJCss')){ const st = document.createElement('style'); st.id = 'tqJCss'; st.textContent = CSS; document.head.appendChild(st); }
    const E = () => window.TQHW && TQHW.lang === 'en', L = (ar, en) => E() ? en : ar;
    const g = o.host, R = window.TQR, F0 = window.TQFX || {ok(){}, bad(){}, win(){}, tap(){}}, FX = {ok: (el, f) => R ? TQR.hit(f !== false, el) : F0.ok(el), bad: el => R ? TQR.miss(el) : F0.bad(el), win: () => R ? TQR.sfx('last') : F0.win(), tap: () => R ? TQR.sfx('place') : F0.tap && F0.tap(), get muted(){ return F0.muted; }};
    const noE = h => h.replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u23E9-\u23FA\u21A9\uFE0F]\s?/gu, '');
    if(R) TQR.set({lang: () => E() ? 'en' : 'ar', look: () => o.theme === 'teen' ? 'teen' : 'kid', calm: () => true, dock: () => dk})
    const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let RN = 1; const learn = o.mode === 'learn', TIME = 30;
    const NAME = {next: ['⏭', 'ما الآية التالية؟', 'Which ayah comes next?'], prev: ['⏮', 'ما الآية السابقة؟', 'Which ayah comes before?'],
      first: ['🚪', 'بماذا تبدأ الآية؟', 'How does the ayah start?'], end: ['🏁', 'كيف تنتهي الآية؟', 'How does the ayah end?'],
      hear: ['🎧', 'استمع: أيّ آية سمعت؟', 'Listen: which ayah did you hear?'], hunt: ['🎯', 'اسمع الكلمة واضغط عليها في الآية', 'Hear the word and tap it in the ayah'],
      miss: ['🧩', 'ما الكلمة المخفية؟', 'Which word is hidden?'], order: ['🔀', 'رتّب الكلمات', 'Put the words in order'], hide: ['🙈', 'اقرأ الآية من حفظك', 'Recite the ayah from memory'],
      balloon: ['🎈', 'فرقع البالونات بترتيب الآية', 'Pop the balloons in order'], match: ['🃏', 'صِل نصفَي كل آية', 'Match the two halves of each ayah'],
      rule: ['🎨', 'ما حكم الجزء الملوّن؟', 'Which rule is coloured?'], mem: ['🎙️', 'استمع وردّد', 'Listen and repeat'], write: ['✍️', 'اكتب بالقلم', 'Write with the pen']};
    let A = [], X = [], Q = [], TJ = [], skipped = [], missed = [], ayRes = {}, qi = 0, stars = 0, res = {}, paused = false, timer = null, tleft = 0, after = null, au = null, gen = 0, zoom = 1;
    const box = document.createElement('div'), top = document.createElement('div'), dk = document.createElement('div'), wrap = document.createElement('div'), th = ' ' + (o.theme || 'boy'); box.className = 'jall jr' + th; top.className = 'jtop'; dk.className = 'jdk'; wrap.className = 'jbd'; g.innerHTML = ''; const hd = document.createElement('div'); hd.className = 'jhd'; hd.append(dk, top); box.append(hd, wrap); g.appendChild(box);
    wrap.innerHTML = '<div class="jcard"><div class="jq" style="text-align:center;margin-top:120px">' + L('نجهّز الرحلة…', 'Getting the journey ready…') + '</div></div>';

    /* ---------- audio (one at a time; pausable) ---------- */
    const stopAu = () => { if(au){ au.onended = null; au.pause(); au = null; } };
    const play = (url, done) => { stopAu(); if(FX.muted){ if(done) setTimeout(done, 600); return; } au = new Audio(url); au.onended = () => { au = null; if(done) done(); }; au.onerror = () => { if(done) done(); }; au.play().catch(() => { if(done) setTimeout(done, 800); }); };
    const sayAyah = (a, done) => play(HUS + String(o.s).padStart(3, '0') + String(a).padStart(3, '0') + '.mp3', done);
    const sayWord = (w, done) => w && w.au ? play(WBW + w.au, done) : done && done();
    const bigWord = t => { const d = document.createElement('div'); d.className = 'jbigw'; d.innerHTML = '<span>' + t + '</span>'; document.body.appendChild(d); setTimeout(() => d.style.cssText = 'opacity:0;transition:opacity .35s', 1200); setTimeout(() => d.remove(), 1600); };

    /* ---------- ayah rendering (Quran.com: QCF v2 glyph per word, Uthmani text fallback) ---------- */
    const glyph = w => FOK[w.p] ? '<span style="font-family:qcf2p' + w.p + '">' + w.g + '</span>' : '<span class="jtxt">' + w.t + '</span>';
    const endM = v => v.end && FOK[v.end.p] ? ' <span class="jw" style="font-family:qcf2p' + v.end.p + ';cursor:default">' + v.end.g + '</span>' : ' <span class="jw jtxt" style="cursor:default">﴿' + arNum(v.n) + '﴾</span>';
    const ayHTML = (v, f) => '<div class="jay">' + v.words.map((w, k) => f ? f(w, k) : '<span class="jw" data-w="' + v.n + ':' + k + '">' + glyph(w) + '</span>').join(' ') + endM(v) + '</div>';
    const short = (v, k, from) => (from === 'end' ? v.words.slice(-k) : v.words.slice(0, k)).map(w => w.t).join(' ');
    const bindWords = root => root.querySelectorAll('[data-w]').forEach(el => el.addEventListener('click', () => { if(el.dataset.lock) return; const [n, k] = el.dataset.w.split(':').map(Number); const v = X.find(y => y.n === n); if(!v) return;
      root.querySelectorAll('.jw.say').forEach(y => y.classList.remove('say')); el.classList.add('say'); sayWord(v.words[k]); }));

    /* ---------- build the questions ---------- */
    const bare = t => t.replace(/[^ء-ي]/g, ''), WR = o.theme === 'teen' ? 3 : 2, RU = window.TQ_RULES || {};
    /* every question a game can ask from these ayat. id = the question itself; tag = what it is about (a word, a pair of ayat) */
    function cands(t){
      const R = A.filter(v => v.words.length >= 2), out = [], add = (v, id, tag, x) => out.push(Object.assign({t, v, id: t + ':' + v.n + ':' + id, tag, ay: [v.n]}, x));
      const parts = (v, len, f) => { for(let k = 0; k < v.words.length; k += len) f(Math.max(0, Math.min(k, v.words.length - len))); };
      if(t === 'next' || t === 'prev') R.forEach(v => { const d = t === 'next' ? 1 : -1; if(X.some(y => y.n === v.n + d)) add(v, '', 'p' + Math.min(v.n, v.n + d)); });
      else if(t === 'first' || t === 'end') R.filter(v => v.words.length >= 4).forEach(v => add(v, '', t + v.n));
      else if(t === 'hear' || t === 'hide' || t === 'mem') A.forEach(v => add(v, '', t + v.n));
      else if(t === 'hunt' || t === 'miss') R.forEach(v => v.words.forEach((w, k) => { if(bare(w.t).length >= 2) add(v, k, 'w' + bare(w.t), {k}); }));
      else if(t === 'order' || t === 'balloon'){ const len = t === 'order' ? (learn ? 4 : 5) : (learn ? 4 : 6); R.forEach(v => parts(v, len, st => add(v, st, 'o' + v.n + '.' + st, {st, len: Math.min(len, v.words.length)}))); }
      else if(t === 'write') A.forEach(v => parts(v, 3, st => add(v, st, 'c' + v.n + '.' + st, {st, len: Math.min(3, v.words.length)})));
      else if(t === 'match'){ const G = Math.min(R.length, o.theme === 'teen' ? 4 : 3); if(G >= 2) for(let k = 0; k < R.length; k += G){ const set = R.slice(Math.max(0, Math.min(k, R.length - G))).slice(0, G); add(set[0], 'm', 'm' + set[0].n, {set, ay: set.map(v => v.n)}); } }
      else if(t === 'rule') TJ.forEach(x => { const v = A.find(y => y.n === x.a); if(v) add(v, x.n, 'r' + x.c, {seg: x}); });
      const seen = new Set(); return out.filter(c => !seen.has(c.id) && seen.add(c.id));
    }
    function make(c){
      const {t, v} = c, others = f => shuffle(X.filter(y => y.n !== v.n)).map(f).filter((x, k, a) => x && a.indexOf(x) === k);
      const mc = (right, wrong) => { const all = shuffle([right].concat(wrong.filter(w => w !== right).slice(0, WR))); return all.length < 2 ? null : {opts: all, a: all.indexOf(right)}; };
      let m;
      if(t === 'next' || t === 'prev'){ const w = X.find(y => y.n === v.n + (t === 'next' ? 1 : -1)), sh = y => short(y, Math.min(4, y.words.length)), me = sh(v);
        m = mc(sh(w), shuffle(X.filter(y => y.n !== v.n && y.n !== w.n)).map(sh).filter((x, k, a) => x !== me && a.indexOf(x) === k)); return m && {...c, ...m, say: v.n, after: w.n, key: v.words[0].t}; }
      if(t === 'first' || t === 'end'){ const k = Math.max(2, Math.min(3, Math.floor(v.words.length / 2))); m = mc(short(v, k, t), others(y => y.words.length >= k ? short(y, k, t) : null));
        const hid = new Set([...Array(k).keys()].map(j => t === 'first' ? j : v.words.length - 1 - j));
        return m && {...c, ...m, hid, say: v.n, after: v.n, key: t === 'first' ? v.words[0].t : v.words[v.words.length - 1].t}; }
      if(t === 'hear'){ const sh = y => short(y, Math.min(5, y.words.length)); m = mc(sh(v), others(sh)); return m && {...c, ...m, say: v.n}; }
      if(t === 'miss'){ const me = v.words[c.k].t, pool = shuffle([...new Set(X.flatMap(y => y.words.map(w => w.t)))].filter(w => bare(w) !== bare(me) && bare(w).length >= 2)); m = mc(me, pool); return m && {...c, ...m, say: v.n, after: v.n, key: me}; }
      if(t === 'hunt') return {...c, key: v.words[c.k].t};
      if(t === 'order' || t === 'balloon' || t === 'write') return {...c, seq: v.words.slice(c.st, c.st + c.len).map((w, j) => ({w, j: c.st + j})), say: v.n};
      if(t === 'rule'){ const near = [...new Set(TJ.map(x => x.c))].filter(k => k !== c.seg.c), far = Object.keys(RU).filter(k => k !== c.seg.c && !near.includes(k)), rk = shuffle([c.seg.c].concat(shuffle(near).concat(shuffle(far)).slice(0, WR))); return {...c, rk, opts: rk, a: rk.indexOf(c.seg.c), say: v.n}; }
      return {...c};
    }
    /* the memory of what was asked: per student + surah */
    const hk = (o.name || '') + '|' + o.s; let H = hload()[hk] || {q: {}, a: {}, t: {}};
    const hsave = () => { try{ const all = hload(); delete all[hk]; all[hk] = H; const ks = Object.keys(all); while(ks.length > 15) delete all[ks.shift()]; localStorage.setItem(HK, JSON.stringify(all)); }catch(_){} };
    function plan(){
      const asked = (o.types || []).filter(t => NAME[t]), use0 = asked.length ? asked : ['next', 'miss', 'hear', 'hunt', 'order'], C = {};
      use0.forEach(t => { C[t] = cands(t).filter(c => make(c)); });
      const use = use0.filter(t => C[t].length); skipped = use0.filter(t => !C[t].length); if(!use.length) return [];
      const c = count(use.length, A.length, o.n, o.rounds), out = [], idU = {}, tagU = {}, ayU = {}; RN = c.rounds;
      let bag = [], last = null;
      const mix = () => { let b = shuffle(use); if(!out.length){ b.sort((x, y) => (y === 'mem') - (x === 'mem')); } else if(b.length > 1 && last && b[0] === last.t) b.push(b.shift()); return b; };
      const lt = (x, y) => { for(let i = 0; i < x.length; i++) if(x[i] !== y[i]) return x[i] < y[i]; return false; };
      while(out.length < c.total){
        if(!bag.length) bag = mix(); const t = bag.shift(); let best = null, bs = null;
        C[t].forEach(k => { const n = k.ay.length, sc = [idU[k.id] || 0, k.ay.reduce((z, a) => z + (ayU[a] || 0), 0) / n, last && k.ay.includes(last.v.n) ? 1 : 0, tagU[k.tag] || 0, H.q[k.id] || 0, k.ay.reduce((z, a) => z + (H.a[a] || 0), 0) / n, Math.random()]; if(!bs || lt(sc, bs)){ bs = sc; best = k; } });
        const q = make(best); idU[best.id] = (idU[best.id] || 0) + 1; tagU[best.tag] = (tagU[best.tag] || 0) + 1; best.ay.forEach(a => { ayU[a] = (ayU[a] || 0) + 1; });
        out.push(q); last = q; }
      const per = Math.ceil(out.length / RN); out.forEach((q, i) => { q.round = Math.floor(i / per); }); RN = out[out.length - 1].round + 1;
      return out;
    }
    const restart = q => { if(R) TQR.begin(g, 'ayah:j:' + o.s); Q = q; qi = 0; stars = 0; res = {}; ayRes = {}; missed = []; show(); };

    /* ---------- the frame: progress, stars, teacher controls ---------- */
    const nu = x => E() ? x : arNum(x), SV = {out: '<path d="M5 12h14"/>', in: '<path d="M5 12h14M12 5v14"/>', pause: '<path d="M8 5v14M16 5v14"/>', play: '<path d="M8 5l11 7-11 7z"/>', skip: '<path d="M6 5l9 7-9 7zM19 5v14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>'}, sv = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + SV[k] + '</svg>';
    function frame(body){
      const total = Q.length, marks = Q.map((q, i) => i && q.round !== Q[i - 1].round ? '<u style="inset-inline-start:' + (i / total * 100) + '%"></u>' : '').join(''), b = (at, k, ar, en) => '<button type="button" ' + at + ' aria-label="' + L(ar, en) + '" title="' + L(ar, en) + '">' + sv(k) + '</button>';
      top.innerHTML = '<span class="jrd">' + nu(Math.min(qi + 1, total)) + ' / ' + nu(total) + '</span><div class="jbar"><i style="width:' + (qi / total * 100) + '%"></i>' + marks + '</div><span class="jctl">' + b('data-z="-1"', 'out', 'صغّر', 'Smaller') + b('data-z="1"', 'in', 'كبّر', 'Bigger') + b('data-pause', paused ? 'play' : 'pause', 'إيقاف مؤقت (مسافة)', 'Pause (Space)') + b('data-skip', 'skip', 'السؤال التالي', 'Next question') + b('data-quit', 'x', 'إنهاء', 'End') + '</span>';
      wrap.innerHTML = '<div class="jcard">' + noE(body) + (paused ? pauseBox() : '') + '</div>';
      const T = q => top.querySelector(q); T('[data-pause]').onclick = togglePause; T('[data-skip]').onclick = () => next(true); T('[data-quit]').onclick = () => end(true);
      top.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { zoom = Math.max(.6, Math.min(1.8, zoom + .15 * b.dataset.z)); fitQ.z = zoom; setZ(zoom); });
      fitQ();
    }
    /* the ayah and the choices as big as the screen allows; the teacher's + and − win over it */
    const setZ = z => wrap.style.setProperty('--jz', z); function fitQ(){ if(fitQ.z) return setZ(fitQ.z); let z = 1.75; const c = wrap.querySelector('.jcard'); setZ(z); while(c && z > .75 && wrap.scrollHeight > wrap.clientHeight + 2){ z -= .08; setZ(z); } zoom = z; }
    const pauseBox = () => '<div class="jpause">' + L('متوقف', 'Paused') + '<button type="button" class="jbig" data-resume>' + L('أكمل', 'Resume') + '</button></div>';
    function togglePause(){
      paused = !paused; const card = wrap.querySelector('.jcard'), b = top.querySelector('[data-pause]');
      if(b){ b.innerHTML = sv(paused ? 'play' : 'pause'); b.classList.toggle('on', paused); }
      if(paused){ stopAu(); if(card && !card.querySelector('.jpause')){ card.insertAdjacentHTML('beforeend', pauseBox()); card.querySelector('[data-resume]').onclick = togglePause; } }
      else { const p = card && card.querySelector('.jpause'); if(p) p.remove(); if(after){ const f = after; after = null; setTimeout(f, 300); } }
    }
    const later = (f, ms) => { const my = gen; setTimeout(() => { if(my !== gen) return; if(paused){ after = () => { if(my === gen) f(); }; return; } f(); }, ms); };
    function startTimer(onEnd){
      clearInterval(timer); if(learn) return; tleft = TIME; const bar = wrap.querySelector('.jtime i'), my = gen;
      timer = setInterval(() => { if(my !== gen){ clearInterval(timer); return; } if(paused) return; tleft -= .1; if(bar) bar.style.width = Math.max(0, tleft / TIME * 100) + '%'; if(tleft <= 0){ clearInterval(timer); onEnd(); } }, 100);
    }
    const head = q => '<span class="jtype">' + L(NAME[q.t][1], NAME[q.t][2]) + '</span>' + (learn || !q.opts ? '' : '<div class="jtime"><i></i></div>');

    /* ---------- right / wrong / time up ---------- */
    /* one result per question: for the game, for the ayah, and the memory of what was asked */
    function tally(q, good){
      if(q.done) return; q.done = 1; res[q.t] = res[q.t] || [0, 0]; res[q.t][1]++; if(good) res[q.t][0]++; else missed.push(q);
      q.ay.forEach(a => { ayRes[a] = ayRes[a] || [0, 0]; ayRes[a][1]++; if(good) ayRes[a][0]++; H.a[a] = (H.a[a] || 0) + 1; }); H.q[q.id] = (H.q[q.id] || 0) + 1; hsave(); }
    function win(el, q, first){
      clearInterval(timer); tally(q, first); if(first) stars++;
      FX.ok(el, first);
      wrap.querySelectorAll('[data-o],[data-w]').forEach(x => x.dataset.lock = 1);
      if(q.t === 'rule' && RU[q.seg.c]){ const f = wrap.querySelector('.jfb'); if(f) f.textContent = RU[q.seg.c][0] + ': ' + RU[q.seg.c][2]; }
      const go = () => later(() => next(), q.t === 'rule' ? 3000 : 1300);
      if(learn && q.after && !FX.muted) later(() => sayAyah(q.after, go), 500); else go();
    }
    const pick = a => a[Math.random() * a.length | 0];
    function lose(el, q){ FX.bad(el); if(learn && q.key) setTimeout(() => bigWord(q.key), 350); }
    function timeUp(q){ tally(q, false); const f = wrap.querySelector('.jfb'); if(f) f.innerHTML = L('انتهى الوقت — هذه الإجابة', 'Time is up — here is the answer');
      wrap.querySelectorAll('[data-o]').forEach(b => { if(+b.dataset.o === q.a) b.classList.add('ok'); b.dataset.lock = 1; });
      later(() => next(), 2400); }
    /* ---------- show one question ---------- */
    const BC = ['#E85D5D', '#E89A1E', '#1FA463', '#1E78E0', '#D9579B', '#7B61FF', '#0FA3A3'];
    function show(){
      gen++; clearInterval(timer); stopAu(); after = null; if(o.onQ) o.onQ();
      const q = Q[qi]; if(!q) return end();
      if(R) TQR.next(qi, Q.length);
      q.done = 0;
      if(qi > 0 && Q[qi - 1].round !== q.round && !q.shownRound){ q.shownRound = 1; return roundBreak(q.round); }
      let body = head(q), my = gen;
      const optsH = (cls) => '<div class="jopts">' + q.opts.map((t, k) => '<div class="jopt' + (cls || '') + '" data-o="' + k + '">' + t + '</div>').join('') + '</div><div class="jfb"></div>';
      if(q.t === 'next' || q.t === 'prev'){ body += '<div class="jq">' + L(q.t === 'next' ? 'اقرأ الآية، ثم اختر بداية الآية التي بعدها:' : 'اقرأ الآية، ثم اختر بداية الآية التي قبلها:', q.t === 'next' ? 'Read the ayah, then pick how the NEXT ayah starts:' : 'Read the ayah, then pick how the ayah BEFORE it starts:') + '</div>' + ayHTML(q.v) + optsH(); }
      else if(q.t === 'first' || q.t === 'end'){ body += ayHTML(q.v, (w, k) => q.hid.has(k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') + optsH(); }
      else if(q.t === 'hear'){ body += '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الآية', 'Hear the ayah') + '</button></div>' + optsH(); }
      else if(q.t === 'miss'){ body += ayHTML(q.v, (w, k) => k === q.k ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') + optsH(); }
      else if(q.t === 'hunt'){ body += '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الكلمة', 'Hear the word') + '</button></div>' + ayHTML(q.v, (w, k) => '<span class="jw" data-h="' + k + '">' + glyph(w) + '</span>') + '<div class="jfb"></div>'; }
      else if(q.t === 'order' || q.t === 'balloon'){ body += ayHTML(q.v, (w, k) => q.seq.some(s => s.j === k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') +
        (q.t === 'balloon' ? '<div class="jsky">' + shuffle(q.seq).map((s, k, a) => '<button type="button" class="jbal" data-sq="' + s.j + '" style="--c:' + BC[k % BC.length] + ';left:' + ((k + .5) * 100 / a.length) + '%;--d:' + (15 + Math.random() * 6).toFixed(1) + 's;--dl:-' + (2 + Math.random() * 10).toFixed(1) + 's">' + s.w.t + '</button>').join('') + '</div><div class="jfb"></div>' :
        '<div class="jpool">' + shuffle(q.seq).map(s => '<div class="jopt" data-sq="' + s.j + '">' + s.w.t + '</div>').join('') + '</div><div class="jfb"></div>'); }
      else if(q.t === 'match'){ if(!q.cards) q.cards = shuffle(q.set.flatMap(v => { const h = Math.ceil(v.words.length / 2), w = v.words.map(y => y.t); return [{n: v.n, h: 1, x: w.slice(0, h).slice(0, 5).join(' ') + ' …'}, {n: v.n, h: 2, x: '… ' + w.slice(h).slice(-5).join(' ') + ' ﴿' + arNum(v.n) + '﴾'}]; }));
        body += '<div class="jq">' + (learn ? L('اضغط على نصفَي الآية نفسها:', 'Tap the two halves of the same ayah:') : L('اقلب بطاقتين، واقرأ كل بطاقة بصوت عالٍ:', 'Turn two cards and read each one aloud:')) + '</div><div class="jcards" style="--cc:' + q.cards.length / 2 + '">' + q.cards.map((c, k) => '<button type="button" class="jmc' + (learn ? ' up' : '') + '" data-mc="' + k + '">' + c.x + '</button>').join('') + '</div><div class="jfb"></div>'; }
      else if(q.t === 'rule'){ let n = 0; const html = q.seg.h.replace(/<span class=end>.*?<\/span>/g, '').replace(/<tajweed class=([a-z_]+)>(.*?)<\/tajweed>/g, (m, c, inner) => n++ === q.seg.n ? '<span class="jmk">' + inner + '</span>' : inner).trim();
        body += '<div class="jay"><span class="jtxt" style="font-size:calc(2.1rem * var(--jz,1))">' + html + ' ﴿' + arNum(q.v.n) + '﴾</span></div><div class="jopts">' + q.rk.map((k, i) => '<div class="jopt lt" data-o="' + i + '">' + (E() ? RU[k][1] + ' · ' + RU[k][0] : RU[k][0]) + '</div>').join('') + '</div><div class="jfb"></div>'; }
      else if(q.t === 'mem'){ body += '<div class="jq">' + L('استمع إلى الشيخ، ثم ردّد وراءه ثلاث مرات.', 'Listen to the reciter, then repeat after him three times.') + '</div>' + ayHTML(q.v) + '<div class="jdots"><i></i><i></i><i></i></div>' +
        '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الآية', 'Hear the ayah') + '</button><button type="button" class="jbig ok" data-rok>✅ ' + L('ردّدها جيدًا', 'Repeated it well') + '</button></div><div class="jfb"></div>'; }
      else if(q.t === 'write'){ if(q.wm == null) q.wm = o.wmode === 'memory' || (o.wmode === 'both' && Math.random() < .5); const tx = q.seq.map(s => s.w.t).join(' ');
        body += '<div class="jq">' + (q.wm ? L('اكتب الكلمات المخفية من حفظك:', 'Write the hidden words from memory:') : L('اكتب فوق الكلمات بالقلم أو بإصبعك:', 'Trace the words with the pen or your finger:')) + '</div>' + ayHTML(q.v, (w, k) => q.wm && q.seq.some(s => s.j === k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw' + (q.seq.some(s => s.j === k) ? ' say' : '') + '" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') +
          '<div class="jpad' + (q.wm ? ' mem' : '') + '"><span>' + tx + '</span><canvas></canvas></div>' +
          '<div class="jbtns"><button type="button" class="jbig alt" data-wc>🗑️ ' + L('امسح', 'Clear') + '</button><button type="button" class="jbig alt" data-ws>👁 ' + L('أظهر الكلمات', 'Show the words') + '</button><button type="button" class="jbig ok" data-rok>✅ ' + L('كتبها صحيحة', 'Wrote it right') + '</button><button type="button" class="jbig alt" data-rno>🔁 ' + L('يحتاج إلى مراجعة', 'Needs review') + '</button></div><div class="jfb"></div>'; }
      else if(q.t === 'hide'){ body += '<div class="jq">' + L('اقرأ الآية من حفظك. اضغط على الكلمة المخفية إذا احتجت إلى مساعدة.', 'Recite it from memory. Tap a hidden word if you need help.') + '</div>' +
        ayHTML(q.v, (w, k) => '<span class="jw ghost" data-gh="' + k + '">' + glyph(w) + '</span>') +
        '<div class="jbtns"><button type="button" class="jbig ok" data-rok>✅ ' + L('قرأها صحيحة', 'Recited it right') + '</button><button type="button" class="jbig alt" data-rno>🔁 ' + L('يحتاج إلى مراجعة', 'Needs review') + '</button></div><div class="jfb"></div>'; }
      frame(body); bindWords(wrap);
      const fb = () => wrap.querySelector('.jfb');
      /* answers */
      wrap.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if(b.dataset.lock || paused) return; const k = +b.dataset.o;
        if(k === q.a){ b.classList.add('ok'); wrap.querySelectorAll('.jw.blank').forEach(x => x.classList.add('fill')); win(b, q, !q.miss); }
        else { q.miss = (q.miss || 0) + 1; b.classList.add('bad'); b.dataset.lock = 1; lose(b, q); const f = fb(); if(f) f.textContent = L('حاول مرة أخرى', 'Try again'); } });
      if(q.t === 'hunt'){ const h = () => { sayWord(q.v.words[q.k]); if(learn) bigWord(q.key); };
        wrap.querySelector('[data-ls]').onclick = h;
        wrap.querySelectorAll('[data-h]').forEach(el => el.onclick = () => { if(el.dataset.lock || paused) return; const k = +el.dataset.h;
          if(k === q.k || q.v.words[k].t === q.v.words[q.k].t){ el.classList.add('hit'); win(el, q, !q.miss); }
          else { q.miss = (q.miss || 0) + 1; el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 700); lose(el, q); sayWord(q.v.words[q.k]); } });
        later(h, 500); }
      if(q.t === 'hear'){ const ls = wrap.querySelector('[data-ls]'); ls.onclick = () => sayAyah(q.v.n); later(() => sayAyah(q.v.n), 450); }
      if(q.t === 'order' || q.t === 'balloon'){ let pos = 0; const need = q.seq.map(s => s.j);
        wrap.querySelectorAll('[data-sq]').forEach(el => el.onclick = () => { if(el.dataset.lock || paused || pos >= need.length) return; const w = q.v.words[need[pos]];
          if(q.v.words[+el.dataset.sq].t === w.t){   /* by the word, so a word that comes twice is right in either place */
            el.dataset.lock = 1; el.style.visibility = 'hidden'; const b = wrap.querySelector('[data-b="' + need[pos] + '"]'); if(b) b.classList.add('fill'); sayWord(w); pos++; if(FX.tap) FX.tap();
            if(pos >= need.length) later(() => win(b || el, q, !q.miss), 350); }
          else { q.miss = (q.miss || 0) + 1; lose(el, q); if(learn) bigWord(w.t); } }); }
      if(q.t === 'match'){ let open = [], left = q.set.length, lock = false;
        wrap.querySelectorAll('[data-mc]').forEach(el => el.onclick = () => { if(lock || paused || el.classList.contains('got') || open.includes(el)) return;
          el.classList.add('up', 'sel'); open.push(el); if(open.length < 2) return;
          const [x, y] = open, a = q.cards[+x.dataset.mc], b = q.cards[+y.dataset.mc]; open = []; x.classList.remove('sel'); y.classList.remove('sel');
          const nt = c => c.x.replace(/ ﴿.*$/, ''), twin = c => q.cards.find(z => z.n === c.n && z.h !== c.h);   /* two ayat with the same half: either one is right */
          if(a.n === b.n || (a.h !== b.h && nt(twin(a)) === nt(b))){ x.classList.add('got'); y.classList.add('got'); left--; if(left){ if(FX.tap) FX.tap(); sayAyah(a.n); } else win(y, q, (q.miss || 0) <= (learn ? 0 : q.set.length)); }
          else { q.miss = (q.miss || 0) + 1; lock = true; if(learn) FX.bad(y); x.classList.add('no'); y.classList.add('no'); setTimeout(() => { [x, y].forEach(z => { z.classList.remove('no'); if(!learn) z.classList.remove('up'); }); lock = false; }, 1300); } }); }
      if(q.t === 'mem'){ let n = 0, tk = 0; const D = wrap.querySelectorAll('.jdots i'), f = fb();
        const go = () => { const my2 = ++tk, t0 = Date.now(); f.textContent = L('استمع…', 'Listen…'); sayAyah(q.v.n, () => { if(my !== gen || my2 !== tk) return; const len = Math.max(1500, (Date.now() - t0) * 1.1); if(D[n]) D[n].classList.add('on'); n++;
          f.textContent = L('دورك: ردّد الآن', 'Your turn: repeat now'); if(n < 3) later(() => { if(my2 === tk) go(); }, len); }); };
        wrap.querySelector('[data-ls]').onclick = () => { if(n >= 3){ n = 0; D.forEach(d => d.classList.remove('on')); } go(); }; later(go, 500); }
      if(q.t === 'write'){ const pad = wrap.querySelector('.jpad'), c2 = pad.querySelector('canvas'), z = Math.min(2, devicePixelRatio || 1), x2 = c2.getContext('2d'); c2.width = pad.clientWidth * z; c2.height = pad.clientHeight * z; x2.scale(z, z); x2.lineCap = x2.lineJoin = 'round'; x2.strokeStyle = '#1E78E0'; let p = null;
        const at = e => { const r = c2.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
        c2.onpointerdown = e => { c2.setPointerCapture(e.pointerId); p = at(e); x2.beginPath(); x2.arc(p[0], p[1], 3, 0, 7); x2.fillStyle = '#1E78E0'; x2.fill(); };
        c2.onpointermove = e => { if(!p) return; const n = at(e); x2.lineWidth = e.pointerType === 'pen' ? 4 + 6 * e.pressure : 8; x2.beginPath(); x2.moveTo(p[0], p[1]); x2.lineTo(n[0], n[1]); x2.stroke(); p = n; };
        c2.onpointerup = c2.onpointercancel = () => { p = null; };
        const reveal = () => { pad.classList.remove('mem'); wrap.querySelectorAll('.jw.blank').forEach(b => b.classList.add('fill')); };
        wrap.querySelector('[data-wc]').onclick = () => x2.clearRect(0, 0, c2.width, c2.height); wrap.querySelector('[data-ws]').onclick = reveal; q.reveal = reveal; }
      if(q.t === 'hide'){ wrap.querySelectorAll('[data-gh]').forEach(el => el.onclick = () => { el.classList.remove('ghost'); sayWord(q.v.words[+el.dataset.gh]); }); q.reveal = () => wrap.querySelectorAll('.ghost').forEach(x => x.classList.remove('ghost')); }
      const rok = wrap.querySelector('[data-rok]'), rno = wrap.querySelector('[data-rno]');   /* the teacher is the judge */
      if(rok) rok.onclick = e => { if(q.done || paused) return; stopAu(); if(q.reveal) q.reveal(); win(e.currentTarget, q, true); };
      if(rno) rno.onclick = e => { if(q.done || paused) return; tally(q, false); q.reveal(); lose(e.currentTarget, q); sayAyah(q.v.n, () => later(() => next(true), 900)); };
      /* learn mode: hear first; the key word pops up big */
      if(learn && ['next', 'prev', 'first', 'end', 'miss', 'order'].includes(q.t)) later(() => sayAyah(q.say), 450);
      if(learn && q.key && ['first', 'end', 'miss'].includes(q.t)) later(() => bigWord(q.key), 300);
      if(!learn && q.opts) startTimer(() => { if(my === gen) timeUp(q); });
    }
    function next(){ qi++; show(); }
    function roundBreak(r){
      frame('<div class="jend"><h2>' + L('انتهت الجولة', 'Round') + ' ' + nu(r) + (E() ? ' done!' : '!') + '</h2><p class="jq">' + L('صحيح من أول مرة: ', 'Right the first time: ') + nu(stars) + ' · ' + L('استعدّ للجولة', 'Get ready for round') + ' ' + nu(r + 1) + '</p></div>');
      FX.win(); later(() => show(), 2000);
    }
    function end(quit){
      gen++; clearInterval(timer); stopAu();
      const total = Q.length, asked = Object.keys(res).reduce((z, t) => z + res[t][1], 0), st = !asked ? 0 : stars >= asked ? 3 : stars >= asked * .6 ? 2 : 1, rows = Object.keys(res).map(t => '<span>' + L(NAME[t][1], NAME[t][2]).replace(/[؟?:].*$/, '') + ': ' + L(nu(res[t][0]) + ' من ' + nu(res[t][1]), res[t][0] + ' of ' + res[t][1]) + '</span>').join('');
      frame('<div class="jend"><h2>' + (o.name ? L('أحسنت يا ', 'Well done, ') + o.name + '!' : L('أحسنت!', 'Well done!')) + '</h2><div class="sts3">' + [1, 2, 3].map(k => '<img alt="" class="' + (k > st ? 'no' : '') + '" src="../assets/img/play/star.webp">').join('') + '</div>' +
        '<p class="jq">' + L('صحيح من أول مرة: ' + nu(stars) + ' من ' + nu(asked), 'Right the first time: ' + stars + ' of ' + asked) + '</p><div class="jres">' + rows + '</div>' +
        '<div class="jmap">' + A.map(v => { const r = ayRes[v.n]; return '<span class="' + (!r ? '' : r[0] === r[1] ? 'g' : 'r') + '">' + (E() ? v.n : arNum(v.n)) + '</span>'; }).join('') + '</div>' +
        '<div class="jkey"><i class="g"></i>' + L('صحيحة', 'right') + ' <i class="r"></i>' + L('نراجعها', 'to review') + (A.some(v => !ayRes[v.n]) ? ' <i></i>' + L('لم تُسأل بعد، والرحلة الجديدة تبدأ بها', 'not asked yet: a new journey starts with them') : '') + '</div>' +
        '<div class="jbtns">' + (missed.length ? '<button type="button" class="jbig" data-fixm style="background:#C2412F">' + L('راجع الأخطاء', 'Practise the mistakes') + ' (' + nu(missed.length) + ')</button>' : '') + '<button type="button" class="jbig" data-again>' + L('رحلة جديدة', 'New journey') + '</button><button type="button" class="jbig alt" data-back>' + L('كل الألعاب', 'All games') + '</button></div></div>');
      top.querySelector('.jbar i').style.width = '100%';
      if(R) TQR.end(st); else if(!quit) FX.win();
      if(o.onEnd && Object.keys(ayRes).length) o.onEnd(Object.assign({}, ayRes));
      wrap.querySelector('[data-again]').onclick = () => restart(plan());
      const fx = wrap.querySelector('[data-fixm]'); if(fx) fx.onclick = () => { const again = shuffle(missed).map(make).filter(Boolean); RN = 1; again.forEach(q => { q.round = 0; q.miss = 0; q.cards = null; }); restart(again); };
      wrap.querySelector('[data-back]').onclick = () => o.onExit && o.onExit();
    }
    const key = e => { if(!document.body.contains(wrap) || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName)) return;
      if(/^[1-4]$/.test(e.key)){ const b = wrap.querySelectorAll('[data-o]')[+e.key - 1]; if(b) b.click(); return; }
      if(e.code === 'Space'){ e.preventDefault(); togglePause(); } else if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ if(qi < Q.length) next(true); } };
    document.addEventListener('keydown', key);

    /* ---------- load: the range + 3 ayat around it (for the choices) ---------- */
    const max = (window.TQQ && TQQ.ayat[o.s - 1]) || o.to, lo = Math.max(1, o.from - 3), hi = Math.min(max, o.to + 3), ks = [];
    for(let a = lo; a <= hi; a++) ks.push(a);
    Promise.all(ks.map(a => ayah(o.s, a).catch(() => null))).then(V => { X = V.filter(Boolean); A = X.filter(v => v.n >= o.from && v.n <= o.to);
      if(!A.length) throw 0;
      if(!(o.types || []).includes('rule')) return;
      return Promise.all(A.map(v => fetch(API + 'quran/verses/uthmani_tajweed?verse_key=' + o.s + ':' + v.n).then(r => r.json()).then(j => { const h = ((j.verses || [])[0] || {}).text_uthmani_tajweed || ''; let n = 0;
        h.replace(/<tajweed class=([a-z_]+)>/g, (m, c) => { if(RU[c]) TJ.push({a: v.n, h, c, n}); n++; return m; }); }).catch(() => null))); }).then(() => {
      return Promise.race([Promise.all([...new Set(X.flatMap(v => v.words.map(w => w.p).concat(v.end ? [v.end.p] : [])))].map(qcf)), new Promise(r => setTimeout(r, 4000))]); })
      .then(() => window.TQFix && Promise.race([TQFix.ready(), new Promise(r => setTimeout(r, 2500))]))
      .then(() => { X.forEach(v => v.words.forEach(w => { w.t = mus(w.t); })); TJ.forEach(x => { x.h = mus(x.h); }); Q = plan(); if(!Q.length) throw 0; if(R) TQR.begin(g, 'ayah:j:' + o.s); addEventListener('resize', fitQ); show(); })
      .catch(() => { wrap.innerHTML = '<div class="jcard"><div class="jq" style="text-align:center;margin-top:100px">' + L('لم تُحمَّل الآيات. تأكد من الإنترنت وحاول مرة أخرى.', 'The ayat did not load. Check the internet and try again.') + '</div><div class="jbtns"><button type="button" class="jbig alt" data-back>' + L('رجوع', 'Back') + '</button></div></div>'; wrap.querySelector('[data-back]').onclick = () => o.onExit && o.onExit(); });
    return {stop(){ gen++; clearInterval(timer); stopAu(); document.removeEventListener('keydown', key); removeEventListener('resize', fitQ); if(R) TQR.off(); }, redraw(){ if(Q[qi]) show(); }};
  }
  window.TQJ = {run, count};
})();
