/* Public section engine. A section folder has: index.html (cards), d.html?i=<key> (one lesson), data.js (window.SEC).
   SEC = {key, title:{ar,en}, sub:{ar,en}, levels:[{id, t:{ar,en}}], items:[{key, level, emoji, title, sub, img,
          story:{ar,en}, lines:[{who:{ar,en}, t, en, audio}], when:[{e, t:{ar,en}, a}], src:[{ar,en,url}]}]}
   Language: localStorage 'tq-lang' (shared with the home page). Stickers: localStorage 'tq-stk-<section>'. */
(function(){
  const SITE = 'https://mohamedmobark94-a11y.github.io/Games/', WA = '201551578000';
  const S = window.SEC, store = {get(k){try{return localStorage.getItem(k)}catch(_){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(_){}}};
  let lang = store.get('tq-lang') || ((navigator.language||'').toLowerCase().startsWith('ar') ? 'ar' : 'en');
  const L = o => o == null ? '' : typeof o === 'string' ? o : (o[lang] || o.ar || o.en || '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const fx = (k, el) => { try{ window.TQFX && TQFX[k] && TQFX[k](el); }catch(_){} };
  const got = () => { try{ return JSON.parse(store.get('tq-stk-' + S.key) || '[]'); }catch(_){ return []; } };
  const AN = n => lang === 'ar' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
  function applyLang(){ document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang)); }
  function bar(crumb){
    return `<div class="sbar"><div class="wrap"><a class="brand" href="${SITE}"><img src="${SITE}assets/img/brand3d/omar.webp" alt=""><span>ترتيل</span></a>
      <div class="crumb">${crumb}</div><div class="grow"></div>
      <div class="lang"><button data-l="ar">ع</button><button data-l="en">EN</button></div>
      <a class="btn sm" href="https://wa.me/${WA}?text=${encodeURIComponent('السلام عليكم، أريد حجز حصة تجريبية مجانية')}" target="_blank" rel="noopener">🎁 <span class="ar">حصة مجانية</span><span class="en">Free class</span></a></div></div>`;
  }
  function cta(){
    const url = location.href.split('#')[0], msg = encodeURIComponent(L({ar:'شاهد هذا الدرس التفاعلي للأطفال: ', en:'An interactive lesson for kids: '}) + url);
    return `<div class="cta"><div><h3><span class="ar">هل أعجبكم؟ احجزوا حصة مجانية مع المعلم</span><span class="en">Like it? Book a free class with the teacher</span></h3>
      <p><span class="ar">حصص أونلاين في القرآن والعربية والتربية الإسلامية للأطفال والكبار.</span><span class="en">Online classes in Qur’an, Arabic and Islamic studies for kids and adults.</span></p></div>
      <div class="share"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('السلام عليكم، أريد حجز حصة تجريبية مجانية')}">🎁 <span class="ar">احجز على واتساب</span><span class="en">Book on WhatsApp</span></a>
      <a class="btn lite" target="_blank" rel="noopener" href="https://wa.me/?text=${msg}">📤 <span class="ar">شارك</span><span class="en">Share</span></a>
      <a class="btn lite" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">f <span class="ar">فيسبوك</span><span class="en">Facebook</span></a></div></div>`;
  }
  function wire(rerender){
    $$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; store.set('tq-lang', lang); applyLang(); rerender && rerender(); });
    applyLang();
  }

  /* ---------- section page ---------- */
  function section(){
    const g = got(), cards = it => `<a class="card${it.soon ? ' soon' : ''}" href="d.html?i=${it.key}"><img loading="lazy" src="${it.img}" alt="">${g.includes(it.key) ? `<span class="st">${it.emoji} ✓</span>` : it.soon ? `<span class="st">${L({ar:'قريبًا', en:'Soon'})}</span>` : ''}
      <div class="tx"><h3>${esc(L(it.title))}</h3><p>${esc(L(it.sub))}</p></div></a>`;
    document.body.innerHTML = bar(`<a href="${SITE}">${L({ar:'الرئيسية', en:'Home'})}</a> ‹ <b>${esc(L(S.title))}</b>`) +
      `<main class="wrap"><div class="hero"><h1>${esc(L(S.title))}</h1><p>${esc(L(S.sub))}</p>
        <div class="pills"><span class="pill">🎧 ${L({ar:'بالصوت', en:'With audio'})}</span><span class="pill">🧩 ${L({ar:'حفظ خطوة خطوة', en:'Step-by-step memorising'})}</span><span class="pill">📚 ${L({ar:'بمصادرها', en:'With sources'})}</span><span class="pill">🆓 ${L({ar:'مجانًا بلا تسجيل', en:'Free, no sign-up'})}</span></div></div>` +
      S.levels.map(lv => `<div class="lvl"><h2>${esc(L(lv.t))}</h2><div class="ln"></div></div><div class="grid">${S.items.filter(i => i.level === lv.id).map(cards).join('')}</div>`).join('') +
      `<div class="album"><h2>🏅 ${L({ar:'ألبوم ملصقاتي', en:'My sticker album'})}</h2><div class="stk">${S.items.filter(i => !i.soon).map(i => `<span class="${g.includes(i.key) ? 'got' : ''}" title="${esc(L(i.title))}">${g.includes(i.key) ? i.emoji : '?'}</span>`).join('')}</div></div>` +
      cta() + `</main><footer>ترتيل · Mohamed Mobark</footer>`;
    wire(section);
  }

  /* ---------- lesson page ---------- */
  function lesson(){
    const key = new URLSearchParams(location.search).get('i'), it = S.items.find(x => x.key === key && !x.soon);
    if(!it){ location.replace('./'); return; }
    document.title = L(it.title) + ' · ' + L(S.title);
    const N = 5; let step = 0, cueI = 0, hideLvl = 0;
    let audio = null;
    const play = (src, el) => { try{ if(audio) audio.pause(); audio = new Audio(src); audio.play(); if(el){ el.classList.add('on'); audio.onended = () => el.classList.remove('on'); } }catch(_){} };
    const words = t => t.split(/\s+/);
    const lineBox = (ln, i, opt) => `<div class="line" data-i="${i}">${ln.audio ? `<button class="pl" data-a="${i}" aria-label="play">🔊</button>` : ''}${ln.who ? `<div class="who">${esc(L(ln.who))}</div>` : ''}
      <div class="say">${opt && opt.hide ? words(ln.t).map((w, k) => `<span class="w${(opt.hide === 2 || k % 2 === 1) ? ' hid' : ''}">${w}</span>`).join(' ') : ln.t}</div><div class="mean">${esc(L(ln.en))}</div></div>`;
    const srcBox = () => `<div class="src">📚 ${it.src.map(s => `${esc(L(s))}${s.url ? ` · <a href="${s.url}" target="_blank" rel="noopener">${L({ar:'المصدر', en:'Source'})}</a>` : ''}`).join('<br>')}</div>`;
    const views = [
      () => `<h2>${esc(L(it.title))}</h2><div class="story"><img class="pic" src="${it.img}" alt=""><div><p style="font-size:1.15rem">${esc(L(it.story))}</p>
        <p class="lead">${L({ar:'هيا نتعلّم ماذا نقول 👇', en:'Let’s learn what to say 👇'})}</p></div></div>`,
      () => `<h2>🎧 ${L({ar:'اسمع وردّد', en:'Listen and repeat'})}</h2><div class="cue"><b>${L({ar:'اسمع', en:'Listen'})}</b><b>${L({ar:'ردّد', en:'Repeat'})}</b><b>${L({ar:'قلها وحدك', en:'Say it alone'})}</b></div>
        ${it.lines.map((ln, i) => lineBox(ln, i)).join('')}<div class="row"><button class="btn lite" id="nextCue">🔔 ${L({ar:'الخطوة التالية', en:'Next step'})}</button></div>`,
      () => `<h2>🧩 ${L({ar:'احفظ خطوة خطوة', en:'Memorise step by step'})}</h2><p class="lead">${L({ar:'الكلمات المخفية: قلها ثم اضغط لتتأكد.', en:'Hidden words: say them, then tap to check.'})}</p>
        ${it.lines.map((ln, i) => lineBox(ln, i, {hide: hideLvl + 1})).join('')}<div class="row"><button class="btn lite" id="harder">${hideLvl ? L({ar:'↺ من جديد', en:'↺ Again'}) : L({ar:'أصعب 💪 أخفِ الكل', en:'Harder 💪 hide all'})}</button></div>
        <h2 style="font-size:1.15rem">${L({ar:'رتّب الكلمات', en:'Put the words in order'})}</h2><div class="slot say" id="slot"></div><div class="chips" id="chips"></div>`,
      () => `<h2>🤔 ${L({ar:'متى أقولها؟', en:'When do I say it?'})}</h2><div id="when"></div>`,
      () => `<h2>🏅 ${L({ar:'أحسنت! ملصق جديد', en:'Well done! A new sticker'})}</h2><div class="sticker">${it.emoji}</div>
        <p class="lead">${L({ar:'قلها اليوم في وقتها، وعلّمها لأخيك أو أختك 😊', en:'Say it today at the right time, and teach it to your brother or sister 😊'})}</p>${srcBox()}
        <div class="row"><a class="btn" href="./">📚 ${L({ar:'ذكر آخر', en:'Another dhikr'})}</a></div>`
    ];
    function render(){
      document.body.innerHTML = bar(`<a href="${SITE}">${L({ar:'الرئيسية', en:'Home'})}</a> ‹ <a href="./">${esc(L(S.title))}</a> ‹ <b>${esc(L(it.title))}</b>`) +
        `<main class="wrap"><div class="steps">${Array.from({length: N}, (_, k) => `<i class="${k < step ? 'done' : k === step ? 'on' : ''}"></i>`).join('')}</div>
        <div class="stage" id="stage">${views[step]()}</div>
        <div class="nav"><button class="btn lite" id="prev" ${step ? '' : 'style="visibility:hidden"'}>${lang === 'ar' ? '→' : '←'} ${L({ar:'السابق', en:'Back'})}</button>
        <button class="btn" id="next" ${step === N - 1 ? 'style="visibility:hidden"' : ''}>${L({ar:'التالي', en:'Next'})} ${lang === 'ar' ? '←' : '→'}</button></div>` + cta() + `</main><footer>ترتيل · Mohamed Mobark</footer>`;
      wire(render);
      $('#prev').onclick = () => { step--; fx('tap'); render(); scrollTo(0, 0); };
      $('#next').onclick = () => { step++; fx('tap'); render(); scrollTo(0, 0); };
      $$('[data-a]').forEach(b => b.onclick = () => play(it.lines[+b.dataset.a].audio, b.closest('.line')));
      if(step === 1){ const bs = $$('.cue b'); const mark = () => bs.forEach((b, k) => b.classList.toggle('on', k === cueI));
        mark(); $('#nextCue').onclick = () => { cueI = (cueI + 1) % 3; mark(); fx('cue', ['listen', 'repeat', 'alone'][cueI]); }; }
      if(step === 2){
        $$('.w.hid').forEach(w => w.onclick = () => { w.classList.remove('hid'); fx('tap'); });
        $('#harder').onclick = () => { hideLvl = hideLvl ? 0 : 1; render(); };
        const target = it.lines[it.lines.length > 1 ? it.lines.length - 1 : 0].t, ws = words(target), mix = ws.map((w, k) => [w, k]).sort((a, b) => ((a[1] * 7 + 3) % ws.length) - ((b[1] * 7 + 3) % ws.length));
        let n = 0; const slot = $('#slot'), ch = $('#chips');
        ch.innerHTML = mix.map(([w, k]) => `<button class="chip" data-k="${k}">${w}</button>`).join('');
        $$('.chip', ch).forEach(c => c.onclick = () => { if(+c.dataset.k === n){ slot.innerHTML += (n ? ' ' : '') + c.textContent; c.classList.add('used'); n++; fx('ok', c); if(n === ws.length){ fx('win'); } } else fx('bad', c); });
      }
      if(step === 3){
        const box = $('#when'); let q = 0;
        const draw = () => { if(q >= it.when.length){ box.innerHTML = `<p class="lead" style="font-size:1.3rem">✅ ${L({ar:'ممتاز! عرفت متى تقولها.', en:'Excellent! You know when to say it.'})}</p>`; fx('win'); return; }
          const w = it.when[q], opts = w.o;
          box.innerHTML = `<div class="scene"><span class="e">${w.e}</span><span>${esc(L(w.t))}</span></div><p class="lead">${L({ar:'ماذا تقول؟', en:'What do you say?'})}</p><div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div>`;
          $$('.opt', box).forEach(b => b.onclick = () => { if(+b.dataset.k === w.a){ b.classList.add('ok'); fx('ok', b); setTimeout(() => { q++; draw(); }, 900); } else { b.classList.add('no'); fx('bad', b); } }); };
        draw();
      }
      if(step === N - 1){ const g = got(); if(!g.includes(it.key)){ g.push(it.key); store.set('tq-stk-' + S.key, JSON.stringify(g)); } fx('win'); }
    }
    render();
  }
  window.TQSEC = {section, lesson};
})();
