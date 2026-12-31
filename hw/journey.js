/* «رحلة الحلقة» — one continuous journey of short rounds (5–7 questions) for hw/halaqa.html.
   The game types are mixed at random; after each right answer a short celebration, then the next question comes by itself
   (no «next» button). One progress bar + stars collected along the way. Quran.com look: the ayat in the mushaf font (QCF v2,
   word by word) and every word says itself when tapped. Text/audio from api.quran.com, ayah audio al-Husary al-Muʿallim.
   Modes: 'read'  («بيقرأ»)        reads and picks, a timer on each question.
          'learn' («لسه بيتعلم»)   hears first, the key word pops up big, no timer.
   Teacher: ⏸ pause / ▶ resume (Space), ⏭ skip (→ / ←), ✕ end.
   💬 cheer bar (sound effects + big message, no voice) · 🖍️ interactive board: pen / highlighter / eraser, colours, undo, clear,
   chalkboard / whiteboard (D or G1 = pen on/off, G2 = next tool; pen + palm rejection; ink is cleared on each new question).
   TQJ.run({s, from, to, types:['next','prev','first','end','hear','hunt','miss','order','hide','balloon','match','rule','mem','write'], n:6|'all', rounds:2, mode, wmode, theme, name, xo, onExit})
   How the questions are picked (plan): types come from a shuffled bag (every picked game appears before any repeats; the journey grows
   when fewer questions than games were asked for), and inside a game the least-asked ayah / word / question wins. What was asked is kept
   per student + surah in localStorage «tq-jh», so the next journey carries on with what has not been asked yet. */
