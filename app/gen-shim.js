/* Runs the report generator (built for claude.ai) on the Tarteel site.
   The generator asks claude.use('db') for a small document store and window.storage for its settings;
   here both are served by the site's Supabase database, for the signed-in teacher only.
   AI, downloads, uploads and Claude's scheduled tasks are not available on the site: those features
   fall back to what the generator already does without them. */
(function(){
  const sb = supabase.createClient(TQ.url, TQ.key);
  window.__tqSb = sb;

  const ready = (async () => {
    const s = await sb.auth.getSession();
    if(!s.data.session){ try{ (window.top || window).location.href = TQ.site + 'app/'; }catch(_){ location.href = TQ.site + 'app/'; } throw new Error('not signed in'); }
    return s.data.session;
  })();

  /* 🚦 the traffic-light counter of the day (kv «signals:<YYYY-MM-DD>:<student key>», written by the correctors)
     goes into the saved report as data.signals = {green, yellow, red} */
  const slugOf = n => String(n || '').toLowerCase().replace(/(^|\s)(الشيخ|شيخ|sheikh|shaikh|brother|sister)(?=\s|$)/g, ' ').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  async function withSignals(id, data){
    try{
      if(!data || typeof data !== 'object') return data;
      const m = String(data.date || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if(!m) return data;
      const iso = m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
      const r = await sb.from('kv').select('key,value').like('key', 'signals:' + iso + ':%'); if(r.error || !r.data || !r.data.length) return data;
      const want = new Set([id, data.studentId, data.student].filter(Boolean).flatMap(x => [String(x).toLowerCase(), slugOf(x)]));
      let ids = []; try{ if(typeof window.studentIdOf === 'function' && data.student) ids = [window.studentIdOf(data.student)]; }catch(_){}
      ids.forEach(x => x && want.add(String(x).toLowerCase()));
      const hit = r.data.find(x => { let v = {}; try{ v = JSON.parse(x.value); }catch(_){} const k = x.key.slice(('signals:' + iso + ':').length);
        return want.has(k.toLowerCase()) || want.has(slugOf(k)) || (v.name && (want.has(String(v.name).toLowerCase()) || want.has(slugOf(v.name)))); });
      if(!hit) return data;
      const v = JSON.parse(hit.value);
      return Object.assign({}, data, {signals: {green: +v.green || 0, yellow: +v.yellow || 0, red: +v.red || 0}});
    }catch(_){ return data; }
  }

  const split = path => { const i = String(path).indexOf('/'); return [path.slice(0, i), path.slice(i + 1)]; };
  const snapDoc = (id, row) => ({id, exists: !!row, data: () => row ? row.data : undefined});

  function docRef(path){
    const [col, id] = split(path);
    return {
      id,
      async get(){ await ready; const r = await sb.from('docs').select('data').eq('collection', col).eq('id', id).maybeSingle(); if(r.error) throw r.error; return snapDoc(id, r.data); },
      async set(data){ await ready; if(col === 'reports') data = await withSignals(id, data); const r = await sb.from('docs').upsert({collection: col, id, data}); if(r.error) throw r.error; },
      async update(patch){
        await ready;
        const cur = await sb.from('docs').select('data').eq('collection', col).eq('id', id).maybeSingle();
        if(cur.error) throw cur.error;
        if(!cur.data) throw new Error('No document to update: ' + path);
        const r = await sb.from('docs').update({data: Object.assign({}, cur.data.data, patch)}).eq('collection', col).eq('id', id);
        if(r.error) throw r.error;
      },
      async delete(){ await ready; const r = await sb.from('docs').delete().eq('collection', col).eq('id', id); if(r.error) throw r.error; },
      onSnapshot(cb, err){
        let off = false, ch = null;
        const pull = () => this.get().then(s => { if(!off) cb(s); }, e => { if(err) err(e); });
        ready.then(() => {
          pull();
          ch = sb.channel('doc-' + col + '-' + id + '-' + Math.random().toString(36).slice(2))
            .on('postgres_changes', {event: '*', schema: 'public', table: 'docs', filter: 'collection=eq.' + col}, p => {
              const row = p.new && p.new.id ? p.new : p.old; if(row && row.id === id) pull();
            }).subscribe();
        }, e => { if(err) err(e); });
        return () => { off = true; if(ch) sb.removeChannel(ch); };
      }
    };
  }

  function colRef(col, opts){
    opts = opts || {};
    const q = {
      orderBy(field, dir){ return colRef(col, Object.assign({}, opts, {order: [field, dir || 'asc']})); },
      limit(n){ return colRef(col, Object.assign({}, opts, {limit: n})); },
      doc(id){ return docRef(col + '/' + id); },
      async get(){
        await ready;
        let r = await sb.from('docs').select('id,data').eq('collection', col).limit(5000);
        if(r.error) throw r.error;
        let rows = r.data || [];
        // «دروس اليوم»: a day runs 06:00 → 06:00 Cairo time; lists made early for a later day wait for their day
        if(col === 'days'){
          const c = new Date(new Date(Date.now() - 6 * 3600e3).toLocaleString('en-US', {timeZone: 'Africa/Cairo'}));
          const today = c.getFullYear() + '-' + String(c.getMonth() + 1).padStart(2, '0') + '-' + String(c.getDate()).padStart(2, '0');
          rows = rows.filter(x => String(x.id) <= today);
        }
        if(opts.order){ const [f, d] = opts.order, key = x => (x.data && x.data[f] != null) ? x.data[f] : x.id;
          rows.sort((a, b) => { const A = key(a), B = key(b); return (A > B ? 1 : A < B ? -1 : 0) * (d === 'desc' ? -1 : 1); }); }
        if(opts.limit) rows = rows.slice(0, opts.limit);
        const docs = rows.map(x => ({id: x.id, exists: true, data: () => x.data}));
        return {docs, size: docs.length, empty: !docs.length, forEach: f => docs.forEach(f)};
      },
      onSnapshot(cb, err){
        let off = false, ch = null, t = 0;
        const pull = () => q.get().then(s => { if(!off) cb(s); }, e => { if(err) err(e); });
        ready.then(() => {
          pull();
          ch = sb.channel('col-' + col + '-' + Math.random().toString(36).slice(2))
            .on('postgres_changes', {event: '*', schema: 'public', table: 'docs', filter: 'collection=eq.' + col}, () => { clearTimeout(t); t = setTimeout(pull, 250); })
            .subscribe();
        }, e => { if(err) err(e); });
        return () => { off = true; if(ch) sb.removeChannel(ch); };
      }
    };
    return q;
  }

  const DBshim = {doc: docRef, collection: c => colRef(c)};

  window.claude = {
    use(name){
      if(name === 'db') return ready.then(() => DBshim);
      // «دروس اليوم» → «حفظ»: instead of starting Claude's task directly, leave a request in the database;
      // the scheduled task «طلبات تحضير الدروس من الموقع» picks it up and builds the lesson on the site
      if(name === 'mcp') return ready.then(() => ({
        async callTool(server, tool, args){
          if(tool !== 'fire_trigger') throw new Error('not available on the site');
          const id = 'req-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
          const r = await sb.from('docs').insert({collection: 'prepjobs', id, data: {trigger_id: (args && args.trigger_id) || '', text: (args && args.text) || '', status: 'queued', at: Date.now()}});
          if(r.error) throw r.error;
          return {ok: true, queued: id};
        }
      }));
      return Promise.resolve(null);      // AI, downloads and uploads: not on the site (yet)
    }
  };

  // the generator's settings (last report per student, signature, …) follow the teacher to any device
  window.storage = {
    async get(key){ await ready; const r = await sb.from('kv').select('value').eq('key', key).maybeSingle(); return r.data ? {value: r.data.value} : null; },
    async set(key, value){ await ready; await sb.from('kv').upsert({key, value: String(value)}); return true; }
  };

  /* ---------- the report fills itself from the day's lesson ----------
     When a student is chosen in the report, the lesson saved for the report's date (docs lessons, id YYYY-MM-DD-<key>)
     fills «Lesson Content» (its summary / headlines; headlines_en for an English report), «Homework», and the link box
     with the student's own page (student.html?k=…, not the homework link). A part the teacher wrote himself is never
     written over until he presses «املأ من الدرس» (then old non-Qur'an lines in «Lesson Content»/«Homework» are replaced; Qur'an lines stay) (typing, voice typing or ✨ tidy all count); Nothing is filled until the teacher presses «⬇ املأ من الدرس» (the last report stays visible). */
  function lessonFill(){
    const $g = id => document.getElementById(id);
    if(window.__tqLessonFill || !$g('student') || !$g('list-lesson') || !$g('list-hw') || !$g('hwLink')) return;
    window.__tqLessonFill = true;
    const fold = v => String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ');
    const isAr = a => { const t = [].concat(a || []).join(' '); return (t.match(/[؀-ۿ]/g) || []).length > (t.match(/[A-Za-z]/g) || []).length; };
    const lines = v => (Array.isArray(v) ? v : String(v || '').split(/\n+/)).map(x => String(x == null ? '' : x).trim()).filter(Boolean);
    const esc = x => String(x).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const call = (f, ...a) => { try{ return typeof window[f] === 'function' ? window[f](...a) : undefined; }catch(e){ console.warn(f, e); } };

    let students = null, hand = {}, current = null, filling = false;
    /* the teacher's own words in a part: typed, voice typing (genMic) or ✨ tidy (genCheck) */
    window.__tqHand = k => { if(!filling) hand[k] = true; };
    /* the generator emptying a part itself (last report, pasted report, new report…) means what is there now is not typed by hand */
    const clr = window.clearList;
    if(typeof clr === 'function') window.clearList = function(k){ if(!filling) hand[k] = false; return clr.apply(this, arguments); };
    document.addEventListener('input', e => {
      if(!e.isTrusted || !e.target || !e.target.closest) return;
      if(e.target.closest('#list-lesson')) hand.lesson = true;
      else if(e.target.closest('#list-hw')) hand.hw = true;
      else if(e.target.id === 'hwLink') e.target.dataset.tqPage = '';
    }, true);
    document.addEventListener('click', e => {
      const b = e.isTrusted && e.target && e.target.closest && e.target.closest('.del-btn'); if(!b) return;
      if(b.closest('#list-lesson')) hand.lesson = true; else if(b.closest('#list-hw')) hand.hw = true;
    }, true);

    /* the report's date (dd/mm/yyyy); without one, today's teaching day (06:00 → 06:00 Cairo) */
    function reportDay(){
      const m = String(($g('date') || {}).value || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if(m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
      const c = new Date(new Date(Date.now() - 6 * 3600e3).toLocaleString('en-US', {timeZone: 'Africa/Cairo'}));
      return c.getFullYear() + '-' + String(c.getMonth() + 1).padStart(2, '0') + '-' + String(c.getDate()).padStart(2, '0');
    }
    function findStudent(name){
      const f = fold(name); if(!f) return null;
      const id = call('studentIdOf', name) || '';
      return (students || []).find(s => id && (s.slug === id || (s.keys || []).indexOf(id) >= 0))
        || (students || []).find(s => [s.name_en, s.name_ar, s.slug].concat(s.keys || []).some(n => n && fold(n) === f))
        /* «Sheikh Youssef», «الأخ يوسف»…: one word of the name is the student's name */
        || (students || []).find(s => { const w = f.split(' '); return [s.name_en, s.name_ar, s.slug].concat(s.keys || []).some(n => n && fold(n).length > 2 && w.indexOf(fold(n)) >= 0); }) || null;
    }
    async function findLesson(name, st, day){
      const r = await sb.from('docs').select('id,data').eq('collection', 'lessons').like('id', day + '-%');
      const rows = (r.data || []).filter(x => x.data);
      const keys = [call('studentIdOf', name)].concat(st ? [st.slug].concat(st.keys || []) : []).filter(Boolean);
      const key = x => x.id.slice(day.length + 1).replace(/-\d+$/, '');   // "-2"/"-8" suffixes: same student
      return rows.find(x => keys.indexOf(key(x)) >= 0)
        || rows.find(x => call('sameStudent', x.data.student, name))
        || rows.find(x => st && [st.name_en, st.name_ar].some(n => n && fold(n) === fold(x.data.student))) || null;
    }
    /* no lesson on that day: the student's last lesson before it (the newest one up to that day) */
    async function findLast(name, st, day){
      const r = await sb.from('docs').select('id,data').eq('collection', 'lessons').lte('id', day + '-\uffff').order('id', {ascending: false}).limit(120);
      const rows = (r.data || []).filter(x => x.data && /^\d{4}-\d\d-\d\d-/.test(x.id));
      const keys = [call('studentIdOf', name)].concat(st ? [st.slug].concat(st.keys || []) : []).filter(Boolean);
      const key = x => x.id.slice(11).replace(/-\d+$/, '');
      return rows.find(x => keys.indexOf(key(x)) >= 0 || call('sameStudent', x.data.student, name)
        || (st && [st.name_en, st.name_ar].some(n => n && fold(n) === fold(x.data.student)))) || null;
    }
    /* the lesson's points in the report's language only (an Arabic report never gets English lines, and back) */
    function contentOf(L){
      const ar = (call('effectiveLang') || 'en') === 'ar';
      return (ar ? [L.headlines_ar, L.summary, L.headlines] : [L.headlines_en, L.headlines, L.summary])
        .map(lines).map(a => window.__tqPlain ? window.__tqPlain(a) : a).find(a => a.length && isAr(a) === ar) || [];
    }
    const pageOf = st => st && st.portal_token ? new URL('app/student.html', TQ.site).href + '?k=' + st.portal_token : '';

    /* the bar on top of «Lesson Content»: what was filled, and the ↺ button */
    const sec = $g('list-lesson').closest('.section-body') || $g('list-lesson').parentNode;
    const bar = document.createElement('div'); bar.id = 'tqFromLesson';
    bar.style.cssText = 'display:none;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px;padding:8px 10px;border:1.5px solid #c99a3f;border-radius:9px;background:#fffdf6;font-size:12.5px;line-height:1.55;direction:rtl;text-align:right';
    bar.innerHTML = '<span id="tqFlMsg" style="flex:1;min-width:160px;color:#5c4409"></span>' +
      '<button type="button" id="tqFlRe" title="دوّر تاني على درس اليوم" style="border:1.5px solid #c99a3f;background:#fff;color:#8a6620;border-radius:8px;padding:4px 11px;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap">↻ تحديث</button>' +
      '<button type="button" id="tqFlGo" style="border:1.5px solid #c99a3f;background:#fff;color:#8a6620;border-radius:8px;padding:4px 11px;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap">⬇ املأ من الدرس</button>';
    sec.prepend(bar);
    /* the same three links (lesson, homework, student page) also at the top of the page, above «دروس اليوم» */
    const top = document.createElement('div'); top.id = 'tqTopLinks';
    top.style.cssText = 'display:none;align-items:center;gap:8px;flex-wrap:wrap;margin:10px auto 0;max-width:1200px;padding:7px 12px;border:1.5px solid #c99a3f;border-radius:12px;background:#fffdf6;direction:rtl;font-size:13px';
    top.addEventListener('click', e => { const b = e.target.closest('[data-tqcopy]'); if(!b) return;
      const u = b.dataset.tqcopy, ok = () => { b.textContent = '✅'; setTimeout(() => b.textContent = '📋', 1200); };
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(ok, () => { window.prompt('انسخ اللينك:', u); }); });
    /* inside the green «دروس اليوم» bar (its empty middle) when it is there; else at the top of the page */
    const placeTop = () => { const card = document.querySelector('#tqToday .tq-card');
      if(card){ card.style.position = 'relative';
        top.style.cssText = 'position:absolute;top:5px;left:120px;z-index:3;display:flex;align-items:center;gap:6px;flex-wrap:nowrap;direction:rtl;font-size:12.5px;max-width:calc(100% - 520px);overflow:hidden';
        if(top.parentNode !== card) card.appendChild(top); return; }
      const pr = $g('page-report') || document.body; if(pr.firstChild !== top) pr.insertBefore(top, pr.firstChild); };
    const say = (html, can) => { bar.style.display = html ? 'flex' : 'none'; $g('tqFlMsg').innerHTML = html; $g('tqFlGo').disabled = !can; $g('tqFlGo').style.opacity = can ? 1 : .45;
      const lk = $g('tqFlMsg').querySelector('[data-tqcopy]'), box = lk && lk.closest('div'), who = String(($g('student') || {}).value || '').trim();
      if(box){ const inBar = !!document.querySelector('#tqToday .tq-card');
        top.innerHTML = '<b style="color:' + (inBar ? '#fff' : '#0e4d3c') + ';white-space:nowrap">🔗 ' + esc(who) + '</b>' + box.outerHTML.replace('margin-top:6px', 'margin:0;flex-wrap:nowrap'); placeTop(); top.style.display = 'flex'; }
      else top.style.display = 'none'; };

    function put(force){
      const L = current && current.lesson; if(!L) return [[], []];
      const done = [], kept = [];
      filling = true;
      try{
        /* «املأ من الدرس»: the subject parts left from the last report (Arabic, Islamic Studies, tajwīd and their homework) go,
           so the report holds today's lesson only; the Qur'an part (where he stopped, revision) and the Qur'an homework are kept */
        if(force) ['arabic', 'arabichw', 'islamic', 'islamichw', 'tajwid'].forEach(k => { if($g('list-' + k)){ call('clearList', k); call('setToggle', k, false); } });
        /* the general «Lesson Content» and «Homework» parts: lines from the old report about a subject (not the Qur'an) go too;
           a line about the Qur'an (sūrah, āyāt, memorising, reciting, revision of a juz…) stays as it was */
        const QUR = /(?:^|[\s:،,(«\-])(?:ال)?(?:سورة|سور|آية|آيات|قرآن|تسميع|حفظ|جزء|ربع|حزب|تلاوة|مراجعة سورة)(?=$|[\s:،,.)»\-٠-٩0-9])|\b(?:surah|sura|qur'?an|ayah|ayat|verses?|memori[sz]e|recit\w*|juz|hizb)\b/i;
        if(force) ['lesson', 'hw'].forEach(k => { if(!$g('list-' + k)) return;
          const keep = [...document.querySelectorAll('#list-' + k + ' textarea')].map(t => t.value.trim()).filter(x => x && QUR.test(x));
          call('clearList', k); keep.forEach(x => call('addItem', k, x)); call('setToggle', k, keep.length > 0); hand[k] = false; });
        const a = contentOf(L);
        /* each line goes to its own part of the report («Islamic Studies: …» → Islamic Studies, «Tajwīd: …» → Tajwīd), like the generator's own import */
        const route = (x, fb, isHw) => { const r = call('routeLine', x, fb, isHw); return r && r.key && $g('list-' + r.key) ? r : {key: fb, text: x}; };
        /* the lesson goes to ITS subject's part (Islamic Studies → «التربية الإسلامية» + its homework, Arabic → Arabic…);
           the Qur'an part («lesson») and the Qur'an homework («hw») are the teacher's own: never emptied, a line meant for them is only added */
        const sj = String(L.subject || '') + ' ' + String(L.title || ''), KEEP = {lesson: 1, hw: 1};
        const MAIN = /islam|fiqh|seerah|aqeed|aqid|إسلام|فقه|سيرة|عقيدة/i.test(L.subject || '') ? 'islamic' : /arab|عرب/i.test(L.subject || '') ? 'arabic' : /tajw|تجويد/i.test(L.subject || '') ? 'tajwid' : (/islam|fiqh|إسلام|فقه/i.test(sj) ? 'islamic' : 'lesson');
        const HW = MAIN === 'islamic' ? 'islamichw' : MAIN === 'arabic' ? 'arabichw' : 'hw';
        const have = k => { try{ return [...document.querySelectorAll('#list-' + k + ' textarea')].map(t => t.value.trim()); }catch(e){ return []; } };
        const fill = (arr, fb, isHw) => { const cleared = {};
          arr.map(x => route(x, fb, isHw)).forEach(r => { if(KEEP[r.key]){ if(have(r.key).indexOf(r.text.trim()) >= 0) return; }
            else if(!cleared[r.key]){ cleared[r.key] = 1; call('clearList', r.key); }
            call('addItem', r.key, r.text); call('setToggle', r.key, true); }); };
        if(a.length){ if(force || !hand.lesson){ fill(a, MAIN, false); hand.lesson = false; done.push('محتوى الدرس'); } else kept.push('محتوى الدرس'); }
        const ar = (call('effectiveLang') || 'en') === 'ar';
        const h = [ar ? (L.homework_ar || L.homework) : (L.homework_en || L.homework)].map(lines).find(x => x.length && isAr(x) === ar) || [];
        if(h.length){ if(force || !hand.hw || HW !== 'hw'){ fill(h, HW, true); if(HW === 'hw') hand.hw = false; done.push(HW === 'hw' ? 'الواجب' : 'واجب المادة (منفصل عن واجب القرآن)'); } else kept.push('الواجب'); }
        const f = $g('hwLink'), url = pageOf(current.st);
        if(url){
          if(force || f.dataset.hand !== '1' || f.dataset.tqPage === '1' || !f.value.trim()){
            /* marked as set by hand, so the generator's own «homework link» filler leaves the student's page in place */
            f.value = url; f.dataset.auto = ''; f.dataset.hand = '1'; f.dataset.tqPage = '1'; call('setToggle', 'hwlink', true); done.push('لينك صفحة الطالب');
          } else if(f.value.trim() !== url) kept.push('اللينك');
        }
      } finally { filling = false; }
      call('render'); call('saveDraft');
      return [done, kept];
    }
    /* the lesson's three links (lesson, homework, student page) shown in the bar, each with open + copy */
    function linksOf(L, st){
      const abs = u => { try{ return u ? new URL(u, TQ.site).href : ''; }catch(e){ return ''; } };
      const items = [['🎓 الدرس', abs(L && L.url)], ['🎨 الواجب', abs(L && L.hw)], ['👤 صفحة الطالب', pageOf(st)]].filter(x => x[1]);
      if(!items.length) return '';
      return '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">' + items.map(([t, u]) =>
        '<span style="display:inline-flex;align-items:center;border:1px solid #d9c38f;border-radius:7px;background:#fff;overflow:hidden">' +
        '<a href="' + esc(u) + '" target="_blank" rel="noopener" style="padding:3px 9px;color:#1f6b4f;font-weight:700;text-decoration:none">' + t + '</a>' +
        '<button type="button" data-tqcopy="' + esc(u) + '" title="نسخ اللينك" style="border:0;border-inline-start:1px solid #d9c38f;background:#fffaf0;padding:3px 8px;cursor:pointer;font:inherit">📋</button></span>').join('') + '</div>';
    }
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-tqcopy]'); if(!b) return;
      const u = b.dataset.tqcopy, ok = () => { b.textContent = '✅'; setTimeout(() => b.textContent = '📋', 1200); };
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(ok, () => { window.prompt('انسخ اللينك:', u); });
    });
    function report(res){
      const L = current.lesson, [done, kept] = res || [[], []];
      say('📚 درس ' + esc(current.day) + ': <b>' + esc(L.title || current.id) + '</b>' +
        (done.length ? ' — اتملى: ' + esc(done.join(' · ')) : '') +
        (kept.length ? '<br><span style="color:#8a978f">سبت اللي كتبته بإيدك في: ' + esc(kept.join(' · ')) + ' (اضغط «املأ من الدرس» تاني لو عايز الدرس مكانه)</span>' : '') + linksOf(L, current.st), true);
    }

    let lastKey = '', seen = '', busy = false;
    async function check(){
      if(busy) return;
      const name = String($g('student').value || '').trim(), day = reportDay(), k = name + '|' + day;
      if(k !== seen){ seen = k; return; }          // wait until the name stops changing (typing)
      if(k === lastKey) return;
      lastKey = k; current = null;
      if(!name){ say('', false); return; }
      busy = true;
      try{
        await ready;
        if(!students){ const r = await sb.from('students').select('id,slug,keys,name_ar,name_en,portal_token'); students = r.data || []; }
        const st = findStudent(name); let row = await findLesson(name, st, day), last = false;
        if(!row){ row = await findLast(name, st, day); last = !!row; }
        if(k !== String($g('student').value || '').trim() + '|' + reportDay()){ lastKey = ''; return; }   // changed meanwhile: look again
        if(!row){ say('<span style="color:#8a978f">مفيش درس متسجّل لـ' + esc(name) + ' يوم ' + esc(day) + ' — التقرير ماتغيّرش.</span>', false); return; }
        current = {id: row.id, day: last ? row.id.slice(0, 10) : day, lesson: row.data, st};
        if(last){ say('📚 مفيش درس يوم ' + esc(day) + ' — آخر درس لـ' + esc(name) + ': <b>' + esc(row.data.title || row.id) + '</b> (' + esc(row.id.slice(0, 10)) + ')<br><span style="color:#8a978f">اضغط «⬇ املأ من الدرس» لو عايز تحطه في التقرير.</span>' + linksOf(row.data, st), true); return; }
        /* no auto fill: the last report stays on screen (where the student stopped, Quran review…) until the teacher asks */
        say('📚 فيه درس جاهز ' + esc(day) + ': <b>' + esc(row.data.title || row.id) + '</b><br><span style="color:#8a978f">التقرير اللي قدامك هو القديم — اضغط «⬇ املأ من الدرس» لما تحب تحط ملخص الدرس الجديد والواجب ولينك صفحة الطالب.</span>' + linksOf(row.data, st), true);
      }catch(e){ console.warn('lessonFill', e); }
      finally{ busy = false; }
    }
    $g('tqFlGo').onclick = () => { if(current) report(put(true)); };
    /* ↻: look again now (a lesson added after the report was opened, a new student…) */
    const again = () => { students = null; lastKey = ''; seen = String($g('student').value || '').trim() + '|' + reportDay(); check(); };
    $g('tqFlRe').onclick = () => { $g('tqFlMsg').innerHTML = '<span style="color:#8a978f">⏳ بدوّر على الدرس…</span>'; again(); };
    setInterval(check, 600);
    /* no lesson yet: look again by itself every minute */
    setInterval(() => { if(!current && lastKey && !busy && !document.hidden) again(); }, 60000);
  }
  /* ---------- what a parent reads: the content itself, never the name of a book or a page number (Mohamed 2026-12-29) ----------
     Planning words («بلا قاعدة جديدة», "no new rule") and lines that only list games go too, as long as real content is left. */
  window.__tqPlain = list => {
    const BK = '(?:كتاب\\s+)?(?:المنهاج|نور البيان|جنات القرآن|جنات|التجويد المصوّ?ر|Al[- ]?Menhaj|Noor\\s+Al[- ]?Bayan|Jannat(?:\\s+al[- ]?Qur\\S*)?|Kidssunnah|Illustrated Tajweed)', PG = '(?:\\s*(?:ص|صفحة|صفحات|pp?\\.?|pages?)\\s*[\\d٠-٩]+(?:\\s*(?:[-–—و]|to|إلى)\\s*[\\d٠-٩]+)?)';
    const clean = x => { let v = String(x == null ? '' : x);
      v = v.replace(new RegExp('\\s*[(（]\\s*' + BK + PG + '?\\s*[)）]', 'gi'), '').replace(new RegExp('^\\s*' + BK + PG + '?\\s*[:：،—–-]*\\s*', 'i'), '').replace(new RegExp('\\s*[(（]\\s*' + PG + '\\s*[)）]', 'g'), '').replace(new RegExp('\\s+(?:من|في|from|in)\\s+' + BK + PG + '?', 'gi'), '');
      v = v.replace(/\s*[(（]\s*(?:(?:بلا|بدون) (?:أي )?(?:جديد|قاعدة جديدة|معلومة جديدة|حكم جديد)|nothing new|no new rule|practice only)\s*[)）]/gi, '').replace(/\s*(?:بلا|بدون) (?:أي )?(?:قاعدة جديدة|معلومة جديدة|حكم جديد|جديد)(?=\s|[:،.]|$)/g, '').replace(/,?\s*(?:with\s+)?(?:practice only|no new (?:rule|fact|ones?)|nothing new)(?=\s*[:,.]|\s|$)/gi, '').replace(/^معلومة جديدة واحدة\s*[:：]\s*/, '').replace(/^One new fact\s*[:：]\s*/i, '').replace(/^فقه الشباب\s*[:：]\s*/, '');
      v = v.replace(/^معلومة إسلامية\s*[:：]\s*/, 'إسلاميات: ').replace(/^Islamic (?:fact|info)\s*[:：]\s*/i, 'Islamic Studies: ').replace(/^(تزكية|أخلاق|أدب|أدب وأخلاق)\s*[:：]/, 'إسلاميات: $1:').replace(/^((?:good )?(?:character|manners)|adab)\s*[:：]/i, 'Islamic Studies: $1:');
      v = v.replace(/\s+([:،,.])/g, '$1').replace(/\s{2,}/g, ' ').trim(); return /^[a-z]/.test(v) ? v[0].toUpperCase() + v.slice(1) : v; };
    const out = [].concat(list || []).map(clean).filter(x => x.length > 2), body = out.filter(x => !/^\s*(?:ألعاب|لعبة|أنشطة|games?|new games?|activities|activity)(?=\s|[:：])/i.test(x));
    return body.length > 1 ? body : out; };

  /* ---------- the first session of a new month is session 1 ----------
     The generator always proposes «last session + 1». When the student's last report is from another month, it is 1.
     A number the teacher types himself is kept. */
  function monthSession(){
    const $g = id => document.getElementById(id), S = $g('session'), D = $g('date'), N = $g('student'); if(window.__tqMonth || !S || !D || !N) return; window.__tqMonth = true;
    const dmy = v => { const m = String(v || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? +m[3] * 12 + +m[2] : 0; };
    const last = who => { let L = null; try{ L = lastReports; }catch(_){} if(!L) return null; if(L[who]) return L[who]; const k = Object.keys(L).find(n => { try{ return window.sameStudent ? window.sameStudent(n, who) : false; }catch(_){ return false; } }); return k ? L[k] : null; };
    const note = document.createElement('small'); note.style.cssText = 'display:none;color:#177a5b;font-weight:700;font-size:11.5px;line-height:1.3'; note.textContent = 'شهر جديد: بدأنا من ١'; S.insertAdjacentElement('afterend', note);
    let hand = ''; const key = () => N.value.trim() + '|' + D.value.trim(); S.addEventListener('input', e => { if(e.isTrusted) hand = key(); });
    setInterval(() => { const who = N.value.trim(), now = dmy(D.value); if(!who || !now || document.activeElement === D || document.activeElement === S) return; const r = last(who), was = dmy(r ? r.date : ($g('oldReport') || {}).value), fresh = !!was && now > was;
      note.style.display = fresh && S.value === '1' ? 'block' : 'none';
      if(fresh && hand !== key() && S.value !== '1'){ S.value = '1'; try{ window.render(); window.saveDraft(); }catch(_){} } }, 500);
  }

  /* ---------- «ماذا شرحت؟»: the pages or the lesson taught, turned into short report lines ----------
     For a session with no prepared lesson, or a page taught live. The text comes from app/cover.json (made from the three
     books by tools/cover_map.js), so it needs no AI and always says the same thing. It opens on the page where this student stopped. */
  let CV = null; const cover = async () => CV || (CV = await (await fetch(new URL('app/cover.json', TQ.site).href + '?v=' + new Date().toISOString().slice(0, 10))).json());
  const isArabic = () => { try{ return window.effectiveLang() === 'ar'; }catch(_){ return true; } };
  /* the pages read (from–to, or a list) → report lines: every lesson they belong to, its rule explained, and words that were read
     (a review lesson only when nothing else teaches the page) */
  window.__tqRead = async (from, to, lang) => { const C = await cover(), ar = (lang || (isArabic() ? 'ar' : 'en')) === 'ar', i = ar ? 0 : 1, hit = [], pages = Array.isArray(from) ? from : Array.from({length: Math.max(0, to - from + 1)}, (_, k) => from + k);
    const add = (l, p) => { let h = hit.find(z => z.l === l || (!l.new && !z.l.new && z.l.ar === l.ar && z.l.w === l.w)); if(!h) hit.push(h = {l, p: []}); if(p) h.p.push([p, l]); };
    pages.forEach(p => { const c = C.noor.filter(l => l.pg.includes(p)), l = c.find(x => x.new) || c.find(x => x.all) || c.sort((a, b) => a.pg.length - b.pg.length)[0]; if(l) add(l, p); });
    if(!hit.length && pages.length){ const a = pages[0], b = pages[pages.length - 1], l = C.noor.filter(x => x.new && x.pg[0] >= a).sort((x, y) => x.pg[0] - y.pg[0])[0]; if(l && l.pg[0] - b < 8) add(l); }
    const out = [], said = {}, sep = ar ? '، ' : '; ', low = x => /^[A-Z][a-z]/.test(x) && !/^Arabic/.test(x) ? x[0].toLowerCase() + x.slice(1) : x;
    hit.slice(0, 5).forEach(({l, p}) => { const w = [...new Set(p.flatMap(([n, z]) => z.x[n] || []))], long = w.some(x => x.includes(' ')), max = long ? 3 : 6, few = w.length <= max ? w : Array.from({length: max}, (_, k) => w[Math.floor(k * w.length / max)]), q = few.map(x => '«' + x + '»').join(' '), t = l[ar ? 'ar' : 'en'];
      if(l.new){ said[l.id] = 1; out.push((ar ? 'قاعدة جديدة: ' : 'New rule: ') + t + (ar ? '. ' : '. ') + l.p.slice(0, 2).map((x, n) => n ? low(x[i]) : x[i]).join(sep) + '.'); const more = l.p.slice(2).map((x, n) => n ? low(x[i]) : x[i]).join(sep); if(more) out.push(more + '.'); if(q) out.push((ar ? (long ? 'قرأنا جملًا مثل: ' : 'قرأنا وتدرّبنا على: ') : (long ? 'We read sentences such as: ' : 'We read and practised: ')) + q + '.'); return; }
      const plain = l.kind === 'let' || l.kind === 'forms' || l.all; out.push((plain ? '' : l.kind === 'read' ? (ar ? 'قراءة: ' : 'Reading: ') : (ar ? 'تدرّبنا على القراءة: ' : 'Reading practice: ')) + t + (q ? (ar ? '، مثل: ' : ', such as: ') + q : '') + '.');
      const id = l.ru || (l.r && l.r[0][0]); if(id && !said[id]){ said[id] = 1; out.push((l.ru ? (ar ? 'راجعنا القاعدة: ' : 'We reviewed the rule: ') + l.r.map((x, n) => n || !ar ? low(x[i]) : x[i]).join(sep) : (ar ? 'المهارة: ' : 'Skill: ') + low(l.r[0][1 * i])) + '.'); } });
    if(hit.length > 5) out.push((ar ? 'وتدرّبنا أيضًا على: ' : 'We also practised: ') + hit.slice(5).map(h => h.l[ar ? 'ar' : 'en']).join(sep) + '.');
    return out; };
  /* a line that starts with OFF is offered but not chosen */
  const OFF = '\u0001';
  const lineIslam = (o, ar) => { const i = ar ? 0 : 1, t = ar ? o.ar : o.en, out = [t + (o.b && o.b.length ? (/[؟?]$/.test(t) ? ' ' : ': ') + o.b.map(x => x[i]).join(ar ? '، و' : '; ') : '') + '.'];
    o.m.forEach(x => out.push(x[i] + '.')); (o.say || []).forEach(x => out.push(ar ? 'ردّدنا: «' + x[0] + '».' : 'We practised saying: “' + x[1] + '” (' + x[3] + ').'));
    if(o.v) out.push((ar ? 'الدليل: ' : 'Evidence: ') + o.v[i] + '.'); if(o.c && o.c[0]) out.push(OFF + (ar ? 'تناقشنا: ' : 'We talked about: ') + o.c[0][i]); return out; };
  const lineTaj = (o, ar) => { const i = ar ? 0 : 1; return [(ar ? o.ar : o.en) + (o.b ? ': ' + o.b[i] : '') + (o.l && o.l.length ? (ar ? '، وحروفه: ' : '. Letters: ') + o.l.join(' ') : '') + '.'].concat(o.m.map(x => x[i] + '.'), o.ap && o.ap.length ? [OFF + (ar ? 'طبّقنا على: ' : 'We applied it in: ') + o.ap.map(x => x[i]).join(ar ? '، ' : ', ') + '.'] : []); };
  window.__tqCover = {islam: lineIslam, taj: lineTaj, data: cover};

  /* ---------- what came from the last report leaves when today's comes ----------
     Loading a student's last report fills every part with last session's lines. The first new line put in a part (from the box,
     the book, the Qur'an picker, dictation or typed by hand) takes that part's old lines away. In «Lesson Content» and «Homework»,
     where the Qur'an lives, only new memorising replaces memorising; revision is never taken away (Mohamed 2026-12-29).
     The Qur'an picker and the box each have a tick, on by default: on = the new one takes the place of what is there (also
     what was added today), off = it is added to it. A short notice says how many lines went, with «رجّعهم». */
  function freshParts(){
    if(window.__tqFresh || typeof window.addItem !== 'function' || typeof window.pickLast !== 'function') return; window.__tqFresh = true;
    const $g = id => document.getElementById(id), KEYS = ['lesson', 'hw', 'tajwid', 'arabic', 'arabichw', 'islamic', 'islamichw', 'notes'], SUBJ = ['tajwid', 'arabic', 'arabichw', 'islamic', 'islamichw'], LS = 'tq-oldrep';
    const who = () => String(($g('student') || {}).value || '').trim(), rows = k => [...document.querySelectorAll('#list-' + k + ' .item-row')], val = r => { const t = r.querySelector('textarea'); return t ? t.value.trim() : ''; };
    let old = {n: '', l: {}}; try{ old = JSON.parse(localStorage.getItem(LS)) || old; }catch(_){}
    const keep = () => { try{ localStorage.setItem(LS, JSON.stringify(old)); }catch(_){} };
    const mark = () => { old = {n: who(), l: {}}; KEYS.forEach(k => { const v = rows(k).map(val).filter(Boolean); if(v.length) old.l[k] = v; }); keep(); };
    const today = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + d.getFullYear(); };
    const kind = t => /^\s*[^\n]*\uFD3F[\d٠-٩]+\uFD3E\s*$/.test(t) ? 'verse' : /^\s*(?:حفظ|احفظ|memori[sz]ed?)\s.*(?:سورة|surah|sura\b)/i.test(t) ? 'new' : '';
    /* fresh = the rows added now; k = the part; all0 = whatever is there goes, not only the last report's lines */
    const swap = (k, fresh, all0) => { fresh.forEach(f => rows(k).forEach(r => { if(!fresh.includes(r) && val(r) === val(f) && !((old.l[k] || []).includes(val(r)))) r.remove(); })); const was = (old.l[k] || []).slice(); if(!all0 && !was.length) return; const all = rows(k), gone = [], want = new Set(fresh.map(r => kind(val(r)))); let last = '';
      all.forEach(r => { const t = val(r), kd = kind(t), own = kd === 'verse' ? last : kd; if(kd !== 'verse') last = kd; if(fresh.includes(r)) return; const i = was.indexOf(t); if(i < 0 && !all0) return; if(!SUBJ.includes(k) && !(own === 'new' && want.has('new'))) return; if(i >= 0) was.splice(i, 1); gone.push([r, r.nextSibling, t]); });
      if(!gone.length) return; gone.forEach(g => g[0].remove()); old.l[k] = was; keep(); done(); tell(k, gone); };
    const done = () => { try{ window.render(); window.saveDraft(); }catch(_){} };
    const NM = {lesson: 'محتوى الدرس', hw: 'واجب القرآن', tajwid: 'التجويد', arabic: 'العربي', arabichw: 'واجب العربي', islamic: 'الإسلاميات', islamichw: 'واجب الإسلاميات'};
    let bar = null, tm = 0, t0 = 0, held = []; const tell = (k, gone) => { if(!bar){ bar = document.createElement('div'); bar.id = 'tqOldGone'; bar.dir = 'rtl'; bar.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:2147483100;display:none;align-items:center;gap:12px;max-width:min(92vw,460px);padding:11px 14px;border-radius:12px;background:#0b5856;color:#fff;font-size:14px;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.25)'; bar.innerHTML = '<span></span><button type="button" style="border:0;border-radius:8px;min-height:38px;padding:6px 14px;font:inherit;font-weight:800;cursor:pointer;background:#fff;color:#0b5856;white-space:nowrap">رجّعهم</button>'; document.body.appendChild(bar);
        bar.lastChild.onclick = () => { held.forEach(([key, g]) => { const list = $g('list-' + key); g.slice().reverse().forEach(([r, nx, t]) => { list.insertBefore(r, nx && nx.parentNode === list ? nx : null); (old.l[key] = old.l[key] || []).push(t); }); }); held = []; keep(); done(); bar.style.display = 'none'; }; }
      if(Date.now() - t0 > 300) held = []; t0 = Date.now();   // «رجّعهم» undoes the last press only
      held.push([k, gone]); const n = held.reduce((a, h) => a + h[1].length, 0), nm = [...new Set(held.map(h => NM[h[0]] || h[0]))].join(' و'); bar.firstChild.textContent = 'اتشال القديم من ' + nm + ' (' + (n === 1 ? 'سطر واحد' : n === 2 ? 'سطرين' : n + (n < 11 ? ' سطور' : ' سطر')) + ')'; bar.style.display = 'flex'; clearTimeout(tm); tm = setTimeout(() => { bar.style.display = 'none'; }, 12000); };
    window.__tqSwap = swap;
    /* run something that adds lines, then clear the old lines of every part it added to */
    const around = (fn, all0) => function(){ const had = KEYS.map(k => new Set(rows(k))), after = v => { KEYS.forEach((k, i) => { const f = rows(k).filter(r => !had[i].has(r) && val(r)); if(f.length) swap(k, f, all0); }); return v; }; const v = fn.apply(this, arguments); return v && v.then ? v.then(after) : after(v); };
    window.__tqAdd = (k, l) => around(() => { l.forEach(x => window.addItem(k, x)); window.setToggle(k, true); })();
    window.__tqPlainAdd = (k, l) => { const have = rows(k).map(val); l.filter(x => !have.includes(x)).forEach(x => window.addItem(k, x)); window.setToggle(k, true); };
    if(typeof window.addLessonSummary === 'function') window.addLessonSummary = around(window.addLessonSummary);
    /* the Qur'an picker's tick */
    if(typeof window.addQuran === 'function' && $g('qpAdd')){ const plain = window.addQuran, over = around(plain, true), lab = document.createElement('label'); lab.id = 'tqReplace'; lab.dir = 'rtl';
      lab.style.cssText = 'display:flex;gap:10px;align-items:center;margin:10px 0 6px;padding:10px 12px;border:1.5px solid #177a5b;border-radius:10px;background:#f4faf7;color:#0e4d3c;font-size:14px;line-height:1.5;cursor:pointer;text-align:right';
      lab.innerHTML = '<input type="checkbox" checked style="width:20px;height:20px;flex:none;accent-color:#177a5b"><span><b>الحفظ الجديد يلغي القديم</b><br><small></small></span>'; $g('qpAdd').insertAdjacentElement('beforebegin', lab);
      const ck = lab.querySelector('input'), sm = lab.querySelector('small'), ty = $g('qpType'), say = () => { sm.textContent = (ck.checked ? 'شيل العلامة لو عايز تزوّد على الموجود' : 'السورة هتتضاف على الموجود') + '. المراجعة بتتضاف دايمًا'; };
      ck.onchange = say; say(); let n0 = who(); setInterval(() => { const b = document.querySelector('.tq-qbtns'); if(b && lab.nextElementSibling !== b) b.insertAdjacentElement('beforebegin', lab); if(who() !== n0){ n0 = who(); ck.checked = true; say(); } }, 600);
      window.addQuran = function(){ return (ck.checked && ty.value === 'new' ? over : plain).apply(this, arguments); }; }
    /* a report was loaded: its lines are the old ones. The same student loaded again on the same day keeps what was already marked */
    ['pickLast', 'loadPreviousReport', 'importOldReport'].forEach(f => { const o = window[f]; if(typeof o !== 'function') return; window[f] = function(){ const before = JSON.stringify(old); let same = false; if(f === 'pickLast') try{ const n = $g('lastPick').value, L = lastReports[n]; same = !!L && L.date === today() && JSON.parse(before).n === String(L.student || '').trim(); }catch(_){}
      const fin = v => { if(!same) mark(); return v; }, v = o.apply(this, arguments); return v && v.then ? v.then(fin) : fin(v); }; });
    /* typed by hand in a new empty line */
    const add = window.addItem; window.addItem = function(k, v){ const r = add.apply(this, arguments); if(!v){ const l = rows(k); if(l.length) l[l.length - 1].dataset.tqNew = '1'; } return r; };
    document.addEventListener('change', e => { const r = e.isTrusted && e.target.closest && e.target.closest('.item-row[data-tq-new]'); if(!r || !val(r)) return; delete r.dataset.tqNew; swap(r.parentNode.id.replace('list-', ''), [r]); }, true);
  }
  function whatTaught(){
    const $g = id => document.getElementById(id), host = $g('list-lesson') && ($g('list-lesson').closest('.section-body') || $g('list-lesson').parentNode); if(window.__tqTaught || !host) return; window.__tqTaught = true;
    const esc = x => String(x).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const box = document.createElement('div'); box.id = 'tqTaughtBox'; box.dir = 'rtl'; box.style.cssText = 'margin:0 0 10px;padding:10px;border:1.5px solid #127F7C;border-radius:10px;background:#f3fbfa;font-size:13px;line-height:1.6;text-align:right';
    const IN = 'padding:8px 9px;border:1.5px solid #bfe0dd;border-radius:8px;font:inherit;background:#fff;min-width:0';
    const after = $g('tqFromLesson'); after ? after.insertAdjacentElement('afterend', box) : host.prepend(box);
    let tab = 'noor', st = null, seen = '', out = [], skip = new Set(), C = null, from = 24, to = 24, pgs = null, note = '', isl = 'muslim', tj = 'izhar', added = {}, over = true;
    const lines = async () => { const ar = isArabic(); if(tab === 'noor') return pgs ? window.__tqRead(pgs) : window.__tqRead(Math.min(from, to), Math.max(from, to)); if(tab === 'islam') return lineIslam(C.islam.find(x => x.id === isl), ar); return lineTaj(C.taj.find(x => x.id === tj), ar); };
    const tb = (k, t) => '<button type="button" data-tb="' + k + '" style="flex:1;min-height:40px;border:1.5px solid #127F7C;border-radius:9px;font:inherit;font-weight:700;cursor:pointer;' + (tab === k ? 'background:#127F7C;color:#fff' : 'background:#fff;color:#0b5856') + '">' + t + '</button>';
    const opt = (l, v) => l.map(o => '<option value="' + o.id + '"' + (o.id === v ? ' selected' : '') + '>' + esc(o.ar) + '</option>').join('');
    async function draw(again){ if(!C) return; if(!again){ const raw = await lines(); skip = new Set(); out = raw.map((x, i) => { if(x[0] !== OFF) return x; skip.add(i); return x.slice(1); }); }
      const any = out.length > skip.size, num = (id, v, lab) => '<label style="display:flex;align-items:center;gap:6px;font-weight:700">' + lab + '<input type="number" min="22" max="371" data-n="' + id + '" value="' + v + '" style="' + IN + ';width:84px"></label>';
      box.innerHTML = '<div style="font-weight:800;color:#0b5856;margin-bottom:6px">ماذا شرحت؟ <span style="font-weight:500;color:#5a7a78;font-size:12px">شيل العلامة من أي سطر ما اتشرحش</span></div><div style="display:flex;gap:6px;margin-bottom:8px">' + tb('noor', 'القراءة') + tb('islam', 'الإسلاميات') + tb('taj', 'التجويد') + '</div>' +
        '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' + (tab === 'noor' ? num('from', from, 'من صفحة') + num('to', to, 'إلى') + (note ? '<span style="color:#177a5b;font-weight:700;font-size:12px">' + note + '</span>' : '') : '<select data-s style="' + IN + ';flex:1">' + (tab === 'islam' ? opt(C.islam, isl) : opt(C.taj, tj)) + '</select>') + '</div>' +
        '<div data-pv style="margin:8px 0;padding:6px 10px;background:#fff;border-radius:8px;direction:' + (isArabic() ? 'rtl' : 'ltr') + ';text-align:start">' + (out.length ? out.map((x, i) => '<label style="display:flex;gap:8px;align-items:flex-start;padding:4px 0;cursor:pointer;' + (skip.has(i) ? 'color:#71827a' : '') + '"><input type="checkbox" data-l="' + i + '"' + (skip.has(i) ? '' : ' checked') + ' style="width:18px;height:18px;margin-top:2px;flex:none;accent-color:#127F7C"><span>' + esc(x) + '</span></label>').join('') : '<span style="color:#71827a">الصفحة دي مفيهاش درس. اختار صفحة تانية.</span>') + '</div>' +
        '<label style="display:flex;gap:8px;align-items:center;margin:0 0 8px;font-weight:700;color:#0b5856;cursor:pointer"><input type="checkbox" data-over' + (over ? ' checked' : '') + ' style="width:18px;height:18px;flex:none;accent-color:#127F7C">الشرح الجديد يلغي القديم</label>' +
        '<button type="button" data-go' + (any ? '' : ' disabled') + ' style="width:100%;min-height:44px;border:0;border-radius:9px;background:#127F7C;color:#fff;font:inherit;font-weight:800;cursor:pointer;opacity:' + (any ? 1 : .5) + '">أضف الملخص للتقرير</button>'; }
    box.addEventListener('click', e => { const b = e.target.closest('[data-tb]'); if(b){ tab = b.dataset.tb; draw(); return; } const g = e.target.closest('[data-go]'), pick = out.filter((_, i) => !skip.has(i)); if(!g || !pick.length) return;
      /* its own part of the report; pressing again for the same part replaces what this box put there before, and last session's lines go */
      const k = tab === 'noor' ? 'arabic' : tab === 'islam' ? 'islamic' : 'tajwid', mine = (added[k] || []).concat(k === 'arabic' ? window.__tqBookLines || [] : []);
      document.querySelectorAll('#list-' + k + ' .item-row').forEach(r => { if(over && mine.includes(r.querySelector('textarea').value.trim())) r.remove(); });
      if(over){ window.__tqAdd(k, pick); added[k] = pick.slice(); } else { window.__tqPlainAdd(k, pick); added[k] = mine.concat(pick); } if(k === 'arabic') window.__tqBookLines = []; const sec = $g('list-' + k).closest('.section'); if(sec) sec.classList.remove('collapsed'); try{ window.render(); window.saveDraft(); }catch(_){}
      g.textContent = '✓ اتضاف. تقدر تعدّل السطر من مكانه'; g.style.background = '#177a5b'; setTimeout(() => draw(1), 2200); });
    box.addEventListener('change', e => { const t = e.target; if('over' in t.dataset){ over = t.checked; return; } if('l' in t.dataset){ const i = +t.dataset.l; t.checked ? skip.delete(i) : skip.add(i); draw(1); return; } if(t.dataset.n){ const v = Math.max(22, Math.min(371, +t.value || 24)); pgs = null; note = ''; if(t.dataset.n === 'from'){ from = v; if(to < v || to - v > 12) to = v; } else { to = v; if(from > v) from = v; } } else if('s' in t.dataset){ if(tab === 'islam') isl = t.value; else tj = t.value; } draw(); });
    const fold = v => String(v || '').trim().toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    /* «وقفنا هنا» in the book: these pages are today's */
    const pages = m => { from = m.from; to = m.to; pgs = m.pages && m.pages.length ? m.pages : null; if(pgs){ from = Math.min(...pgs); to = Math.max(...pgs); } note = 'من «وقفنا هنا» في الكتاب'; };
    window.addEventListener('message', e => { const m = e.data && e.data.tqBook; if(m && C){ pages(m); tab = 'noor'; draw(); } });
    /* a new student, or back from a book in another tab: open on what was taught today, else where he stopped */
    let sig = '';
    async function follow(back){ const v = fold(($g('student') || {}).value), k = v + (isArabic() ? 'ar' : 'en'); if(!C || (k === seen && !back)) return; const same = seen.slice(0, -2) === v; seen = k; if(same && !back) return draw(); if(!same){ over = true; added = {}; pgs = null; note = ''; sig = ''; } if(!v) return draw();
      try{ await ready; if(!st) st = (await sb.from('students').select('slug,keys,name_ar,name_en')).data || []; const s = st.find(x => fold(x.name_ar) === v || fold(x.name_en) === v || (x.keys || []).some(z => fold(z) === v)) || st.find(x => v && [x.name_ar, x.name_en].some(n => fold(n).split(' ')[0] === v.split(' ')[0]));
        if(s){ const r = (await sb.from('docs').select('id,data').eq('collection', 'bookprog').like('id', s.slug + ':%')).data || [], g = b => ((r.find(x => x.id === s.slug + ':' + b) || {}).data) || {}, day = new Date().toISOString().slice(0, 10), M = g('menhaj'), I = g('islam').last || [], T = g('tajweed').last || [], e = (M.log || []).slice(-1)[0], now = JSON.stringify([e, I, T]);
          if(fold(($g('student') || {}).value) !== v || (back && now === sig)) return; sig = now;
          if(e && e.d === day) pages(e); else if(!same && +M.page >= 22) from = to = +M.page;
          if(C.islam.some(x => x.id === I[0])) isl = I[0]; if(C.taj.some(x => x.id === T[0])) tj = T[0];
          const last = [['islam', I[1]], ['taj', T[1]], ['noor', e && e.d === day ? M.upd || M.updated || day : '']].filter(x => String(x[1] || '').slice(0, 10) === day).sort((a, b) => a[1] < b[1] ? 1 : -1)[0]; if(last) tab = last[0]; } }catch(e){ console.warn('taught', e); }
      draw(); }
    window.addEventListener('focus', () => follow(true));
    cover().then(c => { C = c; follow(); setInterval(follow, 900); }, e => { box.remove(); console.warn('cover', e); });
  }
  /* under the message only «نسخ» and «واتساب» stay (Mohamed 2026-12-29, for now): the sheet row and the corrector's paste box are hidden, not deleted */
  const lean = document.createElement('style'); lean.textContent = '#copyRowBtn,#corrDrop,#corrInfo,.preview-card>.hint{display:none!important}'; document.head.appendChild(lean);
  window.addEventListener('load', () => { setTimeout(freshParts, 500); setTimeout(monthSession, 700); setTimeout(whatTaught, 1500); });
  window.addEventListener('load', () => setTimeout(lessonFill, 900));
})();
