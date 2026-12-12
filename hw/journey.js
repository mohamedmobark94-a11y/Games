/* «رحلة الحلقة» — one continuous journey of short rounds (5–7 questions) for hw/halaqa.html.
   The game types are mixed at random; after each right answer a short celebration, then the next question comes by itself
   (no «next» button). One progress bar + stars collected along the way. Quran.com look: the ayat in the mushaf font (QCF v2,
   word by word) and every word says itself when tapped. Text/audio from api.quran.com, ayah audio al-Husary al-Muʿallim.
   Modes: 'read'  («بيقرأ»)        reads and picks, a timer on each question.
          'learn' («لسه بيتعلم»)   hears first, the key word pops up big, no timer.
   Teacher: ⏸ pause / ▶ resume (Space), ⏭ skip (→ / ←), ✕ end.
   💬 cheer bar (sound effects + big message, no voice) · 🖍️ interactive board: pen / highlighter / eraser, colours, undo, clear,
   chalkboard / whiteboard (D or G1 = pen on/off, G2 = next tool; pen + palm rejection; ink is cleared on each new question).
   TQJ.run({s, from, to, types:['next','prev','first','end','hear','hunt','miss','order','hide'], n:6, rounds:2, mode, theme, name, xo, onExit}) */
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
  const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

  function run(o){
    if(!document.getElementById('tqJCss')){ const st = document.createElement('style'); st.id = 'tqJCss'; st.textContent = CSS; document.head.appendChild(st); }
    const E = () => window.TQHW && TQHW.lang === 'en', L = (ar, en) => E() ? en : ar;
    const g = o.host, FX = window.TQFX || {ok(){}, bad(){}, win(){}, tap(){}};
    const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const N = Math.max(5, Math.min(7, o.n || 6)), RN = Math.max(1, Math.min(3, o.rounds || 1)), learn = o.mode === 'learn', TIME = 30;
    const NAME = {next: ['⏭', 'ما الآية التالية؟', 'Which ayah comes next?'], prev: ['⏮', 'ما الآية السابقة؟', 'Which ayah comes before?'],
      first: ['🚪', 'بماذا تبدأ الآية؟', 'How does the ayah start?'], end: ['🏁', 'كيف تنتهي الآية؟', 'How does the ayah end?'],
      hear: ['🎧', 'استمع: أيّ آية سمعت؟', 'Listen: which ayah did you hear?'], hunt: ['🎯', 'اسمع الكلمة واضغط عليها في الآية', 'Hear the word and tap it in the ayah'],
      miss: ['🧩', 'ما الكلمة المخفية؟', 'Which word is hidden?'], order: ['🔀', 'رتّب الكلمات', 'Put the words in order'], hide: ['🙈', 'اقرأ الآية من حفظك', 'Recite the ayah from memory']};
    let A = [], X = [], Q = [], qi = 0, stars = 0, res = {}, paused = false, timer = null, tleft = 0, after = null, au = null, gen = 0, zoom = 1;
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
    function make(t){
      const R = A.filter(v => v.words.length >= 2), pick = a => a[Math.random() * a.length | 0];
      const others = (v, f) => shuffle(X.filter(y => y.n !== v.n)).map(f).filter((x, k, a) => x && a.indexOf(x) === k);
      const mc = (right, wrong) => { const all = shuffle([right].concat(wrong.filter(w => w !== right).slice(0, 2))); return {opts: all, a: all.indexOf(right)}; };
      if(t === 'next' || t === 'prev'){ const C = R.filter(v => X.some(y => y.n === v.n + (t === 'next' ? 1 : -1))); if(!C.length) return null; const v = pick(C), w = X.find(y => y.n === v.n + (t === 'next' ? 1 : -1));
        const k = Math.min(4, w.words.length), m = mc(short(w, k), others(w, y => short(y, Math.min(4, y.words.length)))); if(m.opts.length < 2) return null;
        return {t, v, show: v, ans: w, say: v.n, after: w.n, ...m, key: v.words[0].t}; }
      if(t === 'first' || t === 'end'){ const C = R.filter(v => v.words.length >= 4); if(!C.length) return null; const v = pick(C), k = Math.max(2, Math.min(3, Math.floor(v.words.length / 2)));
        const m = mc(short(v, k, t), others(v, y => y.words.length >= k ? short(y, k, t) : null)); if(m.opts.length < 2) return null;
        const hid = new Set(t === 'first' ? [...Array(k).keys()] : [...Array(k).keys()].map(j => v.words.length - 1 - j));
        return {t, v, hid, say: v.n, after: v.n, ...m, key: t === 'first' ? v.words[0].t : v.words[v.words.length - 1].t}; }
      if(t === 'hear'){ const v = pick(A), m = mc(short(v, Math.min(5, v.words.length)), others(v, y => short(y, Math.min(5, y.words.length)))); if(m.opts.length < 2) return null; return {t, v, say: v.n, ...m}; }
      if(t === 'hunt'){ const v = pick(R), C = v.words.map((w, k) => k).filter(k => v.words[k].t.replace(/[^ء-ي]/g, '').length >= 2); if(!C.length) return null; const k = pick(C); return {t, v, k, key: v.words[k].t}; }
      if(t === 'miss'){ const v = pick(R), C = v.words.map((w, k) => k).filter(k => v.words[k].t.replace(/[^ء-ي]/g, '').length >= 2); if(!C.length) return null; const k = pick(C);
        const pool = shuffle([...new Set(X.flatMap(y => y.words.map(w => w.t)))].filter(w => w !== v.words[k].t && w.replace(/[^ء-ي]/g, '').length >= 2));
        const m = mc(v.words[k].t, pool); if(m.opts.length < 2) return null; return {t, v, k, say: v.n, after: v.n, ...m, key: v.words[k].t}; }
      if(t === 'order'){ const v = pick(R), len = Math.min(learn ? 4 : 5, v.words.length), st = Math.max(0, Math.random() * (v.words.length - len + 1) | 0);
        return {t, v, seq: v.words.slice(st, st + len).map((w, j) => ({w, j: st + j})), say: v.n}; }
      if(t === 'hide') return {t, v: pick(A), say: null};
      return null;
    }
    function plan(){
      const types = (o.types || []).filter(t => NAME[t]), use = types.length ? types : ['next', 'miss', 'hear', 'hunt', 'order'], out = [];
      for(let r = 0; r < RN; r++){ let last = '', tries = 0, c = 0; while(c < N && tries < 80){ tries++;
        const ok = use.filter(t => t !== last || use.length === 1), t = ok[Math.random() * ok.length | 0], q = make(t);
        if(!q) continue; q.round = r; out.push(q); last = t; c++; } }
      return out;
    }

    /* ---------- the frame: progress, stars, teacher controls ---------- */
    function frame(body){
      const total = Q.length, marks = Array.from({length: RN - 1}, (_, r) => '<u style="inset-inline-start:' + ((r + 1) * N / total * 100) + '%"></u>').join('');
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
    const head = q => '<span class="jtype">' + NAME[q.t][0] + ' ' + L(NAME[q.t][1], NAME[q.t][2]) + '</span>' + (learn ? '' : '<div class="jtime"><i></i></div>');

    /* ---------- right / wrong / time up ---------- */
    function win(el, q, first){
      clearInterval(timer); res[q.t] = res[q.t] || [0, 0]; res[q.t][1]++;
      if(first){ res[q.t][0]++; stars++; fly(el); }
      FX.ok(el); confetti(26);
      wrap.querySelectorAll('[data-o],[data-w]').forEach(x => x.dataset.lock = 1);
      const card = wrap.querySelector('.jcard'); card.insertAdjacentHTML('beforeend', '<div class="jcel"><b>' + (first ? '⭐ ' : '✅ ') + L(pick(['أحسنت!', 'ممتاز!', 'رائع!', 'بارك الله فيك!']), pick(['Great job!', 'Excellent!', 'Well done!', 'Super!'])) + '</b></div>');
      const go = () => later(() => next(), 1300);
      if(learn && q.after && !FX.muted) later(() => sayAyah(q.after, go), 500); else go();
    }
    const pick = a => a[Math.random() * a.length | 0];
    function lose(el, q){ FX.bad(el); if(learn && q.key) setTimeout(() => bigWord(q.key), 350); }
    function timeUp(q){ res[q.t] = res[q.t] || [0, 0]; res[q.t][1]++; const f = wrap.querySelector('.jfb'); if(f) f.innerHTML = '⏰ ' + L('انتهى الوقت — هذه الإجابة', 'Time is up — here is the answer');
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
    function show(){
      gen++; clearInterval(timer); stopAu(); after = null; clearInk();
      const q = Q[qi]; if(!q) return end();
      if(qi > 0 && Q[qi - 1].round !== q.round && !q.shownRound){ q.shownRound = 1; return roundBreak(q.round); }
      let body = head(q), my = gen;
      const optsH = (cls) => '<div class="jopts" style="--jz:' + zoom + '">' + q.opts.map((t, k) => '<div class="jopt' + (cls || '') + '" data-o="' + k + '">' + t + '</div>').join('') + '</div><div class="jfb"></div>';
      if(q.t === 'next' || q.t === 'prev'){ body += '<div class="jq">' + L(q.t === 'next' ? 'اقرأ الآية، ثم اختر بداية الآية التي بعدها:' : 'اقرأ الآية، ثم اختر بداية الآية التي قبلها:', q.t === 'next' ? 'Read the ayah, then pick how the NEXT ayah starts:' : 'Read the ayah, then pick how the ayah BEFORE it starts:') + '</div>' + ayHTML(q.v) + optsH(); }
      else if(q.t === 'first' || q.t === 'end'){ body += ayHTML(q.v, (w, k) => q.hid.has(k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') + optsH(); }
      else if(q.t === 'hear'){ body += '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الآية', 'Hear the ayah') + '</button></div>' + optsH(); }
      else if(q.t === 'miss'){ body += ayHTML(q.v, (w, k) => k === q.k ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') + optsH(); }
      else if(q.t === 'hunt'){ body += '<div class="jbtns"><button type="button" class="jlisten" data-ls>🔊 ' + L('اسمع الكلمة', 'Hear the word') + '</button></div>' + ayHTML(q.v, (w, k) => '<span class="jw" data-h="' + k + '">' + glyph(w) + '</span>') + '<div class="jfb"></div>'; }
      else if(q.t === 'order'){ body += ayHTML(q.v, (w, k) => q.seq.some(s => s.j === k) ? '<span class="jw blank" data-b="' + k + '">' + glyph(w) + '</span>' : '<span class="jw" data-w="' + q.v.n + ':' + k + '">' + glyph(w) + '</span>') +
        '<div class="jpool" style="--jz:' + zoom + '">' + shuffle(q.seq).map(s => '<div class="jopt" data-sq="' + s.j + '">' + s.w.t + '</div>').join('') + '</div><div class="jfb"></div>'; }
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
      if(q.t === 'order'){ let pos = 0; const need = q.seq.map(s => s.j);
        wrap.querySelectorAll('[data-sq]').forEach(el => el.onclick = () => { if(el.dataset.lock || paused) return; const j = +el.dataset.sq;
          if(j === need[pos]){ el.dataset.lock = 1; el.classList.add('ok'); el.style.visibility = 'hidden'; const b = wrap.querySelector('[data-b="' + j + '"]'); if(b) b.classList.add('fill'); sayWord(q.v.words[j]); pos++;
            if(pos >= need.length){ setTimeout(() => win(b || el, q, !q.miss), 350); } }
          else { q.miss = (q.miss || 0) + 1; lose(el, q); if(learn) bigWord(q.v.words[need[pos]].t); } }); }
      if(q.t === 'hide'){ wrap.querySelectorAll('[data-gh]').forEach(el => el.onclick = () => { el.classList.remove('ghost'); sayWord(q.v.words[+el.dataset.gh]); });
        wrap.querySelector('[data-rok]').onclick = e => { wrap.querySelectorAll('.ghost').forEach(x => x.classList.remove('ghost')); win(e.currentTarget, q, true); };
        wrap.querySelector('[data-rno]').onclick = e => { res.hide = res.hide || [0, 0]; res.hide[1]++; wrap.querySelectorAll('.ghost').forEach(x => x.classList.remove('ghost')); lose(e.currentTarget, q); sayAyah(q.v.n, () => later(() => next(true), 900)); }; }
      /* learn mode: hear first; the key word pops up big */
      if(learn && ['next', 'prev', 'first', 'end', 'miss', 'order'].includes(q.t)) later(() => sayAyah(q.say), 450);
      if(learn && q.key && ['first', 'end', 'miss'].includes(q.t)) later(() => bigWord(q.key), 300);
      if(!learn && q.opts) startTimer(() => { if(my === gen) timeUp(q); });
    }
    function next(skip){ if(skip){ const q = Q[qi]; if(q){ res[q.t] = res[q.t] || [0, 0]; } } qi++; show(); }
    function roundBreak(r){
      frame('<div class="jend" style="padding-top:60px"><div class="big">🎉</div><h2>' + L('انتهت الجولة', 'Round') + ' ' + r + (E() ? ' done!' : '!') + '</h2><p class="jq">⭐ ' + stars + ' · ' + L('استعدّ للجولة', 'Get ready for round') + ' ' + (r + 1) + '</p></div>');
      FX.win(); confetti(40); later(() => show(), 2600);
    }
    function end(quit){
      gen++; clearInterval(timer); stopAu();
      const total = Q.length, rows = Object.keys(res).map(t => '<span>' + NAME[t][0] + ' ' + L(NAME[t][1], NAME[t][2]).replace(/[؟?:].*$/, '') + ': ' + res[t][0] + '/' + res[t][1] + '</span>').join('');
      frame('<div class="jend"><div class="big">🏆 ⭐ ' + stars + '</div><h2>' + (o.name ? L('أحسنت يا ', 'Well done, ') + o.name + '!' : L('أحسنت!', 'Well done!')) + '</h2>' +
        '<p class="jq">' + L('جمعتَ', 'You collected') + ' ' + stars + ' ' + L('نجمة من', 'stars out of') + ' ' + total + '</p><div class="jres">' + rows + '</div>' +
        '<div class="jbtns"><button type="button" class="jbig" data-again>🔁 ' + L('رحلة جديدة', 'New journey') + '</button>' + (o.xo ? '<button type="button" class="jbig" data-xo style="background:#E8590C">🎁 ' + L('هدية: XO', 'Gift: XO') + '</button>' : '') +
        '<button type="button" class="jbig alt" data-back>↩ ' + L('الإعدادات', 'Settings') + '</button></div></div>');
      const top = wrap.querySelector('.jtop'); if(top) top.querySelector('.jbar i').style.width = '100%';
      if(!quit){ FX.win(); confetti(60); }
      wrap.querySelector('[data-again]').onclick = () => { Q = plan(); qi = 0; stars = 0; res = {}; show(); };
      wrap.querySelector('[data-back]').onclick = () => o.onExit && o.onExit();
      const xo = wrap.querySelector('[data-xo]'); if(xo) xo.onclick = () => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(240,244,248,.96);display:flex;flex-direction:column;padding:10px;gap:8px';
        d.innerHTML = '<button type="button" class="jbig alt" style="align-self:flex-start">✕ ' + L('رجوع', 'Back') + '</button><iframe src="../games/xo-showdown.html" title="XO" style="flex:1;width:100%;border:0;border-radius:16px;background:#0E1F2E"></iframe>';
        d.querySelector('button').onclick = () => d.remove(); document.body.appendChild(d); };
    }
    const key = e => { if(!document.body.contains(wrap) || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName)) return;
      if(e.key === 'd' || e.key === 'D'){ setPen(!P.on); return; }
      if(e.code === 'Space'){ e.preventDefault(); togglePause(); } else if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ if(qi < Q.length) next(true); } };
    document.addEventListener('keydown', key);

    /* ---------- load: the range + 3 ayat around it (for the choices) ---------- */
    const max = (window.TQQ && TQQ.ayat[o.s - 1]) || o.to, lo = Math.max(1, o.from - 3), hi = Math.min(max, o.to + 3), ks = [];
    for(let a = lo; a <= hi; a++) ks.push(a);
    Promise.all(ks.map(a => ayah(o.s, a).catch(() => null))).then(V => { X = V.filter(Boolean); A = X.filter(v => v.n >= o.from && v.n <= o.to);
      if(!A.length) throw 0;
      return Promise.race([Promise.all([...new Set(X.flatMap(v => v.words.map(w => w.p).concat(v.end ? [v.end.p] : [])))].map(qcf)), new Promise(r => setTimeout(r, 4000))]); })
      .then(() => { Q = plan(); if(!Q.length) throw 0; show(); })
      .catch(() => { wrap.innerHTML = '<div class="jcard"><div class="jq" style="text-align:center;margin-top:100px">⚠️ ' + L('لم تُحمَّل الآيات. تأكد من الإنترنت وحاول مرة أخرى.', 'The ayat did not load. Check the internet and try again.') + '</div><div class="jbtns"><button type="button" class="jbig alt" data-back>↩</button></div></div>'; wrap.querySelector('[data-back]').onclick = () => o.onExit && o.onExit(); });
    return {stop(){ gen++; clearInterval(timer); stopAu(); document.removeEventListener('keydown', key); removeEventListener('resize', fit); cv.remove(); bd.remove(); bar.remove(); }, redraw(){ if(Q[qi]) show(); }};
  }
  window.TQJ = {run};
})();
