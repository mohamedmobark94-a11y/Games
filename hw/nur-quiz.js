/* ---------- 🎯 Quran quizzes for the student (Q) on Quran.com ----------
   What's the next ayah? / the previous ayah? / complete the ayah / guess the tajweed rule.
   8-أ  Range: today's ward, the verses on the page, the whole surah, any "from ayah → to ayah"
        (also across surahs), the homework/review of the student's last report, the last 3 ranges
        (chrome.storage.local quizRanges:<student>), or click an ayah then Shift+click another one.
   8-هـ Several types at once (toggles, questions shared out evenly; quizTypes:<student>), and one
        design for everyone, «طريق النور»: a night path of lanterns up to a mosque. Every right answer
        lights the next lantern; a wrong one comes back at the end for a second chance; at the end
        the lanterns fly to the mosque. Pictures: quiz-art/nur/{start,scene,finish}.jpg (Canva).
   Nothing of the Qur'an is typed here: text, tajweed marks and sound come from the Quran.com API.
   Uses window.__mzCtx() → {student, sid, ward} from content.js, bg.js {tq:'lastHw', sid, name},
   and TQFX (tq-fx.js) for sounds, the mute switch and the student's name clip. */
(() => {
  if (window.__mzQuizLoaded) return; window.__mzQuizLoaded = true;
  const API = 'https://api.quran.com/api/v4';
  const RULES = {
    madda_normal:        ['مد طبيعي', 'حركتان، لا همز ولا سكون بعده', 'Natural madd — 2 counts'],
    madda_permissible:   ['مد جائز', 'منفصل (٤–٥) أو عارض للسكون عند الوقف (٢–٤–٦)', 'Permissible madd (separated or stop)'],
    madda_obligatory:    ['مد واجب متصل', 'همزة بعد حرف المد في نفس الكلمة: ٤ أو ٥', 'Obligatory madd — 4 or 5'],
    madda_necessary:     ['مد لازم', 'سكون أصلي بعد حرف المد: ٦ حركات', 'Necessary madd — 6 counts'],
    ghunnah:             ['غنة', 'نون أو ميم مشددة: غنة حركتين', 'Ghunnah — nasal sound'],
    ikhafa:              ['إخفاء حقيقي', 'نون ساكنة أو تنوين قبل حروف الإخفاء الـ١٥', 'Ikhfa — hiding the noon'],
    ikhafa_shafawi:      ['إخفاء شفوي', 'ميم ساكنة قبل الباء', 'Ikhfa shafawi — meem before baa'],
    iqlab:               ['إقلاب', 'نون ساكنة أو تنوين قبل الباء: تُقلب ميمًا', 'Iqlab — noon becomes meem'],
    idgham_ghunnah:      ['إدغام بغنة', 'نون ساكنة أو تنوين قبل (ينمو)', 'Idgham with ghunnah'],
    idgham_wo_ghunnah:   ['إدغام بغير غنة', 'نون ساكنة أو تنوين قبل اللام أو الراء', 'Idgham without ghunnah'],
    idgham_shafawi:      ['إدغام شفوي', 'ميم ساكنة قبل ميم', 'Idgham shafawi — meem into meem'],
    idgham_mutajanisayn: ['إدغام متجانسين', 'حرفان مخرجهما واحد', 'Idgham of same-place letters'],
    idgham_mutaqaribayn: ['إدغام متقاربين', 'حرفان متقاربان في المخرج', 'Idgham of close letters'],
    qalaqah:             ['قلقلة', 'حرف من (قطب جد) ساكن', 'Qalqalah — echo sound'],
    laam_shamsiyah:      ['لام شمسية', 'لام «ال» تُدغم ولا تُنطق', 'Shamsi laam — not pronounced']
  };
  const TYPES = {
    next:  ['ما الآية التالية؟', 'What is the next ayah?', '⏭️', 'اقرأ الآية واختر التي بعدها', '#E0F2FE'],
    prev:  ['ما الآية السابقة؟', 'What is the previous ayah?', '⏮️', 'اختر الآية التي قبلها', '#EDE9FE'],
    cmpl:  ['أكمل الآية', 'Complete the ayah', '✍️', 'اختر نهاية الآية', '#FEF3C7'],
    first: ['بداية الآية', 'How does it start?', '🚪', 'اختر أول الآية', '#FFE4E6'],
    miss:  ['الكلمة الناقصة', 'The missing word', '🧩', 'كلمة مخفية — اخترها', '#DCFCE7'],
    order: ['رتّب الآية', 'Put the words in order', '🧱', 'اضغط الكلمات بالترتيب', '#FFEDD5'],
    hear:  ['استمع واختر', 'Listen and choose', '🎧', 'استمع إلى القارئ واختر الآية', '#CCFBF1'],
    rule:  ['خمّن الحكم', 'Guess the tajweed rule', '🎨', 'ما حكم الجزء الملوّن؟', '#FCE7F3'],
    hide:  ['اخفِ كلمات', 'Hidden words — recite it', '🙈', 'يقرأ الآية من حفظه', '#F3E8FF']
  };
  const HIDE = [{p: .35, t: 'بعض الكلمات'}, {p: .6, t: 'كلمات أكثر'}, {p: 1, t: 'الآية كلها'}];
  const bare = w => String(w).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\s]/g, '');
  const STK = ['⭐', '🌸', '✨', '🌙', '💫', '🌟', '🍀', '🦋'];
  const ALL = Object.keys(TYPES);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const cmp = (a, b) => { const x = a.split(':').map(Number), y = b.split(':').map(Number); return x[0] - y[0] || x[1] - y[1]; };
  const sv = k => String(k || '').split(':').slice(0, 2).join(':');
  const ar = n => Number(n).toLocaleString('ar-EG');
  const RM = () => { try{ return matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(_){ return false; } };
  const fx = () => window.TQFX || null;
  const muted = () => { const F = fx(); return F ? F.muted : false; };
  const art = n => { try{ if (window.chrome && chrome.runtime && chrome.runtime.id) return chrome.runtime.getURL('quiz-art/nur/' + n + '.jpg'); }catch(_){} return 'https://mohamedmobark94-a11y.github.io/Games/assets/img/lib/nur/' + n + '.jpg'; };
  const get = u => fetch(u).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  const cache = {}, tcache = {}; let names = null, enNames = {}; const counts = {};
  const chapter = s => cache[s] = cache[s] || get(`${API}/quran/verses/uthmani?chapter_number=${s}`).then(d => d.verses.map(v => ({k: v.verse_key, t: v.text_uthmani.trim()}))).catch(e => { delete cache[s]; throw e; });
  const tajweed = s => tcache[s] = tcache[s] || get(`${API}/quran/verses/uthmani_tajweed?chapter_number=${s}`).then(d => Object.fromEntries(d.verses.map(v => [v.verse_key, v.text_uthmani_tajweed]))).catch(e => { delete tcache[s]; throw e; });
  const surahNames = () => names = names || get(`${API}/chapters?language=ar`).then(d => {
    d.chapters.forEach(c => { counts[c.id] = c.verses_count; enNames[c.id] = [c.name_simple, c.name_complex]; });
    return Object.fromEntries(d.chapters.map(c => [c.id, c.name_arabic]));
  }).catch(() => { names = null; return {}; });
  // words of an ayah; pause marks (ۖ ۗ ۚ …) stay glued to the word before them
  const words = t => t.split(/\s+/).filter(Boolean).reduce((o, w) => { if (/[ء-يٱ-ۓ]/.test(w) || !o.length) o.push(w); else o[o.length - 1] += ' ' + w; return o; }, []);
  const short = (t, n) => { const w = words(t); return w.length > n ? w.slice(0, n).join(' ') + ' …' : w.join(' '); };
  const tail = (t, n) => { const w = words(t); return w.length > n ? '… ' + w.slice(-n).join(' ') : w.join(' '); };

  /* ---------- small storage: chrome.storage.local in the extension (localStorage elsewhere) ---------- */
  const hasChrome = () => { try{ return !!(window.chrome && chrome.storage && chrome.storage.local && chrome.runtime && chrome.runtime.id); }catch(_){ return false; } };
  const store = {
    get: async k => { try{ if (hasChrome()) return (await chrome.storage.local.get(k))[k]; const v = localStorage.getItem(k); return v ? JSON.parse(v) : undefined; }catch(_){ return undefined; } },
    set: async (k, v) => { try{ if (hasChrome()) await chrome.storage.local.set({[k]: v}); else localStorage.setItem(k, JSON.stringify(v)); }catch(_){} }
  };

  /* ---------- range ---------- */
  async function pageRange(){
    if (window.__mzQuizPage){ try{ return await window.__mzQuizPage(); }catch(_){ return null; } }
    const locs = [...document.querySelectorAll('[data-word-location]')].map(el => sv(el.getAttribute('data-word-location')));
    if (!locs.length) return null; locs.sort(cmp); return {from: locs[0], to: locs[locs.length - 1]};
  }
  function spanCount(f, t){
    if (f.s === t.s) return t.a - f.a + 1;
    let n = (counts[f.s] || 0) - f.a + 1 + t.a;
    for (let s = f.s + 1; s < t.s; s++) n += counts[s] || 0;
    return n;
  }
  const toSA = k => { const [s, a] = sv(k).split(':').map(Number); return {s, a}; };
  const fromSA = x => x.s + ':' + x.a;
  function customRange(){
    let f = {s: st.f.s, a: Math.min(Math.max(1, st.f.a), counts[st.f.s] || 286)}, t = {s: st.t.s, a: Math.min(Math.max(1, st.t.a), counts[st.t.s] || 286)};
    if (cmp(fromSA(f), fromSA(t)) > 0) [f, t] = [t, f];
    return {f, t};
  }
  async function verses(range){        // {list: verses in range, all: every verse of the chapters we loaded, in order}
    const fs = +range.from.split(':')[0], ts = +range.to.split(':')[0];
    let all = [];
    for (let s = fs; s <= ts && s <= 114; s++) all = all.concat(await chapter(s));
    const list = all.filter(v => cmp(v.k, range.from) >= 0 && cmp(v.k, range.to) <= 0);
    if (all.length < 10){                       // short surahs: borrow neighbours for wrong answers
      if (ts < 114) all = all.concat(await chapter(ts + 1));
      if (fs > 1) all = (await chapter(fs - 1)).concat(all);
    }
    return {list, all};
  }

  /* ---------- the last report: "Memorize Surah An-Najm, verses 26–40." / "Review previous memorization from Surah Al-Fath." ---------- */
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z]/g, '').replace(/^(al|an|ad|ar|as|at|ash|az|adh|aal|ali)/, '');
  function lev(a, b){ const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length]; }
  function surahByEn(name){
    const n = norm(name); if (!n) return 0; let best = 0, bd = 99;
    for (const id in enNames) for (const x of enNames[id]){ const d = lev(n, norm(x)); if (d < bd){ bd = d; best = +id; } }
    return bd <= Math.max(1, Math.floor(n.length / 4)) ? best : 0;
  }
  function parseHw(lines){
    const out = [];
    (lines || []).forEach(line => {
      const L = String(line || ''), kind = /review|revise|راجع|مراجعة/i.test(L) ? 'review' : /memori[sz]e|حفظ|احفظ/i.test(L) ? 'new' : null;
      if (!kind) return;
      const re = /surah\s+([A-Za-z'’\- ]+?)(?=\s*[,.(]|\s+(?:verses?|ayah|āyah|ayat|up|from|entirely|\d)|$)([^.;]*)/gi; let m;
      while ((m = re.exec(L))){
        const s = surahByEn(m[1]); if (!s) continue; const rest = m[2] || '', max = counts[s] || 286;
        let a = 1, b = max; const r = rest.match(/(\d+)\s*[–\-—to]+\s*(\d+)/), up = rest.match(/up\s+to\s+\S*?\s*(\d+)/i), one = rest.match(/(?:verse|ayah|āyah)\s+(\d+)/i);
        if (r){ a = +r[1]; b = +r[2]; } else if (up){ b = +up[1]; } else if (one){ a = b = +one[1]; }
        a = Math.min(Math.max(1, a), max); b = Math.min(Math.max(a, b), max);
        out.push({kind, from: s + ':' + a, to: s + ':' + b});
      }
    });
    return out;
  }
  function askHw(sid, name){
    if (window.__mzQuizHw) return window.__mzQuizHw(sid, name);
    if (!hasChrome()) return Promise.resolve([]);
    return new Promise(res => { try{ chrome.runtime.sendMessage({tq: 'lastHw', sid, name}, x => res((x && x.hw) || [])); }catch(_){ res([]); } });
  }

  /* ---------- questions ---------- */
  function others(all, avoid, n, show){
    const seen = new Set(avoid.map(show)); const out = [];
    for (const v of shuffle(all)){ const s = show(v); if (!seen.has(s) && s.length > 2){ seen.add(s); out.push(s); if (out.length === n) break; } }
    return out;
  }
  function qNeighbour(R, dir){
    const idx = R.list.map(v => R.all.findIndex(x => x.k === v.k)).filter(i => { const j = i + dir; return j >= 0 && j < R.all.length && R.all[j].k.split(':')[0] === R.all[i].k.split(':')[0]; });
    if (!idx.length) return null;
    const i = pick(idx), q = R.all[i], a = R.all[i + dir];
    const show = v => short(v.t, 7), right = show(a);
    const wrong = others(R.all, [q, a], 3, show); if (wrong.length < 3) return null;
    return {type: dir > 0 ? 'next' : 'prev', key: q.k, ansKey: a.k, prompt: q.t, hint: dir > 0 ? 'اختر الآية التي بعدها' : 'اختر الآية التي قبلها', right, opts: shuffle([right, ...wrong])};
  }
  function qComplete(R){
    const c = R.list.filter(v => words(v.t).length >= 5); if (!c.length) return null;
    const v = pick(c), w = words(v.t), cut = Math.max(2, Math.floor(w.length / 2));
    const show = x => tail(x.t, Math.min(6, w.length - cut)), right = (w.length - cut > 6 ? '… ' : '') + w.slice(cut).slice(-6).join(' ');
    const wrong = others(R.all.filter(x => words(x.t).length >= 3), [v], 3, show).filter(s => s !== right); if (wrong.length < 3) return null;
    return {type: 'cmpl', key: v.k, ansKey: v.k, prompt: w.slice(0, cut).join(' ') + ' …', hint: 'أكمل الآية', right, opts: shuffle([right, ...wrong.slice(0, 3)])};
  }
  async function qRule(R){
    const s = [...new Set(R.list.map(v => v.k.split(':')[0]))]; const T = {};
    for (const x of s) Object.assign(T, await tajweed(x));
    const segs = [];
    R.list.forEach(v => { const h = T[v.k]; if (!h) return; let n = 0; h.replace(/<tajweed class=([a-z_]+)>/g, (m, c) => { if (RULES[c]) segs.push({k: v.k, c, n}); n++; return m; }); });
    if (!segs.length) return null;
    const byRule = {}; segs.forEach(g => (byRule[g.c] = byRule[g.c] || []).push(g));
    const g = pick(byRule[pick(Object.keys(byRule))]);       // every rule gets an equal chance
    let n = 0; const html = T[g.k].replace(/<span class=end>.*?<\/span>/g, '').replace(/<tajweed class=([a-z_]+)>(.*?)<\/tajweed>/g, (m, c, inner) => (n++ === g.n ? `<mark>${inner}</mark>` : inner)).trim()
      .split(' ').map(w => w.includes('<mark>') ? `<span class="w">${w}</span>` : w).join(' ');
    const right = RULES[g.c][0];
    const wrong = shuffle(Object.keys(RULES).filter(c => RULES[c][0] !== right)).slice(0, 3).map(c => RULES[c][0]);
    return {type: 'rule', key: g.k, ansKey: g.k, promptHTML: html, hint: 'ما حكم الجزء الملوّن؟', right, opts: shuffle([right, ...wrong]), rule: g.c};
  }
  // 🙈 the ayah with some words under stickers: he recites it from memory, the teacher marks it
  function qHide(R){
    const c = R.list.filter(v => words(v.t).length >= 3); if (!c.length) return null;
    const v = pick(c), w = words(v.t), lv = HIDE[st.hideLv] || HIDE[0];
    const n = lv.p >= 1 ? w.length : Math.max(1, Math.min(w.length - 1, Math.round(w.length * lv.p)));
    const hid = new Set(shuffle(w.map((_, i) => i)).slice(0, n));
    const html = w.map((x, i) => hid.has(i) ? `<span class="hw" data-e="${STK[i % STK.length]}" title="اضغط تلمح">${esc(x)}</span>` : esc(x)).join(' ');
    return {type: 'hide', key: v.k, ansKey: v.k, promptHTML: html, hint: 'اقرأ الآية كاملة من حفظك · اضغط على الملصق إذا احتجت إلى تلميح', right: '✅ قرأها صحيحة', opts: ['✅ قرأها صحيحة', '🔁 يحتاج إلى مراجعة'], fixed: true};
  }
  // 🚪 the end of an ayah is shown; he picks how it starts
  function qFirst(R){
    const c = R.list.filter(v => words(v.t).length >= 5); if (!c.length) return null;
    const v = pick(c), w = words(v.t), cut = Math.max(2, Math.min(5, Math.floor(w.length / 2)));
    const show = x => short(x.t, cut), right = show(v);
    const wrong = others(R.all.filter(x => words(x.t).length >= 3), [v], 3, show).filter(s => s !== right); if (wrong.length < 3) return null;
    return {type: 'first', key: v.k, ansKey: v.k, prompt: '… ' + w.slice(cut).join(' '), hint: 'اختر بداية الآية', right, opts: shuffle([right, ...wrong.slice(0, 3)])};
  }
  // 🧩 one word of the ayah is hidden; he picks it from four words
  function qMiss(R){
    const c = R.list.filter(v => words(v.t).length >= 3); if (!c.length) return null;
    const v = pick(c), w = words(v.t), idx = w.map((_, i) => i).filter(i => bare(w[i]).length >= 3); if (!idx.length) return null;
    const i = pick(idx), right = w[i], rb = bare(right);
    const pool = [...new Set(R.all.flatMap(x => words(x.t)).filter(x => bare(x).length >= 3 && bare(x) !== rb))];
    const near = shuffle(pool).sort((a, b) => Math.abs(bare(a).length - rb.length) - Math.abs(bare(b).length - rb.length));
    const wrong = shuffle(near.slice(0, 8)).slice(0, 3); if (wrong.length < 3) return null;
    const html = w.map((x, j) => j === i ? '<span class="gap">؟</span>' : esc(x)).join(' ');
    return {type: 'miss', key: v.k, ansKey: v.k, promptHTML: html, hint: 'اختر الكلمة الناقصة', right, opts: shuffle([right, ...wrong])};
  }
  // 🎧 the reciter reads an ayah; he picks which one he heard
  function qHear(R){
    const v = pick(R.list), show = x => short(x.t, 6), right = show(v);
    const wrong = others(R.all, [v], 3, show).filter(s => s !== right); if (wrong.length < 3) return null;
    return {type: 'hear', key: v.k, ansKey: v.k, promptHTML: '<button class="bigplay" data-a="listen" title="استمع">🎧</button>', hint: 'استمع، ثم اختر الآية التي سمعتها', right, opts: shuffle([right, ...wrong.slice(0, 3)]), auto: true};
  }
  // 🧱 the words of the ayah (or a piece of up to 7 words) are mixed; he taps them in order
  function qOrder(R){
    const c = R.list.filter(v => words(v.t).length >= 3); if (!c.length) return null;
    const v = pick(c), w = words(v.t); let s = 0, n = w.length; if (n > 7){ s = rnd(n - 6); n = 7; }
    const seg = w.slice(s, s + n); let sh = shuffle(seg.map((_, i) => i));
    for (let t = 0; t < 6 && sh.every((x, i) => seg[x] === seg[i]); t++) sh = shuffle(sh);
    return {type: 'order', key: v.k, ansKey: v.k, seg, sh, pre: s ? '… ' : '', post: s + n < w.length ? ' …' : '', hint: 'اضغط الكلمات بالترتيب الصحيح', right: '✅', opts: ['✅', '❌'], fixed: true};
  }
  async function makeOne(R, t){
    for (let tries = 0; tries < 6; tries++){
      const q = t === 'next' ? qNeighbour(R, 1) : t === 'prev' ? qNeighbour(R, -1) : t === 'cmpl' ? qComplete(R) : t === 'hide' ? qHide(R) : t === 'first' ? qFirst(R) : t === 'miss' ? qMiss(R) : t === 'hear' ? qHear(R) : t === 'order' ? qOrder(R) : await qRule(R);
      if (q) return q;
    }
    return null;
  }
  // 8-هـ: the chosen types share the questions out evenly, in a random order
  async function makeQ(R){
    const order = shuffle(st.types).sort((a, b) => (st.used[a] || 0) - (st.used[b] || 0));
    for (const t of order){ if (st.dead.has(t)) continue; const q = await makeOne(R, t); if (q){ st.used[t] = (st.used[t] || 0) + 1; return q; } st.dead.add(t); }
    return null;
  }

  /* ---------- the lantern ---------- */
  const LANTERN = `<svg viewBox="0 0 40 64" aria-hidden="true"><path class="hk" d="M20 1v6"/><circle class="hk" cx="20" cy="9" r="3"/>
    <path class="cap" d="M9 18 L20 11 L31 18 Z"/><rect class="cap" x="8" y="18" width="24" height="4" rx="1.5"/>
    <path class="gl" d="M10 22 h20 l-2 28 h-16 Z"/><path class="fr" d="M20 22 v28 M14 22 l1 28 M26 22 l-1 28"/>
    <path class="fl" d="M20 31 C24 36 23 41 20 44 C17 41 16 36 20 31 Z"/>
    <rect class="cap" x="9" y="50" width="22" height="4" rx="1.5"/><path class="cap" d="M13 54 h14 l-3 6 h-8 Z"/></svg>`;

  /* ---------- screen ---------- */
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483100;display:none';
  const root = host.attachShadow({mode: 'open'});
  root.innerHTML = `<style>
  *{box-sizing:border-box;font-family:Cairo,'Segoe UI',Tahoma,sans-serif}
  :host{--navy:#0B1B33;--navy2:#13294B;--gold:#E8B54F;--gold2:#FFD98A;--teal:#2EC4B6;--ink:#14231d;--paper:#FFFDF7}
  .bg{position:fixed;inset:0;background:rgba(3,10,22,.78);display:flex;align-items:center;justify-content:center;padding:2vh 2vw;direction:rtl}
  .card{position:relative;width:min(1500px,96vw);height:min(92vh,980px);border-radius:26px;overflow:hidden;border:2px solid rgba(232,181,79,.7);box-shadow:0 30px 90px rgba(0,0,0,.55);background:var(--navy);color:#fff;display:flex;flex-direction:column}
  .sky{position:absolute;inset:0;background:var(--navy) center/cover no-repeat;transform-origin:60% 40%}
  .sky.drift{animation:drift 40s ease-in-out infinite alternate}
  @keyframes drift{from{transform:scale(1.04) translate(0,0)}to{transform:scale(1.1) translate(-1.5%,-1%)}}
  .sky2{opacity:0;transition:opacity 1.6s ease}
  .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,14,30,.55) 0%,rgba(5,14,30,.15) 30%,rgba(5,14,30,.35) 70%,rgba(5,14,30,.75) 100%);pointer-events:none}
  .wave{position:absolute;width:40px;height:40px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,217,138,.55),rgba(255,217,138,0) 70%);transform:translate(-50%,-50%) scale(0)}
  .layer{position:relative;z-index:2;display:flex;flex-direction:column;height:100%;min-height:0}
  .hd{display:flex;align-items:center;gap:10px;padding:10px 16px;flex-wrap:wrap}
  .hd b{font-size:20px;flex:1;min-width:160px;color:var(--gold2);text-shadow:0 2px 8px rgba(0,0,0,.5)}
  .chip{background:rgba(11,27,51,.7);border:1px solid rgba(232,181,79,.5);border-radius:20px;padding:3px 12px;font-size:14px;white-space:nowrap;color:#fff}
  .chip.st{background:var(--gold);color:var(--navy);font-weight:800}
  .x{border:0;background:rgba(11,27,51,.75);color:#fff;border-radius:10px;width:38px;height:38px;cursor:pointer;font-size:17px;border:1px solid rgba(255,255,255,.18)}
  .en{display:none;color:#94a3b8;font-size:.8em;direction:ltr}
  .showEn .en{display:block}
  .lanterns{display:flex;justify-content:center;gap:clamp(4px,1vw,14px);padding:2px 16px 4px;flex-wrap:wrap}
  .ln{width:clamp(18px,min(2.6vw,4vh),36px);position:relative}
  .ln svg{width:100%;display:block;overflow:visible}
  .ln .hk,.ln .fr{fill:none;stroke:#7d6a45;stroke-width:1.6}
  .ln .cap{fill:#5b4a2c;stroke:#8a7448;stroke-width:1}
  .ln .gl{fill:#1d2c44;stroke:#8a7448;stroke-width:1.2;transition:fill .5s}
  .ln .fl{fill:transparent;transition:fill .4s}
  .ln.on .gl{fill:#ffcf6b}.ln.on .fl{fill:#fff4d6}.ln.on .cap{fill:#b8862f;stroke:#ffd98a}
  .ln.on svg{filter:drop-shadow(0 0 6px #ffcf6b) drop-shadow(0 0 16px rgba(255,190,80,.8))}
  .ln.cur .gl{stroke:var(--teal);stroke-width:2}
  .ln.blink svg{animation:blink .9s ease 2}
  @keyframes blink{50%{filter:drop-shadow(0 0 8px rgba(255,207,107,.7))}}
  .ln.pop{animation:lpop .6s ease}
  @keyframes lpop{40%{transform:scale(1.35)}}
  .streak{font-weight:900;color:var(--gold2);min-width:56px;text-align:center;font-size:18px;transition:transform .25s}
  .bd{flex:1;min-height:0;overflow:auto;padding:8px clamp(14px,3vw,40px) 18px;display:flex;flex-direction:column;align-items:center}
  .bd>*{width:min(1100px,100%)}
  .panel{background:rgba(255,253,247,.96);color:var(--ink);border-radius:22px;padding:18px 22px;box-shadow:0 14px 40px rgba(0,0,0,.35)}
  h3{margin:0 0 6px;font-size:21px;color:#0e4d3c}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:8px 0 14px}
  .pick{position:relative;border:2px solid #d8e2dc;background:#fff;border-radius:16px;padding:12px;cursor:pointer;text-align:center;font-size:18px;font-weight:800;color:var(--ink)}
  .pick.on{border-color:var(--gold);background:#FBF3E1}
  .grid.tgs{grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
  .pick.tg{display:flex;flex-direction:column;align-items:center;gap:3px;padding:12px 8px 10px;transition:transform .15s,box-shadow .15s,border-color .15s}
  .pick.tg:hover{transform:translateY(-3px);box-shadow:0 10px 22px rgba(11,27,51,.14)}
  .pick.tg .ic{font-size:28px;width:56px;height:56px;border-radius:18px;display:grid;place-items:center;background:var(--c,#eef5f1);box-shadow:inset 0 -3px 0 rgba(0,0,0,.06);transition:transform .2s}
  .pick.tg.on .ic{transform:scale(1.08) rotate(-4deg)}
  .pick.tg .nm{font-size:17px;font-weight:900}
  .pick.tg .ds{font-size:12.5px;font-weight:600;color:#64748b;line-height:1.35}
  .pick.tg.on{box-shadow:0 0 0 4px rgba(232,181,79,.28),0 10px 22px rgba(11,27,51,.12)}
  .pick.tg.all{border-style:dashed}
  .ayah .gap{display:inline-block;min-width:3.2em;border-bottom:3px dashed #e8b54f;color:#b45309;background:#fff7e0;border-radius:10px;padding:0 .3em;animation:gp 1.6s ease-in-out infinite}
  .ayah .gap.fill{animation:none;color:#15803d;border-color:#22c55e;background:#ecfdf3}
  @keyframes gp{50%{background:#ffe9b0}}
  .ayah.hear{padding:18px}
  .bigplay{font-size:54px;width:118px;height:118px;border-radius:50%;border:4px solid #e8b54f;background:radial-gradient(circle at 35% 30%,#fffaf0,#ffd98a);cursor:pointer;box-shadow:0 10px 26px rgba(232,181,79,.45);animation:pulse 1.8s ease infinite}
  .ayah.build{min-height:2.4em}
  .ayah .ph{color:#cbd5e1;font-family:Cairo,'Segoe UI',sans-serif;font-size:.6em}
  .ayah .put{display:inline-block;color:#0e4d3c;animation:in .25s ease both}
  .ayah .good{color:#15803d}.ayah .fix{color:#b45309}
  .wcs{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:6px 0 10px;direction:rtl}
  .wc{font-family:'UthmanicHafs1Ver18','UthmanicHafs','KFGQPC HAFS Uthmanic Script','Amiri Quran','Traditional Arabic',serif;font-size:clamp(22px,min(2.8vw,4vh),36px);line-height:1.7;background:#fffdf7;border:2px solid #eadfc4;border-bottom-width:5px;border-radius:16px;padding:2px 18px;cursor:pointer;color:#111;box-shadow:0 8px 18px rgba(0,0,0,.28);transition:transform .15s}
  .wc:hover{transform:translateY(-3px) rotate(-1deg)}
  .wc.used{visibility:hidden}
  .wc.in{animation:in .4s ease both}
  .tg.on::after{content:'✓';position:absolute;top:-9px;left:-9px;box-shadow:0 0 0 3px #fff;background:#0e4d3c;color:#fff;border-radius:50%;width:22px;height:22px;font-size:13px;line-height:22px}
  .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
  .go{border:0;background:#0e4d3c;color:#fff;border-radius:14px;padding:12px 24px;font-size:18px;font-weight:800;cursor:pointer}
  .go.gold{background:linear-gradient(180deg,#ffd98a,#e8b54f);color:var(--navy);box-shadow:0 6px 18px rgba(232,181,79,.45)}
  .go.big{font-size:22px;padding:14px 36px}
  .go:disabled{opacity:.4;cursor:default}
  .go.ghost{background:rgba(11,27,51,.75);border:1px solid rgba(232,181,79,.5)}
  .ayah{font-family:'UthmanicHafs1Ver18','UthmanicHafs','KFGQPC HAFS Uthmanic Script','Amiri Quran','Traditional Arabic','Segoe UI',serif;font-size:clamp(22px,min(3.3vw,4.6vh),42px);line-height:1.9;text-align:center;background:#FFFDF7;border:2px solid #eadfc4;border-radius:20px;padding:clamp(6px,1.4vh,14px) 22px;margin:4px 0 8px;color:#111;box-shadow:0 12px 34px rgba(0,0,0,.35)}
  .ayah .hw{position:relative;display:inline-block;color:transparent;border-radius:12px;background:linear-gradient(135deg,#ede9fe,#fce7f3);box-shadow:inset 0 0 0 2px rgba(255,255,255,.7),0 2px 8px rgba(0,0,0,.12);cursor:pointer;transition:color .3s,background .3s;padding:0 4px}
  .ayah .hw::after{content:attr(data-e);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.6em;opacity:.7;transition:opacity .3s}
  .ayah .hw.peek{color:#7c3aed;background:#faf5ff}.ayah .hw.peek::after{opacity:0}
  .hlv{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:-6px 0 14px;background:#faf5ff;border:1px solid #e9d5ff;border-radius:12px;padding:8px 12px}
  .hlv>span{font-weight:800;color:#6b21a8}
  .ayah .w{background:#fef3c7;border-bottom:3px solid #f59e0b;border-radius:6px}.ayah mark{background:none;color:#dc2626}
  .ref{display:block;font-family:Cairo,'Segoe UI',sans-serif;font-size:14px;color:#64748b;line-height:1.4}
  .qh{display:flex;align-items:baseline;gap:12px;justify-content:center;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.7)}
  .qh h3{color:var(--gold2);font-size:clamp(20px,2.2vw,26px)}
  .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
  .opt{display:flex;gap:12px;align-items:center;border:2px solid rgba(255,255,255,.65);background:rgba(255,253,247,.94);border-radius:18px;padding:clamp(6px,1.2vh,12px) 16px;cursor:pointer;text-align:right;font-size:clamp(17px,min(2.2vw,3.1vh),26px);color:#111;min-height:clamp(50px,8vh,72px);box-shadow:0 8px 22px rgba(0,0,0,.28);transition:opacity .4s,transform .15s}
  .opt:hover:not(:disabled){transform:translateY(-2px)}
  .opt.in{animation:in .45s ease both}
  @keyframes in{from{opacity:0;transform:translateY(14px)}}
  .opt .n{flex:0 0 34px;height:34px;border-radius:50%;background:var(--navy);color:var(--gold2);display:grid;place-items:center;font-size:15px;font-family:'Segoe UI',sans-serif}
  .opt .t{font-family:'UthmanicHafs1Ver18','UthmanicHafs','KFGQPC HAFS Uthmanic Script','Amiri Quran','Traditional Arabic','Segoe UI',serif;line-height:1.8}
  .opt.rule .t{font-family:Cairo,'Segoe UI',sans-serif;font-weight:800}
  .opt.right{border-color:#22c55e;background:#e9fbef;animation:pulse 1.1s ease 2}
  @keyframes pulse{50%{box-shadow:0 0 0 8px rgba(34,197,94,.25),0 0 30px rgba(34,197,94,.5)}}
  .opt.calm{border-color:#22c55e;background:#effbf3;box-shadow:0 0 22px rgba(34,197,94,.45)}
  .opt.wrong{opacity:.5;border-color:#f59e0b}
  .opt.shake{animation:shake .45s ease}
  @keyframes shake{20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
  .opt:disabled{cursor:default}
  .why{min-height:26px;margin-top:6px;text-align:center;font-size:19px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.8)}
  .why small{display:block;font-weight:600;font-size:15px;color:#e2e8f0}
  .say{color:var(--gold2)}
  .foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px}
  .listen.hint{animation:pulse 1.2s ease 3;background:#0e7c6b}
  .err{color:#b91c1c;font-weight:700}
  .cust{display:grid;gap:10px;background:#FBF3E1;border:1px solid #eadfc4;border-radius:14px;padding:12px 14px;margin:-4px 0 14px}
  .ends{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}
  .end{display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#fff;border:1px solid #eadfc4;border-radius:12px;padding:8px 10px}
  .end>b{font-size:16px;color:#0e4d3c;min-width:28px}
  .cust select{height:44px;border:2px solid #d8e2dc;border-radius:10px;padding:0 8px;font:700 17px Cairo,'Segoe UI',sans-serif;background:#fff;color:#111;cursor:pointer}
  .cust select.s{max-width:210px}.cust select.a{min-width:84px;text-align:center}
  .conf{font-size:19px;font-weight:900;color:#0B2431;background:#fff;border:2px solid var(--gold);border-radius:12px;padding:8px 14px}
  .conf .cnt{display:inline-block;margin-inline-start:10px;background:#0e4d3c;color:#fff;border-radius:999px;padding:2px 12px;font-size:16px}
  .presets{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:-6px 0 14px}
  .presets>span{font-weight:800;color:#0e4d3c}
  .pre{border:1.5px solid #d8e2dc;background:#fff;border-radius:999px;padding:7px 14px;cursor:pointer;font-size:15px;font-weight:800;color:var(--ink)}
  .pre:hover{border-color:var(--gold);background:#FBF3E1}
  .sm{font-size:14px;color:#64748b}
  .poster{text-align:center;padding:4vh 0 2vh;text-shadow:0 3px 14px rgba(0,0,0,.8)}
  .poster .tt{font-size:clamp(30px,4vw,54px);font-weight:900;color:var(--gold2);margin:0}
  .poster .st{font-size:clamp(16px,1.6vw,20px);color:#e2e8f0}
  .result{text-align:center;margin-top:auto;padding-bottom:3vh}
  .stars{font-size:clamp(40px,5vw,64px);letter-spacing:6px}
  .stars i{font-style:normal;opacity:.25}.stars i.on{opacity:1;filter:drop-shadow(0 0 10px #ffcf6b)}
  .big{font-size:clamp(28px,3.4vw,46px);font-weight:900;color:var(--gold2);text-shadow:0 3px 14px rgba(0,0,0,.8)}
  .fly,.spark,.meteor,.fw{left:0;top:0}
  .fly{position:absolute;z-index:5;pointer-events:none}
  .spark{position:absolute;z-index:6;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle,#fff,#ffd98a 45%,rgba(255,200,90,0) 70%);pointer-events:none}
  .meteor{position:absolute;z-index:1;height:2px;width:160px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff);border-radius:2px;pointer-events:none;filter:drop-shadow(0 0 6px #fff)}
  .fw{position:absolute;z-index:1;width:6px;height:6px;border-radius:50%;pointer-events:none}
  </style>
  <div class="bg" id="bg"><div class="card" id="card"></div></div>`;
  const card = root.getElementById('card');
  let st = null, showEn = false;

  /* ---------- page frame: sky picture + header (+ lantern row) ---------- */
  // the sky stays put between questions (no jump in its slow drift); only the layer on top is redrawn
  function frame(pic, extra, inner, lanterns){
    card.className = 'card' + (showEn ? ' showEn' : '');
    const F = fx();
    if (!root.getElementById('layer')) card.innerHTML = '<div class="sky" id="sky"></div><div class="sky sky2" id="sky2"></div><div class="shade"></div><div class="layer" id="layer"></div>';
    const sky = root.getElementById('sky'); sky.classList.toggle('drift', !RM());
    if (sky.dataset.pic !== pic){ sky.dataset.pic = pic; sky.style.backgroundImage = `url("${art(pic)}")`; }
    root.getElementById('sky2').style.opacity = '0';
    root.getElementById('layer').innerHTML = `<div class="hd"><b>🏮 طريق النور · اختبار القرآن</b>${st && st.student ? `<span class="chip st">${esc(st.student)}</span>` : ''}${extra || ''}
        ${F ? `<button class="x" data-a="mute" title="الصوت">${F.muted ? '🔇' : '🔊'}</button>` : ''}<button class="x" data-a="en" title="English">EN</button><button class="x" data-a="close" title="إغلاق (Esc)">✕</button></div>
        ${lanterns ? `<div class="lanterns" id="lns">${st.lit.map((on, i) => `<span class="ln ${on ? 'on' : ''}" data-i="${i}">${LANTERN}</span>`).join('')}</div>` : ''}
        <div class="bd" id="bd">${inner}</div>`;
  }

  async function start(preset){
    window.__mzQuizOpen = true; host.style.display = 'block';
    const ctx = (window.__mzCtx && window.__mzCtx()) || {};
    st = {student: ctx.student || '', sid: ctx.sid || '', ward: ctx.ward && ctx.ward.from ? {from: sv(ctx.ward.from), to: sv(ctx.ward.to || ctx.ward.from)} : null,
      page: null, types: ALL.slice(), hideLv: 0, scope: null, nPick: 5, screen: 'setup', hw: [], recent: []};
    frame('start', '', '<div class="poster"><p class="tt">⏳</p></div>');
    await surahNames();
    st.page = await pageRange();
    st.scope = preset ? 'custom' : st.ward ? 'ward' : st.page ? 'page' : 'custom';
    const base = preset || st.ward || st.page || {from: '1:1', to: '1:7'};
    st.f = toSA(base.from); st.t = toSA(base.to);
    const who = st.student || '-';
    st.recent = (await store.get('quizRanges:' + who)) || [];
    const ty = await store.get('quizTypes:' + who); if (Array.isArray(ty) && ty.length) st.types = ty.filter(t => TYPES[t]);
    const hl = await store.get('quizHideLv'); if (HIDE[hl]) st.hideLv = hl;
    setup();
    if (st.sid || st.student) askHw(st.sid, st.student).then(lines => { if (!st) return; st.hw = parseHw(lines); if (st.screen === 'setup' && host.style.display === 'block') setup(); }).catch(() => {});
  }
  function close(){ host.style.display = 'none'; window.__mzQuizOpen = false; if (st && st.audio) st.audio.pause(); if (st && st.onClose){ const f = st.onClose; st.onClose = null; try{ f(); }catch(_){} } }
  window.__mzQuiz = () => host.style.display === 'block' ? close() : start();
  // straight into a quiz (used by «أنشطة الحلقة»): range {from:'s:a', to:'s:a'}, types ['next','order',…], n questions, student name
  window.__mzQuizGo = async (range, types, n, name, onClose) => {
    await start(range); if (name) st.student = name;
    st.types = (types || []).filter(t => TYPES[t]); if (!st.types.length) st.types = ALL.slice();
    st.nPick = n || 5; st.onClose = onClose || null; begin();
  };
  window.__mzQuizTypes = TYPES;
  root.getElementById('bg').addEventListener('click', e => { if (e.target.id === 'bg') close(); });

  function label(r, N){ if (!r) return ''; const [a, b] = [r.from.split(':'), r.to.split(':')];
    return (N[a[0]] || a[0]) + ' ' + ar(a[1]) + (a[0] === b[0] ? (a[1] === b[1] ? '' : '–' + ar(b[1])) : ' ← ' + (N[b[0]] || b[0]) + ' ' + ar(b[1])); }
  const surahOpts = (N, sel) => Object.keys(N).map(k => `<option value="${k}" ${+k === sel ? 'selected' : ''}>${k} · ${esc(N[k])}</option>`).join('');
  const ayahOpts = (s, sel) => Array.from({length: counts[s] || 1}, (_, i) => `<option value="${i + 1}" ${i + 1 === sel ? 'selected' : ''}>${ar(i + 1)}</option>`).join('');
  async function setup(){
    st.screen = 'setup';
    const N = await surahNames(), surah = st.page ? st.page.from.split(':')[0] : null;
    const {f, t} = customRange(), n = spanCount(f, t);
    const presets = [
      ...st.hw.map(h => ({ico: h.kind === 'review' ? '🔁 المراجعة' : '📗 الحفظ الجديد', r: h})),
      ...st.recent.map(r => ({ico: '🕘', r}))
    ];
    const allOn = ALL.every(k => st.types.includes(k));
    frame('start', '', `<div class="poster"><p class="tt">طريق النور</p><div class="st">كل إجابة صحيحة تُضيء فانوسًا في الطريق إلى المسجد ✨</div><div class="en">Every right answer lights a lantern on the path to the mosque</div></div>
      <div class="panel">
      <h3>🎯 اختر الأنشطة <span class="sm">— نشاط واحد أو أكثر</span></h3><div class="en">Quiz type — pick one or more</div>
      <div class="grid tgs">${ALL.map(k => `<button class="pick tg ${st.types.includes(k) ? 'on' : ''}" data-type="${k}" style="--c:${TYPES[k][4]}"><span class="ic">${TYPES[k][2]}</span><span class="nm">${TYPES[k][0]}</span><span class="ds">${TYPES[k][3]}</span><span class="en">${TYPES[k][1]}</span></button>`).join('')}
        <button class="pick tg all ${allOn ? 'on' : ''}" data-type="all" style="--c:#FFF1C2"><span class="ic">✨</span><span class="nm">${allOn ? 'إلغاء الكل' : 'كل الأنشطة'}</span><span class="ds">${allOn ? 'ابدأ من جديد' : 'خليط من كل الأنواع'}</span><span class="en">${allOn ? 'Clear all' : 'All of them'}</span></button></div>
      ${st.types.includes('hide') ? `<div class="hlv"><span>🙈 كم نُخفي؟</span>${HIDE.map((h, i) => `<button class="pre ${st.hideLv === i ? 'on' : ''}" data-hlv="${i}" style="${st.hideLv === i ? 'border-color:#7c3aed;background:#7c3aed;color:#fff' : ''}">${h.t}</button>`).join('')}<span class="sm">يقرأ الطالب الآية من حفظه، ويختار المعلم ✅ أو 🔁</span></div>` : ''}
      ${st.types.length ? '' : '<p class="err">اختر نشاطًا واحدًا على الأقل لنبدأ.</p>'}
      <h3>📖 من أين؟</h3><div class="en">Which verses?</div>
      <div class="grid">
        ${st.ward ? `<button class="pick ${st.scope === 'ward' ? 'on' : ''}" data-scope="ward">📖 ورد اليوم<div class="sm">${esc(label(st.ward, N))}</div></button>` : ''}
        ${st.page ? `<button class="pick ${st.scope === 'page' ? 'on' : ''}" data-scope="page">📄 آيات الصفحة<div class="sm">${esc(label(st.page, N))}</div></button>` : ''}
        ${surah ? `<button class="pick ${st.scope === 'surah' ? 'on' : ''}" data-scope="surah">🕋 السورة كلها<div class="sm">${esc(N[surah] || surah)}</div></button>` : ''}
        <button class="pick ${st.scope === 'custom' ? 'on' : ''}" data-scope="custom">✍️ أحدد بنفسي<div class="sm">من آية إلى آية، ولو من سورتين</div></button>
      </div>
      ${presets.length ? `<div class="presets"><span>⚡ جاهز:</span>${presets.map((p, i) => `<button class="pre" data-pre="${i}">${p.ico} · ${esc(label(p.r, N))}</button>`).join('')}</div>` : ''}
      ${st.scope === 'custom' ? `<div class="cust">
        <div class="ends">
          <div class="end"><b>من</b><select class="s" id="fS" title="سورة البداية">${surahOpts(N, st.f.s)}</select><select class="a" id="fA" title="آية البداية">${ayahOpts(st.f.s, st.f.a)}</select></div>
          <div class="end"><b>إلى</b><select class="s" id="tS" title="سورة النهاية">${surahOpts(N, st.t.s)}</select><select class="a" id="tA" title="آية النهاية">${ayahOpts(st.t.s, st.t.a)}</select></div>
        </div>
        <div class="conf" id="conf"><bdi>${esc((N[f.s] || f.s) + ' ' + ar(f.a))}</bdi> ← <bdi>${esc((N[t.s] || t.s) + ' ' + ar(t.a))}</bdi> <bdi class="cnt">${n === 1 ? 'آية واحدة' : n === 2 ? 'آيتان' : ar(n) + (n <= 10 ? ' آيات' : ' آية')}</bdi></div>
        <span class="sm">أو: اضغط على آية في الصفحة، وبعدين Shift + ضغطة على آية تانية</span>
        <span class="en">Pick the first and last ayah (they can be in different surahs) — or click an ayah on the page, then Shift+click another.</span>
      </div>` : ''}
      <div class="row"><span>🔢 عدد الأسئلة:</span>${[5, 10, 15, 'all'].map(k => `<button class="pick ${st.nPick === k ? 'on' : ''}" data-n="${k}" style="padding:6px 16px">${k === 'all' ? 'كل الآيات' : ar(k)}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="go gold big" data-a="begin" ${st.types.length ? '' : 'disabled'}>🏮 ابدأ الرحلة</button></div>
      <div class="sm" style="text-align:center">المفاتيح: ١–٤ للإجابة · Enter للتالي · Backspace للتراجع في «رتّب الآية» · Esc للخروج</div>
    </div>`);
  }
  function chosenRange(){
    if (st.scope === 'custom'){ const {f, t} = customRange(); return {from: fromSA(f), to: fromSA(t)}; }
    if (st.scope === 'ward') return st.ward;
    if (st.scope === 'surah'){ const s = st.page.from.split(':')[0]; return {from: s + ':1', to: s + ':' + (counts[s] || 286)}; }
    return st.page;
  }
  const msgScreen = (html) => frame('scene', '', `<div class="panel" style="margin-top:8vh;text-align:center">${html}<div class="row" style="justify-content:center"><button class="go" data-a="back">رجوع</button></div></div>`);
  async function begin(){
    if (!st.types.length) return;
    const r = chosenRange();
    if (!r){ st.scope = 'custom'; return setup(); }
    st.last = r; st.screen = 'quiz';
    const who = st.student || '-';
    st.recent = [r, ...st.recent.filter(x => !(x.from === r.from && x.to === r.to))].slice(0, 3);
    store.set('quizRanges:' + who, st.recent); store.set('quizTypes:' + who, st.types);
    msgScreen('<p>⏳ نُجهّز الأسئلة…</p>');
    try{ st.R = await verses(r); }catch(e){ return msgScreen('<p class="err">مقدرتش أجيب الآيات من Quran.com — اتأكد من النت وجرّب تاني.</p>'); }
    if (!st.R.list.length) return msgScreen('<p class="err">مفيش آيات في المدى ده.</p>');
    st.n = st.nPick === 'all' ? st.R.list.length : st.nPick;
    st.lit = Array(st.n).fill(false); st.qs = []; st.used = {}; st.dead = new Set(); st.asked = new Set();
    st.queue = Array.from({length: st.n}, (_, i) => ({slot: i, retry: false})); st.streak = 0; st.best = 0;
    next();
  }
  async function next(){
    if (!st.queue.length) return finish();
    const item = st.queue.shift(); st.item = item;
    let q = st.qs[item.slot];
    if (q) q = Object.assign({}, q, {opts: q.fixed ? q.opts : shuffle(q.opts)});      // a second chance: same question, new order
    else {
      for (let t = 0; t < 6 && !q; t++){ const c = await makeQ(st.R); if (c && (!st.asked.has(c.type + c.key + (c.rule || '')) || t === 5)) q = c; }
      if (!q){ if (item.slot === 0) return msgScreen('<p class="err">الآيات اللي في المدى ده قليلة على الأنواع دي — كبّر المدى أو زوّد نوع تاني.</p>');
        st.lit.length = item.slot; st.n = item.slot; st.queue = st.queue.filter(x => x.slot < st.n); return next(); }
      st.asked.add(q.type + q.key + (q.rule || '')); st.qs[item.slot] = q;
    }
    st.q = q; st.done = false;
    const N = await surahNames(), [s, a] = q.key.split(':');
    const fire = st.streak >= 2 ? `<span class="chip streak" id="stk">🔥 ${ar(st.streak)}</span>` : `<span class="chip streak" id="stk" style="visibility:hidden">🔥</span>`;
    const ref = q.type === 'hear' ? q.hint : `${esc(N[s] || s)} · ${q.type === 'cmpl' || q.type === 'rule' ? 'آية ' + ar(a) : 'الآية ' + ar(a)} — ${q.hint}`;
    st.built = [];
    const body = q.type === 'order'
      ? `<div class="ayah build" id="bl">${q.pre}<span class="ph">اضغط الكلمات بالترتيب…</span>${q.post}<span class="ref">${ref}</span></div>
         <div class="wcs">${q.sh.map(i => `<button class="wc in" data-w="${i}">${esc(q.seg[i])}</button>`).join('')}</div>
         <div class="row" style="justify-content:center;margin:0"><button class="go ghost" data-a="undo">↩ تراجع</button></div>`
      : `<div class="ayah ${q.type === 'hear' ? 'hear' : ''}">${q.promptHTML || esc(q.prompt)}<span class="ref">${ref}</span></div>`;
    frame('scene', `<span class="chip">${item.retry ? '🔁 فرصة ثانية' : 'سؤال ' + ar(item.slot + 1) + ' / ' + ar(st.n)}</span>${fire}`, `
      <div class="qh"><h3>${TYPES[q.type][2]} ${TYPES[q.type][0]}</h3><span class="en">${TYPES[q.type][1]}</span></div>
      ${body}
      <div class="opts" ${q.type === 'order' ? 'style="display:none"' : ''}>${q.opts.map((o, k) => `<button class="opt in ${q.type === 'rule' || q.type === 'hide' ? 'rule' : ''}" style="animation-delay:${RM() ? 0 : k * 70}ms" data-o="${k}"><span class="n">${k + 1}</span><span class="t">${esc(o)}</span></button>`).join('')}</div>
      <div class="why" id="why"></div>
      <div class="foot"><button class="go ghost listen" data-a="listen" id="lis">🔊 استمع إلى الآية</button><button class="go gold" data-a="next" id="nx" disabled>التالي ←</button></div>`, true);
    const ln = root.querySelector(`.ln[data-i="${item.slot}"]`); if (ln) ln.classList.add('cur');
    if (q.auto && !muted()) setTimeout(listen, 450);
  }

  /* ---------- effects ---------- */
  const rect = el => { const c = card.getBoundingClientRect(), r = el.getBoundingClientRect(); return {x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2}; };
  function sparks(fromEl, toEl, done){
    if (RM() || !fromEl || !toEl){ done && done(); return; }
    const a = rect(fromEl), b = rect(toEl); let fired = false;
    for (let i = 0; i < 14; i++){
      const s = document.createElement('i'); s.className = 'spark'; card.appendChild(s);
      const dx = (Math.random() - .5) * 160, dy = -40 - Math.random() * 120;
      const an = s.animate([{transform: `translate(${a.x}px,${a.y}px) scale(1)`, opacity: 1},
        {transform: `translate(${(a.x + b.x) / 2 + dx}px,${(a.y + b.y) / 2 + dy}px) scale(1.4)`, opacity: 1, offset: .5},
        {transform: `translate(${b.x}px,${b.y}px) scale(.5)`, opacity: .2}], {duration: 520 + Math.random() * 300, delay: i * 25, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'forwards'});
      an.onfinish = () => { s.remove(); if (!fired){ fired = true; done && done(); } };
    }
  }
  function lightUp(i){
    const ln = root.querySelector(`.ln[data-i="${i}"]`); if (!ln) return;
    ln.classList.remove('cur'); ln.classList.add('on'); if (!RM()) ln.classList.add('pop');
    if (RM()) return;
    const p = rect(ln), w = document.createElement('i'); w.className = 'wave'; w.style.left = p.x + 'px'; w.style.top = p.y + 'px'; card.appendChild(w);
    w.animate([{transform: 'translate(-50%,-50%) scale(0)', opacity: 1}, {transform: 'translate(-50%,-50%) scale(70)', opacity: 0}], {duration: 1300, easing: 'ease-out'}).onfinish = () => w.remove();
  }
  function meteor(){
    if (RM()) return; const m = document.createElement('i'); m.className = 'meteor'; card.appendChild(m);
    const W = card.clientWidth, y = 40 + Math.random() * card.clientHeight * .25;
    m.animate([{transform: `translate(${W * .1}px,${y}px) rotate(18deg)`, opacity: 0}, {opacity: 1, offset: .2}, {transform: `translate(${W * .9}px,${y + W * .26}px) rotate(18deg)`, opacity: 0}], {duration: 1400, easing: 'ease-in'}).onfinish = () => m.remove();
  }
  function fireworks(){
    if (RM()) return; const W = card.clientWidth, H = card.clientHeight, cols = ['#ffd98a', '#2ec4b6', '#ffffff', '#f6c1ff'];
    for (let b = 0; b < 3; b++) setTimeout(() => {
      const cx = W * (.2 + Math.random() * .6), cy = H * (.08 + Math.random() * .2), c = pick(cols);
      for (let i = 0; i < 22; i++){ const d = document.createElement('i'); d.className = 'fw'; d.style.background = c; d.style.boxShadow = '0 0 8px ' + c; card.appendChild(d);
        const a = i / 22 * Math.PI * 2, r = 60 + Math.random() * 40;
        d.animate([{transform: `translate(${cx}px,${cy}px)`, opacity: 1}, {transform: `translate(${cx + Math.cos(a) * r}px,${cy + Math.sin(a) * r + 30}px)`, opacity: 0}], {duration: 1200, easing: 'cubic-bezier(.1,.6,.3,1)'}).onfinish = () => d.remove(); }
    }, b * 350);
  }
  // the phrase + the student's name clip (recorded voice; Arabic students: the line on screen only)
  const PHR = [['excellent', 'Excellent', 'ممتاز'], ['great_job', 'Great job', 'عمل رائع'], ['well_done', 'Well done', 'أحسنت'], ['masha_allah', 'MashaAllah', 'ما شاء الله'], ['keep_going', 'Keep going', 'استمر هكذا']];
  let lastPhr = -1;
  function praise(){
    const F = fx(), p = F && F.person ? F.person(st.sid) || F.person(st.student) : null;
    const isAr = p ? p.lang === 'ar' : /[ء-ي]/.test(st.student);
    const nm = p ? (isAr ? (p.ar || p.en) : (p.en || p.ar)) : st.student;
    let i; do{ i = rnd(PHR.length); }while(i === lastPhr); lastPhr = i; const ph = PHR[i];
    if (F && !F.muted && !isAr){
      const list = [F.url(ph[0])].concat(p && p.url ? [p.url] : []); let k = 0;
      const play = () => { const u = list[k++]; if (!u) return; const au = new Audio(u); au.onended = play; au.onerror = play; au.play().catch(() => {}); };
      setTimeout(play, 380);
    }
    return isAr ? ph[2] + (nm ? ' يا ' + nm : '') + '!' : ph[1] + (nm ? ', ' + nm : '') + '!';
  }
  function answer(k){
    if (st.done) return; st.done = true; const q = st.q, btns = [...root.querySelectorAll('.opt')], ok = q.opts[k] === q.right, slot = st.item.slot;
    btns.forEach(b => { b.disabled = true; b.classList.remove('in'); });
    const why = root.getElementById('why'), F = fx(), rightBtn = btns[q.opts.indexOf(q.right)];
    if (q.type === 'hide') root.querySelectorAll('.ayah .hw').forEach(h => h.classList.add('peek'));
    const gap = root.querySelector('.ayah .gap'); if (gap){ gap.textContent = q.right; gap.classList.add('fill'); }
    if (ok){
      btns[k].classList.add('right'); st.lit[slot] = true; st.streak++; st.best = Math.max(st.best, st.streak);
      if (F){ try{ F.ok(null); }catch(_){} }
      const lnEl = root.querySelector(`.ln[data-i="${slot}"]`);
      sparks(btns[k], lnEl, () => lightUp(slot));
      why.innerHTML = `<span class="say">⭐ ${esc(praise())}</span>${q.rule ? `<small>${esc(RULES[q.rule][1])}</small>` : ''}`;
      const stk = root.getElementById('stk'); if (stk && st.streak >= 2){ stk.style.visibility = 'visible'; stk.textContent = '🔥 ' + ar(st.streak); if (!RM()) stk.animate([{transform: 'scale(1)'}, {transform: 'scale(1.5)'}, {transform: 'scale(1)'}], {duration: 450}); }
      if (st.streak % 5 === 0) fireworks(); else if (st.streak % 3 === 0) meteor();
    } else {
      st.streak = 0; btns[k].classList.add('wrong'); if (!RM()) btns[k].classList.add('shake');
      if (q.type !== 'hide') setTimeout(() => rightBtn && rightBtn.classList.add('calm'), RM() ? 0 : 500);
      if (F){ try{ F.bad(null); }catch(_){} }
      const lnEl = root.querySelector(`.ln[data-i="${slot}"]`); if (lnEl && !RM()) lnEl.classList.add('blink');
      if (!st.item.retry) st.queue.push({slot, retry: true});      // its lantern gets another chance at the end
      why.innerHTML = q.type === 'hide' ? `حاول مرة أخرى · Try again<small>ظهرت الكلمات — استمع إلى الآية 🔊 واقرأها${st.item.retry ? '' : ' · ستعود إليك الآية في النهاية'}</small>` : `حاول مرة أخرى · Try again<small>${q.type === 'order' ? 'هذا هو الترتيب الصحيح' : 'الإجابة الصحيحة باللون الأخضر'} — استمع إلى الآية 🔊${st.item.retry ? '' : ' · سيعود إليك السؤال في النهاية'}</small>${q.rule ? `<small>${esc(RULES[q.rule][1])}</small>` : ''}`;
      const lis = root.getElementById('lis'); if (lis) lis.classList.add('hint');
    }
    root.getElementById('nx').disabled = false;
  }
  function drawBuilt(){
    const q = st.q, bl = root.getElementById('bl'); if (!bl || !q) return;
    const ref = bl.querySelector('.ref'), txt = st.built.length ? st.built.map(i => `<span class="put">${esc(q.seg[i])}</span>`).join(' ') : '<span class="ph">اضغط الكلمات بالترتيب…</span>';
    bl.innerHTML = q.pre + txt + q.post; if (ref) bl.appendChild(ref);
  }
  function place(b){
    const q = st.q; if (!q || st.done || q.type !== 'order') return;
    st.built.push(+b.dataset.w); b.classList.add('used'); b.disabled = true; drawBuilt();
    try{ const F = fx(); if (F && F.tap) F.tap(); }catch(_){}
    if (st.built.length < q.seg.length) return;
    const ok = st.built.map(i => q.seg[i]).join('|') === q.seg.join('|');
    answer(ok ? 0 : 1);
    const ub = root.querySelector('[data-a=undo]'); if (ub) ub.style.visibility = 'hidden';
    const bl = root.getElementById('bl'), ref = bl && bl.querySelector('.ref');
    if (bl){ bl.innerHTML = q.pre + `<span class="${ok ? 'good' : 'fix'}">${q.seg.map(esc).join(' ')}</span>` + q.post; if (ref) bl.appendChild(ref); }
  }
  function undo(){
    const q = st.q; if (!q || st.done || !st.built.length) return;
    const i = st.built.pop(), b = root.querySelector(`.wc[data-w="${i}"]`); if (b){ b.classList.remove('used'); b.disabled = false; } drawBuilt();
  }
  async function listen(){
    const q = st.q; if (!q) return; const key = st.done ? q.ansKey : q.key;
    try{ if (st.audio) st.audio.pause(); const d = await get(`${API}/verses/by_key/${key}?audio=12`); let u = d.verse.audio && d.verse.audio.url; if (!u) return;
      u = /^https?:/.test(u) ? u : u.startsWith('//') ? 'https:' + u : 'https://verses.quran.com/' + u; st.audio = new Audio(u); st.audio.play(); }catch(_){}
  }
  async function finish(){
    st.screen = 'end'; st.q = null;
    const N = await surahNames(), lit = st.lit.filter(Boolean).length, p = st.n ? lit / st.n : 0;
    const stars = p >= .9 ? 3 : p >= .6 ? 2 : p > 0 ? 1 : 0, left = st.n - lit;
    const nm = st.student;
    const msg = p >= .9 ? 'ما شاء الله' + (nm ? ' يا ' + nm : '') + '! أضاء الطريق كله' : p >= .6 ? 'أحسنت' + (nm ? ' يا ' + nm : '') + '! بقيت فوانيس قليلة' : 'هيا نكمل' + (nm ? ' يا ' + nm : '') + '، لنُضئ الباقي';
    const en = p >= .9 ? 'MashaAllah' + (nm ? ', ' + nm : '') + '! The whole path is lit' : p >= .6 ? 'Well done' + (nm ? ', ' + nm : '') + '! Just a few lanterns left' : 'Let\'s light the rest' + (nm ? ', ' + nm : '');
    frame('scene', '', `<div class="result" id="res" style="opacity:0">
        <div class="stars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}">⭐</i>`).join('')}</div>
        <div class="big">${esc(msg)}</div><div class="en" style="color:#e2e8f0">${esc(en)}</div>
        <p style="margin-top:8px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><span class="chip">🏮 ${ar(lit)} من ${ar(st.n)}</span><span class="chip">${esc(label(st.last, N))}</span>${st.best >= 3 ? '<span class="chip">🔥 أطول سلسلة ' + ar(st.best) + '</span>' : ''}</p>
        <div class="row" style="justify-content:center;margin-top:14px">
          ${left ? `<button class="go gold big" data-a="mistakes">🔁 أعد على أخطائي (${ar(left)})</button>` : ''}
          <button class="go ${left ? 'ghost' : 'gold big'}" data-a="again">اختبار آخر</button><button class="go ghost" data-a="back">الإعدادات</button><button class="go ghost" data-a="close">إغلاق</button></div>
      </div>`, true);
    const show = () => { const s2 = root.getElementById('sky2'); if (s2){ s2.style.backgroundImage = `url('${art('finish')}')`; s2.style.opacity = '1'; } const r = root.getElementById('res'); if (r) r.style.opacity = '1';
      const F = fx(); if (F && lit && p >= .6){ try{ F.win(true); }catch(_){} } if (p >= .9) fireworks(); };
    const on = [...root.querySelectorAll('.ln.on')];
    if (RM() || !on.length) return show();
    // the lit lanterns fly up to the mosque, then the mosque lights up
    const W = card.clientWidth, H = card.clientHeight, to = {x: W * .69, y: H * .5};
    on.forEach((ln, i) => { const p0 = rect(ln), c = ln.cloneNode(true); c.className = 'ln on fly'; c.style.left = '0'; c.style.top = '0'; card.appendChild(c);
      c.animate([{transform: `translate(${p0.x - 16}px,${p0.y - 24}px) scale(1)`, opacity: 1}, {transform: `translate(${to.x}px,${to.y}px) scale(.3)`, opacity: .2}], {duration: 1100, delay: i * 90, easing: 'cubic-bezier(.5,0,.4,1)', fill: 'forwards'}).onfinish = () => c.remove(); });
    setTimeout(show, 900 + on.length * 90);
  }
  function redoMistakes(){
    const miss = st.lit.map((on, i) => on ? -1 : i).filter(i => i >= 0 && st.qs[i]);
    if (!miss.length) return;
    st.screen = 'quiz'; st.streak = 0; st.queue = miss.map(slot => ({slot, retry: true})); next();
  }
  root.addEventListener('change', e => {
    const id = e.target.id, v = +e.target.value;
    if (id === 'fS'){ st.f = {s: v, a: 1}; if (cmp(fromSA(st.t), fromSA(st.f)) < 0) st.t = {s: v, a: counts[v] || 1}; }
    else if (id === 'fA') st.f.a = v;
    else if (id === 'tS'){ st.t = {s: v, a: counts[v] || 1}; if (cmp(fromSA(st.t), fromSA(st.f)) < 0) st.f = {s: v, a: 1}; }
    else if (id === 'tA') st.t.a = v;
    else return;
    setup();
  });
  root.addEventListener('click', e => {
    const hw = e.target.closest && e.target.closest('.hw'); if (hw){ hw.classList.toggle('peek'); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.hlv != null){ st.hideLv = +b.dataset.hlv; store.set('quizHideLv', st.hideLv); return setup(); }
    if (b.dataset.type){
      const t = b.dataset.type;
      if (t === 'all') st.types = ALL.every(k => st.types.includes(k)) ? [] : ALL.slice();
      else st.types = st.types.includes(t) ? st.types.filter(x => x !== t) : ALL.filter(x => x === t || st.types.includes(x));
      store.set('quizTypes:' + (st.student || '-'), st.types);
      return setup();
    }
    if (b.dataset.scope){
      if (b.dataset.scope === 'custom' && st.scope !== 'custom'){ const r = chosenRange(); if (r){ st.f = toSA(r.from); st.t = toSA(r.to); } }
      st.scope = b.dataset.scope; return setup();
    }
    if (b.dataset.pre != null){
      const all = [...st.hw, ...st.recent], r = all[+b.dataset.pre]; if (!r) return;
      st.scope = 'custom'; st.f = toSA(r.from); st.t = toSA(r.to); return setup();
    }
    if (b.dataset.n){ st.nPick = b.dataset.n === 'all' ? 'all' : +b.dataset.n; return setup(); }
    if (b.dataset.w != null) return place(b);
    if (b.dataset.o != null) return answer(+b.dataset.o);
    const a = b.dataset.a;
    if (a === 'close') close();
    if (a === 'en'){ showEn = !showEn; card.classList.toggle('showEn', showEn); }
    if (a === 'mute'){ const F = fx(); if (F){ F.setMuted(!F.muted); b.textContent = F.muted ? '🔇' : '🔊'; } }
    if (a === 'begin' || a === 'again') begin();
    if (a === 'back') setup();
    if (a === 'next') next();
    if (a === 'listen') listen();
    if (a === 'undo') undo();
    if (a === 'mistakes') redoMistakes();
  });
  document.addEventListener('keydown', e => {
    const typing = e.composedPath().some(n => n && (n.tagName === 'INPUT' || n.tagName === 'TEXTAREA' || n.tagName === 'SELECT' || n.isContentEditable));
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    const open = host.style.display === 'block';
    if (!open){ if (e.key === 'q' || e.key === 'Q' || e.key === 'ض'){ e.preventDefault(); e.stopPropagation(); start(); } return; }
    e.stopPropagation();
    if (e.key === 'Escape'){ e.preventDefault(); close(); return; }
    if (e.key === 'Backspace' && st && st.q && st.q.type === 'order'){ e.preventDefault(); undo(); return; }
    const d = '1234١٢٣٤'.indexOf(e.key); if (d >= 0 && st && st.q && !st.done && st.q.type !== 'order' && root.querySelector('.opt')){ e.preventDefault(); answer(d % 4); return; }
    if (e.key === 'Enter' && st && st.done && st.screen === 'quiz' && root.getElementById('nx')){ e.preventDefault(); next(); }
  }, true);

  /* ---------- click an ayah, then Shift+click another: that range, straight into the picker ---------- */
  const tip = document.createElement('div');
  tip.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483200;background:#0B2431;color:#fff;border:2px solid #C9A35A;border-radius:14px;padding:10px 18px;font:800 16px Cairo,Segoe UI,sans-serif;direction:rtl;box-shadow:0 10px 30px rgba(0,0,0,.3);display:none;pointer-events:none';
  let tipT = 0;
  const say = t => { tip.textContent = t; tip.style.display = 'block'; clearTimeout(tipT); tipT = setTimeout(() => { tip.style.display = 'none'; }, 3200); };
  let anchor = null;
  window.__mzQuizPick = (key, shift) => {
    key = sv(key); if (!/^\d+:\d+$/.test(key)) return false;
    if (!shift){ anchor = {k: key, t: Date.now()}; return false; }
    if (!anchor || Date.now() - anchor.t > 10 * 60 * 1000){
      anchor = {k: key, t: Date.now()};
      surahNames().then(N => { const [s, a] = key.split(':'); say('📌 أول الاختبار: ' + (N[s] || s) + ' ' + ar(a) + ' — دلوقتي Shift + ضغطة على آخر آية'); });
      return true;
    }
    const [from, to] = [anchor.k, key].sort(cmp); anchor = null;
    if (host.style.display === 'block' && st && st.screen === 'setup'){ st.scope = 'custom'; st.f = toSA(from); st.t = toSA(to); setup(); }
    else start({from, to});
    return true;
  };
  document.addEventListener('click', e => {
    if (e.composedPath().includes(host)) return;
    const el = e.target && e.target.closest && e.target.closest('[data-word-location],[data-verse-key]'); if (!el) return;
    const key = el.getAttribute('data-word-location') || el.getAttribute('data-verse-key');
    if (window.__mzQuizPick(key, e.shiftKey) && e.shiftKey){ e.preventDefault(); e.stopPropagation(); try{ getSelection().removeAllRanges(); }catch(_){} }
  }, true);

  const mount = () => { if (!document.body) return setTimeout(mount, 100); document.documentElement.appendChild(host); document.documentElement.appendChild(tip); };
  mount();
})();
