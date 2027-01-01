/* ✍️ TQInk — the interactive whiteboard over a page (objects, not pixels, so everything can be erased, moved and saved).
   TQInk.mount({stage, lang: () => 'ar'|'en'|'both', views: () => [{id: 'p', x, y, s}], store: {load(key), save(key, data)}, onTool(t)})
     views(): the visible surfaces; a surface maps page units (the page is 1000 units wide) to stage pixels: px = x + X * s. So the ink stays
     on its word when the page is zoomed, moved or opened on another screen. 'p' = the book page, 'b' = the blank board beside it.
   Tools: hand · select · pen (pressure) · highlighter · laser · eraser (part / whole) · shapes · text · note · sticker / ḥarakāt · picture (file, paste, drop) · cover.
   A digital pen: its own eraser end or its side button erases, whatever the tool; once a pen is used, fingers move the page (palm rejection).
   API: setKey(k) · repaint() · tool · set(tool) · clear() · undo() · redo() · addImage(src) · penSeen · busy · close()
   More than one board: the keys (D P H E …), paste and the XP-Pen buttons (TQG) go to the newest open one; close() gives them back (the word window of the book over the page). */
(function(){
  if(window.TQInk) return;
  const BASE = ((document.currentScript && document.currentScript.src) || '').replace(/[^/]*$/, '');
  const CSS = `
.tqi-cv{position:absolute;inset:0;z-index:30;pointer-events:none;touch-action:none}
.tqi-top.on{pointer-events:auto}
.tqi-rail{position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:60;display:flex;flex-direction:column;gap:2px;padding:6px;background:#fff;border-radius:18px;box-shadow:0 8px 28px rgba(31,42,55,.2);max-height:calc(100% - 12px);overflow-y:auto;scrollbar-width:none;direction:ltr}
.tqi-rail::-webkit-scrollbar{display:none}
.tqi-rail button{flex:0 0 auto;width:42px;height:42px;border:0;border-radius:12px;background:none;color:#33475B;display:grid;place-items:center;padding:0;cursor:pointer;position:relative}
.tqi-rail button:hover{background:#F1F5F9}.tqi-rail button.on{background:var(--p,#127F7C);color:#fff}.tqi-rail button:disabled{opacity:.3}
.tqi-rail button:focus-visible,.tqi-pop button:focus-visible{outline:3px solid #FFB547;outline-offset:1px}
.tqi-rail svg,.tqi-pop svg,.tqi-sel svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.tqi-rail .dot{position:absolute;right:4px;bottom:4px;width:11px;height:11px;border-radius:50%;border:2px solid #fff}
.tqi-rail hr{width:80%;border:0;border-top:1px solid #E3E9F1;margin:3px auto}
@media(max-height:760px){.tqi-rail button{width:38px;height:36px}.tqi-rail svg{width:21px;height:21px}}
.tqi-pop{position:absolute;left:70px;z-index:61;background:#fff;border-radius:18px;box-shadow:0 10px 32px rgba(31,42,55,.24);padding:10px;width:236px;font:700 14px/1.5 Cairo,system-ui,sans-serif;color:#33475B;max-height:calc(100% - 20px);overflow:auto}
.tqi-pop h5{margin:2px 0 6px;font:800 14px Cairo,system-ui,sans-serif}
.tqi-row{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.tqi-row button{border:2px solid #E3E9F1;background:#fff;border-radius:12px;min-width:44px;height:44px;padding:0 8px;cursor:pointer;font:800 14px Cairo,system-ui,sans-serif;color:#33475B;display:grid;place-items:center}
.tqi-row button.on{border-color:var(--p,#127F7C);background:var(--p2,#E4F4F3)}
.tqi-row .c{min-width:0;width:34px;height:34px;border-radius:50%;padding:0;border:3px solid #fff;box-shadow:0 0 0 1.5px #CBD5E1}
.tqi-row .c.on{box-shadow:0 0 0 3px var(--p,#127F7C)}
.tqi-row .sz i{display:block;border-radius:99px;background:currentColor}
.tqi-row .st{width:48px;height:48px;padding:3px}.tqi-row .st img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.tqi-row .hr{font:700 26px/1 Amiri,serif;padding-top:6px}
.tqi-sel{position:absolute;z-index:62;display:flex;gap:2px;background:#fff;border-radius:14px;box-shadow:0 8px 24px rgba(31,42,55,.25);padding:4px;transform:translate(-50%,0);direction:ltr}
.tqi-sel button{width:40px;height:40px;border:0;border-radius:10px;background:none;cursor:pointer;display:grid;place-items:center;color:#33475B}.tqi-sel button:hover{background:#F1F5F9}.tqi-sel .del{color:#C0392B}
.tqi-ta{position:absolute;z-index:63;border:2px dashed var(--p,#127F7C);background:#ffffffee;border-radius:8px;outline:0;resize:none;overflow:hidden;padding:0 6px;margin:0;font-family:Amiri,Cairo,serif;font-weight:700;line-height:1.6;user-select:text;-webkit-user-select:text}
.tqi-drop{outline:5px dashed var(--p,#127F7C);outline-offset:-10px}`;
  const I = {
    hand: '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-6.500a1.500 1.500 0 0 1 3 0V11m0-4.500a1.500 1.500 0 0 1 3 0V12m0-2.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.500a6 6 0 0 1-5-2.700L4.300 14a1.600 1.600 0 0 1 2.600-1.800L8 13.500"/>',
    select: '<path d="M5 3l6 17 2.500-7L20 10.500z"/>',
    pen: '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500z"/><path d="M14.500 6l3 3"/>',
    hl: '<path d="M9 14l-3 3v3h4l2-2m-3-4l8.500-9.500 4 4L12 18m-3-4l3 4"/>',
    laser: '<circle cx="7" cy="17" r="3" fill="currentColor"/><path d="M11 13l8-8M13 17h4M7 11V7"/>',
    erase: '<path d="M8.500 19.500h11M4.500 15.500l9-10a2 2 0 0 1 2.800-.1l3.600 3.300a2 2 0 0 1 .1 2.800l-7.300 8H8z"/><path d="M9.500 10l6.500 6"/>',
    shape: '<rect x="3.500" y="3.500" width="11" height="11" rx="1.500"/><circle cx="15" cy="15" r="5.500"/>',
    text: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
    note: '<path d="M4 4h16v10l-6 6H4z"/><path d="M20 14h-6v6M8 9h8M8 13h3"/>',
    stamp: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/>',
    image: '<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="M4 17l5-4 3.500 3 3-2.500 4.500 4"/>',
    cover: '<path d="M3 3l18 18M10.600 6.100A9.700 9.700 0 0 1 21 12a13 13 0 0 1-2.200 2.900M6.500 7.500A13 13 0 0 0 3 12c2 3.700 5.300 6 9 6a9 9 0 0 0 3.800-.9"/>',
    undo: '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>', redo: '<path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/>',
    clear: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>', front: '<path d="M12 20V5M6 11l6-6 6 6"/>', edit: '<path d="M4 20l1-4.500L16.500 4l3 3L8 18.500z"/>',
    line: '<path d="M5 19L19 5"/>', arrow: '<path d="M5 19L19 5M10 5h9v9"/>', rect: '<rect x="4" y="6" width="16" height="12" rx="1"/>', oval: '<ellipse cx="12" cy="12" rx="9" ry="6.500"/>'
  };
  const svg = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>';
  const COLS = ['#E0524B', '#1E78E0', '#1FA463', '#F2A100', '#8E6BE8', '#D9579B', '#1F2A37', '#FFFFFF'], HLC = ['#FFE14D', '#8DF0A6', '#8FD8FF', '#FFB3D9', '#FFC98A'], NOTE = ['#FFF3B0', '#CDEFD8', '#CFE6FF', '#FFD9E8'];
  const TOOLS = [['hand', 'تحريك وضغط', 'Hand (tap & move)'], ['select', 'تحديد ونقل', 'Select & move'], ['pen', 'قلم', 'Pen'], ['hl', 'هايلايتر', 'Highlighter'], ['erase', 'ممحاة', 'Eraser'], ['laser', 'مؤشّر ليزر', 'Laser'],
    ['shape', 'أشكال', 'Shapes'], ['text', 'نص', 'Text'], ['note', 'ورقة ملاحظة', 'Sticky note'], ['stamp', 'ملصقات وحركات', 'Stickers & ḥarakāt'], ['image', 'أضف صورة', 'Add a picture'], ['cover', 'غطاء (اضغط ليكشف)', 'Cover (tap to reveal)']];
  const STK = ['star', 'trophy', 'medal', 'heart', 'book', 'pencil', 'bulb', 'check', 'target', 'rocket', 'lantern', 'question'];
  const HAR = ['◌َ', '◌ِ', '◌ُ', '◌ْ', '◌ّ', '◌ً', '◌ٍ', '◌ٌ', '◌ٰ', '◌ٓ'], WRD = ['أحسنت', 'ممتاز', 'انتبه', 'كرّر', '✓', '✗', '؟'];
  const uid = () => Math.random().toString(36).slice(2, 9), isAr = t => /[\u0600-\u06FF]/.test(t);
  const segD = (px, py, a, b, c, d) => { const vx = c - a, vy = d - b, l = vx * vx + vy * vy, t = l ? Math.max(0, Math.min(1, ((px - a) * vx + (py - b) * vy) / l)) : 0; return Math.hypot(px - a - t * vx, py - b - t * vy); };

  const LIVE = [], topB = () => LIVE[LIVE.length - 1];
  window.TQG = Object.assign(window.TQG || {}, {g1(){ const t = topB(); return t ? t.g1() : false; }, g2(){ const t = topB(); if(t) t.g2(); }});
  function mount(o){
    const st = o.stage, T = (ar, en) => { const l = o.lang ? o.lang() : 'ar'; return l === 'en' ? en : l === 'both' ? ar + ' · ' + en : ar; };
    if(!document.getElementById('tqiCss')){ const s = document.createElement('style'); s.id = 'tqiCss'; s.textContent = CSS; document.head.appendChild(s); }
    const mk = (tag, cls) => { const e = document.createElement(tag); e.className = cls; st.appendChild(e); return e; };
    const base = mk('canvas', 'tqi-cv'), live = mk('canvas', 'tqi-cv tqi-top'), rail = mk('div', 'tqi-rail'); let pop = null, selBar = null, ta = null;
    const bx = base.getContext('2d'), lx = live.getContext('2d');
    const pref = Object.assign({pen: '#E0524B', hl: '#FFE14D', size: 1, hsize: 1, esize: 1, emode: 'part', shape: 'arrow', note: '#FFF3B0', stamp: 's:star', cover: '#FFC971'}, (() => { try{ return JSON.parse(localStorage.getItem('tqi-pref')) || {}; }catch(_){ return {}; } })());
    const keep = () => { try{ localStorage.setItem('tqi-pref', JSON.stringify(pref)); }catch(_){} };
    let objs = [], hist = [], fut = [], key = null, tool = 'hand', sel = [], cur = null, penSeen = false, touches = new Set(), trail = [], raf = 0, saveT = 0, dirty = false, hover = null, loading = 0;
    const W = {pen: [2.5, 5, 10], hl: [14, 24, 40], er: [9, 20, 42]};

    /* ---- pictures ---- */
    const IMG = {}; const url = s => s.startsWith('st:') ? BASE + 'img/stickers/' + s.slice(3) + '.png' : s;
    const pic = s => { if(!IMG[s]){ const i = IMG[s] = new Image(); i.onload = () => repaint(); i.src = url(s); } return IMG[s]; };

    /* ---- geometry (page units) ---- */
    const font = (fs, bold) => (bold === false ? '400 ' : '700 ') + fs + 'px Amiri, Cairo, serif';
    function layoutText(ob){ bx.save(); bx.setTransform(1, 0, 0, 1, 0, 0); bx.font = font(ob.fs); let L = [];
      String(ob.text).split('\n').forEach(p => { if(!ob.wrap){ L.push(p); return; } let line = ''; p.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if(bx.measureText(t).width > ob.wrap - 20 && line){ L.push(line); line = w; } else line = t; }); L.push(line); });
      ob._l = L; ob.w = ob.wrap || Math.max(12, ...L.map(l => bx.measureText(l).width)) + 4; ob.h = Math.max(ob.minh || 0, L.length * ob.fs * 1.6 + (ob.wrap ? 16 : 0)); bx.restore(); }
    function box(ob){
      if(ob.t === 's'){ if(!ob._b){ let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for(let i = 0; i < ob.p.length; i += 3){ a = Math.min(a, ob.p[i]); c = Math.max(c, ob.p[i]); b = Math.min(b, ob.p[i + 1]); d = Math.max(d, ob.p[i + 1]); } const h = ob.w / 2; ob._b = [a - h, b - h, c + h, d + h]; } return ob._b; }
      if(ob.t === 'sh') return [Math.min(ob.x1, ob.x2) - ob.w, Math.min(ob.y1, ob.y2) - ob.w, Math.max(ob.x1, ob.x2) + ob.w, Math.max(ob.y1, ob.y2) + ob.w];
      if(ob.t === 'tx' && !ob._l) layoutText(ob); return [ob.x, ob.y, ob.x + ob.w, ob.y + ob.h]; }
    function hit(ob, x, y, r){ const b = box(ob); if(x < b[0] - r || y < b[1] - r || x > b[2] + r || y > b[3] + r) return false;
      if(ob.t === 's'){ const p = ob.p, q = r + ob.w / 2; if(p.length === 3) return Math.hypot(x - p[0], y - p[1]) <= q; for(let i = 3; i < p.length; i += 3) if(segD(x, y, p[i - 3], p[i - 2], p[i], p[i + 1]) <= q) return true; return false; }
      if(ob.t === 'sh'){ const q = r + ob.w / 2; if(ob.k === 'line' || ob.k === 'arrow') return segD(x, y, ob.x1, ob.y1, ob.x2, ob.y2) <= q;
        if(ob.k === 'rect') return [[ob.x1, ob.y1, ob.x2, ob.y1], [ob.x2, ob.y1, ob.x2, ob.y2], [ob.x2, ob.y2, ob.x1, ob.y2], [ob.x1, ob.y2, ob.x1, ob.y1]].some(s => segD(x, y, ...s) <= q);
        const rx = Math.abs(ob.x2 - ob.x1) / 2 || 1, ry = Math.abs(ob.y2 - ob.y1) / 2 || 1, k = Math.hypot((x - (ob.x1 + ob.x2) / 2) / rx, (y - (ob.y1 + ob.y2) / 2) / ry); return Math.abs(k - 1) * Math.min(rx, ry) <= q; }
      return true; }
    const top = (v, x, y, r, f) => { for(let i = objs.length - 1; i >= 0; i--){ const ob = objs[i]; if(ob.v === v && (!f || f(ob)) && hit(ob, x, y, r)) return ob; } return null; };
    function moved(ob, dx, dy){ const n = Object.assign({}, ob); delete n._b; if(ob.t === 's') n.p = ob.p.map((v, i) => i % 3 === 0 ? v + dx : i % 3 === 1 ? v + dy : v); else if(ob.t === 'sh'){ n.x1 += dx; n.x2 += dx; n.y1 += dy; n.y2 += dy; } else { n.x += dx; n.y += dy; } return n; }
    function scaled(ob, ox, oy, k){ const n = Object.assign({}, ob), X = v => ox + (v - ox) * k, Y = v => oy + (v - oy) * k; delete n._b; delete n._l;
      if(ob.t === 's'){ n.p = ob.p.map((v, i) => i % 3 === 0 ? X(v) : i % 3 === 1 ? Y(v) : v); n.w = ob.w * k; } else if(ob.t === 'sh'){ n.x1 = X(ob.x1); n.x2 = X(ob.x2); n.y1 = Y(ob.y1); n.y2 = Y(ob.y2); }
      else { n.x = X(ob.x); n.y = Y(ob.y); if(ob.t === 'tx'){ n.fs = ob.fs * k; if(ob.wrap) n.wrap = ob.wrap * k; if(ob.minh) n.minh = ob.minh * k; layoutText(n); } else { n.w = ob.w * k; n.h = ob.h * k; } } return n; }

    /* ---- drawing ---- */
    function ink(c, ob, from){ const p = ob.p; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = ob.c;
      if(ob.k === 'hl'){ c.save(); c.globalAlpha = .42; c.lineWidth = ob.w; c.beginPath(); c.moveTo(p[0], p[1]); if(p.length === 3) c.lineTo(p[0] + .1, p[1]); for(let i = 3; i < p.length - 3; i += 3) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 3]) / 2, (p[i + 1] + p[i + 4]) / 2); if(p.length > 3) c.lineTo(p[p.length - 3], p[p.length - 2]); c.stroke(); c.restore(); return; }
      if(p.length === 3){ c.beginPath(); c.arc(p[0], p[1], ob.w * p[2] / 2 + .3, 0, 7); c.fill(); return; }
      let mx = p[0], my = p[1]; for(let i = 3; i < p.length; i += 3){ const last = i === p.length - 3, ex = last ? p[i] : (p[i - 3] + p[i]) / 2, ey = last ? p[i + 1] : (p[i - 2] + p[i + 1]) / 2;
        c.lineWidth = ob.w * (p[i - 1] + p[i + 2]) / 2; c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(p[i - 3], p[i - 2], ex, ey); c.stroke(); mx = ex; my = ey; } }
    function draw(c, ob){
      if(ob.t === 's') return ink(c, ob);
      if(ob.t === 'sh'){ c.strokeStyle = c.fillStyle = ob.c; c.lineWidth = ob.w; c.lineCap = c.lineJoin = 'round'; c.beginPath();
        if(ob.k === 'rect') c.rect(Math.min(ob.x1, ob.x2), Math.min(ob.y1, ob.y2), Math.abs(ob.x2 - ob.x1), Math.abs(ob.y2 - ob.y1));
        else if(ob.k === 'oval') c.ellipse((ob.x1 + ob.x2) / 2, (ob.y1 + ob.y2) / 2, Math.abs(ob.x2 - ob.x1) / 2, Math.abs(ob.y2 - ob.y1) / 2, 0, 0, 7);
        else { c.moveTo(ob.x1, ob.y1); c.lineTo(ob.x2, ob.y2); if(ob.k === 'arrow'){ const a = Math.atan2(ob.y2 - ob.y1, ob.x2 - ob.x1), h = 10 + ob.w * 2.4; [a + 2.6, a - 2.6].forEach(q => { c.moveTo(ob.x2, ob.y2); c.lineTo(ob.x2 + Math.cos(q) * h, ob.y2 + Math.sin(q) * h); }); } }
        c.stroke(); return; }
      if(ob.t === 'im'){ const i = pic(ob.src); if(i.complete && i.naturalWidth) c.drawImage(i, ob.x, ob.y, ob.w, ob.h); return; }
      if(ob.t === 'cv'){ c.save(); if(ob.open){ c.globalAlpha = .8; c.setLineDash([8, 7]); c.strokeStyle = ob.c; c.lineWidth = 3; c.strokeRect(ob.x, ob.y, ob.w, ob.h); } else { c.fillStyle = ob.c; c.beginPath(); c.roundRect ? c.roundRect(ob.x, ob.y, ob.w, ob.h, Math.min(10, ob.w / 4, ob.h / 4)) : c.rect(ob.x, ob.y, ob.w, ob.h); c.fill(); c.clip(); c.strokeStyle = '#ffffff55'; c.lineWidth = 6; for(let q = -ob.h; q < ob.w; q += 24){ c.beginPath(); c.moveTo(ob.x + q, ob.y + ob.h); c.lineTo(ob.x + q + ob.h, ob.y); c.stroke(); }
          const f = Math.min(ob.h * .7, ob.w * .7, 60); c.fillStyle = '#ffffffee'; c.font = '800 ' + f + 'px Cairo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('؟', ob.x + ob.w / 2, ob.y + ob.h / 2); } c.restore(); return; }
      if(ob.t === 'tx'){ if(!ob._l) layoutText(ob); if(ob._edit) return; c.save(); if(ob.bg){ c.shadowColor = 'rgba(31,42,55,.25)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.fillStyle = ob.bg; c.fillRect(ob.x, ob.y, ob.w, ob.h); c.shadowColor = 'transparent'; }
        c.font = font(ob.fs); c.fillStyle = ob.c; c.textBaseline = 'middle'; const m = ob.wrap ? 10 : 2;
        ob._l.forEach((l, i) => { const r = isAr(l); c.direction = r ? 'rtl' : 'ltr'; c.textAlign = r ? 'right' : 'left'; c.fillText(l, r ? ob.x + ob.w - m : ob.x + m, ob.y + (ob.wrap ? 8 : 0) + ob.fs * (.8 + i * 1.6)); }); c.restore(); } }
    let dpr = 1;
    const V = () => o.views(), vw = id => V().find(v => v.id === id);
    const tf = (c, v) => c.setTransform(dpr * v.s, 0, 0, dpr * v.s, dpr * v.x, dpr * v.y);
    const wipe = c => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, base.width, base.height); };
    function clipTo(c, v){ if(!v.clip) return; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.beginPath(); c.rect(...v.clip); c.clip(); }
    function repaint(){ const w = st.clientWidth, h = st.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); [base, live].forEach(c => { if(c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)){ c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = w + 'px'; c.style.height = h + 'px'; } });
      wipe(bx); V().forEach(v => { bx.save(); clipTo(bx, v); tf(bx, v); objs.forEach(ob => { if(ob.v === v.id) draw(bx, ob); }); bx.restore(); }); paintLive(); }
    function selBox(){ const a = objs.filter(q => sel.includes(q.id)); if(!a.length) return null; const b = a.map(box); return {v: a[0].v, a, b: [Math.min(...b.map(q => q[0])), Math.min(...b.map(q => q[1])), Math.max(...b.map(q => q[2])), Math.max(...b.map(q => q[3]))]}; }
    const later = () => { if(!raf) raf = requestAnimationFrame(() => { raf = 0; paintLive(); }); };
    function paintLive(){ wipe(lx);
      if(cur && cur.ob){ const v = vw(cur.ob.v); if(v){ lx.save(); clipTo(lx, v); tf(lx, v); draw(lx, cur.ob); lx.restore(); } }
      lx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if(cur && cur.mq){ lx.strokeStyle = '#1E78E0'; lx.fillStyle = '#1E78E01c'; lx.lineWidth = 1.5; lx.setLineDash([6, 5]); const m = cur.mq; lx.fillRect(m[0], m[1], m[2] - m[0], m[3] - m[1]); lx.strokeRect(m[0], m[1], m[2] - m[0], m[3] - m[1]); lx.setLineDash([]); }
      const S = selBox(), v = S && vw(S.v); if(v){ const X = v.x + S.b[0] * v.s - 5, Y = v.y + S.b[1] * v.s - 5, X2 = v.x + S.b[2] * v.s + 5, Y2 = v.y + S.b[3] * v.s + 5; lx.strokeStyle = '#1E78E0'; lx.lineWidth = 2; lx.strokeRect(X, Y, X2 - X, Y2 - Y); lx.fillStyle = '#fff'; [[X, Y], [X2, Y], [X2, Y2], [X, Y2]].forEach(p => { lx.beginPath(); lx.arc(p[0], p[1], 8, 0, 7); lx.fill(); lx.stroke(); }); }
      placeSel(S, v);
      const now = performance.now(); trail = trail.filter(p => now - p.t < 900); if(trail.length){ for(let i = 1; i < trail.length; i++){ const a = trail[i - 1], b = trail[i]; if(b.n) continue; const f = 1 - (now - b.t) / 900; lx.lineCap = 'round'; lx.strokeStyle = 'rgba(255,45,45,' + f * .9 + ')'; lx.lineWidth = 3 + 5 * f; lx.beginPath(); lx.moveTo(a.x, a.y); lx.lineTo(b.x, b.y); lx.stroke(); } later(); }
      if(tool === 'laser' && hover){ lx.fillStyle = '#FF2D2D'; lx.shadowColor = '#FF2D2D'; lx.shadowBlur = 14; lx.beginPath(); lx.arc(hover.x, hover.y, 7, 0, 7); lx.fill(); lx.shadowBlur = 0; }
      if((tool === 'erase' || (cur && cur.k === 'erase')) && hover){ const q = V()[0], r = W.er[pref.esize] * (q ? q.s / Z(q) : 1); lx.beginPath(); lx.arc(hover.x, hover.y, Math.max(6, r), 0, 7); lx.fillStyle = 'rgba(255,255,255,.55)'; lx.fill(); lx.strokeStyle = '#33475B'; lx.lineWidth = 1.5; lx.stroke(); } }

    /* ---- history + saving ---- */
    const clean = a => a.map(q => { const n = {}; for(const k in q) if(k[0] !== '_') n[k] = q[k]; return n; });
    function flush(){ clearTimeout(saveT); if(dirty && key !== null && o.store){ dirty = false; o.store.save(key, {at: Date.now(), objs: clean(objs)}); } }
    function changed(){ dirty = true; clearTimeout(saveT); saveT = setTimeout(flush, 700); rails(); }
    const snap = () => { hist.push(objs); if(hist.length > 80) hist.shift(); fut = []; };
    const put = a => { objs = a; repaint(); changed(); };
    const add = ob => { snap(); put(objs.concat([ob])); };
    function undo(){ if(!hist.length) return; fut.push(objs); sel = []; put(hist.pop()); }
    function redo(){ if(!fut.length) return; hist.push(objs); sel = []; put(fut.pop()); }
    function clear(){ const vis = V().map(v => v.id); if(!objs.some(q => vis.includes(q.v))) return; snap(); sel = []; put(objs.filter(q => !vis.includes(q.v))); }
    async function setKey(k){ if(k === key) return repaint(); endText(); flush(); key = k; objs = []; hist = []; fut = []; sel = []; cur = null; repaint(); rails(); const n = ++loading; if(!o.store) return;
      const got = d => { if(n !== loading || dirty || !d) return; objs = d.objs || []; hist = []; fut = []; repaint(); rails(); }; try{ got(await o.store.load(k, got)); }catch(e){ console.warn('ink load', e); } }

    /* ---- pointer ---- */
    const at = e => { const r = st.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}; };
    const surf = p => { const a = V(); return a.find(v => v.clip && p.x >= v.clip[0] && p.x < v.clip[0] + v.clip[2]) || a[0]; };
    const uni = (v, p) => ({x: (p.x - v.x) / v.s, y: (p.y - v.y) / v.s});
    const Z = v => (v && v.z) || 1;      // zoomed in → finer pen, stamps and eraser, the same size on the screen
    const pr = e => e.pointerType === 'pen' && e.pressure > 0 ? .45 + 1.15 * e.pressure : 1;
    function rub(a, b, v){ const r = W.er[pref.esize] / Z(vw(v)), whole = pref.emode === 'whole'; let ch = false; const out = [];
      objs.forEach(ob => { if(ob.v !== v){ out.push(ob); return; }
        const L = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (r * .6))); let h = false; for(let i = 0; i <= L && !h; i++) h = hit(ob, a.x + (b.x - a.x) * i / L, a.y + (b.y - a.y) * i / L, r);
        if(!h){ out.push(ob); return; }
        if(whole || ob.t === 'sh'){ ch = true; return; }
        if(ob.t !== 's'){ out.push(ob); return; }
        ch = true; let run = []; const p = ob.p, end = () => { if(run.length >= 3) out.push({id: uid(), v: ob.v, t: 's', k: ob.k, c: ob.c, w: ob.w, p: run}); run = []; };
        for(let i = 0; i < p.length; i += 3){ if(segD(p[i], p[i + 1], a.x, a.y, b.x, b.y) <= r + ob.w * .25) end(); else run.push(p[i], p[i + 1], p[i + 2]); } end(); });
      if(ch){ if(!cur.snap){ cur.snap = true; snap(); } objs = out; cur.did = true; repaint(); } }
    /* even spacing, so a part of a fast stroke can be erased too */
    function dense(p){ const q = [p[0], p[1], p[2]]; for(let i = 3; i < p.length; i += 3){ const d = Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2]), n = Math.min(200, Math.floor(d / 4)); for(let j = 1; j <= n; j++){ const f = j / (n + 1); q.push(p[i - 3] + (p[i] - p[i - 3]) * f, p[i - 2] + (p[i + 1] - p[i - 2]) * f, p[i - 1] + (p[i + 2] - p[i - 1]) * f); } q.push(p[i], p[i + 1], p[i + 2]); } return q.map(z => Math.round(z * 100) / 100); }
    function handle(p){ const S = selBox(), v = S && vw(S.v); if(!v) return null; const c = [[S.b[0], S.b[1], S.b[2], S.b[3]], [S.b[2], S.b[1], S.b[0], S.b[3]], [S.b[2], S.b[3], S.b[0], S.b[1]], [S.b[0], S.b[3], S.b[2], S.b[1]]]; return c.find(q => Math.hypot(v.x + q[0] * v.s - p.x, v.y + q[1] * v.s - p.y) < 22) || null; }

    live.addEventListener('contextmenu', e => e.preventDefault());
    live.addEventListener('pointerdown', e => {
      if(e.pointerType === 'touch'){ touches.add(e.pointerId); if(penSeen) return; if(touches.size > 1){ if(cur && !cur.did) cur = null; paintLive(); return; } }
      if(e.pointerType === 'pen') penSeen = true;
      if(cur || e.button === 1) return; e.preventDefault(); if(ta){ endText(); if(tool === 'text' || tool === 'note') return; } closePop();
      const p = at(e), v = surf(p), u = uni(v, p); let k = tool;
      if(e.button === 5 || e.button === 2 || (e.buttons & 34)) k = 'erase';          // the pen's own eraser end, its side button, or the right mouse button
      try{ live.setPointerCapture(e.pointerId); }catch(_){} hover = p; cur = {k, v: v.id, id: e.pointerId, a: u, l: u, p0: p};
      if(k === 'pen' || k === 'hl') cur.ob = {id: uid(), v: v.id, t: 's', k, c: pref[k], w: (k === 'hl' ? W.hl[pref.hsize] : W.pen[pref.size]) / Z(v), p: [u.x, u.y, k === 'hl' ? 1 : pr(e)]};
      else if(k === 'erase') rub(u, u, v.id);
      else if(k === 'laser') trail.push({x: p.x, y: p.y, t: performance.now(), n: 1});
      else if(k === 'shape') cur.ob = {id: uid(), v: v.id, t: 'sh', k: pref.shape, c: pref.pen, w: W.pen[pref.size] / Z(v), x1: u.x, y1: u.y, x2: u.x, y2: u.y};
      else if(k === 'cover') cur.ob = {id: uid(), v: v.id, t: 'cv', c: pref.cover, x: u.x, y: u.y, w: 1, h: 1};
      else if(k === 'select'){ const h = handle(p); if(h){ cur.rs = h; cur.orig = objs; } else { const S = selBox(), inS = S && S.v === v.id && u.x > S.b[0] && u.x < S.b[2] && u.y > S.b[1] && u.y < S.b[3], ob = top(v.id, u.x, u.y, 8 / v.s); if(ob && !sel.includes(ob.id)) sel = e.shiftKey ? sel.concat(ob.id) : [ob.id]; if(ob || inS){ cur.mv = true; cur.orig = objs; } else { sel = []; cur.mq = [p.x, p.y, p.x, p.y]; } } }
      later(); });
    live.addEventListener('pointermove', e => { if(e.pointerType === 'touch' && penSeen) return; const p = at(e); hover = p;
      if(!cur || cur.id !== e.pointerId){ if(tool === 'laser' || tool === 'erase') later(); return; }
      const v = vw(cur.v); if(!v) return; let evs = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if(!evs.length) evs = [e];     // Safari may give an empty list
      evs.forEach(q => { const u = uni(v, at(q));
        if(cur.ob && cur.ob.t === 's'){ const a = cur.ob.p, n = a.length; if(Math.hypot(u.x - a[n - 3], u.y - a[n - 2]) * v.s < 1.2) return; a.push(u.x, u.y, cur.ob.k === 'hl' ? 1 : a[n - 1] * .6 + pr(q) * .4); }
        else if(cur.k === 'erase') rub(cur.l, u, cur.v);
        else if(cur.k === 'laser') trail.push({x: at(q).x, y: at(q).y, t: performance.now()});
        cur.l = u; });
      const u = cur.l, dx = u.x - cur.a.x, dy = u.y - cur.a.y;
      if(Math.hypot(p.x - cur.p0.x, p.y - cur.p0.y) > 5) cur.far = true;
      if(cur.ob && cur.ob.t === 's' && e.shiftKey) cur.ob.p = [cur.a.x, cur.a.y, 1, u.x, Math.abs(dy) < Math.abs(dx) * .2 ? cur.a.y : u.y, 1];
      if(cur.ob && cur.ob.t === 'sh'){ cur.ob.x2 = u.x; cur.ob.y2 = u.y; if(e.shiftKey && (cur.ob.k === 'rect' || cur.ob.k === 'oval')) cur.ob.y2 = cur.a.y + Math.sign(dy || 1) * Math.abs(dx); }
      if(cur.ob && cur.ob.t === 'cv') Object.assign(cur.ob, {x: Math.min(cur.a.x, u.x), y: Math.min(cur.a.y, u.y), w: Math.abs(dx), h: Math.abs(dy)});
      if(cur.mv && cur.far){ if(!cur.snap){ cur.snap = true; snap(); } objs = cur.orig.map(q => sel.includes(q.id) ? moved(q, dx, dy) : q); repaint(); }
      if(cur.rs){ if(!cur.snap){ cur.snap = true; snap(); } const h = cur.rs, D = Math.hypot(h[0] - h[2], h[1] - h[3]) || 1, k = Math.max(.1, Math.hypot(u.x - h[2], u.y - h[3]) / D); objs = cur.orig.map(q => sel.includes(q.id) ? scaled(q, h[2], h[3], k) : q); repaint(); }
      if(cur.mq){ cur.mq[2] = p.x; cur.mq[3] = p.y; }
      later(); });
    function up(e){ touches.delete(e.pointerId); if(!cur || cur.id !== e.pointerId) return; const c = cur; cur = null; const v = vw(c.v);
      if(e.type === 'pointercancel' && !(c.ob && c.ob.t === 's')){ paintLive(); if(c.snap) changed(); return; }
      if(c.ob && c.ob.t === 's'){ c.ob.p = dense(c.ob.p); delete c.ob._b; add(c.ob); }
      else if(c.ob){ if(c.far) add(c.ob); }
      else if(c.k === 'erase'){ if(!c.did && !c.far){ const ob = top(c.v, c.a.x, c.a.y, 6 / v.s); if(ob){ snap(); put(objs.filter(q => q !== ob)); } } if(c.snap) changed(); }
      else if(c.k === 'text' || c.k === 'note'){ const ob = top(c.v, c.a.x, c.a.y, 4, q => q.t === 'tx'); editText(ob || (c.k === 'note' ? {id: uid(), v: c.v, t: 'tx', x: c.a.x, y: c.a.y, fs: 22 / Z(v), c: '#1F2A37', bg: pref.note, wrap: 190 / Z(v), minh: 110 / Z(v), text: ''} : {id: uid(), v: c.v, t: 'tx', x: c.a.x, y: c.a.y - 28 / Z(v), fs: [24, 38, 64][pref.size] / Z(v), c: pref.pen === '#FFFFFF' && c.v === 'p' ? '#1F2A37' : pref.pen, text: ''}), !ob); }
      else if(c.k === 'stamp') stamp(c.v, c.a);
      else if(c.k === 'select'){ if(c.snap) changed(); else if(c.mq){ const a = uni(v, {x: Math.min(c.mq[0], c.mq[2]), y: Math.min(c.mq[1], c.mq[3])}), b = uni(v, {x: Math.max(c.mq[0], c.mq[2]), y: Math.max(c.mq[1], c.mq[3])}); if(c.far) sel = objs.filter(q => q.v === c.v && (z => z[0] < b.x && z[2] > a.x && z[1] < b.y && z[3] > a.y)(box(q))).map(q => q.id); } }
      paintLive(); }
    live.addEventListener('pointerup', up); live.addEventListener('pointercancel', up);
    live.addEventListener('pointerleave', () => { hover = null; later(); });
    live.addEventListener('dblclick', e => { if(tool !== 'select') return; const p = at(e), v = surf(p), u = uni(v, p), ob = top(v.id, u.x, u.y, 4, q => q.t === 'tx'); if(ob) editText(ob); });
    /* covers open with a tap in the hand tool too */
    st.addEventListener('click', e => { if(tool !== 'hand' || !e.target.closest('[data-page]')) return; const p = at(e), v = surf(p), u = uni(v, p), ob = top(v.id, u.x, u.y, 2, q => q.t === 'cv'); if(!ob) return;
      if(!ob.open || e.detail){ e.stopPropagation(); e.preventDefault(); objs = objs.map(q => q === ob ? Object.assign({}, q, {open: !q.open}) : q); repaint(); changed(); } }, true);

    /* ---- text, stickers, pictures ---- */
    function editText(ob, fresh){ endText(); const v = vw(ob.v); if(!v) return; if(!fresh) ob._edit = true; ta = document.createElement('textarea'); ta.className = 'tqi-ta'; ta.value = ob.text; ta.dir = 'auto'; ta.rows = 1; ta._ob = ob; ta._fresh = fresh;
      ta.style.cssText = 'left:' + (v.x + ob.x * v.s) + 'px;top:' + (v.y + ob.y * v.s) + 'px;font-size:' + ob.fs * v.s + 'px;color:' + (ob.c === '#FFFFFF' ? '#1F2A37' : ob.c) + (ob.bg ? ';background:' + ob.bg : '');
      const fit = () => { ta.style.width = (ob.wrap ? ob.wrap * v.s : Math.max(120, ta.scrollWidth + 4)) + 'px'; ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight, (ob.minh || 0) * v.s) + 'px'; };
      ta.placeholder = T('اكتب هنا', 'Type here'); st.appendChild(ta); fit(); ta.oninput = fit; ta.onpointerdown = e => e.stopPropagation(); ta.onkeydown = e => { e.stopPropagation(); if(e.key === 'Escape') endText(); }; setTimeout(() => ta && ta.focus(), 0); repaint(); }
    function endText(){ if(!ta) return; const t = ta, ob = t._ob, x = t.value.replace(/\s+$/, ''); ta = null; t.remove(); delete ob._edit; if(t._fresh){ if(x){ ob.text = x; layoutText(ob); add(ob); } return; }
      if(x === ob.text){ repaint(); return; } snap(); put(x ? objs.map(q => { if(q !== ob) return q; const n = Object.assign({}, q, {text: x}); delete n._l; layoutText(n); return n; }) : objs.filter(q => q !== ob)); }
    function stamp(v, u){ const s = pref.stamp, q = Z(vw(v)); if(s[0] === 's'){ const z = [70, 110, 170][pref.size] / q; add({id: uid(), v, t: 'im', src: 'st:' + s.slice(2), x: u.x - z / 2, y: u.y - z / 2, w: z, h: z}); return; }
      const h = s[0] === 'h', ob = {id: uid(), v, t: 'tx', x: 0, y: 0, fs: (h ? [60, 90, 140] : [30, 46, 70])[pref.size] / q, c: pref.pen, text: h ? s.slice(2).replace('◌', '\u00A0') : s.slice(2)}; layoutText(ob); ob.x = u.x - ob.w / 2; ob.y = u.y - ob.h / 2; add(ob); }
    function addImage(src, p){ const i = new Image(); i.onload = () => { let s = src; const m = Math.max(i.naturalWidth, i.naturalHeight), k = Math.min(1, 1100 / m); const c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); const x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height);
        try{ const d = x.getImageData(0, 0, c.width, c.height).data; let al = false; for(let q = 3; q < d.length; q += 400) if(d[q] < 250){ al = true; break; } s = c.toDataURL(al ? 'image/webp' : 'image/jpeg', .84); }catch(_){}
        const v = p ? surf(p) : V()[0], ce = p ? uni(v, p) : uni(v, v.clip ? {x: v.clip[0] + v.clip[2] / 2, y: v.clip[1] + v.clip[3] / 2} : {x: st.clientWidth / 2, y: st.clientHeight / 2}), w = Math.min(380, i.naturalWidth), h = w * i.naturalHeight / i.naturalWidth;
        const ob = {id: uid(), v: v.id, t: 'im', src: s, x: ce.x - w / 2, y: ce.y - h / 2, w, h}; add(ob); set('select'); sel = [ob.id]; repaint(); if(src.startsWith('blob:')) URL.revokeObjectURL(src); }; i.onerror = () => {}; i.src = src; }
    const file = document.createElement('input'); file.type = 'file'; file.accept = 'image/*'; file.multiple = true; file.hidden = true; st.appendChild(file); file.onchange = () => { [...file.files].forEach(f => addImage(URL.createObjectURL(f))); file.value = ''; };
    const typing = e => /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName);
    const onPaste = e => { if(typing(e) || topB() !== api) return; const it = [...((e.clipboardData || {}).items || [])], f = it.find(q => q.type.startsWith('image/')); if(f){ e.preventDefault(); addImage(URL.createObjectURL(f.getAsFile())); return; }
      const t = e.clipboardData && e.clipboardData.getData('text/plain'); if(t && t.trim() && t.length < 600){ const v = V()[0], ob = {id: uid(), v: v.id, t: 'tx', x: 0, y: 0, fs: 34, c: '#1F2A37', text: t.trim(), wrap: t.length > 40 ? 520 : 0}; layoutText(ob); const c = uni(v, {x: st.clientWidth / 2, y: st.clientHeight / 2}); ob.x = c.x - ob.w / 2; ob.y = c.y - ob.h / 2; add(ob); set('select'); sel = [ob.id]; repaint(); } }; addEventListener('paste', onPaste);
    st.addEventListener('dragover', e => { e.preventDefault(); st.classList.add('tqi-drop'); }); st.addEventListener('dragleave', () => st.classList.remove('tqi-drop'));
    st.addEventListener('drop', e => { e.preventDefault(); st.classList.remove('tqi-drop'); [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')).forEach(f => addImage(URL.createObjectURL(f), at(e))); });

    /* ---- selection bar ---- */
    function placeSel(S, v){ if(!S || !v || cur){ if(selBar) selBar.hidden = true; return; } if(!selBar){ selBar = mk('div', 'tqi-sel');
        selBar.innerHTML = [['edit', T('عدّل النص', 'Edit text')], ['copy', T('كرّر', 'Duplicate')], ['front', T('للأمام', 'To front')], ['clear', T('احذف', 'Delete')]].map(b => '<button type="button" data-s="' + b[0] + '" class="' + (b[0] === 'clear' ? 'del' : '') + '" title="' + b[1] + '" aria-label="' + b[1] + '">' + svg(b[0]) + '</button>').join('');
        selBar.onclick = e => { const b = e.target.closest('[data-s]'); if(b) act(b.dataset.s); }; }
      selBar.hidden = false; selBar.querySelector('[data-s=edit]').style.display = S.a.length === 1 && S.a[0].t === 'tx' ? '' : 'none';
      let y = v.y + S.b[3] * v.s + 18; if(y > st.clientHeight - 60) y = Math.max(8, v.y + S.b[1] * v.s - 66); selBar.style.left = Math.max(110, Math.min(st.clientWidth - 100, v.x + (S.b[0] + S.b[2]) / 2 * v.s)) + 'px'; selBar.style.top = y + 'px'; }
    function act(k){ const S = selBox(); if(!S) return; if(k === 'edit') return editText(S.a[0]); snap();
      if(k === 'clear'){ put(objs.filter(q => !sel.includes(q.id))); sel = []; } if(k === 'front') put(objs.filter(q => !sel.includes(q.id)).concat(S.a));
      if(k === 'copy'){ const n = S.a.map(q => Object.assign(moved(q, 26, 26), {id: uid()})); sel = n.map(q => q.id); put(objs.concat(n)); } repaint(); }

    /* ---- the rail and its options ---- */
    function rails(){ const cl = {pen: pref.pen, hl: pref.hl}, b = (k, t, x) => '<button type="button" data-k="' + k + '" title="' + t + '" aria-label="' + t + '"' + (x || '') + '>' + svg(k) + (cl[k] ? '<i class="dot" style="background:' + cl[k] + '"></i>' : '') + '</button>';
      rail.innerHTML = TOOLS.map(t => b(t[0], T(t[1], t[2]), tool === t[0] ? ' class="on"' : '') + (t[0] === 'select' || t[0] === 'laser' ? '<hr>' : '')).join('') + '<hr>' + b('undo', T('تراجع', 'Undo'), hist.length ? '' : ' disabled') + b('redo', T('إعادة', 'Redo'), fut.length ? '' : ' disabled') + b('clear', T('امسح كل الكتابة', 'Clear all the writing'), objs.length ? '' : ' disabled'); }
    rail.onclick = e => { const b = e.target.closest('[data-k]'); if(!b) return; const k = b.dataset.k; if(k === 'undo') return undo(); if(k === 'redo') return redo(); if(k === 'clear'){ closePop(); return clear(); } if(k === 'image'){ closePop(); return file.click(); } const same = tool === k; set(k); if(same && pop) closePop(); else if(!/hand|select|laser/.test(k)) openPop(k, b); };
    function closePop(){ if(pop){ pop.remove(); pop = null; } }
    function openPop(k, b){ closePop(); pop = mk('div', 'tqi-pop'); pop.dir = (o.lang && o.lang() === 'en') ? 'ltr' : 'rtl'; const y = b.getBoundingClientRect().top - st.getBoundingClientRect().top; fillPop(k); pop.style.top = Math.max(8, Math.min(y - 10, st.clientHeight - pop.offsetHeight - 8)) + 'px'; }
    function fillPop(k){ const co = (a, f) => '<div class="tqi-row">' + a.map(c => '<button type="button" class="c' + (pref[f] === c ? ' on' : '') + '" data-f="' + f + '" data-v="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>').join('') + '</div>';
      const sz = (f, a) => '<div class="tqi-row">' + a.map((n, i) => '<button type="button" class="sz' + (pref[f] === i ? ' on' : '') + '" data-f="' + f + '" data-v="' + i + '"><i style="width:' + n + 'px;height:' + n + 'px"></i></button>').join('') + '</div>', S3 = sz('size', [6, 12, 20]);
      const ch = (f, a) => '<div class="tqi-row">' + a.map(x => '<button type="button" class="' + (pref[f] === x[0] ? 'on' : '') + '" data-f="' + f + '" data-v="' + x[0] + '" title="' + (x[2] || '') + '">' + x[1] + '</button>').join('') + '</div>';
      const t = TOOLS.find(q => q[0] === k); let h = '<h5>' + T(t[1], t[2]) + '</h5>';
      if(k === 'pen' || k === 'text') h += co(COLS, 'pen') + S3; if(k === 'hl') h += co(HLC, 'hl') + sz('hsize', [8, 15, 24]);
      if(k === 'erase') h += ch('emode', [['part', T('جزء', 'Part')], ['whole', T('الشكل كله', 'Whole')]]) + sz('esize', [8, 16, 26]) + '<div class="tqi-row"><button type="button" data-clear style="flex:1;color:#C0392B">' + T('امسح الكل', 'Clear all') + '</button></div>';
      if(k === 'shape') h += ch('shape', ['arrow', 'line', 'rect', 'oval'].map(q => [q, svg(q)])) + co(COLS, 'pen') + S3; if(k === 'note') h += co(NOTE, 'note'); if(k === 'cover') h += co(['#FFC971', '#8FD8FF', '#B9E6C3', '#FFB3D9', '#FFFFFF'], 'cover');
      if(k === 'stamp') h += '<div class="tqi-row">' + STK.map(q => '<button type="button" class="st' + (pref.stamp === 's:' + q ? ' on' : '') + '" data-f="stamp" data-v="s:' + q + '"><img src="' + url('st:' + q) + '" alt="' + q + '"></button>').join('') + '</div><h5>' + T('الحركات', 'Ḥarakāt') + '</h5><div class="tqi-row">' + HAR.map(q => '<button type="button" class="hr' + (pref.stamp === 'h:' + q ? ' on' : '') + '" data-f="stamp" data-v="h:' + q + '">' + q + '</button>').join('') + '</div><h5>' + T('كلمات', 'Words') + '</h5>' + ch('stamp', WRD.map(q => ['w:' + q, q])) + co(COLS, 'pen') + S3;
      pop.innerHTML = h; pop.onclick = e => { if(e.target.closest('[data-clear]')){ clear(); return closePop(); } const b = e.target.closest('[data-f]'); if(!b) return; const f = b.dataset.f; pref[f] = /size/.test(f) ? +b.dataset.v : b.dataset.v; keep(); rails(); const y = pop.scrollTop; fillPop(k); pop.scrollTop = y; }; }
    function set(t){ if(t !== 'select') sel = []; endText(); tool = t; live.classList.toggle('on', t !== 'hand'); live.style.cursor = {erase: 'none', laser: 'none', select: 'default', text: 'text'}[t] || 'crosshair'; if(pop) closePop(); rails(); later(); if(o.onTool) o.onTool(t); }
    const onKey = e => { if(typing(e) || topB() !== api) return; const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey;
      if(c && !e.shiftKey && (k === 'z' || k === 'ظ' || k === 'ئ')){ e.preventDefault(); return undo(); } if(c && (k === 'y' || (e.shiftKey && k === 'z'))){ e.preventDefault(); return redo(); } if(c && k === 'd' && sel.length){ e.preventDefault(); return act('copy'); }
      if((k === 'delete' || k === 'backspace') && sel.length){ e.preventDefault(); return act('clear'); } if(c || e.altKey || !e.isTrusted && k !== 'd') return;
      const m = {KeyD: tool === 'hand' ? 'pen' : 'hand', KeyV: 'select', KeyP: 'pen', KeyH: 'hl', KeyE: 'erase', KeyL: 'laser', KeyT: 'text', KeyS: 'shape'}[e.code]; if(m) set(m); else if(k === 'escape' && tool !== 'hand') set('hand'); }; addEventListener('keydown', onKey);
    const onVis = () => { if(document.hidden) flush(); }; addEventListener('pagehide', flush); document.addEventListener('visibilitychange', onVis);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => { objs.forEach(q => { delete q._l; }); repaint(); });
    const api = {g1(){ set(tool === 'hand' ? 'pen' : 'hand'); return tool !== 'hand'; }, g2(){ const A = ['pen', 'hl', 'erase']; set(A[(A.indexOf(tool) + 1) % 3]); },
      close(){ flush(); closePop(); endText(); removeEventListener('paste', onPaste); removeEventListener('keydown', onKey); removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', onVis); [base, live, rail, selBar, ta].forEach(e => e && e.remove()); const i = LIVE.indexOf(api); if(i >= 0) LIVE.splice(i, 1); },
      setKey, repaint, set, clear, undo, redo, addImage, flush, redraw: rails, get tool(){ return tool; }, get penSeen(){ return penSeen; }, get busy(){ return !!cur; }, get objects(){ return objs; }};
    LIVE.push(api); set('hand'); repaint(); return api;
  }
  window.TQInk = {mount};
})();