(function(){
  const API = 'https://api.quran.com/api/v4/', WBW = 'https://audio.qurancdn.com/', HUS = 'https://everyayah.com/data/Husary_Muallim_128kbps/';
  const CSS = `
.jr{--j1:#1E78E0;--j2:#E8F2FF;--j3:#FFB020;--jok:#1FA463;--jbad:#E0524B;--jink:#1F2A37;--jmut:#5B6B7C;--jpap:#FFFFFF;--jline:#DCE6F0;max-width:1100px;margin:0 auto;color:var(--jink)}
.jr.girl{--j1:#D9579B;--j2:#FDEAF4;--j3:#8E6BE8}.jr.teen{--j1:#0F7B5F;--j2:#E7F4EE;--j3:#C08A1E}
.jtop{display:flex;align-items:center;gap:10px;margin:6px 0 10px;flex-wrap:wrap}
.jbar{flex:1;min-width:180px;height:16px;background:#EDF1F5;border-radius:999px;overflow:hidden;position:relative;box-shadow:inset 0 1px 2px rgba(0,0,0,.08)}
.jbar i{position:absolute;inset-block:0;inset-inline-start:0;width:0;background:linear-gradient(90deg,var(--j1),var(--j3));border-radius:999px;transition:width .5s}
.jbar u{position:absolute;inset-block:0;width:2px;background:#fff;opacity:.9}
.jstars{font:800 1.25rem/1 var(--f-ui);color:#B7791F;background:#FFF6DD;border:2px solid #F6D58A;border-radius:999px;padding:6px 14px;min-width:84px;text-align:center}
.jstars.pop{animation:jpop .45s}
.jrd{font-weight:800;color:var(--jmut);font-size:.95rem}
.jctl{display:flex;gap:6px}
.jctl button{font:inherit;font-weight:800;border:2px solid var(--jline);background:#fff;color:var(--jink);border-radius:12px;min-height:44px;min-width:44px;padding:0 12px;cursor:pointer}
.jctl button.on{background:var(--j2);border-color:var(--j1)}
.jcard{background:var(--jpap);border:1px solid var(--jline);border-radius:22px;box-shadow:0 10px 30px rgba(31,42,55,.08);padding:18px 18px 16px;position:relative;overflow:hidden;min-height:420px}
.jtype{display:inline-flex;align-items:center;gap:6px;background:var(--j2);color:var(--j1);font-weight:800;border-radius:999px;padding:4px 14px;font-size:.95rem}
.jq{font-weight:800;font-size:1.25rem;margin:10px 0 4px}
.jtime{height:6px;border-radius:999px;background:#EEF2F6;overflow:hidden;margin:6px 0 10px}.jtime i{display:block;height:100%;background:var(--j3);width:100%}
.jay{direction:rtl;text-align:center;background:#FFFEFA;border:1px solid #EFE6CC;border-radius:16px;padding:14px 12px;margin:8px 0;line-height:2.1}
.jw{display:inline-block;font-size:calc(2.1rem * var(--jz,1));padding:0 .06em;border-radius:8px;cursor:pointer;transition:background .2s,color .2s;color:#1b1b1b}
.jw:hover{background:#EAF7F1}.jw.say{background:#FFF1C2}.jw.hit{background:#D8F5E4;color:#0C6B3F}.jw.no{background:#FDE2E0}
.jw.blank{min-width:3.2em;border-bottom:3px dashed var(--j1);color:transparent;cursor:default}
.jw.blank.fill{color:#0C6B3F;border-bottom-color:#1FA463}
.jw.ghost{filter:blur(7px);cursor:pointer}
.jtxt{font-family:"QHafs","Amiri Quran","Amiri",serif}
.jopts{display:grid;gap:10px;margin-top:12px}
.jopt{direction:rtl;font:400 calc(1.55rem * var(--jz,1))/1.9 "QHafs","Amiri Quran","Amiri",serif;background:#fff;color:#1b1b1b;border:2px solid var(--jline);border-radius:16px;padding:8px 14px;cursor:pointer;text-align:center;transition:transform .12s,border-color .2s,background .2s}
.jopt:hover{border-color:var(--j1);transform:translateY(-2px)}
.jopt.ok{border-color:var(--jok);background:#E6F7EE}.jopt.bad{border-color:var(--jbad);background:#FDECEA;opacity:.75}
.jopt.lt{font-family:var(--f-ui);direction:inherit;font-size:1.1rem;font-weight:800}
.jpool{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;direction:rtl;margin-top:12px}
.jpool .jopt{padding:6px 16px}
.jline{min-height:74px;border:2px dashed var(--jline);border-radius:16px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;direction:rtl;padding:8px;background:#FBFCFE}
.jbtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.jbig{font:inherit;font-weight:800;font-size:1.1rem;border:0;border-radius:16px;min-height:54px;padding:0 22px;cursor:pointer;background:var(--j1);color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.12)}
.jbig.alt{background:#fff;color:var(--jink);border:2px solid var(--jline);box-shadow:none}
.jbig.ok{background:var(--jok)}
.jfb{text-align:center;font-weight:800;min-height:1.6em;margin-top:8px}
.jlisten{font:inherit;font-weight:800;border:0;border-radius:999px;background:var(--j3);color:#fff;min-height:48px;padding:0 20px;cursor:pointer}
.jpause{position:absolute;inset:0;background:rgba(255,255,255,.86);backdrop-filter:blur(3px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;z-index:5;font-weight:800;font-size:1.5rem}
.jcel{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:4}
.jcel b{font:800 2.2rem/1.2 var(--f-ui);color:var(--j1);background:#fff;border-radius:24px;padding:14px 26px;box-shadow:0 12px 40px rgba(0,0,0,.15);animation:jin .35s ease-out}
.jbigw{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;pointer-events:none}
.jbigw span{font:400 min(30vw,190px)/1.4 "QHafs","Amiri Quran",serif;color:#0C6B3F;background:#fff;border:6px solid #F6D58A;border-radius:36px;padding:0 .4em;box-shadow:0 18px 50px rgba(0,0,0,.2);direction:rtl;animation:jin .3s ease-out}
.jflyst{position:fixed;z-index:80;font-size:34px;pointer-events:none;transition:transform .8s cubic-bezier(.5,-.3,.6,1),opacity .8s}
.jend{text-align:center}
.jend h2{color:var(--j1);font-size:2rem;margin:4px 0}
.jend .big{font-size:3.4rem;font-weight:800;color:#B7791F}
.jres{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
.jres span{background:var(--j2);border-radius:999px;padding:4px 12px;font-weight:700}
.jconf{position:fixed;inset:0;pointer-events:none;z-index:75}
.jcheer{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}
.jcheer button{font:inherit;font-weight:800;background:#fff;border:2px solid var(--jline);border-radius:16px;min-height:52px;padding:2px 12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.1;transition:transform .12s}
.jcheer button b{font-size:1.5rem}.jcheer button small{font-size:.75rem;color:var(--jmut)}
.jcheer button:active{transform:scale(.92)}
.jmsg{position:fixed;inset:0;z-index:72;display:flex;align-items:center;justify-content:center;pointer-events:none}
.jmsg b{font:800 clamp(2rem,7vw,4.2rem)/1.3 var(--f-ui);color:#fff;background:linear-gradient(135deg,#1E78E0,#8E6BE8 60%,#F2A100);text-shadow:0 2px 6px rgba(0,0,0,.2);border-radius:32px;padding:18px 40px;box-shadow:0 18px 50px rgba(0,0,0,.22);text-align:center;animation:jin .35s ease-out}
.jink{position:fixed;inset:0;z-index:60;pointer-events:none;touch-action:none}
.jink.on{pointer-events:auto;cursor:crosshair}
.jboard{position:fixed;inset:0;z-index:59;background:#2F5D50;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:22px 22px;box-shadow:inset 0 0 0 14px #A9744F,inset 0 0 0 18px #7E5235}
.jboard.white{background:#FFFFFF;background-image:linear-gradient(#EEF3F8 1px,transparent 1px),linear-gradient(90deg,#EEF3F8 1px,transparent 1px);background-size:32px 32px;box-shadow:inset 0 0 0 10px #DCE6F0}
.jpen{position:fixed;inset-inline-start:10px;top:50%;transform:translateY(-50%);z-index:65;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #DCE6F0;border-radius:18px;padding:8px;box-shadow:0 10px 28px rgba(31,42,55,.14)}
.jpen button{width:46px;height:46px;border-radius:12px;border:2px solid transparent;background:#F4F7FB;font-size:1.25rem;cursor:pointer;display:grid;place-items:center}
.jpen button.on{border-color:#1E78E0;background:#E8F2FF}
.jpen .sw{width:30px;height:30px;border-radius:50%;margin:0 auto;border:3px solid #fff;box-shadow:0 0 0 1px #DCE6F0;padding:0}
.jpen .sw.on{box-shadow:0 0 0 3px #1E78E0}
.jpen hr{border:0;border-top:1px solid #DCE6F0;margin:2px 0;width:100%}
.jpen.min>*:not([data-pt=toggle]){display:none}
@media (max-width:600px){.jpen{top:auto;bottom:8px;transform:none;flex-direction:row;flex-wrap:wrap;max-width:calc(100vw - 20px)}.jpen button{width:40px;height:40px}}
/* balloons, memory cards, tajweed mark, writing pad, ayah map */
.jsky{position:relative;height:330px;overflow:hidden;border-radius:18px;margin-top:12px;background:linear-gradient(#D9EEFF,#F6FBFF);direction:ltr}
.jbal{position:absolute;bottom:-150px;width:112px;height:126px;margin-left:-56px;border:0;border-radius:50% 50% 48% 48%;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.75),transparent 26%),var(--c);color:#fff;font:400 1.8rem/1.3 "QHafs","Amiri Quran",serif;text-shadow:0 1px 4px rgba(0,0,0,.45);cursor:pointer;animation:jfloat var(--d) linear var(--dl) infinite;direction:rtl;padding:0 6px}
.jbal:after{content:"";position:absolute;left:50%;top:100%;width:2px;height:34px;background:rgba(0,0,0,.22)}
@media (max-width:600px){.jcards{grid-template-columns:1fr 1fr}.jbal{width:84px;height:96px;margin-left:-42px;font-size:1.2rem}}
@keyframes jfloat{to{transform:translateY(-500px)}}
.jcards{display:grid;grid-template-columns:repeat(var(--cc,3),1fr);gap:12px;margin-top:12px}
.jmc{font:400 1.35rem/1.8 "QHafs","Amiri Quran",serif;direction:rtl;min-height:104px;border:2px solid var(--jline);border-radius:18px;background:#fff;color:#1b1b1b;cursor:pointer;padding:8px 12px}
.jmc:not(.up){background:linear-gradient(135deg,var(--j1),var(--j3));color:transparent;position:relative}
.jmc:not(.up):after{content:"📖";position:absolute;inset:0;display:grid;place-items:center;font-size:2.2rem;color:#fff}
.jmc.sel{border-color:var(--j1);box-shadow:0 0 0 3px var(--j2)}.jmc.got{border-color:var(--jok);background:#E6F7EE}.jmc.no{border-color:var(--jbad);background:#FDECEA}
.jay .jmk{background:#FFE08A;color:#7A3E00;border-radius:4px}
.jdots{display:flex;gap:10px;justify-content:center;margin-top:12px}.jdots i{width:22px;height:22px;border-radius:50%;background:#E3EAF1;transition:.3s}.jdots i.on{background:var(--j3);transform:scale(1.15)}
.jpad{position:relative;height:270px;border:2px dashed var(--j1);border-radius:18px;margin-top:10px;background:#FFFEFA;overflow:hidden}
.jpad span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font:400 clamp(2.6rem,8vw,5.2rem)/1.7 "QHafs","Amiri Quran",serif;direction:rtl;color:#C9D3DD;padding:0 14px}
.jpad.mem span{visibility:hidden}.jpad canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.jmap{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.jmap span{min-width:40px;border-radius:12px;padding:4px 8px;font-weight:800;background:#EDF1F5;color:#5B6B7C}.jmap .g{background:#D8F5E4;color:#0C6B3F}.jmap .r{background:#FDE2E0;color:#A32A22}
@keyframes jin{from{transform:scale(.5);opacity:0}}
@keyframes jpop{50%{transform:scale(1.25)}}
@media (max-width:600px){.jw{font-size:calc(1.6rem * var(--jz,1))}.jopt{font-size:calc(1.25rem * var(--jz,1))}}`;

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
    const g = o.host, FX = window.TQFX || {ok(){}, bad(){}, win(){}, tap(){}};
    const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let RN = 1; const learn = o.mode === 'learn', TIME = 30;
    const NAME = {next: ['⏭', 'ما الآية التالية؟', 'Which ayah comes next?'], prev: ['⏮', 'ما الآية السابقة؟', 'Which ayah comes before?'],
      first: ['🚪', 'بماذا تبدأ الآية؟', 'How does the ayah start?'], end: ['🏁', 'كيف تنتهي الآية؟', 'How does the ayah end?'],
      hear: ['🎧', 'استمع: أيّ آية سمعت؟', 'Listen: which ayah did you hear?'], hunt: ['🎯', 'اسمع الكلمة واضغط عليها في الآية', 'Hear the word and tap it in the ayah'],
      miss: ['🧩', 'ما الكلمة المخفية؟', 'Which word is hidden?'], order: ['🔀', 'رتّب الكلمات', 'Put the words in order'], hide: ['🙈', 'اقرأ الآية من حفظك', 'Recite the ayah from memory'],
      balloon: ['🎈', 'فرقع البالونات بترتيب الآية', 'Pop the balloons in order'], match: ['🃏', 'صِل نصفَي كل آية', 'Match the two halves of each ayah'],
      rule: ['🎨', 'ما حكم الجزء الملوّن؟', 'Which rule is coloured?'], mem: ['🎙️', 'استمع وردّد', 'Listen and repeat'], write: ['✍️', 'اكتب بالقلم', 'Write with the pen']};
    let A = [], X = [], Q = [], TJ = [], skipped = [], missed = [], ayRes = {}, qi = 0, stars = 0, res = {}, paused = false, timer = null, tleft = 0, after = null, au = null, gen = 0, zoom = 1;
    const wrap = document.createElement('div'); wrap.className = 'jr ' + (o.theme || 'boy'); g.innerHTML = ''; g.appendChild(wrap);
    wrap.innerHTML = '<div class="jcard"><div class="jq" style="text-align:center;margin-top:120px">⏳ ' + L('نجهّز الرحلة…', 'Getting the journey ready…') + '</div></div>';

    /* ---------- audio (one at a time; pausable) ---------- */
    const stopAu = () => { if(au){ au.onended = null; au.pause(); au = null; } };
    const play = (url, done) => { stopAu(); if(FX.muted){ if(done) setTimeout(done, 600); return; } au = new Audio(url); au.onended = () => { au = null; if(done) done(); }; au.onerror = () => { if(done) done(); }; au.play().catch(() => { if(done) setTimeout(done, 800); }); };
    const sayAyah = (a, done) => play(HUS + String(o.s).padStart(3, '0') + String(a).padStart(3, '0') + '.mp3', done);
    const sayWord = (w, done) => w && w.au ? play(WBW + w.au, done) : done && done();
    const bigWord = t => { const d = document.createElement('div'); d.className = 'jbigw'; d.innerHTML = '<span>' + t + '</span>'; document.body.appendChild(d); setTimeout(() => d.style.cssText = 'opacity:0;transition:opacity .35s', 1200); setTimeout(() => d.remove(), 1600); };

    /* ---------- ayah rendering (Quran.com: QCF v2 glyph per word, Uthmani text fallback) ---------- */
    const glyph = w => FOK[w.p] ? '<span style="font-family:qcf2p' + w.p + '">' + w.g + '</span>' : '<span class="jtxt">' + w.t + '</span>';
    const endM = v => v.end && FOK[v.end.p] ? ' <span class="jw" style="font-family:qcf2p' + v.end.p + ';cursor:default">' + v.end.g + '</span>' : ' <span class="jw jtxt" style="cursor:default">﴿' + arNum(v.n) + '﴾</span>';
    const ayHTML = (v, f) => '<div class="jay" style="--jz:' + zoom + '">' + v.words.map((w, k) => f ? f(w, k) : '<span class="jw" data-w="' + v.n + ':' + k + '">' + glyph(w) + '</span>').join(' ') + endM(v) + '</div>';
    const short = (v, k, from) => (from === 'end' ? v.words.slice(-k) : v.words.slice(0, k)).map(w => w.t).join(' ');
    const bindWords = root => root.querySelectorAll('[data-w]').forEach(el => el.addEventListener('click', () => { if(el.dataset.lock) return; const [n, k] = el.dataset.w.split(':').map(Number); const v = X.find(y => y.n === n); if(!v) return;
      root.querySelectorAll('.jw.say').forEach(y => y.classList.remove('say')); el.classList.add('say'); sayWord(v.words[k]); }));

    /* ---------- 💬 التشجيع: the teacher taps a cheer → sound effect (no voice) + big message + confetti ---------- */
    const ac = () => { const a = window.__qac = window.__qac || new (window.AudioContext || window.webkitAudioContext)(); if(a.state === 'suspended') a.resume(); return a; };
    function clap(){ if(FX.muted) return; try{ const a = ac(); for(let k = 0; k < 14; k++){ const t = a.currentTime + k * .09 + Math.random() * .03, len = .06, buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate), d = buf.getChannelData(0);
      for(let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 3);
      const src = a.createBufferSource(), bp = a.createBiquadFilter(), gn = a.createGain(); bp.type = 'bandpass'; bp.frequency.value = 1400 + Math.random() * 700; gn.gain.value = .55; src.buffer = buf; src.connect(bp).connect(gn).connect(a.destination); src.start(t); } }catch(_){} }
    function chime(k){ if(FX.muted) return; try{ const a = ac(), N = [[523, 659, 784, 1047], [659, 784, 988, 1319], [587, 740, 880, 1175], [523, 784, 1047, 1568]][k % 4];
      N.concat([N[3] * 1.26]).forEach((f, j) => { const t = a.currentTime + j * .11, o = a.createOscillator(), gn = a.createGain(); o.type = 'triangle'; o.frequency.value = f; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(.22, t + .02); gn.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(gn).connect(a.destination); o.start(t); o.stop(t + .55); });
      for(let j = 0; j < 8; j++){ const t = a.currentTime + .5 + j * .05, o = a.createOscillator(), gn = a.createGain(); o.type = 'sine'; o.frequency.value = 2000 + Math.random() * 2500; gn.gain.setValueAtTime(.06, t); gn.gain.exponentialRampToValueAtTime(.001, t + .15); o.connect(gn).connect(a.destination); o.start(t); o.stop(t + .16); } }catch(_){} }
    const CH = [['👏', 'تصفيق', 'Applause', 'أحسنت', 'Well done'], ['🌟', 'ممتاز', 'Excellent', 'ممتاز', 'Excellent'], ['💯', 'ما شاء الله', 'Mashaʾ Allah', 'ما شاء الله', 'Mashaʾ Allah'],
      ['❤️', 'قراءة جميلة', 'Beautiful', 'قراءة جميلة', 'Beautiful reading'], ['💪', 'واصل', 'Keep going', 'واصل، أنت تستطيع', 'Keep going, you can do it'], ['🤲', 'بارك الله فيك', 'Barak Allahu fik', 'بارك الله فيك', 'Barak Allahu fik']];
    function cheer(k){ const c = CH[k]; if(k === 0) clap(); else chime(k); confetti(k === 0 ? 30 : 22);
      const d = document.createElement('div'); d.className = 'jmsg'; d.innerHTML = '<b>' + c[0] + ' ' + L(c[3], c[4]) + (o.name ? L(' يا ', ', ') + o.name : '') + '!</b>'; document.body.appendChild(d);
      setTimeout(() => d.style.cssText = 'opacity:0;transition:opacity .4s', 1500); setTimeout(() => d.remove(), 1950); }
    const cheerBar = () => '<div class="jcheer">' + CH.map((c, k) => '<button type="button" data-ch="' + k + '" title="' + L(c[1], c[2]) + '"><b>' + c[0] + '</b><small>' + L(c[1], c[2]) + '</small></button>').join('') + '</div>';

    /* ---------- 🖍️ السبورة التفاعلية: a pen layer over the page + a blank board (chalk / white) ---------- */
    const P = {on: false, tool: 'pen', color: '#E0524B', board: '', strokes: []};
    const cv = document.createElement('canvas'); cv.className = 'jink'; document.body.appendChild(cv);
    const bd = document.createElement('div'); bd.className = 'jboard'; bd.hidden = true; document.body.appendChild(bd);
    const bar = document.createElement('div'); bar.className = 'jpen min'; document.body.appendChild(bar);
    const ctx = cv.getContext('2d'); let cur = null, penSeen = false;
    const fit = () => { const r = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; ctx.setTransform(r, 0, 0, r, 0, 0); paint(); };
    const COLS = ['#E0524B', '#1E78E0', '#1FA463', '#F2A100', '#8E6BE8', '#1F2A37', '#FFFFFF'];
    function paint(){ ctx.clearRect(0, 0, innerWidth, innerHeight); P.strokes.forEach(st => { if(st.pts.length < 1) return; ctx.save();
      ctx.globalCompositeOperation = st.tool === 'erase' ? 'destination-out' : 'source-over'; ctx.globalAlpha = st.tool === 'hl' ? .35 : 1; ctx.strokeStyle = st.color; ctx.lineCap = ctx.lineJoin = 'round';
      const w = st.tool === 'hl' ? 22 : st.tool === 'erase' ? 34 : 4; ctx.beginPath(); st.pts.forEach((p, i) => { ctx.lineWidth = st.tool === 'pen' ? w * (.5 + (p.p || .5)) : w; if(!i) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      if(st.pts.length === 1) ctx.lineTo(st.pts[0].x + .1, st.pts[0].y); ctx.stroke(); ctx.restore(); }); }
    cv.addEventListener('pointerdown', e => { if(!P.on) return; if(e.pointerType === 'pen') penSeen = true; if(penSeen && e.pointerType === 'touch') return;   /* palm rejection */
      cv.setPointerCapture(e.pointerId); cur = {tool: P.tool, color: P.tool === 'hl' ? (P.color === '#FFFFFF' ? '#FFE066' : P.color) : P.color, pts: [{x: e.clientX, y: e.clientY, p: e.pressure}]}; P.strokes.push(cur); paint(); });
    cv.addEventListener('pointermove', e => { if(!cur) return; (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(v => cur.pts.push({x: v.clientX, y: v.clientY, p: v.pressure})); paint(); });
    const up = () => { cur = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function penBar(){
      bar.className = 'jpen' + (P.on ? '' : ' min');
      bar.innerHTML = '<button type="button" data-pt="toggle" class="' + (P.on ? 'on' : '') + '" title="' + L('القلم (G1)', 'Pen (G1)') + '">' + (P.on ? '✋' : '🖍️') + '</button>' +
        [['pen', '✏️', 'قلم', 'Pen'], ['hl', '🖌️', 'هايلايتر', 'Highlighter'], ['erase', '🧽', 'ممحاة', 'Eraser']].map(t => '<button type="button" data-pt="' + t[0] + '" class="' + (P.tool === t[0] ? 'on' : '') + '" title="' + L(t[2], t[3]) + '">' + t[1] + '</button>').join('') + '<hr>' +
        COLS.map(c => '<button type="button" class="sw' + (P.color === c ? ' on' : '') + '" data-pc="' + c + '" style="background:' + c + '"></button>').join('') + '<hr>' +
        '<button type="button" data-pt="undo" title="' + L('تراجع', 'Undo') + '">↶</button><button type="button" data-pt="clear" title="' + L('امسح الكل', 'Clear all') + '">🗑️</button>' +
        '<button type="button" data-pt="chalk" class="' + (P.board === 'chalk' ? 'on' : '') + '" title="' + L('سبورة طباشير', 'Chalkboard') + '">🟩</button>' +
        '<button type="button" data-pt="white" class="' + (P.board === 'white' ? 'on' : '') + '" title="' + L('سبورة بيضاء', 'Whiteboard') + '">⬜</button>';
      bar.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { const t = b.dataset.pt;
        if(t === 'toggle') setPen(!P.on); else if(t === 'undo'){ P.strokes.pop(); paint(); } else if(t === 'clear'){ P.strokes = []; paint(); }
        else if(t === 'chalk' || t === 'white'){ P.board = P.board === t ? '' : t; bd.hidden = !P.board; bd.className = 'jboard' + (P.board === 'white' ? ' white' : ''); if(P.board){ P.strokes = []; paint(); P.tool = 'pen'; if(P.color === '#1F2A37' && t === 'chalk') P.color = '#FFFFFF'; if(P.color === '#FFFFFF' && t === 'white') P.color = '#1F2A37'; setPen(true); } else penBar(); }
        else { P.tool = t; setPen(true); } });
      bar.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => { P.color = b.dataset.pc; if(P.tool === 'erase') P.tool = 'pen'; setPen(true); });
    }
    function setPen(on){ P.on = on; cv.classList.toggle('on', on); if(!on && P.board){ P.board = ''; bd.hidden = true; } penBar(); }
    fit(); addEventListener('resize', fit); penBar();
    window.TQG = Object.assign(window.TQG || {}, {g1(){ setPen(!P.on); return P.on; }, g2(){ const T2 = ['pen', 'hl', 'erase']; P.tool = T2[(T2.indexOf(P.tool) + 1) % 3]; setPen(true); }});
    const clearInk = () => { if(!P.board){ P.strokes = []; paint(); } };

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
    const restart = q => { Q = q; qi = 0; stars = 0; res = {}; ayRes = {}; missed = []; show(); };

    /* ---------- the frame: progress, stars, teacher controls ---------- */
    function frame(body){
      const total = Q.length, marks = Q.map((q, i) => i && q.round !== Q[i - 1].round ? '<u style="inset-inline-start:' + (i / total * 100) + '%"></u>' : '').join('');
      wrap.innerHTML = '<div class="jtop"><span class="jrd">' + L('الجولة', 'Round') + ' ' + (Q[qi] ? Q[qi].round + 1 : RN) + ' / ' + RN + ' · ' + L('سؤال', 'Q') + ' ' + Math.min(qi + 1, total) + ' / ' + total + '</span>' +
        '<div class="jbar"><i style="width:' + (qi / total * 100) + '%"></i>' + marks + '</div><span class="jstars" data-st>⭐ ' + stars + '</span>' +
        '<span class="jctl"><button type="button" data-z="-1" title="' + L('صغّر', 'Smaller') + '">🔍−</button><button type="button" data-z="1" title="' + L('كبّر', 'Bigger') + '">🔍+</button>' +
        '<button type="button" data-pause class="' + (paused ? 'on' : '') + '" title="' + L('إيقاف مؤقت (مسافة)', 'Pause (Space)') + '">' + (paused ? '▶️' : '⏸️') + '</button>' +
        '<button type="button" data-skip title="' + L('تخطَّ السؤال (→)', 'Skip (→)') + '">⏭️</button><button type="button" data-quit title="' + L('إنهاء', 'End') + '">✕</button></span></div>' +
        '<div class="jcard">' + body + (paused ? pauseBox() : '') + '</div>' + cheerBar();
      wrap.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => cheer(+b.dataset.ch));
      wrap.querySelector('[data-pause]').onclick = togglePause;
      wrap.querySelector('[data-skip]').onclick = () => next(true);
      wrap.querySelector('[data-quit]').onclick = () => end(true);
      wrap.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { zoom = Math.max(.7, Math.min(1.8, zoom + .15 * b.dataset.z)); wrap.querySelectorAll('.jay,.jopts,.jpool,.jline').forEach(x => x.style.setProperty('--jz', zoom)); });
    }
    const pauseBox = () => '<div class="jpause">⏸ ' + L('متوقف', 'Paused') + '<button type="button" class="jbig" data-resume>▶ ' + L('أكمل', 'Resume') + '</button></div>';
    function togglePause(){
      paused = !paused; const card = wrap.querySelector('.jcard'), b = wrap.querySelector('[data-pause]');
      if(b){ b.textContent = paused ? '▶️' : '⏸️'; b.classList.toggle('on', paused); }
      if(paused){ stopAu(); if(card && !card.querySelector('.jpause')){ card.insertAdjacentHTML('beforeend', pauseBox()); card.querySelector('[data-resume]').onclick = togglePause; } }
      else { const p = card && card.querySelector('.jpause'); if(p) p.remove(); if(after){ const f = after; after = null; setTimeout(f, 300); } }
    }
    const later = (f, ms) => { const my = gen; setTimeout(() => { if(my !== gen) return; if(paused){ after = () => { if(my === gen) f(); }; return; } f(); }, ms); };
    function startTimer(onEnd){
      clearInterval(timer); if(learn) return; tleft = TIME; const bar = wrap.querySelector('.jtime i'), my = gen;
      timer = setInterval(() => { if(my !== gen){ clearInterval(timer); return; } if(paused) return; tleft -= .1; if(bar) bar.style.width = Math.max(0, tleft / TIME * 100) + '%'; if(tleft <= 0){ clearInterval(timer); onEnd(); } }, 100);
    }
    const head = q => '<span class="jtype">' + NAME[q.t][0] + ' ' + L(NAME[q.t][1], NAME[q.t][2]) + '</span>' + (learn || !q.opts ? '' : '<div class="jtime"><i></i></div>');

    /* ---------- right / wrong / time up ---------- */
    /* one result per question: for the game, for the ayah, and the memory of what was asked */
    function tally(q, good){
      if(q.done) return; q.done = 1; res[q.t] = res[q.t] || [0, 0]; res[q.t][1]++; if(good) res[q.t][0]++; else missed.push(q);
      q.ay.forEach(a => { ayRes[a] = ayRes[a] || [0, 0]; ayRes[a][1]++; if(good) ayRes[a][0]++; H.a[a] = (H.a[a] || 0) + 1; }); H.q[q.id] = (H.q[q.id] || 0) + 1; hsave(); }
    function win(el, q, first){
      clearInterval(timer); tally(q, first); if(first){ stars++; fly(el); }
      FX.ok(el); confetti(26);
      wrap.querySelectorAll('[data-o],[data-w]').forEach(x => x.dataset.lock = 1);
      const card = wrap.querySelector('.jcard'); card.insertAdjacentHTML('beforeend', '<div class="jcel"><b>' + (first ? '⭐ ' : '✅ ') + L(pick(['أحسنت!', 'ممتاز!', 'رائع!', 'بارك الله فيك!']), pick(['Great job!', 'Excellent!', 'Well done!', 'Super!'])) + '</b></div>');
      if(q.t === 'rule' && RU[q.seg.c]){ const f = wrap.querySelector('.jfb'); if(f) f.textContent = '✅ ' + RU[q.seg.c][0] + ': ' + RU[q.seg.c][2]; }
      const go = () => later(() => next(), q.t === 'rule' ? 3000 : 1300);
      if(learn && q.after && !FX.muted) later(() => sayAyah(q.after, go), 500); else go();
    }
    const pick = a => a[Math.random() * a.length | 0];
    function lose(el, q){ FX.bad(el); if(learn && q.key) setTimeout(() => bigWord(q.key), 350); }
    function timeUp(q){ tally(q, false); const f = wrap.querySelector('.jfb'); if(f) f.innerHTML = '⏰ ' + L('انتهى الوقت — هذه الإجابة', 'Time is up — here is the answer');
      wrap.querySelectorAll('[data-o]').forEach(b => { if(+b.dataset.o === q.a) b.classList.add('ok'); b.dataset.lock = 1; });
      later(() => next(), 2400); }
    function fly(el){ const r = el.getBoundingClientRect(), t = wrap.querySelector('[data-st]').getBoundingClientRect(), s = document.createElement('div'); s.className = 'jflyst'; s.textContent = '⭐';
      s.style.left = (r.left + r.width / 2 - 17) + 'px'; s.style.top = (r.top + r.height / 2 - 17) + 'px'; document.body.appendChild(s);
      requestAnimationFrame(() => { s.style.transform = 'translate(' + (t.left + t.width / 2 - r.left - r.width / 2) + 'px,' + (t.top - r.top - r.height / 2) + 'px) scale(.6)'; s.style.opacity = '.3'; });
      setTimeout(() => { s.remove(); const st = wrap.querySelector('[data-st]'); if(st){ st.textContent = '⭐ ' + stars; st.classList.remove('pop'); void st.offsetWidth; st.classList.add('pop'); } }, 820); }
    function confetti(n){ const c = document.createElement('canvas'); c.className = 'jconf'; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c); const x = c.getContext('2d');
      const C = ['#FFB020', '#1E78E0', '#1FA463', '#E05AA0', '#8E6BE8', '#FFD25A'], P = Array.from({length: n * 3}, () => ({x: innerWidth / 2 + (Math.random() - .5) * 220, y: innerHeight * .42, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, c: C[Math.random() * C.length | 0], a: Math.random() * 6}));
      let f = 0; (function step(){ x.clearRect(0, 0, c.width, c.height); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .45; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * .66); x.restore(); });
        if(++f < 55) requestAnimationFrame(step); else c.remove(); })(); }

    /* ---------- show one question ---------- */
    const BC = ['#E85D5D', '#E89A1E', '#1FA463', '#1E78E0', '#D9579B', '#7B61FF', '#0FA3A3'];
    function show(){
      gen++; clearInterval(timer); stopAu(); after = null; clearInk();
      const q = Q[qi]; if(!q) return end();
      q.done = 0;
      if(qi > 0 && Q[qi - 1].round !== q.round && !q.shownRound){ q.shownRound = 1; return roundBreak(q.round); }
      let body = head(q), my = gen;
      const optsH = (cls) => '<div class="jopts" style="--jz:' + zoom + '">' + q.opts.map((t, k) => '<div class="jopt' + (cls || '') + '" data-o="' + k + '">' + t + '</div>').join('') + '</div><div class="jfb"></div>';
      if(q.t === 'next' || q.t === 'prev'){ body += '<div class="jq">' + L(q.t === 'next' ? 'اقرأ الآية، ثم اختر بداية الآية التي بعدها:' : 'اقرأ الآية، ثم اختر بداية الآية التي قبلها:', q.t === 'next' ? 'Read the ayah, then pick how the NEXT ayah starts:' : 'Read the ayah, then pick how the ayah BEFORE it starts:') + '</div>' + ayHTML(q.v) + optsH(); }
      else if(q.t === 'first' || q.t === 'end'){ body += ayHTML(q.v, (w, k) => q.hid.has(k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') + optsH(); }
      else if(q.t === 'hear'){ body += '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الآية', 'Hear the ayah') + '</button></div>' + optsH(); }
      else if(q.t === 'miss'){ body += ayHTML(q.v, (w, k) => k === q.k ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') + optsH(); }
      else if(q.t === 'hunt'){ body += '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الكلمة', 'Hear the word') + '</button></div>' + ayHTML(q.v, (w, k) => '<span class="jw" data-h="' + k + '">' + glyph(w) + '</span>') + '<div class="jfb"></div>'; }
      else if(q.t === 'order' || q.t === 'balloon'){ body += ayHTML(q.v, (w, k) => q.seq.some(s => s.j === k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') +
        (q.t === 'balloon' ? '<div class="jsky">' + shuffle(q.seq).map((s, k, a) => '<button type="button" class="jbal" data-sq="' + s.j + '" style="--c:' + BC[k % BC.length] + ';left:' + ((k + .5) * 100 / a.length) + '%;--d:' + (15 + Math.random() * 6).toFixed(1) + 's;--dl:-' + (2 + Math.random() * 10).toFixed(1) + 's">' + s.w.t + '</button>').join('') + '</div><div class="jfb"></div>' :
        '<div class="jpool" style="--jz:' + zoom + '">' + shuffle(q.seq).map(s => '<div class="jopt" data-sq="' + s.j + '">' + s.w.t + '</div>').join('') + '</div><div class="jfb"></div>'); }
      else if(q.t === 'match'){ if(!q.cards) q.cards = shuffle(q.set.flatMap(v => { const h = Math.ceil(v.words.length / 2), w = v.words.map(y => y.t); return [{n: v.n, h: 1, x: w.slice(0, h).slice(0, 5).join(' ') + ' …'}, {n: v.n, h: 2, x: '… ' + w.slice(h).slice(-5).join(' ') + ' ﴿' + arNum(v.n) + '﴾'}]; }));
        body += '<div class="jq">' + (learn ? L('اضغط على نصفَي الآية نفسها:', 'Tap the two halves of the same ayah:') : L('اقلب بطاقتين، واقرأ كل بطاقة بصوت عالٍ:', 'Turn two cards and read each one aloud:')) + '</div><div class="jcards" style="--cc:' + q.cards.length / 2 + '">' + q.cards.map((c, k) => '<button type="button" class="jmc' + (learn ? ' up' : '') + '" data-mc="' + k + '">' + c.x + '</button>').join('') + '</div><div class="jfb"></div>'; }
      else if(q.t === 'rule'){ let n = 0; const html = q.seg.h.replace(/<span class=end>.*?<\/span>/g, '').replace(/<tajweed class=([a-z_]+)>(.*?)<\/tajweed>/g, (m, c, inner) => n++ === q.seg.n ? '<span class="jmk">' + inner + '</span>' : inner).trim();
        body += '<div class="jay" style="--jz:' + zoom + '"><span class="jtxt" style="font-size:calc(2.1rem * var(--jz,1))">' + html + ' ﴿' + arNum(q.v.n) + '﴾</span></div><div class="jopts">' + q.rk.map((k, i) => '<div class="jopt lt" data-o="' + i + '">' + (E() ? RU[k][1] + ' · ' + RU[k][0] : RU[k][0]) + '</div>').join('') + '</div><div class="jfb"></div>'; }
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
        else { q.miss = (q.miss || 0) + 1; b.classList.add('bad'); b.dataset.lock = 1; lose(b, q); const f = fb(); if(f) f.textContent = '❌ ' + L('حاول مرة أخرى', 'Try again'); } });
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
        const go = () => { const my2 = ++tk, t0 = Date.now(); f.textContent = '👂 ' + L('استمع…', 'Listen…'); sayAyah(q.v.n, () => { if(my !== gen || my2 !== tk) return; const len = Math.max(1500, (Date.now() - t0) * 1.1); if(D[n]) D[n].classList.add('on'); n++;
          f.textContent = '🗣️ ' + L('دورك: ردّد الآن', 'Your turn: repeat now'); if(n < 3) later(() => { if(my2 === tk) go(); }, len); }); };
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
      frame('<div class="jend" style="padding-top:60px"><div class="big">🎉</div><h2>' + L('انتهت الجولة', 'Round') + ' ' + r + (E() ? ' done!' : '!') + '</h2><p class="jq">⭐ ' + stars + ' · ' + L('استعدّ للجولة', 'Get ready for round') + ' ' + (r + 1) + '</p></div>');
      FX.win(); confetti(40); later(() => show(), 2600);
    }
    function end(quit){
      gen++; clearInterval(timer); stopAu();
      const total = Q.length, rows = Object.keys(res).map(t => '<span>' + NAME[t][0] + ' ' + L(NAME[t][1], NAME[t][2]).replace(/[؟?:].*$/, '') + ': ' + res[t][0] + '/' + res[t][1] + '</span>').join('');
      frame('<div class="jend"><div class="big">🏆 ⭐ ' + stars + '</div><h2>' + (o.name ? L('أحسنت يا ', 'Well done, ') + o.name + '!' : L('أحسنت!', 'Well done!')) + '</h2>' +
        '<p class="jq">' + L('النجوم: ' + stars + ' من ' + total, 'You collected ' + stars + ' stars out of ' + total) + '</p><div class="jres">' + rows + '</div>' +
        '<div class="jq" style="font-size:1rem">' + L('الآيات في هذه الرحلة', 'The ayat in this journey') + '</div><div class="jmap">' + A.map(v => { const r = ayRes[v.n]; return '<span class="' + (!r ? '' : r[0] === r[1] ? 'g' : 'r') + '" title="' + (r ? r[0] + '/' + r[1] : L('لم تُسأل بعد', 'not asked yet')) + '">' + (E() ? v.n : arNum(v.n)) + '</span>'; }).join('') + '</div>' +
        '<div style="color:var(--jmut);font-size:.95rem">🟩 ' + L('صحيحة', 'right') + ' · 🟥 ' + L('تحتاج إلى مراجعة', 'needs review') + (A.some(v => !ayRes[v.n]) ? ' · ⬜ ' + L('لم تُسأل بعد، والرحلة الجديدة تبدأ بها', 'not asked yet: a new journey starts with them') : '') +
        (skipped.length ? '<br>' + L('ألعاب لا تناسب هذه الآيات: ', 'Games that do not fit these ayat: ') + skipped.map(t => NAME[t][0] + ' ' + L(NAME[t][1], NAME[t][2])).join(L('، ', ', ')) : '') + '</div>' +
        '<div class="jbtns">' + (missed.length ? '<button type="button" class="jbig" data-fixm style="background:var(--jbad)">🎯 ' + L('راجع الأخطاء', 'Practise the mistakes') + ' (' + missed.length + ')</button>' : '') + '<button type="button" class="jbig" data-again>🔁 ' + L('رحلة جديدة', 'New journey') + '</button>' + (o.xo ? '<button type="button" class="jbig" data-xo style="background:#E8590C">🎁 ' + L('هدية: XO', 'Gift: XO') + '</button>' : '') +
        '<button type="button" class="jbig alt" data-back>↩ ' + (o.onEnd && document.documentElement.classList.contains('emb') ? L('الألعاب', 'Games') : L('الإعدادات', 'Settings')) + '</button></div></div>');
      const top = wrap.querySelector('.jtop'); if(top) top.querySelector('.jbar i').style.width = '100%';
      if(!quit){ FX.win(); confetti(60); }
      if(o.onEnd && Object.keys(ayRes).length) o.onEnd(Object.assign({}, ayRes));
      wrap.querySelector('[data-again]').onclick = () => restart(plan());
      const fx = wrap.querySelector('[data-fixm]'); if(fx) fx.onclick = () => { const again = shuffle(missed).map(make).filter(Boolean); RN = 1; again.forEach(q => { q.round = 0; q.miss = 0; q.cards = null; }); restart(again); };
      wrap.querySelector('[data-back]').onclick = () => o.onExit && o.onExit();
      const xo = wrap.querySelector('[data-xo]'); if(xo) xo.onclick = () => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(240,244,248,.96);display:flex;flex-direction:column;padding:10px;gap:8px';
        d.innerHTML = '<button type="button" class="jbig alt" style="align-self:flex-start">✕ ' + L('رجوع', 'Back') + '</button><iframe src="../games/xo-showdown.html" title="XO" style="flex:1;width:100%;border:0;border-radius:16px;background:#0E1F2E"></iframe>';
        d.querySelector('button').onclick = () => d.remove(); document.body.appendChild(d); };
    }
    const key = e => { if(!document.body.contains(wrap) || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName)) return;
      if(e.key === 'd' || e.key === 'D'){ setPen(!P.on); return; }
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
      .then(() => { X.forEach(v => v.words.forEach(w => { w.t = mus(w.t); })); TJ.forEach(x => { x.h = mus(x.h); }); Q = plan(); if(!Q.length) throw 0; show(); })
      .catch(() => { wrap.innerHTML = '<div class="jcard"><div class="jq" style="text-align:center;margin-top:100px">⚠️ ' + L('لم تُحمَّل الآيات. تأكد من الإنترنت وحاول مرة أخرى.', 'The ayat did not load. Check the internet and try again.') + '</div><div class="jbtns"><button type="button" class="jbig alt" data-back>↩</button></div></div>'; wrap.querySelector('[data-back]').onclick = () => o.onExit && o.onExit(); });
    return {stop(){ gen++; clearInterval(timer); stopAu(); document.removeEventListener('keydown', key); removeEventListener('resize', fit); cv.remove(); bd.remove(); bar.remove(); }, redraw(){ if(Q[qi]) show(); }};
  }
  window.TQJ = {run, count};
})();
