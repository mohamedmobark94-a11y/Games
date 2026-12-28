/* «السبورة التفاعلية» — a pen layer over any page + a blank chalkboard / whiteboard.
     <script src="…/assets/tq-board.js"></script>   then   TQBoard.mount({lang: () => 'ar'|'en'|'both'})
   Side toolbar: 🖍️ pen on/off (D or G1), ✏️ pen (pressure), 🖌️ highlighter, 🧽 eraser, 7 colours, ↶ undo, 🗑️ clear,
   🟩 chalkboard, ⬜ whiteboard. Palm rejection when a digital pen is used. TQBoard.clear() wipes the ink (not the board).
   Stickers: the star button (or S) opens 16 stickers; choose one, then tap the page to stamp it with a word of praise. The eraser, undo and clear take stickers off.
   TQStick.cheer(name?, words?) = one big sticker in the middle for a moment; TQStick.stamp(x, y, name) = one that stays. Pictures: assets/img/stick/. */
(function(){
  if(window.TQBoard) return;
  const BASE = (() => { const s = document.currentScript; return s && s.src ? s.src.replace(/tq-board\.js.*$/, '') : '../assets/'; })();
  const ST = window.TQStick = {list: ['star', 'medal', 'trophy', 'crown', 'thumb', 'check', 'heart', 'rocket', 'flower', 'butterfly', 'rainbow', 'moon', 'lantern', 'balloon', 'book', 'chest'], url: n => BASE + 'img/stick/' + n + '.webp', lang: () => 'ar',
    words: [['أحسنت!', 'Well done!'], ['ممتاز!', 'Excellent!'], ['ما شاء الله!', 'Masha’ Allah!'], ['رائع!', 'Wonderful!'], ['بارك الله فيك!', 'May Allah bless you!'], ['عمل جميل!', 'Beautiful work!'], ['أنت بطل!', 'You are a star!'], ['واصل!', 'Keep going!']],
    say(){ const w = ST.words[Math.random() * ST.words.length | 0], l = ST.lang(); return l === 'en' ? w[1] : l === 'both' ? w[0] + '<small>' + w[1] + '</small>' : w[0]; },
    snd(){ try{ const A = ST.ac = ST.ac || new (window.AudioContext || window.webkitAudioContext)(); if(A.state === 'suspended') A.resume(); [660, 880, 1175].forEach((f, i) => { const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + i * .07; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.connect(g).connect(A.destination); o.start(t); o.stop(t + .3); }); }catch(_){} },
    css(){ if(document.getElementById('tqsCss')) return; const s = document.createElement('style'); s.id = 'tqsCss'; s.textContent = '.tqs{position:fixed;z-index:61;width:min(15vh,120px);translate:-50% -50%;pointer-events:none;animation:tqs .5s cubic-bezier(.3,1.7,.5,1)}.tqs img{width:100%;display:block;rotate:var(--r,0deg);filter:drop-shadow(0 6px 8px rgba(20,35,60,.28))}@keyframes tqs{from{scale:2.6;opacity:0}}.tqs-w{position:fixed;z-index:66;translate:-50% -100%;pointer-events:none;background:#fff;color:#1F2A37;border-radius:18px;padding:5px 20px 7px;font:800 1.35rem/1.45 Cairo,system-ui,sans-serif;text-align:center;box-shadow:0 8px 22px rgba(20,35,60,.25);animation:tqw 1.7s both;white-space:nowrap}.tqs-w small,.tqs-big small{direction:ltr;unicode-bidi:isolate}.tqs-w small{display:block;font-size:.72em;color:#5B6B7C}@keyframes tqw{0%{opacity:0;scale:.6}14%{opacity:1;scale:1.08}22%{scale:1}80%{opacity:1}100%{opacity:0;margin-top:-26px}}.tqs-big{position:fixed;inset:0;z-index:66;display:grid;place-content:center;justify-items:center;gap:8px;pointer-events:none;animation:tqb 1.7s both}.tqs-big img{width:min(38vh,46vw,300px);filter:drop-shadow(0 16px 22px rgba(20,35,60,.35));animation:tqs .5s cubic-bezier(.3,1.7,.5,1)}.tqs-big b{background:#fff;color:#1F2A37;border-radius:22px;padding:6px 30px 9px;font:800 min(6vh,2.4rem)/1.4 Cairo,system-ui,sans-serif;text-align:center;box-shadow:0 10px 28px rgba(20,35,60,.28)}.tqs-big small{display:block;font-size:.62em;color:#5B6B7C}@keyframes tqb{80%{opacity:1}100%{opacity:0}}.tqs-p{position:fixed;z-index:67;background:#fff;border-radius:22px;padding:12px;display:grid;grid-template-columns:repeat(4,64px);gap:6px;box-shadow:0 14px 40px rgba(20,35,60,.3)}.tqs-p button{border:3px solid transparent;border-radius:16px;background:#F4F7FB;padding:4px;height:64px;cursor:pointer}.tqs-p button:hover,.tqs-p .on{border-color:#1E78E0}.tqs-p img{width:100%;height:100%;object-fit:contain;display:block}@media(prefers-reduced-motion:reduce){.tqs,.tqs-w,.tqs-big,.tqs-big img{animation-duration:.01s,1.7s}}'; document.head.appendChild(s); },
    word(x, y, h){ ST.css(); const w = document.createElement('div'); w.className = 'tqs-w'; w.innerHTML = h || ST.say(); w.style.cssText = 'left:' + Math.max(110, Math.min(innerWidth - 110, x)) + 'px;top:' + Math.max(60, y) + 'px'; document.body.appendChild(w); setTimeout(() => w.remove(), 1700); },
    stamp(x, y, n){ ST.css(); const d = document.createElement('div'); d.className = 'tqs'; d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--r:' + ((Math.random() * 24 | 0) - 12) + 'deg'; d.innerHTML = '<img alt="" src="' + ST.url(n) + '">'; document.body.appendChild(d); ST.snd(); ST.word(x, y - innerHeight * .08); return d; },
    cheer(n, h){ ST.css(); document.querySelectorAll('.tqs-big').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'tqs-big'; d.innerHTML = '<img alt="" src="' + ST.url(n || ST.list[Math.random() * 10 | 0]) + '"><b>' + (h || ST.say()) + '</b>'; document.body.appendChild(d); ST.snd(); setTimeout(() => d.remove(), 1700); },
    pick(at, on, cur){ ST.css(); const o = document.querySelector('.tqs-p'); if(o){ o.remove(); return; } const d = document.createElement('div'); d.className = 'tqs-p'; d.innerHTML = ST.list.map(n => '<button type="button" data-n="' + n + '" class="' + (n === cur ? 'on' : '') + '" aria-label="' + n + '"><img alt="" src="' + ST.url(n) + '"></button>').join(''); document.body.appendChild(d); const r = at.getBoundingClientRect(), w = d.offsetWidth, h = d.offsetHeight; d.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left > innerWidth / 2 ? r.left - w - 12 : r.right + 12)) + 'px'; d.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top - h / 2)) + 'px'; d.querySelectorAll('button').forEach(b => b.onclick = () => { d.remove(); on(b.dataset.n); }); setTimeout(() => addEventListener('pointerdown', function f(e){ if(d.isConnected && !d.contains(e.target) && !at.contains(e.target)) d.remove(); if(!d.isConnected) removeEventListener('pointerdown', f, true); }, true), 0); }};
  const CSS = `.tqb-ink{position:fixed;inset:0;z-index:60;pointer-events:none;touch-action:none}.tqb-ink.on{pointer-events:auto;cursor:crosshair}
.tqb-board{position:fixed;inset:0;z-index:59;background:#2F5D50;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:22px 22px;box-shadow:inset 0 0 0 14px #A9744F,inset 0 0 0 18px #7E5235}
.tqb-board.white{background:#fff;background-image:linear-gradient(#EEF3F8 1px,transparent 1px),linear-gradient(90deg,#EEF3F8 1px,transparent 1px);background-size:32px 32px;box-shadow:inset 0 0 0 10px #DCE6F0}
.tqb-bar{position:fixed;inset-inline-end:10px;top:50%;transform:translateY(-50%);z-index:65;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #DCE6F0;border-radius:18px;padding:8px;box-shadow:0 10px 28px rgba(31,42,55,.14)}
.tqb-bar button{width:44px;height:44px;border-radius:12px;border:2px solid transparent;background:#F4F7FB;font-size:1.2rem;cursor:pointer;display:grid;place-items:center;padding:0}
.tqb-bar button.on{border-color:#1E78E0;background:#E8F2FF}
.tqb-bar .sw{width:28px;height:28px;border-radius:50%;margin:0 auto;border:3px solid #fff;box-shadow:0 0 0 1px #DCE6F0}.tqb-bar .sw.on{box-shadow:0 0 0 3px #1E78E0}
.tqb-bar hr{border:0;border-top:1px solid #DCE6F0;margin:2px 0;width:100%}
.tqb-bar.min>*:not([data-pt=toggle]):not([data-pt=mag]):not([data-pt=st]){display:none}
.tqb-bar [data-pt=st] img{width:34px;height:34px;object-fit:contain}
@media (max-height:980px) and (min-width:641px){.tqb-bar:not(.min){display:grid;grid-template-columns:44px 44px}.tqb-bar hr{grid-column:1/-1}}
@media (max-width:640px){.tqb-bar{top:auto;bottom:8px;transform:none;flex-direction:row;flex-wrap:wrap;max-width:calc(100vw - 20px)}.tqb-bar button{width:38px;height:38px}}`;
  function mount(o){
    o = o || {}; const T = (ar, en) => { const l = o.lang ? o.lang() : 'ar'; return l === 'en' ? en : l === 'both' ? ar + ' · ' + en : ar; };
    if(!document.getElementById('tqbCss')){ const s = document.createElement('style'); s.id = 'tqbCss'; s.textContent = CSS; document.head.appendChild(s); }
    const P = {on: false, tool: 'pen', color: '#E0524B', board: '', strokes: [], st: 'star'}; ST.lang = o.lang || ST.lang;
    const cv = document.createElement('canvas'); cv.className = 'tqb-ink'; document.body.appendChild(cv);
    const bd = document.createElement('div'); bd.className = 'tqb-board'; bd.hidden = true; document.body.appendChild(bd);
    const bar = document.createElement('div'); bar.className = 'tqb-bar min'; document.body.appendChild(bar);
    const ctx = cv.getContext('2d'); let cur = null, penSeen = false;
    const COLS = ['#E0524B', '#1E78E0', '#1FA463', '#F2A100', '#8E6BE8', '#1F2A37', '#FFFFFF'];
    const fit = () => { const r = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; ctx.setTransform(r, 0, 0, r, 0, 0); paint(); };
    function paint(){ ctx.clearRect(0, 0, innerWidth, innerHeight); P.strokes.forEach(st => { if(st.el) return; ctx.save();
      ctx.globalCompositeOperation = st.tool === 'erase' ? 'destination-out' : 'source-over'; ctx.globalAlpha = st.tool === 'hl' ? .35 : 1; ctx.strokeStyle = st.color; ctx.lineCap = ctx.lineJoin = 'round';
      const w = st.tool === 'hl' ? 22 : st.tool === 'erase' ? 34 : 4; ctx.beginPath(); st.pts.forEach((p, i) => { ctx.lineWidth = st.tool === 'pen' ? w * (.5 + (p.p || .5)) : w; if(!i) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      if(st.pts.length === 1) ctx.lineTo(st.pts[0].x + .1, st.pts[0].y); ctx.stroke(); ctx.restore(); }); }
    const wipe = () => { P.strokes.forEach(s => s.el && s.el.remove()); P.strokes = []; paint(); };
    cv.addEventListener('pointerdown', e => { if(!P.on) return; if(e.pointerType === 'pen') penSeen = true; if(penSeen && e.pointerType === 'touch') return;
      cv.setPointerCapture(e.pointerId); const rub = e.button === 5 || e.button === 2 || (e.buttons & 34), hit = P.strokes.findIndex(s => s.el && Math.hypot(s.x - e.clientX, s.y - e.clientY) < s.el.offsetWidth * .5);
      if(hit >= 0 && (rub || P.tool === 'erase' || P.tool === 'st')){ P.strokes[hit].el.remove(); P.strokes.splice(hit, 1); return; }
      if(P.tool === 'st' && !rub){ P.strokes.push({x: e.clientX, y: e.clientY, el: ST.stamp(e.clientX, e.clientY, P.st)}); return; }   // the pen's own eraser end or side button
      cur = {tool: rub ? 'erase' : P.tool, color: P.tool === 'hl' && P.color === '#FFFFFF' ? '#FFE066' : P.color, pts: [{x: e.clientX, y: e.clientY, p: e.pressure}]}; P.strokes.push(cur); paint(); });
    cv.addEventListener('pointermove', e => { if(!cur) return; let ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if(!ev.length) ev = [e]; ev.forEach(v => cur.pts.push({x: v.clientX, y: v.clientY, p: v.pressure})); paint(); });
    cv.addEventListener('contextmenu', e => e.preventDefault()); const up = () => { cur = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function draw(){
      bar.className = 'tqb-bar' + (P.on ? '' : ' min');
      bar.innerHTML = '<button type="button" data-pt="toggle" class="' + (P.on ? 'on' : '') + '" title="' + T('السبورة والقلم (D)', 'Board & pen (D)') + '">' + (P.on ? '✋' : '🖍️') + '</button>' +
        '<button type="button" data-pt="st" class="' + (P.on && P.tool === 'st' ? 'on' : '') + '" title="' + T('ملصقات التشجيع (S)', 'Reward stickers (S)') + '"><img alt="" src="' + ST.url(P.st) + '"></button>' +
        (window.TQGkeys ? '<button type="button" data-pt="mag" title="' + T('العدسة المكبّرة (G5)', 'Magnifier (G5)') + '">🔍</button>' : '') +
        [['pen', '✏️', 'قلم', 'Pen'], ['hl', '🖌️', 'هايلايتر', 'Highlighter'], ['erase', '🧽', 'ممحاة', 'Eraser']].map(t => '<button type="button" data-pt="' + t[0] + '" class="' + (P.tool === t[0] ? 'on' : '') + '" title="' + T(t[2], t[3]) + '">' + t[1] + '</button>').join('') + '<hr>' +
        COLS.map(c => '<button type="button" class="sw' + (P.color === c ? ' on' : '') + '" data-pc="' + c + '" style="background:' + c + '"></button>').join('') + '<hr>' +
        '<button type="button" data-pt="undo" title="' + T('تراجع', 'Undo') + '">↶</button><button type="button" data-pt="clear" title="' + T('امسح الكل', 'Clear all') + '">🗑️</button>' +
        '<button type="button" data-pt="chalk" class="' + (P.board === 'chalk' ? 'on' : '') + '" title="' + T('سبورة طباشير', 'Chalkboard') + '">🟩</button>' +
        '<button type="button" data-pt="white" class="' + (P.board === 'white' ? 'on' : '') + '" title="' + T('سبورة بيضاء', 'Whiteboard') + '">⬜</button>';
      bar.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { const t = b.dataset.pt;
        if(t === 'toggle') set(!P.on); else if(t === 'mag') window.TQGkeys.g5(); else if(t === 'st') stick(b); else if(t === 'undo'){ const z = P.strokes.pop(); if(z && z.el) z.el.remove(); paint(); } else if(t === 'clear') wipe();
        else if(t === 'chalk' || t === 'white'){ P.board = P.board === t ? '' : t; bd.hidden = !P.board; bd.className = 'tqb-board' + (P.board === 'white' ? ' white' : '');
          if(P.board){ wipe(); P.tool = 'pen'; if(t === 'chalk' && P.color === '#1F2A37') P.color = '#FFFFFF'; if(t === 'white' && P.color === '#FFFFFF') P.color = '#1F2A37'; set(true); } else draw(); }
        else { P.tool = t; set(true); } });
      bar.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => { P.color = b.dataset.pc; if(P.tool === 'erase') P.tool = 'pen'; set(true); });
    }
    const stick = b => ST.pick(b, n => { P.st = n; P.tool = 'st'; set(true); }, P.st);
    function set(on){ if(!on && P.tool === 'st') P.tool = 'pen'; P.on = on; cv.classList.toggle('on', on); if(!on && P.board){ P.board = ''; bd.hidden = true; } draw(); }
    fit(); addEventListener('resize', fit); draw();
    window.TQG = Object.assign(window.TQG || {}, {g1(){ set(!P.on); return P.on; }, g2(){ const A = ['pen', 'hl', 'erase']; P.tool = A[(A.indexOf(P.tool) + 1) % 3]; set(true); }});
    addEventListener('keydown', e => { if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName)) return; if(e.ctrlKey || e.metaKey || e.altKey) return; if(/^d$/i.test(e.key) || e.code === 'KeyD') set(!P.on); else if(e.code === 'KeyS') stick(bar.querySelector('[data-pt=st]')); });
    const api = {toggle: set, clear(){ if(!P.board) wipe(); else P.strokes = P.strokes.filter(z => z.el ? (z.el.remove(), false) : true); }, redraw: draw, get on(){ return P.on; }};
    TQBoard.clear = () => api.clear(); return api;
  }
  window.TQBoard = {mount};
})();
