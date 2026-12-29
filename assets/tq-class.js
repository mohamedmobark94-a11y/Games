/* 🧰 TQClass — classroom tools over any page (in the spirit of ClassroomScreen):
   ⏱️ timer · ⏲️ stopwatch · 🔁 repetition counter · 🎲 dice · 🎡 name wheel · 🚦 work signs (اسمع / ردّد / وحدك / انتبه)
   · ⭐ stickers (kept per student) · 🎨 bright backgrounds (light only, chosen per student).
   Usage: <script src="../assets/tq-class.js"></script> then TQClass.mount({lang: () => 'ar'|'en', name: () => studentName, theme: 'boy'|'girl'|'teen'}).
   Each tool is a small card the teacher can drag anywhere; ✕ closes it. Nothing is sent anywhere. */
(function(){
  if(window.TQClass) return;
  const BASE = ((document.currentScript && document.currentScript.src) || '').replace(/[^/]*$/, '');   // …/assets/
  const css = `
body.tqc-on{padding-bottom:96px!important}
@media(min-width:900px){body.tqc-side{padding-right:326px!important}}
.tqc-dock{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:9400;display:flex;align-items:center;gap:2px;padding:8px 12px;background:#fff;border-radius:22px;box-shadow:0 10px 34px rgba(0,0,0,.22);max-width:calc(100vw - 20px);overflow-x:auto;direction:ltr}
.tqc-dock button{flex:0 0 auto;min-width:76px;border:0;background:none;border-radius:14px;padding:6px 6px 4px;cursor:pointer;font:700 13px/1.25 Cairo,system-ui,sans-serif;color:#33475B;display:flex;flex-direction:column;align-items:center;gap:3px}
.tqc-dock button b{font-size:32px;line-height:1.1}
.tqc-dock .side{display:flex;flex-direction:column;gap:4px}.tqc-dock .side button{min-width:44px;padding:4px}.tqc-dock .side button b{font-size:22px}
.tqc-dock button:hover{background:#F4F7FB}
.tqc-dock button.on{background:#FFF1DA;box-shadow:inset 0 -3px 0 #FFB547}
.tqc-dock .sep{width:2px;align-self:stretch;background:#EEF2F7;margin:6px 4px;border-radius:2px}
.tqc-dock.mini>button:not([data-mini]),.tqc-dock.mini .side,.tqc-dock.mini .sep{display:none}
.tqc-tray{position:fixed;top:64px;bottom:92px;z-index:9300;width:300px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;pointer-events:none;padding:4px}
.tqc-tray>.tqc-w{position:static;pointer-events:auto;flex:0 0 auto;width:auto}
.tqc-w{position:fixed;z-index:9300;background:#fff;border-radius:22px;box-shadow:0 12px 34px rgba(0,0,0,.22);min-width:230px;font:600 16px/1.5 Cairo,system-ui,sans-serif;color:#1F2A37;overflow:hidden;touch-action:none}
.tqc-h{display:flex;align-items:center;gap:6px;padding:6px 10px;background:linear-gradient(90deg,#FFE7B8,#FFD3C4);cursor:grab;font-weight:800;user-select:none}
.tqc-h span{flex:1}.tqc-h button{border:0;background:#fff8;border-radius:10px;width:30px;height:30px;cursor:pointer;font-size:15px}
.tqc-b{padding:10px 12px;text-align:center}
.tqc-row{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0}
.tqc-row button,.tqc-btn{border:2px solid #E3E9F1;background:#fff;border-radius:12px;min-width:44px;min-height:40px;padding:0 10px;font:800 15px Cairo,system-ui,sans-serif;cursor:pointer;color:#33475B}
.tqc-row button.on{background:#1E78E0;border-color:#1E78E0;color:#fff}
.tqc-go{background:#1FA463!important;border-color:#1FA463!important;color:#fff!important}
.tqc-big{font:900 64px/1.1 'Baloo Bhaijaan 2',Cairo,system-ui,sans-serif;font-variant-numeric:tabular-nums;direction:ltr}
.tqc-ring{width:190px;height:190px;margin:0 auto;position:relative}
.tqc-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.tqc-ring .tqc-big{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:44px}
.tqc-beads{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0;max-width:330px}
.tqc-bead{width:34px;height:34px;border-radius:50%;background:#EEF2F7;border:3px solid #DCE4EE;transition:.25s}
.tqc-bead.on{background:radial-gradient(circle at 35% 30%,#fff 0 18%,#FFC93C 19% 100%);border-color:#F2A900;transform:scale(1.12)}
.tqc-tap{width:100%;min-height:64px;border:0;border-radius:18px;background:linear-gradient(135deg,#1FA463,#16C79A);color:#fff;font:900 24px Cairo,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 0 #127A4D}
.tqc-tap:active{transform:translateY(4px);box-shadow:0 2px 0 #127A4D}
.tqc-die{width:120px;height:120px;margin:6px auto;border-radius:24px;background:#fff;border:4px solid #33475B;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:12px;box-sizing:border-box;cursor:pointer}
.tqc-die i{width:22px;height:22px;border-radius:50%;background:#E0524B;margin:auto;visibility:hidden}.tqc-die i.on{visibility:visible}
.tqc-die.roll{animation:tqcRoll .6s ease-out}
@keyframes tqcRoll{0%{transform:rotate(0) scale(.8)}60%{transform:rotate(300deg) scale(1.1)}100%{transform:rotate(360deg) scale(1)}}
.tqc-wheel{width:240px;height:240px;margin:6px auto;position:relative}
.tqc-wheel canvas{width:100%;height:100%;transition:transform 3.6s cubic-bezier(.12,.75,.15,1)}
.tqc-wheel:after{content:'▼';position:absolute;top:-14px;left:50%;transform:translateX(-50%);font-size:28px;color:#E0524B}
.tqc-names{width:100%;min-height:60px;border:2px solid #E3E9F1;border-radius:12px;font:600 14px Cairo,system-ui,sans-serif;padding:6px;box-sizing:border-box;direction:rtl}
.tqc-sign{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9350;display:flex;align-items:center;gap:14px;padding:10px 26px;border-radius:999px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.25);font:900 30px Cairo,system-ui,sans-serif;border:4px solid var(--c);color:var(--c);animation:tqcIn .4s cubic-bezier(.3,1.7,.5,1)}
.tqc-sign b{font-size:40px}
@keyframes tqcIn{from{transform:translateX(-50%) scale(.6);opacity:0}}
.tqc-stk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.tqc-stk button{border:0;background:none;cursor:pointer;padding:0}
.tqc-badge{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:34px;background:radial-gradient(circle at 35% 30%,#fff 0 12%,var(--c) 13% 100%);border:4px solid #fff;box-shadow:0 0 0 3px var(--c),0 6px 14px rgba(0,0,0,.2);margin:auto}
.tqc-shelf{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;min-height:30px;margin-top:8px;font-size:22px}
.tqc-fly{position:fixed;left:50%;top:45%;z-index:9700;transform:translate(-50%,-50%);pointer-events:none;animation:tqcFly 1.6s cubic-bezier(.3,1.5,.5,1) forwards}
.tqc-fly .tqc-badge{width:190px;height:190px;font-size:110px;border-width:10px}
.tqc-fly div.t{text-align:center;font:900 34px Cairo,system-ui,sans-serif;color:#5a3b00;background:#FFF6D5;border-radius:999px;padding:4px 18px;margin-top:10px;box-shadow:0 8px 20px rgba(0,0,0,.2)}
@keyframes tqcFly{0%{transform:translate(-50%,-50%) scale(.2) rotate(-20deg);opacity:0}25%{transform:translate(-50%,-50%) scale(1.1) rotate(6deg);opacity:1}75%{transform:translate(-50%,-50%) scale(1) rotate(0);opacity:1}100%{transform:translate(-50%,-50%) scale(.3);opacity:0}}
.tqc-bgs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.tqc-bgs button{width:100%;height:46px;border-radius:12px;border:3px solid #fff;box-shadow:0 0 0 2px #E3E9F1;cursor:pointer}
.tqc-bgs button.on{box-shadow:0 0 0 3px #1E78E0}
.tqc-fx{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.tqc-fx i{position:absolute;display:block;will-change:transform}
.tqc-fx.clouds i{top:var(--y);left:-260px;width:var(--w);height:calc(var(--w) * .38);background:radial-gradient(ellipse at 30% 60%,#fff 0 40%,transparent 42%),radial-gradient(ellipse at 62% 45%,#fff 0 45%,transparent 47%),radial-gradient(ellipse at 50% 70%,#fff 0 48%,transparent 50%);opacity:.85;animation:tqcDrift var(--d) linear infinite;animation-delay:var(--dl)}
@keyframes tqcDrift{to{transform:translateX(calc(100vw + 520px))}}
.tqc-fx.petals i,.tqc-fx.leaves i{top:-30px;left:var(--x);width:16px;height:12px;border-radius:70% 0 70% 0;background:var(--c);opacity:.85;animation:tqcFall var(--d) linear infinite;animation-delay:var(--dl)}
@keyframes tqcFall{0%{transform:translate(0,0) rotate(0)}25%{transform:translate(40px,25vh) rotate(120deg)}50%{transform:translate(-30px,50vh) rotate(220deg)}75%{transform:translate(35px,75vh) rotate(300deg)}100%{transform:translate(0,105vh) rotate(400deg)}}
.tqc-fx.bubbles i{bottom:-30px;left:var(--x);width:var(--w);height:var(--w);border-radius:50%;border:2px solid #ffffffcc;background:radial-gradient(circle at 30% 30%,#ffffffcc 0 15%,#ffffff22 16%);animation:tqcRise var(--d) ease-in infinite;animation-delay:var(--dl)}
@keyframes tqcRise{0%{transform:translate(0,0)}50%{transform:translate(14px,-55vh)}100%{transform:translate(-10px,-110vh)}}
.tqc-fx.twinkle i{top:var(--y);left:var(--x);width:var(--w);height:var(--w);background:radial-gradient(circle,#FFF6C8 0 30%,transparent 60%);animation:tqcTw var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}
@keyframes tqcTw{from{opacity:.15;transform:scale(.6)}to{opacity:1;transform:scale(1.3)}}
.tqc-fx.glow i{top:var(--y);left:var(--x);width:6px;height:6px;border-radius:50%;background:#FFE7A3;box-shadow:0 0 10px #FFD36B;animation:tqcGlow var(--d) ease-in-out infinite;animation-delay:var(--dl)}
@keyframes tqcGlow{0%{opacity:0;transform:translateY(0)}50%{opacity:1}100%{opacity:0;transform:translateY(-120px)}}
@media(prefers-reduced-motion:reduce){.tqc-fx i{animation:none!important;opacity:.5}}
body.tqc-pic #t,body.tqc-pic #hi,body.tqc-pic h1,body.tqc-pic h2{text-shadow:0 0 4px #fff,0 0 10px #fff,0 0 18px #fff}
.tqc-bgs button.pic{background-size:cover!important;background-position:center!important}
.tqc-ruler{position:fixed;inset:0;z-index:9200;pointer-events:none}
.tqc-ruler .dim{position:absolute;left:0;right:0;background:rgba(30,45,60,.42);pointer-events:none}
.tqc-ruler .band{position:absolute;left:0;right:0;border-top:4px solid #FFB547;border-bottom:4px solid #FFB547;box-shadow:0 0 0 2px #fff inset;pointer-events:auto;cursor:ns-resize;touch-action:none}
.tqc-ruler .band .ctl{position:absolute;top:50%;transform:translateY(-50%);inset-inline-end:8px;display:flex;gap:4px}
.tqc-ruler .band .ctl button{width:34px;height:34px;border-radius:10px;border:0;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer;font-size:15px}
.tqc-shade{position:fixed;left:0;right:0;bottom:0;z-index:9200;background:repeating-linear-gradient(45deg,#FFF6E0 0 22px,#FFEFC9 22px 44px);box-shadow:0 -8px 24px rgba(0,0,0,.2);touch-action:none}
.tqc-shade .grip{position:absolute;top:-22px;left:50%;transform:translateX(-50%);width:120px;height:44px;border-radius:22px;background:#FFB547;color:#fff;font:900 18px Cairo,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;cursor:ns-resize;box-shadow:0 4px 12px rgba(0,0,0,.25)}
.tqc-shade .x{position:absolute;top:8px;inset-inline-end:10px;width:34px;height:34px;border:0;border-radius:10px;background:#fff;cursor:pointer}
.tqc-sw{font:900 52px/1.1 'Baloo Bhaijaan 2',Cairo,system-ui,sans-serif;direction:ltr;font-variant-numeric:tabular-nums}
.tqc-done{animation:tqcPulse .5s ease-in-out 6 alternate}
@keyframes tqcPulse{to{transform:scale(1.08);box-shadow:0 0 0 10px rgba(255,181,71,.5),0 16px 44px rgba(0,0,0,.28)}}
`;
  /* light, cheerful backgrounds only (Mohamed: never dark) — drawn with CSS, no pictures to load */
  const BGS = {
    /* the places of the lessons (tq-world.js): things at the edges, an empty middle for the page */
    ks: {ar: 'بوابة الحديقة', en: 'Garden gate', img: '../place/k-s', x: '.webp'},
    kl: {ar: 'بيت الشجرة', en: 'Tree house', img: '../place/k-l', x: '.webp'},
    kp: {ar: 'الورشة', en: 'Workshop', img: '../place/k-p', x: '.webp'},
    km: {ar: 'التلّ', en: 'Hilltop', img: '../place/k-m', x: '.webp'},
    ts: {ar: 'المخيّم', en: 'Camp', img: '../place/t-s', x: '.webp'},
    tl: {ar: 'المرصد', en: 'Observatory', img: '../place/t-l', x: '.webp'},
    tp: {ar: 'السفينة', en: 'Ship', img: '../place/t-p', x: '.webp'},
    tm: {ar: 'القمّة', en: 'Summit', img: '../place/t-m', x: '.webp'},
    os: {ar: 'الفناء الأندلسي', en: 'Courtyard', img: '../place/o-s', x: '.webp'},
    ol: {ar: 'المكتبة', en: 'Library', img: '../place/o-l', x: '.webp'},
    op: {ar: 'المكتب', en: 'Study', img: '../place/o-p', x: '.webp'},
    om: {ar: 'الشرفة', en: 'Terrace', img: '../place/o-m', x: '.webp'},
    none: {ar: 'بدون', en: 'None', v: ''},
    /* 3D pictures (Canva), each with its own gentle motion */
    p_room: {ar: 'ركن القراءة', en: 'Reading corner', img: 'room'},
    p_bal: {ar: 'مناطيد ونجوم', en: 'Balloons & stars', img: 'balloons', fx: 'glow'},
    p_hills: {ar: 'تلال وطائرات ورقية', en: 'Hills & kites', img: 'hills', fx: 'clouds'},
    p_garden: {ar: 'حديقة الزهور', en: 'Flower garden', img: 'garden', fx: 'petals'},
    p_court: {ar: 'فناء أندلسي', en: 'Andalusian courtyard', img: 'courtyard', fx: 'leaves'},
    p_space: {ar: 'الفضاء', en: 'Space', img: 'space', fx: 'twinkle'},
    p_sea: {ar: 'تحت البحر', en: 'Under the sea', img: 'sea', fx: 'bubbles'},
    p_oasis: {ar: 'الواحة', en: 'Oasis', img: 'oasis', fx: 'glow'},
    sky: {ar: 'سماء', en: 'Sky', v: 'radial-gradient(ellipse 160px 60px at 12% 18%,#fff 60%,transparent 62%),radial-gradient(ellipse 220px 70px at 78% 12%,#fff 60%,transparent 62%),radial-gradient(ellipse 140px 50px at 55% 30%,#ffffffcc 60%,transparent 62%),linear-gradient(#BFE3FF,#EAF6FF 70%)'},
    garden: {ar: 'حديقة', en: 'Garden', v: 'radial-gradient(circle at 88% 10%,#FFE27A 0 50px,#FFF3B0 52px 80px,transparent 82px),linear-gradient(transparent 78%,#BFEAA3 78%),linear-gradient(#D9F2FF,#F4FBEF)'},
    sea: {ar: 'بحر', en: 'Sea', v: 'radial-gradient(circle at 50% 120%,transparent 0 30px,#ffffff55 31px 34px,transparent 35px) 0 0/80px 40px,linear-gradient(#DDF6FF,#B5ECF0)'},
    desert: {ar: 'صحراء', en: 'Desert', v: 'radial-gradient(circle at 15% 15%,#FFD36B 0 46px,#FFEBB0 48px 72px,transparent 74px),radial-gradient(ellipse 60% 22% at 30% 100%,#F3D49A 98%,transparent),radial-gradient(ellipse 55% 20% at 85% 100%,#EEC98A 98%,transparent),linear-gradient(#FFF1D6,#FFF8EC)'},
    stars: {ar: 'نجوم', en: 'Stars', v: 'radial-gradient(circle,#FFC93C 0 3px,transparent 4px) 0 0/90px 90px,radial-gradient(circle,#B9A6FF 0 2px,transparent 3px) 45px 45px/90px 90px,linear-gradient(#F3EEFF,#FBF9FF)'},
    flowers: {ar: 'زهور', en: 'Flowers', v: 'radial-gradient(circle,#FFB3D1 0 6px,transparent 7px) 0 0/70px 70px,radial-gradient(circle,#FFE08A 0 3px,transparent 4px) 0 0/70px 70px,radial-gradient(circle,#C9B6FF 0 5px,transparent 6px) 35px 35px/70px 70px,linear-gradient(#FFF0F7,#FFF8FC)'},
    mint: {ar: 'نعناع', en: 'Mint', v: 'repeating-linear-gradient(45deg,#ffffff00 0 22px,#ffffff88 22px 24px),linear-gradient(#E3F8EF,#F6FFFB)'}
  };
  const SIGNS = [
    {k: 'listen', e: '👂', ar: 'اسمع جيدًا', en: 'Listen carefully', c: '#1E78E0'},
    {k: 'repeat', e: '🗣️', ar: 'ردّد معي', en: 'Repeat after me', c: '#D9579B'},
    {k: 'alone', e: '📖', ar: 'اقرأ وحدك', en: 'Now read alone', c: '#1FA463'},
    {k: 'look', e: '👀', ar: 'انظر إلى الشاشة', en: 'Look at the screen', c: '#C98A12'},
    {k: 'quiet', e: '🤫', ar: 'هدوء من فضلك', en: 'Quiet, please', c: '#7B61FF'},
    {k: 'think', e: '🤔', ar: 'فكّر قبل أن تجيب', en: 'Think, then answer', c: '#E0524B'}
  ];
  const STK = [
    {e: '🌟', c: '#FFC93C', ar: 'نجم الحلقة', en: 'Star of the class'}, {e: '📖', c: '#1FA463', ar: 'قارئ ممتاز', en: 'Great reader'},
    {e: '🧠', c: '#7B61FF', ar: 'حافظ بارع', en: 'Super memoriser'}, {e: '🎯', c: '#E0524B', ar: 'إجابة دقيقة', en: 'Spot on'},
    {e: '💪', c: '#1E78E0', ar: 'مجتهد', en: 'Hard worker'}, {e: '🤲', c: '#0F7B5F', ar: 'بارك الله فيك', en: 'Bārak Allāhu fīk'},
    {e: '🏆', c: '#F29F05', ar: 'بطل اليوم', en: 'Champion of the day'}, {e: '❤️', c: '#D9579B', ar: 'أدب جميل', en: 'Lovely manners'}
  ];
  let O = {lang: () => 'ar', name: () => '', theme: 'boy'}, AC = null, Z = 9300;
  const L = (a, e) => O.lang() === 'en' ? e : a;
  const ls = {get(k, d){ try{ const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(_){ return d; } }, set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} }};
  const who = () => String(O.name() || 'class').trim().toLowerCase();
  function tone(f, d, t, v){ try{ AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if(AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + (t || 0); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v || .25, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(AC.destination); o.start(s); o.stop(s + d); }catch(_){} }
  const ding = () => { tone(880, .25); tone(1175, .35, .12); };
  const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .35, i * .12, .3));
  const tick = () => tone(1400, .05, 0, .12);

  /* a draggable card */
  /* cards sit in a tidy column (the tray) on the side away from the pen bar; drag a card's title to take it out and place it anywhere,
     «⊞» in the dock puts them all back in the column */
  let TRAY = null;
  function tray(){
    if(!TRAY){ TRAY = document.createElement('div'); TRAY.className = 'tqc-tray'; document.body.appendChild(TRAY); }
    TRAY.style.right = '10px';       // always on the right; the page moves aside so nothing is hidden behind the tools
    return TRAY;
  }
  function card(id, title, body, w){
    let el = document.getElementById('tqc-' + id);
    if(el){ el.style.zIndex = ++Z; return el; }
    el = document.createElement('div'); el.className = 'tqc-w'; el.id = 'tqc-' + id;
    el.innerHTML = '<div class="tqc-h"><span>' + title + '</span><button type="button" data-x title="✕">✕</button></div><div class="tqc-b"></div>';
    el.querySelector('.tqc-b').appendChild(body);
    tray().appendChild(el); OPEN[id] = el; dockMark();
    el.querySelector('[data-x]').onclick = () => close(id);
    const h = el.querySelector('.tqc-h'); let dx, dy, drag = false;
    h.addEventListener('pointerdown', e => { if(e.target.closest('button')) return; drag = true; const r = el.getBoundingClientRect();
      if(el.parentNode === TRAY){ document.body.appendChild(el); el.style.width = r.width + 'px'; el.style.left = r.left + 'px'; el.style.top = r.top + 'px'; dockMark(); }
      dx = e.clientX - r.left; dy = e.clientY - r.top; h.setPointerCapture(e.pointerId); el.style.zIndex = ++Z; });
    h.addEventListener('pointermove', e => { if(!drag) return; el.style.left = Math.max(0, Math.min(innerWidth - 80, e.clientX - dx)) + 'px'; el.style.top = Math.max(0, Math.min(innerHeight - 40, e.clientY - dy)) + 'px'; });
    h.addEventListener('pointerup', () => { drag = false; });
    el.addEventListener('pointerdown', () => { el.style.zIndex = ++Z; });
    return el;
  }
  function close(id){ const el = OPEN[id]; if(!el) return; if(el._stop) el._stop(); el.remove(); delete OPEN[id]; dockMark(); }
  function tidy(){ Object.values(OPEN).forEach(el => { el.style.left = el.style.top = el.style.width = ''; tray().appendChild(el); }); dockMark(); }
  let DOCK = null;
  function dockMark(){ document.body.classList.toggle('tqc-side', !!(TRAY && TRAY.children.length)); if(!DOCK) return; DOCK.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', !!OPEN[b.dataset.t] || (b.dataset.t === 'ruler' && !!RUL) || (b.dataset.t === 'shade' && !!SH))); }
  const OPEN = {};
  const div = h => { const d = document.createElement('div'); d.innerHTML = h; return d; };
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* ⏱️ timer: a ring that empties; the last 5 seconds tick; at zero a chime and the card pulses */
  function timer(){
    const b = div('<div class="tqc-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#EEF2F7" stroke-width="10"/><circle data-r cx="50" cy="50" r="44" fill="none" stroke="#1FA463" stroke-width="10" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><div class="tqc-big" data-t>1:00</div></div>' +
      '<div class="tqc-row">' + [[30, '30ث'], [60, '1'], [120, '2'], [180, '3'], [300, '5'], [600, '10']].map(x => '<button type="button" data-s="' + x[0] + '">' + (x[0] < 60 ? L('30 ث', '30 s') : x[1] + L(' د', ' m')) + '</button>').join('') + '</div>' +
      '<div class="tqc-row"><button type="button" data-m="-30">−30</button><button type="button" class="tqc-go" data-go>▶</button><button type="button" data-rs>↺</button><button type="button" data-m="30">+30</button></div>');
    const el = card('timer', '⏱️ ' + L('المؤقت', 'Timer'), b);
    let total = 60, left = 60, run = null, end = 0;
    const R = b.querySelector('[data-r]'), T = b.querySelector('[data-t]'), G = b.querySelector('[data-go]');
    const paint = () => { T.textContent = mmss(left); const f = total ? left / total : 0; R.style.strokeDashoffset = 276.5 * (1 - f); R.style.stroke = f > .5 ? '#1FA463' : f > .2 ? '#F2A900' : '#E0524B'; G.textContent = run ? '⏸' : '▶'; };
    const stop = () => { clearInterval(run); run = null; paint(); };
    const go = () => { if(run) return stop(); if(left <= 0) left = total; el.classList.remove('tqc-done'); end = Date.now() + left * 1000;
      run = setInterval(() => { const n = Math.ceil((end - Date.now()) / 1000); if(n !== left){ left = n; if(left <= 5 && left > 0) tick(); }
        if(left <= 0){ left = 0; stop(); fanfare(); el.classList.add('tqc-done'); } paint(); }, 200); paint(); };
    b.querySelectorAll('[data-s]').forEach(x => x.onclick = () => { stop(); total = left = +x.dataset.s; el.classList.remove('tqc-done'); paint(); });
    b.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { left = Math.max(5, left + +x.dataset.m); total = Math.max(total, left); if(run) end = Date.now() + left * 1000; paint(); });
    b.querySelector('[data-rs]').onclick = () => { stop(); left = total; el.classList.remove('tqc-done'); paint(); };
    G.onclick = go; el._stop = stop; paint();
  }
  /* ⏲️ stopwatch (how long did the reading take?) with laps */
  function stopwatch(){
    const b = div('<div class="tqc-sw" data-t>0:00.0</div><div class="tqc-row"><button type="button" class="tqc-go" data-go>▶</button><button type="button" data-lap>🏁 ' + L('لفّة', 'Lap') + '</button><button type="button" data-rs>↺</button></div><div data-laps style="font-size:14px;color:#5B6B7C;max-height:110px;overflow:auto"></div>');
    const el = card('sw', '⏲️ ' + L('ساعة الإيقاف', 'Stopwatch'), b);
    let t0 = 0, acc = 0, run = null; const T = b.querySelector('[data-t]'), G = b.querySelector('[data-go]'), LP = b.querySelector('[data-laps]');
    const now = () => acc + (run ? Date.now() - t0 : 0);
    const fmt = ms => Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0') + '.' + Math.floor(ms / 100) % 10;
    const paint = () => { T.textContent = fmt(now()); G.textContent = run ? '⏸' : '▶'; };
    G.onclick = () => { if(run){ acc = now(); clearInterval(run); run = null; } else { t0 = Date.now(); run = setInterval(paint, 100); } paint(); };
    b.querySelector('[data-lap]').onclick = () => { if(!now()) return; LP.insertAdjacentHTML('afterbegin', '<div>🏁 ' + (LP.children.length + 1) + ' · ' + fmt(now()) + '</div>'); ding(); };
    b.querySelector('[data-rs]').onclick = () => { clearInterval(run); run = null; acc = 0; LP.innerHTML = ''; paint(); };
    el._stop = () => clearInterval(run); paint();
  }
  /* 🔁 repetition counter: one bead per repetition, a big tap button, a celebration when all are done */
  function counter(){
    const b = div('<div class="tqc-row">' + [3, 5, 7, 10, 20].map(n => '<button type="button" data-n="' + n + '">×' + n + '</button>').join('') + '</div><div class="tqc-big" data-c style="font-size:54px">0 / 7</div><div class="tqc-beads" data-b></div>' +
      '<button type="button" class="tqc-tap" data-tap>➕ ' + L('مرّة', 'Once more') + '</button><div class="tqc-row"><button type="button" data-u>↶</button><button type="button" data-rs>↺</button></div>');
    const el = card('rep', '🔁 ' + L('عدّاد التكرار', 'Repeat counter'), b);
    let N = ls.get('tqc-repN', 7), c = 0; const C = b.querySelector('[data-c]'), B = b.querySelector('[data-b]');
    const paint = () => { C.textContent = c + ' / ' + N; B.innerHTML = Array.from({length: N}, (_, i) => '<i class="tqc-bead' + (i < c ? ' on' : '') + '"></i>').join(''); b.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', +x.dataset.n === N)); };
    b.querySelectorAll('[data-n]').forEach(x => x.onclick = () => { N = +x.dataset.n; ls.set('tqc-repN', N); c = 0; el.classList.remove('tqc-done'); paint(); });
    b.querySelector('[data-tap]').onclick = () => { if(c >= N) return; c++; paint(); if(c >= N){ fanfare(); el.classList.add('tqc-done'); fly(STK[0], L('أحسنت! أكملت ', 'Well done! ') + N + L(' مرات', ' times')); } else tone(660 + c * 40, .15); };
    b.querySelector('[data-u]').onclick = () => { c = Math.max(0, c - 1); el.classList.remove('tqc-done'); paint(); };
    b.querySelector('[data-rs]').onclick = () => { c = 0; el.classList.remove('tqc-done'); paint(); };
    paint();
  }
  /* 🎲 dice: 1 or 2 dice (how many times to repeat, which ayah to start from…) */
  function dice(){
    const pips = {1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]};
    const face = n => Array.from({length: 9}, (_, i) => '<i class="' + (pips[n].includes(i) ? 'on' : '') + '"></i>').join('');
    const b = div('<div class="tqc-row"><button type="button" data-k="1" class="on">🎲</button><button type="button" data-k="2">🎲🎲</button></div><div data-d style="display:flex;gap:10px;justify-content:center"></div><div class="tqc-big" data-s style="font-size:40px"></div>');
    card('dice', '🎲 ' + L('النرد', 'Dice'), b);
    let K = 1; const D = b.querySelector('[data-d]'), S = b.querySelector('[data-s]');
    const draw = vals => { D.innerHTML = vals.map(v => '<div class="tqc-die">' + face(v) + '</div>').join(''); D.querySelectorAll('.tqc-die').forEach(x => x.onclick = roll); };
    const roll = () => { const v = Array.from({length: K}, () => 1 + Math.floor(Math.random() * 6)); draw(v); D.querySelectorAll('.tqc-die').forEach(x => x.classList.add('roll')); S.textContent = '';
      [0, 1, 2].forEach(i => tone(300 + i * 90, .07, i * .09)); setTimeout(() => { S.textContent = K > 1 ? v.join(' + ') + ' = ' + (v[0] + v[1]) : v[0]; ding(); }, 600); };
    b.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { K = +x.dataset.k; b.querySelectorAll('[data-k]').forEach(y => y.classList.toggle('on', y === x)); roll(); });
    draw([6]); S.textContent = L('اضغط النرد', 'Tap the dice');
  }
  /* 🎡 name / question wheel (group classes: who reads next; or a list of tasks) */
  function wheel(){
    const saved = ls.get('tqc-wheel-' + who(), null) || (O.name() ? [O.name(), L('المعلّم', 'Teacher')] : [L('أحمد', 'Ahmad'), L('سارة', 'Sara'), L('عمر', 'Omar')]);
    const b = div('<div class="tqc-wheel"><canvas width="480" height="480"></canvas></div><div class="tqc-big" data-w style="font-size:30px;min-height:40px"></div>' +
      '<div class="tqc-row"><button type="button" class="tqc-go" data-go>🎡 ' + L('أدِر', 'Spin') + '</button><button type="button" data-ed>✏️</button></div>' +
      '<textarea class="tqc-names" data-n hidden placeholder="' + L('اسم في كل سطر', 'One name per line') + '"></textarea>');
    card('wheel', '🎡 ' + L('عجلة الأسماء', 'Name wheel'), b, 280);
    const cv = b.querySelector('canvas'), x = cv.getContext('2d'), W = b.querySelector('[data-w]'), TA = b.querySelector('[data-n]');
    let names = saved, rot = 0;
    const COL = ['#FFB547', '#1FA463', '#1E78E0', '#D9579B', '#7B61FF', '#16C7C7', '#E0524B', '#F2C14E'];
    const draw = () => { x.clearRect(0, 0, 480, 480); const n = names.length || 1, a = 2 * Math.PI / n;
      names.forEach((s, i) => { x.beginPath(); x.moveTo(240, 240); x.arc(240, 240, 232, i * a, (i + 1) * a); x.fillStyle = COL[i % COL.length]; x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke();
        x.save(); x.translate(240, 240); x.rotate(i * a + a / 2); x.fillStyle = '#fff'; x.font = '800 ' + (n > 8 ? 22 : 30) + 'px Cairo, sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(String(s).slice(0, 14), 215, 0); x.restore(); });
      x.beginPath(); x.arc(240, 240, 30, 0, 7); x.fillStyle = '#fff'; x.fill(); };
    b.querySelector('[data-go]').onclick = () => { if(!names.length) return; const n = names.length, k = Math.floor(Math.random() * n), a = 360 / n;
      rot += 360 * 5 + (360 - (rot % 360)) + (270 - (k * a + a / 2)); cv.style.transform = 'rotate(' + rot + 'deg)'; W.textContent = '';
      let t = 0; const iv = setInterval(() => { tick(); if(++t > 20) clearInterval(iv); }, 160);
      setTimeout(() => { W.textContent = '🎉 ' + names[k]; fanfare(); }, 3700); };
    b.querySelector('[data-ed]').onclick = () => { if(TA.hidden){ TA.value = names.join('\n'); TA.hidden = false; } else { names = TA.value.split('\n').map(s => s.trim()).filter(Boolean); ls.set('tqc-wheel-' + who(), names); TA.hidden = true; draw(); } };
    draw();
  }
  /* 🚦 work signs: one big sign at the top of the screen (tap it again to hide) */
  let SIGN = null;
  function signs(){
    const b = div('<div class="tqc-row" style="flex-direction:column">' + SIGNS.map(s => '<button type="button" data-k="' + s.k + '" style="border-color:' + s.c + ';color:' + s.c + '">' + s.e + ' ' + L(s.ar, s.en) + '</button>').join('') + '<button type="button" data-k="">✕ ' + L('إخفاء', 'Hide') + '</button></div>');
    card('signs', '🚦 ' + L('إشارات العمل', 'Work signs'), b);
    b.querySelectorAll('[data-k]').forEach(x => x.onclick = () => show(x.dataset.k));
    function show(k){ if(SIGN){ SIGN.remove(); SIGN = null; } const s = SIGNS.find(y => y.k === k); if(!s) return;
      SIGN = document.createElement('div'); SIGN.className = 'tqc-sign'; SIGN.style.setProperty('--c', s.c); SIGN.innerHTML = '<b>' + s.e + '</b>' + L(s.ar, s.en);
      SIGN.onclick = () => { SIGN.remove(); SIGN = null; }; document.body.appendChild(SIGN); ding(); }
  }
  /* ⭐ stickers: the teacher gives one → it flies big on the screen with the student's name and joins his shelf (kept on this computer) */
  function fly(s, txt){
    const f = document.createElement('div'); f.className = 'tqc-fly'; f.innerHTML = '<div class="tqc-badge" style="--c:' + s.c + '">' + s.e + '</div><div class="t">' + txt + '</div>';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1700);
    try{ if(window.confetti) confetti({particleCount: 120, spread: 80, origin: {y: .5}}); }catch(_){}
  }
  function stickers(){
    const key = 'tqc-stk-' + who();
    const b = div('<div class="tqc-stk">' + STK.map((s, i) => '<button type="button" data-i="' + i + '" title="' + L(s.ar, s.en) + '"><div class="tqc-badge" style="--c:' + s.c + ';width:54px;height:54px;font-size:28px">' + s.e + '</div></button>').join('') + '</div>' +
      '<div style="margin-top:8px;font-weight:800;color:#5B6B7C" data-n></div><div class="tqc-shelf" data-sh></div><div class="tqc-row"><button type="button" data-rs>🧹 ' + L('تصفير', 'Clear') + '</button></div>');
    card('stk', '⭐ ' + L('الملصقات', 'Stickers'), b, 300);
    const SH = b.querySelector('[data-sh]'), N = b.querySelector('[data-n]');
    const paint = () => { const a = ls.get(key, []); N.textContent = (O.name() ? O.name() + ': ' : '') + a.length + ' ' + L('ملصق', 'stickers'); SH.innerHTML = a.slice(-40).map(i => STK[i] ? STK[i].e : '').join(''); };
    b.querySelectorAll('[data-i]').forEach(x => x.onclick = () => { const s = STK[+x.dataset.i], a = ls.get(key, []); a.push(+x.dataset.i); ls.set(key, a);
      fly(s, L(s.ar, s.en) + (O.name() ? ' · ' + O.name() : '')); fanfare(); paint(); });
    b.querySelector('[data-rs]').onclick = () => { if(confirm(L('تصفير ملصقات هذا الطالب؟', 'Clear this student’s stickers?'))){ ls.set(key, []); paint(); } };
    paint();
  }
  /* 🎨 background (per student; default by look: girl → flowers, teen → mint, boy → sky) */
  /* default look: girl → flower garden, older student → courtyard, boy → hills */
  const DEF = () => O.room ? {girl: 'p_garden', teen: 'p_room', boy: 'p_bal'}[O.theme] || 'p_bal' : ({girl: 'p_garden', teen: 'p_court', boy: 'p_hills'}[O.theme] || 'p_hills');
  let FX = null;
  const rnd = (a, b) => (a + Math.random() * (b - a)).toFixed(1);
  function particles(kind){
    if(FX){ FX.remove(); FX = null; } if(!kind || ls.get('tqc-motion', true) === false) return;
    FX = document.createElement('div'); FX.className = 'tqc-fx ' + kind; let h = '';
    const n = {clouds: 5, petals: 18, leaves: 12, bubbles: 16, twinkle: 26, glow: 18}[kind] || 0;
    for(let k = 0; k < n; k++){
      const C2 = kind === 'petals' ? ['#FFB3D1', '#FFD1E6', '#E7C6FF', '#FFC9A8'][k % 4] : kind === 'leaves' ? ['#9CCB7A', '#C8E09A', '#F2D16B'][k % 3] : '';
      h += '<i style="--x:' + rnd(0, 100) + 'vw;--y:' + rnd(kind === 'clouds' ? 2 : 3, kind === 'clouds' ? 45 : 90) + 'vh;--w:' + (kind === 'clouds' ? rnd(160, 300) : kind === 'bubbles' ? rnd(10, 34) : rnd(8, 22)) + 'px;' +
        '--d:' + (kind === 'clouds' ? rnd(60, 110) : kind === 'twinkle' ? rnd(1.5, 4) : rnd(9, 20)) + 's;--dl:-' + rnd(0, kind === 'clouds' ? 100 : 20) + 's;--c:' + C2 + '"></i>';
    }
    FX.innerHTML = h; document.body.prepend(FX);
  }
  function applyBg(k){
    const b = BGS[k] || BGS.none, B = document.body.style;
    document.body.classList.toggle('tqc-pic', !!b.img);
    if(b.img){ B.background = (b.x ? '' : 'linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.28)),') + 'url(' + BASE + 'img/bg/' + b.img + (b.x || '.jpg') + ') center/cover no-repeat fixed'; particles(b.fx); }
    else { B.background = b.v; B.backgroundAttachment = b.v ? 'fixed' : ''; particles(''); }
  }
  function backgrounds(){
    const key = 'tqc-bg-' + who(), cur = ls.get(key, null);
    const b = div('<div class="tqc-bgs">' + Object.keys(BGS).map(k => '<button type="button" data-k="' + k + '" title="' + L(BGS[k].ar, BGS[k].en) + '"' +
        (BGS[k].img ? ' class="pic" style="background:url(' + BASE + 'img/bg/' + BGS[k].img + (BGS[k].x ? '-s.webp' : '.jpg') + ')"' : ' style="background:' + (BGS[k].v || '#F4F7FB') + ';background-size:cover"') + '></button>').join('') + '</div>' +
      '<label style="display:flex;gap:6px;align-items:center;justify-content:center;margin-top:8px;font-size:14px;cursor:pointer"><input type="checkbox" data-mo' + (ls.get('tqc-motion', true) !== false ? ' checked' : '') + '> ✨ ' + L('حركة خفيفة في الخلفية', 'Gentle motion') + '</label>');
    card('bg', '🎨 ' + L('الخلفية', 'Background'), b, 300);
    const mark = k => b.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x.dataset.k === k));
    b.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { ls.set(key, x.dataset.k); applyBg(x.dataset.k); mark(x.dataset.k); });
    b.querySelector('[data-mo]').onchange = e => { ls.set('tqc-motion', e.target.checked); applyBg(ls.get(key, DEF())); };
    mark(cur || DEF());
  }
  /* 🔦 reading ruler: one bright band (a line of the page), the rest dimmed; drag it, or ↑ ↓; ± changes its height */
  let RUL = null;
  function ruler(){
    if(RUL){ RUL.remove(); RUL = null; dockMark(); return; }
    let y = ls.get('tqc-ruly', Math.round(innerHeight * .4)), h = ls.get('tqc-rulh', 90);
    RUL = document.createElement('div'); RUL.className = 'tqc-ruler';
    RUL.innerHTML = '<div class="dim" data-a></div><div class="band"><div class="ctl"><button type="button" data-h="-1">−</button><button type="button" data-h="1">+</button><button type="button" data-x>✕</button></div></div><div class="dim" data-b></div>';
    document.body.appendChild(RUL);
    const A = RUL.querySelector('[data-a]'), Bd = RUL.querySelector('.band'), Bt = RUL.querySelector('[data-b]');
    const put = () => { y = Math.max(0, Math.min(innerHeight - h, y)); A.style.top = 0; A.style.height = y + 'px'; Bd.style.top = y + 'px'; Bd.style.height = h + 'px'; Bt.style.top = (y + h) + 'px'; Bt.style.bottom = 0; ls.set('tqc-ruly', y); ls.set('tqc-rulh', h); };
    let dy = null;
    Bd.addEventListener('pointerdown', e => { if(e.target.closest('button')) return; dy = e.clientY - y; Bd.setPointerCapture(e.pointerId); });
    Bd.addEventListener('pointermove', e => { if(dy === null) return; y = e.clientY - dy; put(); });
    Bd.addEventListener('pointerup', () => { dy = null; });
    RUL.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { h = Math.max(40, Math.min(400, h + 20 * b.dataset.h)); put(); });
    RUL.querySelector('[data-x]').onclick = ruler;
    RUL._key = e => { if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName)) return; if(e.key === 'ArrowDown' && e.shiftKey){ y += h; put(); e.preventDefault(); } if(e.key === 'ArrowUp' && e.shiftKey){ y -= h; put(); e.preventDefault(); } };
    addEventListener('keydown', RUL._key); const rm = RUL.remove.bind(RUL); RUL.remove = () => { removeEventListener('keydown', RUL._key); rm(); };
    put(); dockMark();
  }
  /* 🙈 curtain: covers the screen from the bottom; drag the handle to uncover line by line (read, then check) */
  let SH = null;
  function shade(){
    if(SH){ SH.remove(); SH = null; dockMark(); return; }
    let top = Math.round(innerHeight * .35);
    SH = document.createElement('div'); SH.className = 'tqc-shade'; SH.innerHTML = '<div class="grip">⇕ ' + L('اسحب', 'Drag') + '</div><button type="button" class="x">✕</button>';
    document.body.appendChild(SH);
    const put = () => { top = Math.max(30, Math.min(innerHeight - 20, top)); SH.style.top = top + 'px'; };
    const G = SH.querySelector('.grip'); let dy = null;
    G.addEventListener('pointerdown', e => { dy = e.clientY - top; G.setPointerCapture(e.pointerId); });
    G.addEventListener('pointermove', e => { if(dy === null) return; top = e.clientY - dy; put(); });
    G.addEventListener('pointerup', () => { dy = null; });
    SH.querySelector('.x').onclick = shade; put(); dockMark();
  }
  const TOOLS = [
    {id: 'timer', e: '⏱️', ar: 'مؤقت', en: 'Timer', f: timer}, {id: 'rep', e: '🔁', ar: 'تكرار', en: 'Repeat', f: counter}, {id: 'signs', e: '🚦', ar: 'إشارات', en: 'Signs', f: signs},
    {id: 'stk', e: '⭐', ar: 'ملصقات', en: 'Stickers', f: stickers}, {id: 'sw', e: '⏲️', ar: 'ساعة إيقاف', en: 'Stopwatch', f: stopwatch}, {id: 'dice', e: '🎲', ar: 'نرد', en: 'Dice', f: dice},
    {id: 'wheel', e: '🎡', ar: 'عجلة', en: 'Wheel', f: wheel}, {id: 'bg', e: '🎨', ar: 'خلفية', en: 'Background', f: backgrounds}
  ];
  function mount(o){
    if(document.querySelector('.tqc-dock')) return window.TQClass;
    O = Object.assign(O, o || {});
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    if(O.reading) TOOLS.unshift({id: 'ruler', e: '🔦', ar: 'مسطرة القراءة', en: 'Reading ruler', f: ruler, toggle: 1}, {id: 'shade', e: '🙈', ar: 'الستارة', en: 'Curtain', f: shade, toggle: 1});
    DOCK = document.createElement('div'); DOCK.className = 'tqc-dock' + (ls.get('tqc-mini', !!O.mini) ? ' mini' : '');
    /* like ClassroomScreen: pen on the left, the tools in the middle, tidy and shrink on the right */
    const draw = () => { DOCK.innerHTML = '<div class="side"><button type="button" data-pen title="' + L('القلم والسبورة', 'Pen & board') + '"><b>✏️</b></button></div><i class="sep"></i>' + TOOLS.map(t => '<button type="button" data-t="' + t.id + '" title="' + L(t.ar, t.en) + '"><b>' + t.e + '</b>' + L(t.ar, t.en) + '</button>').join('') +
        '<i class="sep"></i><div class="side"><button type="button" data-tidy title="' + L('رتّب الأدوات', 'Tidy') + '"><b>⊞</b></button></div>' +
        '<button type="button" data-mini title="' + L('صغّر الشريط', 'Hide bar') + '"><b>' + (DOCK.classList.contains('mini') ? '🧰' : '↘️') + '</b>' + (DOCK.classList.contains('mini') ? L('الأدوات', 'Tools') : '') + '</button>';
      DOCK.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { const t = TOOLS.find(y => y.id === x.dataset.t); if(t.toggle) return t.f(); if(OPEN[t.id]) close(t.id); else t.f(); });
      DOCK.querySelector('[data-tidy]').onclick = tidy;
      DOCK.querySelector('[data-pen]').onclick = () => { try{ const on = window.TQG && TQG.g1 && TQG.g1(); DOCK.querySelector('[data-pen]').classList.toggle('on', !!on); }catch(_){} };
      DOCK.querySelector('[data-mini]').onclick = () => { DOCK.classList.toggle('mini'); ls.set('tqc-mini', DOCK.classList.contains('mini')); document.body.classList.toggle('tqc-on', !DOCK.classList.contains('mini')); draw(); };
      dockMark(); };
    draw(); document.body.appendChild(DOCK); document.body.classList.toggle('tqc-on', !DOCK.classList.contains('mini'));
    const relang = () => { draw(); const ids = TOOLS.filter(t => !t.toggle && OPEN[t.id] && OPEN[t.id].parentNode === TRAY).map(t => t.id); ids.forEach(close); ids.forEach(id => TOOLS.find(t => t.id === id).f()); };
    window.addEventListener('tq-lang', relang); try{ if(window.TQHW && TQHW.on) TQHW.on('lang', relang); }catch(_){}
    applyBg(ls.get('tqc-bg-' + who(), DEF()));
    return window.TQClass;
  }
  window.TQClass = {mount, tools: {timer, stopwatch, counter, dice, wheel, signs, stickers, backgrounds}, sticker: i => { const s = STK[i || 0]; fly(s, L(s.ar, s.en)); }};
})();
