/* G-keys: the four extra keys G1–G4 on Mohamed's keyboard, as shortcuts in lessons, the corrector and the class activities.
   The keyboard's own app (e.g. Logitech G HUB) sets each G key to send F13, F14, F15, F16 (keys no program uses).
     G1 = F13  pen on / off
     G2 = F14  next pen tool (pen → highlighter → laser/eraser)
     G3 = F15  the class-tools panel «إدارة الحصة» (traffic light, timer, stars, encouragement): show / fold
     G4 = F16  «🧩 أنشطة الحلقة»: open / close the Qur'an class activities (hw/halaqa.html)
     G5 = F17   🔍 the detective's magnifying glass over the word under the mouse (F5 stays the browser's reload)
   Also Ctrl+Shift+1…5, or Insert then 1…5 (for a keyboard that records G keys without Ctrl/Shift, e.g. Meetion K9420) (for a keyboard without G keys). Test page: app/keys.html.
   A page may give its own handlers: window.TQG = {g1(){}, g2(){}, g3(){}, g4(){}, ctx(){ return {s, from, to, name} }, wrap(url){ return frameUrl }}. */
(function(){
  if(window.__tqG) return; window.__tqG = true;
  const cs = document.currentScript && document.currentScript.src;
  const SITE = cs && /^https?:/.test(cs) ? new URL('../', cs).href : 'https://mohamedmobark94-a11y.github.io/Games/';   // the add-on has no script URL → the live site
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const fire = k => { const o = {key: k, code: 'Key' + k.toUpperCase(), bubbles: true, cancelable: true};
    document.dispatchEvent(new KeyboardEvent('keydown', o)); };   // bubbles up to window listeners too
  const own = n => window.TQG && typeof window.TQG['g' + n] === 'function' ? window.TQG['g' + n] : null;
  let toast = null;
  const say = t => { if(!toast){ toast = document.createElement('div');
      toast.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#0e4d3c;color:#fff;font:800 15px Cairo,system-ui,sans-serif;padding:6px 16px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.25);pointer-events:none;transition:opacity .3s';
      document.body.appendChild(toast); }
    toast.textContent = t; toast.style.opacity = '1'; clearTimeout(toast._t); toast._t = setTimeout(() => toast.style.opacity = '0', 1200); };

  /* G1 — pen */
  function g1(){
    const b = $('#bPen') || $('#penB'); if(b){ b.click(); const on = b.classList.contains('on') || ($('#penbar') && !$('#penbar').hidden && getComputedStyle($('#penbar')).display !== 'none'); return say(on ? '✏️ القلم' : '✋ بدون قلم'); }   // lessons
    const p = $('#mzTools [data-tool=pen]'), h = $('#mzTools [data-tool=hand]');                                                    // the site's corrector
    if(p && h){ const on = $$('#mzTools [data-tool].on').some(x => /pen|hl|erase/.test(x.dataset.tool)); (on ? h : p).click(); return say(on ? '✋ تحريك' : '✏️ القلم'); }
    fire('d');                                                                                                                        // older lessons, add-on draw.js
  }
  /* G2 — next pen tool */
  function g2(){
    const bar = $('#penbar');
    if(bar){ const A = bar.querySelector('[data-p]') ? 'p' : 't', penBtn = $('#bPen') || $('#penB');
      const opened = $('#pen.on') || (!bar.hidden && getComputedStyle(bar).display !== 'none' && bar.classList.contains('on') !== false && !(A === 'p' && !bar.classList.contains('on')));
      if(!opened && penBtn) penBtn.click();
      const list = ['pen', 'hl', 'laser', 'erase'].map(t => bar.querySelector('[data-' + A + '=' + t + ']')).filter(Boolean);
      const cur = list.findIndex(x => x.classList.contains('sel')), nx = list[(cur + 1) % list.length];
      if(nx){ nx.click(); say({pen: '✏️ قلم', hl: '🖍️ هايلايت', laser: '🔴 ليزر', erase: '🧽 ممحاة'}[nx.dataset[A]]); } return; }
    const tools = ['pen', 'hl', 'erase'].map(t => $('#mzTools [data-tool=' + t + ']')).filter(Boolean);
    if(tools.length){ const cur = tools.findIndex(x => x.classList.contains('on')), nx = tools[(cur + 1) % tools.length]; nx.click(); return say({pen: '✏️ قلم', hl: '🖍️ هايلايت', erase: '🧽 ممحاة'}[nx.dataset.tool]); }
    fire('h');
  }
  /* G3 — class tools panel */
  function g3(){
    const m = $('#tkMin'); if(m){ m.click(); return; }
    if(window.TQKit && TQKit.float){ try{ TQKit.float(); }catch(_){} return; }
    say('أدوات الحلقة غير موجودة في هذه الصفحة');
  }
  /* G4 — class activities (an overlay over any page; the activities page itself goes back to its picker) */
  let ov = null;
  function g4(){
    if(/\/hw\/halaqa\.html/.test(location.pathname)){ const b = $('#back'); if(b && !b.hidden) b.click(); return; }
    if(/\/ayah\//.test(location.pathname) && window.AYAH){ AYAH.games(); return; }
    if(ov){ ov.remove(); ov = null; return; }
    let c = {}; try{ c = (window.TQG && TQG.ctx && TQG.ctx()) || {}; }catch(_){}
    const q = new URLSearchParams(); ['s', 'from', 'to', 'name', 'theme'].forEach(k => { if(c[k]) q.set(k, c[k]); });
    ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:3vh 3vw;z-index:2147483600;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45);background:#0B1E2D;border:3px solid #E2B85C';
    ov.innerHTML = '<iframe allow="autoplay; microphone" style="width:100%;height:100%;border:0;display:block"></iframe><button type="button" title="إغلاق (G4)" style="position:absolute;top:6px;left:50%;margin-left:-20px;width:40px;height:40px;border-radius:50%;border:2px solid #E2B85C;background:#fff;color:#0e4d3c;font:900 20px system-ui;cursor:pointer">✕</button>';
    q.set('v', '1214'); const url = SITE + 'hw/halaqa.html?' + q;
    ov.querySelector('iframe').src = window.TQG && TQG.wrap ? TQG.wrap(url) : url;   // the add-on wraps it in its own page (Quran.com blocks outside frames)
    ov.querySelector('button').onclick = g4;
    document.body.appendChild(ov);
  }

  /* G5 — 🔍 «عدسة المحقق»: a big magnifying glass that follows the mouse or pen; the word under it shows very large.
     A copy of the page (redrawn when the page changes) is shown enlarged inside the round lens; outside the lens the screen dims
     a little so the child looks at the word. + / − (or Shift + wheel) change the zoom, Esc or G5 again closes it. */
  let mg = null;
  const MGURL = f => { try{ if(window.chrome && chrome.runtime && chrome.runtime.id && chrome.runtime.getURL) return chrome.runtime.getURL(f); }catch(_){} return SITE + 'assets/img/lib/tools/' + f; };
  /* the pictures that hold the lens: the gold glass, or a boy / a girl (Canva 3D) holding it. cx, cy = centre of the glass hole (part of width / height), r = its radius (part of width), ar = height / width */
  const MGART = {gold: {f: 'magnifier.png', cx: .3626, cy: .3333, r: .2724, ar: 520 / 480},
    boy: {f: 'mag-boy-lean.webp', cx: .8355, cy: .5996, r: .1325, ar: 653 / 600}, girl: {f: 'mag-girl-lean.webp', cx: .8292, cy: .6237, r: .1387, ar: 607 / 600},   // bending down to look (funny)
    boyS: {f: 'mag-boy.webp', cx: .6879, cy: .2848, r: .1622, ar: 727 / 600}, girlS: {f: 'mag-girl.webp', cx: .7722, cy: .2813, r: .1770, ar: 768 / 600}};   // standing
  const MGWHO = () => { let w = ''; try{ w = localStorage.getItem('tq-mag-who') || ''; }catch(_){}
    if(MGART[w]) return w; const k = String(window.TQ_KID || ''), th = document.body ? document.body.dataset.theme || '' : '';
    return /girl/.test(k) || th === 'kid-girl' ? 'girl' : /boy/.test(k) || th === 'kid-boy' ? 'boy' : 'gold'; };
  function g5(){
    if(mg){ mg.close(); return; }
    let D = Math.round(Math.min(380, Math.max(240, innerWidth * .24))), R = D / 2;
    /* the gold magnifying glass (Canva picture, assets/img/lib/tools/magnifier.png): its glass is a hole at (cx .3626, cy .3333) of radius .2724 × width */
    let who = MGWHO(), A = MGART[who];
    /* the children are drawn smaller (KS) than their glass: the real lens (with its own gold ring) sits on top of their small glass, and their hand and handle come out from under it */
    const KS = .5, ks = () => who === 'gold' ? 1 : KS;
    if(who !== 'gold'){ D = Math.min(D, 240); R = D / 2; }
    let IW = Math.round((R + 6) / A.r * ks()), IH = Math.round(IW * A.ar);
    let Z = who === 'gold' ? 2.6 : 3.2, x = innerWidth / 2, y = innerHeight / 2, dirty = true, raf = 0;
    const root = document.createElement('div'); root.id = 'tqMag';
    root.style.cssText = 'position:fixed;inset:0;z-index:2147483646;pointer-events:none';
    root.innerHTML = '<style>#tqMag .dim{position:absolute;inset:0;transition:opacity .3s}#tqMag .lens{position:absolute;width:' + D + 'px;height:' + D + 'px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:inset 0 0 24px rgba(0,0,0,.22);animation:tqMagIn .35s cubic-bezier(.3,1.5,.5,1)}' +
      '#tqMag .view{position:absolute;left:0;top:0;transform-origin:0 0}' +
      '#tqMag .glint{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),rgba(255,255,255,0) 28%),radial-gradient(circle at 70% 80%,rgba(255,255,255,.18),rgba(255,255,255,0) 22%);pointer-events:none}' +
      '#tqMag .lens.kl{z-index:2;box-shadow:inset 0 0 24px rgba(0,0,0,.22),0 0 0 7px #F2C14E,0 0 0 11px #B8862B,0 0 0 13px #7A5418,0 10px 26px 13px rgba(0,0,0,.28)}#tqMag .mgimg.kid{z-index:1}' +
      '#tqMag .mgimg.kid{animation:tqPeek .9s ease-out}@keyframes tqPeek{0%{transform:translate(-160px,320px) rotate(-30deg);opacity:0}60%{transform:translate(10px,-30px) rotate(6deg);opacity:1}80%{transform:translate(0,8px) rotate(-3deg)}100%{transform:none}}' +
      '#tqMag .mgimg{position:absolute;width:' + IW + 'px;height:' + IH + 'px;pointer-events:none;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35));animation:tqMagIn .35s cubic-bezier(.3,1.5,.5,1)}' +
      '#tqMag .zl{position:absolute;z-index:3;font:900 15px Cairo,system-ui,sans-serif;color:#5b3a0c;background:#FFE7A3;border:2px solid #8a5a1c;border-radius:999px;padding:0 9px;pointer-events:none}' +
      '#tqMag .spark{position:absolute;width:10px;height:10px;pointer-events:none;animation:tqSpark 1s ease-out forwards}' +
      '@keyframes tqMagIn{from{transform:scale(.2) rotate(-25deg);opacity:0}to{transform:none;opacity:1}}' +
      '@keyframes tqSpark{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}' +
      '#tqMag .ctl{position:fixed;z-index:3;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:6px;align-items:center;pointer-events:auto;background:linear-gradient(180deg,#FFE7A3,#E8B54F);border:2px solid #8a5a1c;border-radius:999px;padding:6px 10px;box-shadow:0 10px 26px rgba(0,0,0,.35);font:800 16px Cairo,system-ui,sans-serif;color:#5b3a0c;direction:ltr}' +
      '#tqMag .ctl button{width:40px;height:40px;border-radius:50%;border:2px solid #8a5a1c;background:#fff8e6;color:#5b3a0c;font:900 20px system-ui;cursor:pointer;display:grid;place-items:center}#tqMag .ctl button:hover{background:#fff}' +
      '#tqMag .ctl button.on{background:#0e4d3c;color:#fff;border-color:#0e4d3c}#tqMag .ctl .zv{min-width:58px;text-align:center}#tqMag .ctl i{width:2px;height:26px;background:#8a5a1c;opacity:.35;margin:0 4px}</style>' +
      '<div class="dim"></div><div class="ctl"><button data-z="-" title="تصغير · Zoom out (−)">−</button><span class="zv"></span><button data-z="+" title="تكبير · Zoom in (+)">+</button><i></i><button data-s="-" title="عدسة أصغر · Smaller lens" style="font-size:14px">◯</button><button data-s="+" title="عدسة أكبر · Bigger lens" style="font-size:26px">◯</button><i></i><button data-w="gold" title="عدسة ذهبية · Gold lens">🔍</button><button data-w="boy" title="ولد يمسك العدسة (اضغط مرة ثانية لتغيير وقفته) · Boy (click again: other pose)">👦</button><button data-w="girl" title="بنت تمسك العدسة (اضغط مرة ثانية لتغيير وقفتها) · Girl (click again: other pose)">👧</button><i></i><button data-x title="إغلاق · Close (Esc)">✕</button></div><div class="lens' + (who === 'gold' ? '' : ' kl') + '"><div class="view"></div><div class="glint"></div></div><img class="mgimg' + (who === 'gold' ? '' : ' kid') + '" alt="" src="' + MGURL(A.f) + '"><div class="zl"></div>';
    const ctl = root.querySelector('.ctl'), zv = root.querySelector('.zv'), dim = root.querySelector('.dim'), lens = root.querySelector('.lens'), view = root.querySelector('.view'), hd = root.querySelector('.mgimg'), zl = root.querySelector('.zl');
    document.documentElement.appendChild(root);
    /* a copy of the page without scripts, sounds, frames or form names; drawings (canvas) are copied as pictures */
    function snap(){
      dirty = false;
      const c = document.body.cloneNode(true);
      c.querySelectorAll('script,audio,video,iframe,#tqMag,#tqTaught').forEach(n => n.remove());
      c.querySelectorAll('[name]').forEach(n => n.removeAttribute('name'));
      c.querySelectorAll('[autofocus]').forEach(n => n.removeAttribute('autofocus'));
      const src = [...document.body.querySelectorAll('canvas')], dst = [...c.querySelectorAll('canvas')];
      src.forEach((cv, i) => { const d = dst[i]; if(!d) return; try{ d.width = cv.width; d.height = cv.height; d.getContext('2d').drawImage(cv, 0, 0); }catch(_){} });
      const br = document.body.getBoundingClientRect();   // where the page really is (side panels push it with padding on <html>)
      c.style.cssText += ';position:absolute;left:' + br.left + 'px;top:' + br.top + 'px;width:' + br.width + 'px;margin:0;pointer-events:none';
      c.removeAttribute('id');
      view.style.width = innerWidth + 'px'; view.style.height = innerHeight + 'px';
      view.replaceChildren(c);
      /* elements inside the page that scroll on their own keep their place */
      const sa = [...document.body.querySelectorAll('*')].filter(n => n.scrollTop || n.scrollLeft), all = [...document.body.querySelectorAll('*')];
      if(sa.length){ const ca = [...c.querySelectorAll('*')]; sa.forEach(n => { const k = all.indexOf(n), m = ca[k]; if(m){ m.scrollTop = n.scrollTop; m.scrollLeft = n.scrollLeft; } }); }
      draw();
    }
    function draw(){
      raf = 0;
      lens.style.left = (x - R) + 'px'; lens.style.top = (y - R) + 'px';
      hd.style.left = (x - IW * A.cx) + 'px'; hd.style.top = (y - IH * A.cy) + 'px';
      zl.style.left = (x - 22) + 'px'; zl.style.top = (y - R - 34) + 'px'; zl.textContent = zv.textContent = '×' + Z.toFixed(1).replace('.0', '');
      view.style.transform = 'translate(' + (R - x * Z) + 'px,' + (R - y * Z) + 'px) scale(' + Z + ')';
      dim.style.background = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, transparent ' + (R + 10) + 'px, rgba(10,20,30,.28) ' + (R + 14) + 'px)';
    }
    const req = () => { if(!raf) raf = requestAnimationFrame(draw); };
    const mv = e => { if(e.target && e.target.closest && e.target.closest('#tqMag .ctl')) return; x = e.clientX; y = e.clientY; req(); };
    const mo = new MutationObserver(ms => { if(ms.some(m => !root.contains(m.target))) dirty = true; });
    mo.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'src']});
    let st = 0; const sc = () => { clearTimeout(st); st = setTimeout(() => { dirty = true; }, 120); };
    const tick = setInterval(() => { if(dirty) snap(); }, 400);
    const zoom = d => { Z = Math.max(1.5, Math.min(8, +(Z + d).toFixed(1))); req(); };
    const size = d => { D = Math.max(160, Math.min(620, D + d)); R = D / 2; IW = Math.round((R + 6) / A.r * ks()); IH = Math.round(IW * A.ar); lens.classList.toggle('kl', who !== 'gold');
      lens.style.width = lens.style.height = D + 'px'; hd.style.width = IW + 'px'; hd.style.height = IH + 'px'; req(); };
    /* the picture is alive: it sways a little, leans the way the mouse moves, and hops when the zoom changes (it turns around the glass, so the glass stays on the word) */
    let tilt = 0, px = x, hop = 0, raf2 = 0;
    const live = t => { const vx = x - px; px = x; const tg = Math.max(-22, Math.min(22, vx * 1.1)); tilt += (tg - tilt) * .12;
      const kid = who !== 'gold', sway = Math.sin(t / 520) * (kid ? 6 : 2.5), breathe = Math.sin(t / 330) * (kid ? 5 : 2), h = hop ? Math.max(0, 1 - (t - hop) / 550) : 0;
      const up = (h ? Math.sin((1 - h) * Math.PI) * (kid ? 34 : 16) : 0) + breathe;
      hd.style.transformOrigin = (A.cx * 100) + '% ' + (A.cy * 100) + '%';
      hd.style.transform = 'translateY(' + (-up).toFixed(1) + 'px) rotate(' + (tilt + sway).toFixed(2) + 'deg) scale(' + (1 + Math.max(0, up) / 300).toFixed(3) + ')';
      if(h <= 0) hop = 0; if(!hop && kid && t - (live.last || 0) > 4500){ live.last = t; hop = t; } raf2 = requestAnimationFrame(live); };
    raf2 = requestAnimationFrame(live);
    const bob = () => { hop = performance.now(); };
    const pickWho = w => { if(w !== 'gold' && who.replace('S', '') === w) w = who === w ? w + 'S' : w; who = w; A = MGART[w]; try{ localStorage.setItem('tq-mag-who', w); }catch(_){} hd.src = MGURL(A.f); hd.classList.toggle('kid', w !== 'gold'); lens.classList.toggle('kl', w !== 'gold'); hd.style.animation = 'none'; void hd.offsetWidth; hd.style.animation = ''; size(w === 'gold' ? 0 : Math.min(0, 240 - D)); bob();
      ctl.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('on', b.dataset.w === w.replace('S', ''))); };
    ctl.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('on', b.dataset.w === who.replace('S', '')));
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; e.stopPropagation();
      if(b.dataset.w) pickWho(b.dataset.w); else if(b.dataset.z){ zoom(b.dataset.z === '+' ? .4 : -.4); bob(); } else if(b.dataset.s) size(b.dataset.s === '+' ? 60 : -60); else if(b.hasAttribute('data-x')) close(); });
    const key = e => { if(e.key === 'Escape'){ e.preventDefault(); close(); } else if(e.key === '+' || e.key === '=' ){ e.preventDefault(); zoom(.4); } else if(e.key === '-' || e.key === '_'){ e.preventDefault(); zoom(-.4); } else if(e.key === ']'){ e.preventDefault(); size(60); } else if(e.key === '['){ e.preventDefault(); size(-60); } };
    const wh = e => { if(!e.shiftKey) return; e.preventDefault(); zoom(e.deltaY < 0 ? .3 : -.3); };
    addEventListener('pointermove', mv, true); addEventListener('scroll', sc, true); addEventListener('resize', sc);
    addEventListener('keydown', key, true); addEventListener('wheel', wh, {capture: true, passive: false});
    function sparkle(){ for(let i = 0; i < 10; i++){ const sp = document.createElement('div'), a = i / 10 * Math.PI * 2; sp.className = 'spark';
        sp.innerHTML = '<svg viewBox="0 0 10 10" width="10" height="10"><path d="M5 0L6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z" fill="#FFD84D"/></svg>';
        sp.style.left = (x - 5 + Math.cos(a) * R) + 'px'; sp.style.top = (y - 5 + Math.sin(a) * R) + 'px'; sp.style.setProperty('--dx', Math.cos(a) * 40 + 'px'); sp.style.setProperty('--dy', Math.sin(a) * 40 + 'px');
        root.appendChild(sp); setTimeout(() => sp.remove(), 1000); } }
    function close(){ cancelAnimationFrame(raf2); mo.disconnect(); clearInterval(tick); removeEventListener('pointermove', mv, true); removeEventListener('scroll', sc, true); removeEventListener('resize', sc);
      removeEventListener('keydown', key, true); removeEventListener('wheel', wh, {capture: true});
      root.style.transition = 'opacity .2s'; root.style.opacity = '0'; setTimeout(() => root.remove(), 220); mg = null; }
    mg = {close};
    if(window.__tqLastXY){ x = __tqLastXY[0]; y = __tqLastXY[1]; }
    snap(); sparkle();
    try{ if(window.TQFX && TQFX.tap) TQFX.tap(); }catch(_){}
  }
  addEventListener('pointermove', e => { window.__tqLastXY = [e.clientX, e.clientY]; }, true);
  const ACT = [g1, g2, g3, g4, g5];
  let armed = 0;
  const typingIn = e => (e.composedPath ? e.composedPath() : [e.target]).some(x => x && (x.tagName === 'INPUT' || x.tagName === 'TEXTAREA' || x.isContentEditable));
  document.addEventListener('keydown', e => {
    let n = 0;
    if(e.code === 'Insert' && !e.ctrlKey && !e.altKey && !typingIn(e)){ armed = Date.now(); e.preventDefault(); return; }   // Insert, then 1…5 (a G key recorded with no Ctrl/Shift)
    const m = /^F1([3-7])$/.exec(e.key || '') || /^F1([3-7])$/.exec(e.code || ''); if(m) n = +m[1] - 2;
    else if(armed && Date.now() - armed < 1500 && /^(Digit|Numpad)[1-5]$/.test(e.code)){ n = +e.code.slice(-1); armed = 0; }
    else if(e.ctrlKey && e.shiftKey && !e.altKey && /^Digit[1-5]$/.test(e.code)) n = +e.code.slice(5);
    if(!n || e.repeat) return;
    e.preventDefault(); e.stopPropagation();
    if((n === 3 || n === 4) && window.parent !== window){ try{ window.parent.postMessage({tqG: n}, '*'); }catch(_){} return; }   // in the overlay: the page around it handles G3/G4
    const f = own(n) || ACT[n - 1]; try{ f(); }catch(err){ console.warn('gkeys', err); }
  }, true);
  /* inside the activities overlay, G keys pressed there come back to this page */
  window.addEventListener('message', e => { const d = e.data; if(d && (d.tqG === 3 || d.tqG === 4) && ov && e.source === ov.querySelector('iframe').contentWindow){ const f = own(d.tqG) || ACT[d.tqG - 1]; f(); } });
  window.TQGkeys = {g1, g2, g3, g4, g5};
})();
