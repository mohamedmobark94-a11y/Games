/* «السبورة التفاعلية» — a pen layer over any page + a blank chalkboard / whiteboard.
     <script src="…/assets/tq-board.js"></script>   then   TQBoard.mount({lang: () => 'ar'|'en'|'both'})
   Side toolbar: 🖍️ pen on/off (D or G1), ✏️ pen (pressure), 🖌️ highlighter, 🧽 eraser, 7 colours, ↶ undo, 🗑️ clear,
   🟩 chalkboard, ⬜ whiteboard. Palm rejection when a digital pen is used. TQBoard.clear() wipes the ink (not the board). */
(function(){
  if(window.TQBoard) return;
  const CSS = `.tqb-ink{position:fixed;inset:0;z-index:60;pointer-events:none;touch-action:none}.tqb-ink.on{pointer-events:auto;cursor:crosshair}
.tqb-board{position:fixed;inset:0;z-index:59;background:#2F5D50;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:22px 22px;box-shadow:inset 0 0 0 14px #A9744F,inset 0 0 0 18px #7E5235}
.tqb-board.white{background:#fff;background-image:linear-gradient(#EEF3F8 1px,transparent 1px),linear-gradient(90deg,#EEF3F8 1px,transparent 1px);background-size:32px 32px;box-shadow:inset 0 0 0 10px #DCE6F0}
.tqb-bar{position:fixed;inset-inline-end:10px;top:50%;transform:translateY(-50%);z-index:65;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #DCE6F0;border-radius:18px;padding:8px;box-shadow:0 10px 28px rgba(31,42,55,.14)}
.tqb-bar button{width:44px;height:44px;border-radius:12px;border:2px solid transparent;background:#F4F7FB;font-size:1.2rem;cursor:pointer;display:grid;place-items:center;padding:0}
.tqb-bar button.on{border-color:#1E78E0;background:#E8F2FF}
.tqb-bar .sw{width:28px;height:28px;border-radius:50%;margin:0 auto;border:3px solid #fff;box-shadow:0 0 0 1px #DCE6F0}.tqb-bar .sw.on{box-shadow:0 0 0 3px #1E78E0}
.tqb-bar hr{border:0;border-top:1px solid #DCE6F0;margin:2px 0;width:100%}
.tqb-bar.min>*:not([data-pt=toggle]):not([data-pt=mag]){display:none}
@media (max-width:640px){.tqb-bar{top:auto;bottom:8px;transform:none;flex-direction:row;flex-wrap:wrap;max-width:calc(100vw - 20px)}.tqb-bar button{width:38px;height:38px}}`;
  function mount(o){
    o = o || {}; const T = (ar, en) => { const l = o.lang ? o.lang() : 'ar'; return l === 'en' ? en : l === 'both' ? ar + ' · ' + en : ar; };
    if(!document.getElementById('tqbCss')){ const s = document.createElement('style'); s.id = 'tqbCss'; s.textContent = CSS; document.head.appendChild(s); }
    const P = {on: false, tool: 'pen', color: '#E0524B', board: '', strokes: []};
    const cv = document.createElement('canvas'); cv.className = 'tqb-ink'; document.body.appendChild(cv);
    const bd = document.createElement('div'); bd.className = 'tqb-board'; bd.hidden = true; document.body.appendChild(bd);
    const bar = document.createElement('div'); bar.className = 'tqb-bar min'; document.body.appendChild(bar);
    const ctx = cv.getContext('2d'); let cur = null, penSeen = false;
    const COLS = ['#E0524B', '#1E78E0', '#1FA463', '#F2A100', '#8E6BE8', '#1F2A37', '#FFFFFF'];
    const fit = () => { const r = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; ctx.setTransform(r, 0, 0, r, 0, 0); paint(); };
    function paint(){ ctx.clearRect(0, 0, innerWidth, innerHeight); P.strokes.forEach(st => { ctx.save();
      ctx.globalCompositeOperation = st.tool === 'erase' ? 'destination-out' : 'source-over'; ctx.globalAlpha = st.tool === 'hl' ? .35 : 1; ctx.strokeStyle = st.color; ctx.lineCap = ctx.lineJoin = 'round';
      const w = st.tool === 'hl' ? 22 : st.tool === 'erase' ? 34 : 4; ctx.beginPath(); st.pts.forEach((p, i) => { ctx.lineWidth = st.tool === 'pen' ? w * (.5 + (p.p || .5)) : w; if(!i) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      if(st.pts.length === 1) ctx.lineTo(st.pts[0].x + .1, st.pts[0].y); ctx.stroke(); ctx.restore(); }); }
    cv.addEventListener('pointerdown', e => { if(!P.on) return; if(e.pointerType === 'pen') penSeen = true; if(penSeen && e.pointerType === 'touch') return;
      cv.setPointerCapture(e.pointerId); const rub = e.button === 5 || e.button === 2 || (e.buttons & 34);   // the pen's own eraser end or side button
      cur = {tool: rub ? 'erase' : P.tool, color: P.tool === 'hl' && P.color === '#FFFFFF' ? '#FFE066' : P.color, pts: [{x: e.clientX, y: e.clientY, p: e.pressure}]}; P.strokes.push(cur); paint(); });
    cv.addEventListener('pointermove', e => { if(!cur) return; let ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if(!ev.length) ev = [e]; ev.forEach(v => cur.pts.push({x: v.clientX, y: v.clientY, p: v.pressure})); paint(); });
    cv.addEventListener('contextmenu', e => e.preventDefault()); const up = () => { cur = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function draw(){
      bar.className = 'tqb-bar' + (P.on ? '' : ' min');
      bar.innerHTML = '<button type="button" data-pt="toggle" class="' + (P.on ? 'on' : '') + '" title="' + T('السبورة والقلم (D)', 'Board & pen (D)') + '">' + (P.on ? '✋' : '🖍️') + '</button>' +
        (window.TQGkeys ? '<button type="button" data-pt="mag" title="' + T('العدسة المكبّرة (G5)', 'Magnifier (G5)') + '">🔍</button>' : '') +
        [['pen', '✏️', 'قلم', 'Pen'], ['hl', '🖌️', 'هايلايتر', 'Highlighter'], ['erase', '🧽', 'ممحاة', 'Eraser']].map(t => '<button type="button" data-pt="' + t[0] + '" class="' + (P.tool === t[0] ? 'on' : '') + '" title="' + T(t[2], t[3]) + '">' + t[1] + '</button>').join('') + '<hr>' +
        COLS.map(c => '<button type="button" class="sw' + (P.color === c ? ' on' : '') + '" data-pc="' + c + '" style="background:' + c + '"></button>').join('') + '<hr>' +
        '<button type="button" data-pt="undo" title="' + T('تراجع', 'Undo') + '">↶</button><button type="button" data-pt="clear" title="' + T('امسح الكل', 'Clear all') + '">🗑️</button>' +
        '<button type="button" data-pt="chalk" class="' + (P.board === 'chalk' ? 'on' : '') + '" title="' + T('سبورة طباشير', 'Chalkboard') + '">🟩</button>' +
        '<button type="button" data-pt="white" class="' + (P.board === 'white' ? 'on' : '') + '" title="' + T('سبورة بيضاء', 'Whiteboard') + '">⬜</button>';
      bar.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { const t = b.dataset.pt;
        if(t === 'toggle') set(!P.on); else if(t === 'mag') window.TQGkeys.g5(); else if(t === 'undo'){ P.strokes.pop(); paint(); } else if(t === 'clear'){ P.strokes = []; paint(); }
        else if(t === 'chalk' || t === 'white'){ P.board = P.board === t ? '' : t; bd.hidden = !P.board; bd.className = 'tqb-board' + (P.board === 'white' ? ' white' : '');
          if(P.board){ P.strokes = []; paint(); P.tool = 'pen'; if(t === 'chalk' && P.color === '#1F2A37') P.color = '#FFFFFF'; if(t === 'white' && P.color === '#FFFFFF') P.color = '#1F2A37'; set(true); } else draw(); }
        else { P.tool = t; set(true); } });
      bar.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => { P.color = b.dataset.pc; if(P.tool === 'erase') P.tool = 'pen'; set(true); });
    }
    function set(on){ P.on = on; cv.classList.toggle('on', on); if(!on && P.board){ P.board = ''; bd.hidden = true; } draw(); }
    fit(); addEventListener('resize', fit); draw();
    window.TQG = Object.assign(window.TQG || {}, {g1(){ set(!P.on); return P.on; }, g2(){ const A = ['pen', 'hl', 'erase']; P.tool = A[(A.indexOf(P.tool) + 1) % 3]; set(true); }});
    addEventListener('keydown', e => { if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName)) return; if((e.key === 'd' || e.key === 'D') && !e.ctrlKey && !e.metaKey) set(!P.on); });
    return {toggle: set, clear(){ if(!P.board){ P.strokes = []; paint(); } }, redraw: draw, get on(){ return P.on; }};
  }
  window.TQBoard = {mount};
})();
