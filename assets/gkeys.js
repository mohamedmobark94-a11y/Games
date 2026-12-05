/* G-keys: the four extra keys G1–G4 on Mohamed's keyboard, as shortcuts in lessons, the corrector and the class activities.
   The keyboard's own app (e.g. Logitech G HUB) sets each G key to send F13, F14, F15, F16 (keys no program uses).
     G1 = F13  pen on / off
     G2 = F14  next pen tool (pen → highlighter → laser/eraser)
     G3 = F15  the class-tools panel «إدارة الحصة» (traffic light, timer, stars, encouragement): show / fold
     G4 = F16  «🧩 أنشطة الحلقة»: open / close the Qur'an class activities (hw/halaqa.html)
   Also Ctrl+Shift+1…4 (for a keyboard without G keys). Test page: app/keys.html.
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
    if(ov){ ov.remove(); ov = null; return; }
    let c = {}; try{ c = (window.TQG && TQG.ctx && TQG.ctx()) || {}; }catch(_){}
    const q = new URLSearchParams(); ['s', 'from', 'to', 'name', 'theme'].forEach(k => { if(c[k]) q.set(k, c[k]); });
    ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:3vh 3vw;z-index:2147483600;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45);background:#0B1E2D;border:3px solid #E2B85C';
    ov.innerHTML = '<iframe allow="autoplay; microphone" style="width:100%;height:100%;border:0;display:block"></iframe><button type="button" title="إغلاق (G4)" style="position:absolute;top:6px;left:50%;margin-left:-20px;width:40px;height:40px;border-radius:50%;border:2px solid #E2B85C;background:#fff;color:#0e4d3c;font:900 20px system-ui;cursor:pointer">✕</button>';
    const url = SITE + 'hw/halaqa.html' + (q.toString() ? '?' + q : '');
    ov.querySelector('iframe').src = window.TQG && TQG.wrap ? TQG.wrap(url) : url;   // the add-on wraps it in its own page (Quran.com blocks outside frames)
    ov.querySelector('button').onclick = g4;
    document.body.appendChild(ov);
  }
  const ACT = [g1, g2, g3, g4];
  document.addEventListener('keydown', e => {
    let n = 0;
    const m = /^F1([3-6])$/.exec(e.key || '') || /^F1([3-6])$/.exec(e.code || ''); if(m) n = +m[1] - 2;
    else if(e.ctrlKey && e.shiftKey && !e.altKey && /^Digit[1-4]$/.test(e.code)) n = +e.code.slice(5);
    if(!n || e.repeat) return;
    e.preventDefault(); e.stopPropagation();
    if(n >= 3 && window.parent !== window){ try{ window.parent.postMessage({tqG: n}, '*'); }catch(_){} return; }   // in the overlay: the page around it handles G3/G4
    const f = own(n) || ACT[n - 1]; try{ f(); }catch(err){ console.warn('gkeys', err); }
  }, true);
  /* inside the activities overlay, G keys pressed there come back to this page */
  window.addEventListener('message', e => { const d = e.data; if(d && (d.tqG === 3 || d.tqG === 4) && ov && e.source === ov.querySelector('iframe').contentWindow){ const f = own(d.tqG) || ACT[d.tqG - 1]; f(); } });
  window.TQGkeys = {g1, g2, g3, g4};
})();
