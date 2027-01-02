/* The teacher desk views: today, students + student file, lessons, homework list, games, search.
   index.html passes its shared helpers in ctx; nothing here holds student data. */
window.TQDesk = function(X){
  const {db, app, esc, copy, flash, go} = X, $ = id => document.getElementById(id);
  const P = {report: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5', today: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8.5 15l2 2 4-4', inbox: 'M4 13l3-8h10l3 8v6H4zM4 13h5l1 3h4l1-3h5', students: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 010 6.500M18 14.500c2.200.8 3.500 2.700 3.500 5.500',
    plans: 'M4 20V10M10 20V4M16 20v-7M3 20h18', lessons: 'M3 5h7a2 2 0 012 2v13a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v13a2 2 0 012-2h7z', list: 'M9 6h11M9 12h11M9 18h11M4 6l1 1 1.500-2M4 12l1 1 1.500-2M4 18l1 1 1.500-2', monthly: 'M4 5h16v15H4zM4 9h16M8 16v-3M12 16v-5M16 16v-2',
    book: 'M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12M9 8h6', games: 'M7 8h10a5 5 0 015 5c0 3-1 5-3 5-1.500 0-2.500-2-4-2H9c-1.500 0-2.500 2-4 2-2 0-3-2-3-5a5 5 0 015-5zM8 11v3M6.500 12.500h3M16 12h.01', mushaf: 'M12 4a8 8 0 108 8 6 6 0 01-8-8z', search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5', more: 'M5 12h.01M12 12h.01M19 12h.01', out: 'M10 4H5v16h5M14 8l-4 4 4 4M10 12h11', up: 'M12 16V5M7 10l5-5 5 5M5 20h14', site: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'};
  document.querySelectorAll('[data-ic]').forEach(e => e.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[e.dataset.ic] + '"/></svg>'));
  const wait = () => { app.innerHTML = '<div class="card muted">بيحمّل…</div>'; };
  const fail = e => { app.innerHTML = '<div class="card">معرفتش أحمّل الصفحة: ' + esc(e && e.message || e) + '<div style="margin-top:10px"><button class="btn sm" id="again">جرّب تاني</button></div></div>'; $('again').onclick = () => go(X.view()); };
  const ok = r => { if(r.error) throw r.error; return r.data || []; };
  const add = (D, n) => { const d = new Date(D + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const lab = (D, o) => new Date(D + 'T12:00:00Z').toLocaleDateString('ar-EG', Object.assign({timeZone: 'UTC'}, o));
  const deckOf = u => (String(u || '').match(/[?&]d=([^&#]+)/) || [])[1] || '', toksOf = u => [...String(u || '').matchAll(/[?&]t=([0-9a-f]{16,})/g)].map(m => m[1]);
  const av = (s, big) => { const c = 'av' + (big ? ' big' : '') + (s && s.gender === 'f' ? ' f' : '');
    return s && s.gender && s.age && s.age < 13 ? '<img class="' + c + '" alt="" src="../assets/img/brand3d/' + (s.gender === 'f' ? 'maryam' : 'omar') + '-face.webp">' : '<span class="' + c + '" aria-hidden="true">' + esc(((s && s.name_ar) || '•').trim()[0]) + '</span>'; };
  const ST = {submitted: ['y', 'مستني ردّك'], reviewed: ['g', 'اتراجع'], redo: ['r', 'يعيد']};
  const lastSub = t => (t.submissions || []).slice().sort((a, b) => String(b.submitted_at).localeCompare(String(a.submitted_at)))[0];
  const stopHelp = v => X.view() !== v;

  /* ---------- the teaching day: 06:00 → 06:00 ---------- */
  let day = null, tick = null;
  const slotOf = it => { const m = String(it.time || '').match(/(\d\d?):(\d\d)\s*[–-]\s*(\d\d?):(\d\d)/); if(!m) return null;
    const f = (h, n) => { const v = +h * 60 + +n; return v < 360 ? v + 1440 : v; }, a = f(m[1], m[2]); let b = f(m[3], m[4]); if(b <= a) b += 1440;
    return {a, b, s: m[1].padStart(2, '0') + ':' + m[2], e: m[3].padStart(2, '0') + ':' + m[4]}; };
  const nowMin = D => { const T = X.cairoDay(); if(D !== T) return D < T ? 1e6 : -1e6;
    const c = new Date(new Date().toLocaleString('en-US', {timeZone: 'Africa/Cairo'})), v = c.getHours() * 60 + c.getMinutes(); return v < 360 ? v + 1440 : v; };
  const inWords = n => n < 60 ? 'بعد ' + n + ' دقيقة' : 'بعد ' + Math.floor(n / 60) + ' س' + (n % 60 ? ' و' + n % 60 + ' د' : '');
  async function today(){
    const T = X.cairoDay(); day = day || T; wait(); clearInterval(tick);
    try{
      const from = add(T, -1), D = day;
      const [dr, L, od, bk] = await Promise.all([
        db.from('docs').select('id,data').eq('collection', 'days').gte('id', from).lte('id', add(from, 6)), X.loadLessons(true), X.overdue().catch(() => null),
        db.from('docs').select('id,page:data->page,at:data->at').eq('collection', 'bookprog')]);
      const days = {}; ok(dr).forEach(r => days[r.id] = (r.data || {}).items || []);
      const pages = {}, noor = {}; (bk.data || []).forEach(r => { const [k, b] = r.id.split(':'); if(b === 'noor') noor[k] = r.at; else if(b === 'menhaj') pages[k] = r.page; });
      const items = (days[D] || []).map(it => { const s = X.studentOfKey(it.slug || it.key), dk = deckOf(it.link), same = L.filter(l => dk && deckOf(l.url) === dk), l = same.find(x => s && X.keysOf(s).includes(x.key)) || same[0];
        return {it, s, dk, l, same, slot: slotOf(it), toks: [...new Set(toksOf(it.hw).concat(l && (!s || X.keysOf(s).includes(l.key)) ? toksOf(l.hw) : []))]}; });
      const toks = [...new Set(items.flatMap(x => x.toks))], tg = {};
      if(toks.length) ok(await db.from('assignment_targets').select('token,released,submissions(status,submitted_at)').in('token', toks)).forEach(t => tg[t.token] = t);
      const w = await db.from('submissions').select('id', {count: 'exact', head: true}).eq('status', 'submitted');
      if(stopHelp('today') || D !== day) return;
      const slots = []; items.sort((a, b) => (a.slot ? a.slot.a : 9e5) - (b.slot ? b.slot.a : 9e5)).forEach(x => {
        const k = x.slot ? x.slot.a + '-' + x.slot.b : 'x', p = slots[slots.length - 1]; if(p && p.k === k) p.list.push(x); else slots.push({k, slot: x.slot, list: [x]}); });
      const allB = g => { const l = g.list.map(x => x.s).filter(Boolean); return l.length > 1 ? '<a class="btn ghost sm" style="margin-bottom:8px" target="_blank" rel="noopener" href="../book/index.html?b=menhaj&k=' + l.map(s => encodeURIComponent(s.slug)).join(',') + '">نور البيان للمجموعة: ' + esc(l.map(s => s.name_ar).join('، ')) + '</a>' : ''; };
      const one = x => { const {it, s, l} = x, t = x.toks.map(k => tg[k]).filter(Boolean), sub = t.map(lastSub).filter(Boolean)[0], taught = !!(l && l.taught), pg = s && pages[s.slug];
        const hw = !t.length ? '' : sub ? '<span class="tag ' + ST[sub.status][0] + '">الواجب: ' + ST[sub.status][1] + '</span>' : t.some(z => z.released) ? '<span class="tag g">الواجب ظاهر للطالب</span>' : '<span class="tag">الواجب مخفي</span>';
        const who = [...new Set(x.same.map(z => (X.studentOfKey(z.key) || {}).name_ar || z.student).filter(Boolean))];
        return '<div class="sess"><div class="hd">' + av(s || {name_ar: it.name}) + (s ? '<button class="nmb" data-file="' + s.id + '">' + esc(it.name || s.name_ar) + '</button>' : '<b>' + esc(it.name) + '</b>') +
          (it.extra ? '<span class="tag y">حصة إضافية</span>' : '') + (it.moved ? '<span class="tag y">موعد منقول</span>' : '') + (taught ? '<span class="tag g">اتشرح</span>' : '') + hw + '</div>' +
          (it.link ? '<p class="ls" dir="auto">' + esc((l && l.title) || 'الدرس جاهز') + '</p>' : '<p class="ls muted">' + (it.need ? 'الدرس لسه بيتحضّر' : 'مفيش درس متحضّر للحصة دي') + '</p>') +
          (it.note ? '<details><summary>آخر تقرير</summary><div class="small" dir="auto" style="white-space:pre-wrap">' + esc(it.note) + '</div></details>' : '') +
          '<div class="ac">' + (it.link ? '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(it.link) + '">افتح الدرس</a>' : '') +
          (l && x.dk ? '<button class="btn sm ' + (taught ? 'ghost' : 'line') + '" data-taught="' + esc(x.dk) + '" data-on="' + (taught ? 1 : 0) + '" title="' + esc(who.join('، ')) + '">' + (taught ? 'رجّعه «ما اتشرحش»' : 'شرحت الدرس' + (who.length > 1 ? ' (' + esc(who.join('، ')) + ')' : '')) + '</button>' : '') +
          (s ? '<a class="btn ghost sm" target="_blank" rel="noopener" href="../today/index.html?k=' + encodeURIComponent(s.slug) + '">مراجعة اليوم</a>' : '') +
          (s ? '<a class="btn ghost sm" target="_blank" rel="noopener" href="../ayah/index.html?k=' + encodeURIComponent(s.slug) + '">لوح الآية</a>' : '') +
          (s ? '<a class="btn ghost sm" target="_blank" rel="noopener" href="../book/index.html?b=menhaj&k=' + encodeURIComponent(s.slug) + '">نور البيان' + (noor[s.slug] ? '' : pg ? ' (ص ' + pg + ')' : '') + '</a>' + (X.pageOf(s) ? '<button class="btn ghost sm" data-copy="' + esc(X.pageOf(s) + X.nq(s)) + '">انسخ لينك صفحته</button>' : '') : '') + '</div></div>'; };
      let mid = false;
      const tl = slots.map((g, i) => { const z = g.slot, cross = z && z.a >= 1440 && !mid; if(cross) mid = true;
        const clash = z && slots.some((o, j) => j !== i && o.slot && o.slot.a < z.b && z.a < o.slot.b);
        return (cross ? '<div class="mid">بعد نص الليل، ' + esc(lab(add(D, 1), {weekday: 'long', day: 'numeric', month: 'long'})) + '</div>' : '') + '<div class="slot" data-a="' + (z ? z.a : 9e5) + '" data-b="' + (z ? z.b : 9e5) + '"><div class="t">' + (z ? z.s + '<small>' + z.e + '</small>' : '؟') + '</div>' +
          (clash ? '<div style="margin-bottom:6px"><span class="tag r">الموعد ده داخل في حصة تانية</span></div>' : '') + allB(g) + g.list.map(one).join('') + '</div>'; }).join('');
      const nOd = od ? od.rows.length : 0, nS = X.pend().length, nW = w.count || 0, ready = items.filter(x => x.it.link).length;
      const todo = (v, n, t, sm, box) => '<button class="todo' + (n ? ' hot' : '') + '" data-go="' + v + '" data-box="' + (box || '') + '"><b>' + n + '</b><span>' + t + '<small>' + sm + '</small></span></button>';
      app.innerHTML = '<div class="vh"><h1 class="vt">' + (D === T ? 'النهارده، ' : '') + esc(lab(D, {weekday: 'long', day: 'numeric', month: 'long'})) + '</h1><span class="muted">' + (items.length ? 'الحصص: ' + items.length + '، والدروس الجاهزة: ' + ready : '') + '</span><div class="end">' + (D !== T ? '<button class="btn ghost sm" data-day="' + T + '">ارجع للنهارده</button>' : '') + '<button class="btn sm" data-go="report">اكتب تقرير</button></div></div>' +
        '<div class="week">' + Array.from({length: 7}, (_, i) => add(from, i)).map(d => '<button data-day="' + d + '" class="' + (d === D ? 'on ' : '') + (d === T ? 'td' : '') + '">' + esc(lab(d, {weekday: 'long'})) + '<small>' + (days[d] ? 'حصص: ' + days[d].length : 'لسه ما اتبناش') + '</small></button>').join('') + '</div>' +
        '<div class="dayg"><div><div id="nx"></div>' + (tl ? '<div class="tl">' + tl + '</div>' : '<div class="card muted">' + (days[D] ? 'مفيش حصص في اليوم ده.' : 'جدول اليوم ده لسه ما اتبناش. بيتبني لوحده لما ييجي يومه.') + '</div>') + '</div>' +
        '<div class="side">' + todo('inbox', nW, 'واجبات مستنية ردّك', 'اسمع واكتب الرد') + todo('inbox', nOd, 'طلاب ما سلّموش', 'رسالة تذكير جاهزة', 'overdue') + todo('inbox', nS, 'طلاب ليهم درس جديد', 'ابعت لينك صفحتهم', 'pend') + todo('plans', items.filter(x => x.l && x.l.taught).length, 'دروس اتشرحت في اليوم ده', 'راجع القادم في الخطط') + '</div></div>';
      const side = app.querySelectorAll('.side .todo'); side[3].classList.remove('hot');
      const paint = () => { if(stopHelp('today')) return clearInterval(tick); const n = nowMin(D); let nx = null;
        app.querySelectorAll('.slot').forEach(e => { const a = +e.dataset.a, b = +e.dataset.b; e.classList.toggle('past', b <= n); e.classList.toggle('now', a <= n && n < b); });
        const cur = slots.find(g => g.slot && g.slot.a <= n && n < g.slot.b), nxt = slots.find(g => g.slot && g.slot.a > n), g = cur || nxt, names = g && g.list.map(x => x.it.name).join('، ');
        $('nx').innerHTML = D !== T || !items.length ? '' : '<div class="nextb"><div class="k">' + (cur ? 'الحصة دلوقتي، باقي ' + (cur.slot.b - n) + ' دقيقة' : nxt ? 'الحصة الجاية ' + inWords(nxt.slot.a - n) : 'اليوم خلص') + '</div><div class="n">' + (g ? esc(names) : 'تقبّل الله منك') + '</div>' + (g ? '<b dir="ltr">' + g.slot.s + '–' + g.slot.e + '</b>' : '') + '</div>'; };
      paint(); tick = setInterval(paint, 30000);
      wire();
      app.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { day = b.dataset.day; today(); });
      app.querySelectorAll('[data-taught]').forEach(b => b.onclick = async () => {
        const on = b.dataset.on !== '1'; if(!on && !b.dataset.sure){ b.dataset.sure = 1; b.textContent = 'اضغط تاني: الواجب هيختفي عن الطالب'; setTimeout(() => { if(b.isConnected){ delete b.dataset.sure; b.textContent = 'رجّعه «ما اتشرحش»'; } }, 4000); return; }
        b.disabled = true; const r = await db.rpc('lesson_taught', {p_deck: b.dataset.taught, p_set: on});
        if(r.error || !(r.data && r.data.found)){ b.disabled = false; return alert('ما اتحفظش. جرّب تاني.' + (r.error ? '\n' + r.error.message : '')); }
        flash(on ? 'اتعلّم «اتشرح» والواجب ظهر' : 'رجع «ما اتشرحش» والواجب اختفى'); const y = scrollY; await today(); scrollTo(0, y); });
    }catch(e){ fail(e); }
  }
  function wire(){
    app.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
    app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { if(b.dataset.box != null) window.__box = b.dataset.box; go(b.dataset.go); });
    app.querySelectorAll('[data-file]').forEach(b => b.onclick = () => openFile(b.dataset.file));
    app.querySelectorAll('[data-rel]').forEach(b => b.onclick = async () => { const on = b.dataset.on === '1'; b.disabled = true;
      const u = await db.from('assignment_targets').update({released: !on}).eq('id', b.dataset.rel); b.disabled = false; if(u.error) return alert(u.error.message);
      b.dataset.on = on ? '0' : '1'; b.textContent = on ? 'اظهره للطالب' : 'اخفيه'; b.classList.toggle('line', on); b.classList.toggle('ghost', !on);
      const tag = b.closest('.li').querySelector('[data-vis]'); if(tag){ tag.className = 'tag' + (on ? '' : ' g'); tag.textContent = on ? 'مخفي عن الطالب' : 'ظاهر للطالب'; } flash(on ? 'اتخفى عن الطالب' : 'ظهر للطالب ✓'); });
  }

  /* ---------- students ---------- */
  let file = null, ftab = 'main', fq = '', fact = true;
  function openFile(id, t){ file = id; ftab = t || 'main'; if(X.view() === 'students') students(); else go('students'); }
  const planOf = (rows, s) => rows.find(p => p.id === s.slug) || rows.find(p => X.keysOf(s).includes(p.id));
  async function students(){
    const all = X.students(), s = all.find(x => x.id === file);
    if(file === 'new' || s) return studentFile(s);
    wait();
    try{
      const T = X.cairoDay(), [pl, L, tg] = await Promise.all([db.from('docs').select('id,state:data->state').eq('collection', 'plans'), X.loadLessons(), db.from('assignment_targets').select('student_id,submissions(status)')]);
      const W = {}; (tg.data || []).forEach(t => (t.submissions || []).forEach(z => { if(z.status === 'submitted') W[t.student_id] = (W[t.student_id] || 0) + 1; }));
      if(stopHelp('students') || file) return;
      const draw = () => { const q = fq.trim().toLowerCase(), list = all.filter(x => !!x.active === fact && (!q || (x.name_ar + ' ' + (x.name_en || '')).toLowerCase().includes(q)));
        $('pp').innerHTML = list.map(x => { const st = (planOf(pl.data || [], x) || {}).state || {}, l = L.find(z => X.keysOf(x).includes(z.key) && z.id.slice(0, 10) <= T);
          return '<button class="pc" data-file="' + x.id + '">' + av(x) + '<span class="x"><b>' + esc(x.name_ar) + '</b> <span class="muted small" dir="ltr">' + esc(x.name_en || '') + '</span><span class="small muted cl2" dir="auto" style="margin-top:2px">' + esc(st.stopped_at ? 'وقفنا عند: ' + st.stopped_at : 'مفيش خطة مكتوبة') + '</span><span class="tags">' +
            (W[x.id] ? '<span class="tag y">مستني ردّك: ' + W[x.id] + '</span>' : '') + (l ? '<span class="tag">آخر درس ' + esc(lab(l.id.slice(0, 10), {day: 'numeric', month: 'short'})) + '</span>' : '') + '</span></span></button>'; }).join('') || '<div class="card muted">مفيش طالب بالاسم ده.</div>'; wire(); };
      app.innerHTML = '<div class="vh"><h1 class="vt">الطلاب</h1><div class="end"><button class="btn sm" data-file="new">طالب جديد</button></div></div><div class="flt"><input id="sq" placeholder="اكتب اسم الطالب" value="' + esc(fq) + '"><button class="chip" data-ac="1">الحاليين (' + all.filter(x => x.active).length + ')</button><button class="chip" data-ac="0">السابقين (' + all.filter(x => !x.active).length + ')</button></div><div class="ppl" id="pp"></div>';
      const chips = () => app.querySelectorAll('[data-ac]').forEach(b => { b.classList.toggle('on', (b.dataset.ac === '1') === fact); b.onclick = () => { fact = b.dataset.ac === '1'; chips(); draw(); }; });
      $('sq').oninput = e => { fq = e.target.value; draw(); }; chips(); draw();
    }catch(e){ fail(e); }
  }
  const hwRow = (t, who) => { const a = t.assignments || {}, z = lastSub(t);
    return '<div class="li"><div class="g"><div class="ti" dir="auto">' + esc(a.title || '') + '</div><div class="small muted">' + (who ? esc(who) + '، ' : '') + (a.kind === 'test' ? 'اختبار، ' : '') + X.dayTime(a.created_at) + '</div></div>' +
      (z ? (z.max_score ? '<b dir="ltr">' + z.score + '/' + z.max_score + '</b>' : '') + '<span class="tag ' + ST[z.status][0] + '">' + ST[z.status][1] + '</span>' : '<span class="tag' + (t.released ? ' g' : '') + '" data-vis>' + (t.released ? 'ظاهر للطالب' : 'مخفي عن الطالب') + '</span>') +
      (z && z.status === 'submitted' ? '<button class="btn sm" data-go="inbox">ردّ عليه</button>' : '') + '<button class="btn sm ' + (t.released ? 'ghost' : 'line') + '" data-rel="' + t.id + '" data-on="' + (t.released ? 1 : 0) + '">' + (t.released ? 'اخفيه' : 'اظهره للطالب') + '</button><a class="btn ghost sm" target="_blank" rel="noopener" href="' + esc(X.linkOf(t.token)) + '">افتحه</a></div>'; };
  const leRow = (l, who, T) => { const d = l.id.slice(0, 10), H = [].concat(l.summary && l.summary.length ? l.summary : l.headlines || []);
    return '<div class="li"><div class="g"><div class="ti" dir="auto">' + esc(l.title || '') + '</div><div class="small muted">' + (who ? esc(who) + '، ' : '') + esc(lab(d, {weekday: 'long', day: 'numeric', month: 'long'})) + (l.subject ? '، ' + esc(l.subject) : '') + '</div>' + (H.length ? '<details class="small"><summary class="muted" style="cursor:pointer">ملخص الدرس</summary>' + H.slice(0, 6).map(h => '<div dir="auto">' + esc(h) + '</div>').join('') + (l.homework ? '<div dir="auto"><b>الواجب:</b> ' + esc(l.homework) + '</div>' : '') + '</details>' : '') + '</div>' +
      (l.taught ? '<span class="tag g">اتشرح</span>' : d > T ? '<span class="tag y">جاي</span>' : '') + (l.url ? '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(l.url) + '">افتح الدرس</a>' : '') + (l.hw ? '<a class="btn ghost sm" target="_blank" rel="noopener" href="' + esc(l.hw) + '">الواجب</a>' : '') + '</div>'; };
  async function studentFile(s){
    const v = s || {name_ar: '', name_en: '', age: '', lang: 'en', notes: '', active: true, gender: ''};
    wait();
    try{
      let T = X.cairoDay(), tg = [], rp = [], st = {}, L = [], nx = [], pg = '';
      if(s){ const r = await Promise.all([db.from('assignment_targets').select('id,token,released,sent_at,assignments(title,kind,created_at),submissions(score,max_score,status,submitted_at)').eq('student_id', s.id).order('sent_at', {ascending: false}),
          db.from('session_reports').select('report_date,session,data').eq('student_id', s.id).order('report_date', {ascending: false}).limit(60), db.from('docs').select('id,state:data->state').eq('collection', 'plans'), X.loadLessons(),
          db.from('docs').select('id,data').eq('collection', 'days').gte('id', T).lte('id', add(T, 7)).order('id'), db.from('docs').select('page:data->page').eq('collection', 'bookprog').eq('id', s.slug + ':menhaj').maybeSingle()]);
        tg = ok(r[0]); rp = r[1].data || []; st = (planOf(r[2].data || [], s) || {}).state || {}; L = r[3].filter(l => X.keysOf(s).includes(l.key)); pg = (r[5].data || {}).page || '';
        (r[4].data || []).forEach(d => ((d.data || {}).items || []).forEach(it => { if(X.keysOf(s).includes(it.slug || it.key)){ const z = slotOf(it); if(z && !(d.id === T && z.b <= nowMin(T))) nx.push({d: z.a >= 1440 ? add(d.id, 1) : d.id, z, it}); } })); }
      if(stopHelp('students') || file !== (s ? s.id : 'new')) return;
      const subs = tg.map(lastSub).filter(Boolean), sc = subs.filter(z => z.max_score), avg = sc.length ? Math.round(100 * sc.reduce((a, z) => a + z.score / z.max_score, 0) / sc.length) : null, link = s ? X.pageOf(s) + X.nq(s) : '';
      const tabs = s ? [['main', 'نظرة سريعة'], ['lessons', 'الدروس (' + L.length + ')'], ['hw', 'الواجبات (' + tg.length + ')'], ['rep', 'التقارير (' + rp.length + ')'], ['info', 'البيانات']] : [['info', 'البيانات']]; if(!s) ftab = 'info';
      const msg = s ? 'السلام عليكم 🌱\nصفحة ' + s.name_ar + ': الدروس والواجبات والتقارير في مكان واحد\n' + link + '\n\nAssalamu alaikum, this is ' + (s.name_en || '') + '’s page: lessons, homework and reports in one place:\n' + link : '';
      const body = {
        main: () => '<div class="two"><div class="card"><h2>الخطة</h2><p dir="auto"><b>وقفنا عند:</b> ' + esc(st.stopped_at || 'مش مكتوب') + '</p><p dir="auto"><b>القادم:</b> ' + esc(st.next || 'مش مكتوب') + '</p>' + (st.feedback || []).slice(-3).reverse().map(f => '<div class="small muted" dir="auto">' + esc(f.date) + ': ' + esc(f.text) + '</div>').join('') + '<button class="btn ghost sm" data-plan style="margin-top:8px">عدّل الخطة</button></div>' +
          '<div class="card"><h2>الحصص الجاية</h2>' + (nx.slice(0, 4).map(n => '<div class="li" style="padding-inline:0"><div class="g"><b>' + esc(lab(n.d, {weekday: 'long', day: 'numeric', month: 'long'})) + '</b> <span dir="ltr">' + n.z.s + '–' + n.z.e + '</span></div>' + (n.it.link ? '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(n.it.link) + '">افتح الدرس</a>' : '<span class="tag">بلا درس</span>') + '</div>').join('') || '<p class="muted">مفيش حصص في السبع أيام الجاية.</p>') + '</div></div>' +
          '<div class="card"><h2>الواجبات</h2><p>سلّم ' + subs.length + ' من ' + tg.length + (avg != null ? '، ومتوسط درجاته ' + avg + '%' : '') + '.</p></div>' +
          (rp[0] ? '<h3 class="mo">آخر تقرير</h3>' + repCard(rp[0]) : ''),
        lessons: () => L.length ? '<div class="lst">' + L.map(l => leRow(l, '', T)).join('') + '</div>' : '<div class="card muted">مفيش دروس متسجلة.</div>',
        hw: () => tg.length ? '<div class="lst">' + tg.map(t => hwRow(t)).join('') + '</div>' : '<div class="card muted">مفيش واجبات.</div>',
        rep: () => rp.map(repCard).join('') || '<div class="card muted">مفيش تقارير محفوظة.</div>',
        info: () => '<div class="card"><div class="grid2"><div><label for="s_ar">الاسم بالعربي</label><input id="s_ar" value="' + esc(v.name_ar) + '"></div><div><label for="s_en">الاسم بالإنجليزي</label><input id="s_en" dir="ltr" value="' + esc(v.name_en || '') + '"></div><div><label for="s_age">السن</label><input id="s_age" type="number" value="' + esc(v.age || '') + '"></div>' +
          '<div><label for="s_lang">لغة صفحته</label><select id="s_lang">' + [['en', 'English'], ['ar', 'عربي'], ['both', 'الاتنين']].map(o => '<option value="' + o[0] + '"' + (v.lang === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div><div><label for="s_gen">ولد ولا بنت؟</label><select id="s_gen">' + [['', 'مش محدد'], ['m', 'ولد'], ['f', 'بنت']].map(o => '<option value="' + o[0] + '"' + ((v.gender || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div></div>' +
          '<label for="s_notes">ملاحظات</label><textarea id="s_notes">' + esc(v.notes || '') + '</textarea><label class="row" style="color:var(--ink)"><input type="checkbox" id="s_act" style="width:auto"' + (v.active ? ' checked' : '') + '> طالب حالي</label><button class="btn" id="s_save" style="margin-top:12px">احفظ</button></div>'};
      const paint = () => {
        app.innerHTML = '<button class="btn ghost sm" id="back" style="margin-bottom:14px">كل الطلاب</button><div class="sfile">' + (s ? av(s, 1) : '') + '<div style="flex:1;min-width:200px"><h1 class="vt">' + esc(s ? s.name_ar : 'طالب جديد') + '</h1><div class="muted">' + (s ? esc([s.name_en, s.age ? 'السن ' + s.age : '', pg ? 'الكتاب ص ' + pg : ''].filter(Boolean).join('، ')) : '') + '</div></div>' +
           (link ? '<div class="row"><a class="btn line sm" target="_blank" rel="noopener" href="../book/index.html?b=menhaj&k=' + encodeURIComponent(s.slug) + '">نور البيان</a><a class="btn sm" target="_blank" rel="noopener" href="' + esc(link) + '">افتح صفحته</a><button class="btn ghost sm" data-copy="' + esc(link) + '">انسخ اللينك</button><a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(msg) + '">واتساب</a></div>' : '') + '</div>' +
          '<div class="sub-tabs">' + tabs.map(t => '<button class="' + (t[0] === ftab ? 'on' : '') + '" data-ft="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + body[ftab]();
        wire(); $('back').onclick = () => { file = null; students(); };
        app.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { ftab = b.dataset.ft; paint(); });
        app.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => X.openPlan(s.slug));
        if($('s_save')) $('s_save').onclick = async () => {
          const row = {name_ar: $('s_ar').value.trim(), name_en: $('s_en').value.trim() || null, age: +$('s_age').value || null, lang: $('s_lang').value, gender: $('s_gen').value || null, notes: $('s_notes').value || null, active: $('s_act').checked};
          if(!row.name_ar) return alert('اكتب الاسم بالعربي.');
          if(!s) row.slug = (row.name_en || row.name_ar).toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g, '-') + '-' + Math.random().toString(36).slice(2, 6);
          const r = s ? await db.from('students').update(row).eq('id', s.id).select().single() : await db.from('students').insert(row).select().single();
          if(r.error) return alert(r.error.message); await X.reloadStudents(); file = r.data.id; flash('اتحفظ ✓'); students(); };
      };
      paint();
    }catch(e){ fail(e); }
  }
  const SEC = [['lesson', 'القرآن'], ['tajwid', 'التجويد'], ['arabic', 'العربي'], ['islamic', 'الإسلاميات'], ['hw', 'الواجب'], ['arabichw', 'واجب العربي'], ['islamichw', 'واجب الإسلاميات'], ['notes', 'ملاحظات']];
  const repCard = r => { const d = r.data || {}; return '<div class="card"><b>' + esc(lab(r.report_date, {weekday: 'long', day: 'numeric', month: 'long'})) + '</b> <span class="muted small">' + (r.session ? 'حصة ' + esc(r.session) : '') + (d.subject ? '، ' + esc(d.subject) : '') + '</span>' + SEC.map(([f, n]) => { const a = [].concat(d[f] || []).filter(Boolean); return a.length ? '<div class="small" dir="auto"><b>' + n + ':</b> ' + a.map(esc).join('، ') + '</div>' : ''; }).join('') + '</div>'; };

  /* ---------- lessons / homework: the same simple filters ---------- */
  const F = {lessons: {st: '', q: '', k: 'all', n: 20}, list: {st: '', q: '', k: 'all', n: 20}};
  function filtered(v, title, end, kinds, rows, draw){
    const f = F[v], act = X.students().filter(s => rows.some(r => r.sid === s.id));
    app.innerHTML = '<div class="vh"><h1 class="vt">' + title + '</h1><div class="end">' + end + '</div></div><div class="flt"><input id="fq" placeholder="دوّر بالاسم أو الموضوع" value="' + esc(f.q) + '"><select id="fs" aria-label="الطالب"><option value="">كل الطلاب</option>' + act.map(s => '<option value="' + s.id + '"' + (f.st === s.id ? ' selected' : '') + '>' + esc(s.name_ar) + '</option>').join('') + '</select>' + kinds.map(k => '<button class="chip" data-k="' + k[0] + '">' + k[1] + '</button>').join('') + '</div><div id="ll"></div>';
    const paint = () => { const q = f.q.trim().toLowerCase(), base = rows.filter(r => (!f.st || r.sid === f.st) && (!q || r.text.includes(q)));
      app.querySelectorAll('[data-k]').forEach((b, i) => { b.classList.toggle('on', f.k === b.dataset.k); b.textContent = kinds[i][1] + ' (' + base.filter(kinds[i][2]).length + ')'; });
      const list = base.filter(kinds.find(k => k[0] === f.k)[2]); let mo = '', h = '';
      list.slice(0, f.n).forEach(r => { if(r.mo !== mo){ h += (mo ? '</div>' : '') + '<h3 class="mo">' + esc(lab(r.mo + '-01', {month: 'long', year: 'numeric'})) + '</h3><div class="lst">'; mo = r.mo; } h += draw(r); });
      $('ll').innerHTML = (h ? h + '</div>' : '<div class="card muted">مفيش حاجة بالاختيار ده. غيّر الطالب أو امسح البحث.</div>') + (list.length > f.n ? '<button class="btn ghost" id="mr">اعرض كمان (' + (list.length - f.n) + ')</button>' : '');
      if($('mr')) $('mr').onclick = () => { f.n += 30; paint(); }; wire(); };
    $('fq').oninput = e => { f.q = e.target.value; f.n = 20; paint(); }; $('fs').onchange = e => { f.st = e.target.value; f.n = 20; paint(); };
    app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { f.k = b.dataset.k; f.n = 20; paint(); }); paint();
  }
  async function lessons(){
    wait();
    try{ const L = await X.loadLessons(true), T = X.cairoDay(); if(stopHelp('lessons')) return;
      const rows = L.map(l => { const s = X.studentOfKey(l.key); return {l, sid: s && s.id, who: s ? s.name_ar : l.student || l.key, mo: l.id.slice(0, 7), d: l.id.slice(0, 10), text: JSON.stringify([l.title, l.title_en, l.subject, l.summary, l.headlines, l.homework, s && s.name_ar, s && s.name_en]).toLowerCase()}; });
      filtered('lessons', 'الدروس', '', [['all', 'الكل', () => true], ['next', 'الجاية', r => r.d >= T && !r.l.taught], ['old', 'فات ميعادها وما اتعلّمتش «اتشرح»', r => r.d < T && r.d >= add(T, -30) && !r.l.taught], ['done', 'اتشرحت', r => !!r.l.taught]], rows, r => leRow(r.l, r.who, T));
    }catch(e){ fail(e); }
  }
  async function list(){
    wait();
    try{ const A = ok(await db.from('assignments').select('id,title,kind,subject,created_at,assignment_targets(id,released,token,student_id,submissions(score,max_score,status,submitted_at))').order('created_at', {ascending: false}).limit(1000)); if(stopHelp('list')) return;
      const by = {}; X.students().forEach(s => by[s.id] = s);
      const rows = A.flatMap(a => (a.assignment_targets || []).map(t => { const s = by[t.student_id] || {}; return {t: Object.assign({assignments: a}, t), z: lastSub(t), sid: t.student_id, who: s.name_ar || '', mo: a.created_at.slice(0, 7), text: [a.title, a.subject, s.name_ar, s.name_en].join(' ').toLowerCase()}; }));
      filtered('list', 'الواجبات والاختبارات', '<button class="btn sm" data-go="new">واجب جديد</button>', [['all', 'الكل', () => true], ['hid', 'مخفي', r => !r.t.released && !r.z], ['no', 'ظاهر وما سلّمش', r => r.t.released && !r.z], ['wait', 'مستني ردّك', r => r.z && r.z.status === 'submitted'], ['done', 'خلص', r => r.z && r.z.status === 'reviewed']], rows, r => hwRow(r.t, r.who));
    }catch(e){ fail(e); }
  }

  /* ---------- games: the public list with its covers ---------- */
  function games(){
    const draw = () => { if(stopHelp('games')) return; const V = window.COVERS || {}, card = (g, dir) => { const u = TQ.site + dir + g.file;
        return '<div>' + (V[g.file] ? '<img loading="lazy" alt="" src="../assets/img/' + V[g.file] + '.jpg">' : '') + '<div class="b"><b>' + esc(g.ar) + '</b><div class="small muted cl2" style="margin:2px 0 10px">' + esc(g.desc || '') + '</div><div class="row"><a class="btn sm" target="_blank" rel="noopener" href="' + esc(u) + '">افتح</a><button class="btn ghost sm" data-copy="' + esc(u) + '">انسخ اللينك</button></div></div></div>'; };
      const zero = TQ.site + 'learn/';
      app.innerHTML = '<div class="vh"><h1 class="vt">الألعاب</h1><div class="end"><a class="btn ghost sm" target="_blank" rel="noopener" href="' + TQ.site + '">الموقع العام</a></div></div><div class="gm"><div><img alt="" src="../assets/img/learn/orchard.jpg"><div class="b"><b>العربية من الصفر</b><div class="small muted" style="margin:2px 0 10px">رحلة الحروف والحركات وأول الكلمات</div><div class="row"><a class="btn sm" target="_blank" rel="noopener" href="' + zero + '">افتح</a><button class="btn ghost sm" data-copy="' + zero + '">انسخ اللينك</button></div></div></div>' +
        (window.GAMES || []).filter(g => g.file).map(g => card(g, 'games/')).join('') + '</div><h2>الدروس العامة</h2><div class="gm">' + (window.LESSONS || []).filter(g => g.file).map(g => card(g, 'lessons/')).join('') + '</div>'; wire(); };
    if(window.GAMES) return draw(); wait();
    const j = document.createElement('script'); j.src = '../games.js?v=' + Date.now(); j.onload = draw; j.onerror = () => fail('قائمة الألعاب ما اتحمّلتش'); document.head.appendChild(j);
  }

  /* ---------- search: students, lessons, pages (Ctrl+K) ---------- */
  function search(){
    if(document.querySelector('.pal')) return; const back = document.activeElement, o = document.createElement('div'); o.className = 'pal'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'بحث');
    o.innerHTML = '<div><input placeholder="طالب، درس، أو صفحة" aria-label="بحث"><div class="rs"></div></div>'; document.body.appendChild(o);
    const i = o.querySelector('input'), R = o.querySelector('.rs'); let L = [], res = [], at = 0;
    const close = () => { o.remove(); if(back && back.focus) back.focus(); };
    const pages = [['today', 'جدول اليوم'], ['report', 'تقرير الحصة'], ['inbox', 'التسليمات'], ['students', 'الطلاب'], ['plans', 'الخطط'], ['lessons', 'الدروس'], ['list', 'الواجبات'], ['new', 'واجب جديد'], ['monthly', 'الشهري'], ['games', 'الألعاب']];
    const mark = () => [...R.children].forEach((b, k) => { b.classList.toggle('on', k === at); if(k === at) b.scrollIntoView({block: 'nearest'}); });
    const draw = () => { const f = v => String(v || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652]/g, ''), q = f(i.value.trim()), hit = v => f(v).includes(q); at = 0;
      res = X.students().filter(s => s.active && hit(s.name_ar + ' ' + (s.name_en || ''))).slice(0, 8).map(s => ({h: av(s) + esc(s.name_ar) + '<small>ملف الطالب</small>', f: () => openFile(s.id)}))
        .concat(pages.filter(p => hit(p[1])).map(p => ({h: esc(p[1]) + '<small>صفحة</small>', f: () => { if(p[0] === 'students') file = null; go(p[0]); }})), q.length > 1 ? L.filter(l => l.url && hit(l.title)).slice(0, 8).map(l => ({h: '<span dir="auto">' + esc(l.title) + '</span><small>' + esc((X.studentOfKey(l.key) || {}).name_ar || '') + '، درس</small>', f: () => window.open(l.url, '_blank', 'noopener')})) : []);
      R.innerHTML = res.map(r => '<button type="button">' + r.h + '</button>').join('') || '<div class="muted" style="padding:14px">مفيش نتيجة.</div>'; if(res.length){ [...R.children].forEach((b, k) => b.onclick = () => { close(); res[k].f(); }); mark(); } };
    i.oninput = draw; draw(); i.focus(); X.loadLessons().then(x => { L = x; if(i.value) draw(); }).catch(() => {});
    o.onclick = e => { if(e.target === o) close(); };
    o.onkeydown = e => { if(e.key === 'Escape') close(); else if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + res.length) % (res.length || 1); mark(); } else if(e.key === 'Enter' && e.target === i && res[at]){ e.preventDefault(); close(); res[at].f(); } };
  }
  addEventListener('keydown', e => { if((e.ctrlKey || e.metaKey) && e.code === 'KeyK' && !$('tabs').hidden){ e.preventDefault(); search(); } });
  return {today, students, lessons, list, games, search, home: v => { if(v === 'students') file = null; if(v === 'today') day = null; }};
};
