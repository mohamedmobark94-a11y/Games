/* «✅ شرحت الدرس» — the teacher-only button at the end of a lesson (lessons/page.html loads this).
   Shown only when the teacher is signed in on this browser (the same sign-in as the platform).
   One tap: the lesson is marked as taught (docs lessons → taught) and its homework is shown to the student
   (assignment_targets.released = true), through the database function lesson_taught(). Students never see it. */
(function(){
  const deck = new URLSearchParams(location.search).get('d'); if(!deck) return;
  const base = new URL('.', document.currentScript ? document.currentScript.src : location.href).href;
  const need = (src, ok) => { if(ok()) return Promise.resolve(); return new Promise(r => { const s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = r; document.head.appendChild(s); }); };
  /* no saved sign-in on this browser → this is a student: do nothing, load nothing */
  try{ if(!Object.keys(localStorage).some(k => /^sb-.*-auth-token$/.test(k))) return; }catch(_){ return; }

  (async function(){
    await need('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js', () => window.supabase && window.supabase.createClient);
    await need(base + 'config.js', () => window.TQ && window.TQ.url);
    if(!window.supabase || !window.TQ) return;
    const db = supabase.createClient(TQ.url, TQ.key);
    const s = (await db.auth.getSession()).data.session; if(!s) return;
    let st = (await db.rpc('lesson_taught', {p_deck: deck})).data;
    if(!st || !st.found) return;              // not a teacher, or a lesson not linked to a student

    const css = document.createElement('style');
    css.textContent = '#tqTaught{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:99999;display:none;align-items:center;gap:10px;border:0;border-radius:999px;padding:14px 26px;font:800 19px/1.2 "Cairo",system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.28);direction:rtl;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
      '#tqTaught.todo{background:#16a34a;color:#fff;animation:tqTp 1.6s ease-in-out infinite}#tqTaught.done{background:#fff;color:#166534;border:3px solid #16a34a}#tqTaught.ask{background:#b45309;color:#fff}' +
      '#tqTaught small{display:block;font-weight:600;font-size:13px;opacity:.9}#tqTaught .bx{width:28px;height:28px;border-radius:8px;border:3px solid currentColor;display:grid;place-items:center;font-size:20px;flex:none}' +
      '@keyframes tqTp{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.05)}}';
    document.head.appendChild(css);
    const b = document.createElement('button'); b.id = 'tqTaught'; b.type = 'button'; document.body.appendChild(b);
    const who = () => (st.lessons || []).map(x => x.student).filter(Boolean).join('، ');
    let asking = 0;
    const paint = () => {
      b.className = asking ? 'ask' : st.taught ? 'done' : 'todo';
      b.innerHTML = asking ? '<span class="bx">↩</span><span>اضغط مرة أخرى للتراجع<small>سيختفي الواجب عن الطالب</small></span>'
        : st.taught ? '<span class="bx">✓</span><span>تم شرح الدرس<small>الواجب ظاهر' + (who() ? ' لـ ' + who() : ' للطالب') + '</small></span>'
        : '<span class="bx"></span><span>شرحت الدرس<small>اضغط ليظهر الواجب' + (who() ? ' لـ ' + who() : ' للطالب') + '</small></span>';
    };
    b.onclick = async () => {
      if(st.taught && !asking){ asking = 1; paint(); setTimeout(() => { if(asking){ asking = 0; paint(); } }, 4000); return; }
      const on = !st.taught; asking = 0; b.disabled = true;
      const r = await db.rpc('lesson_taught', {p_deck: deck, p_set: on}); b.disabled = false;
      if(r.data && r.data.found){ st = r.data; if(on && window.TQFX && TQFX.win) try{ TQFX.win(); }catch(_){} }
      paint();
      if(!(r.data && r.data.found)) b.querySelector('small').textContent = 'لم يتم الحفظ، جرّب مرة أخرى';
    };
    paint();
    /* show it on the last slide (lessons with slides), or always on lessons without slides */
    const isOn = el => el.classList.contains('on') || el.classList.contains('active');
    const tick = () => { const sl = [...document.querySelectorAll('.slide')]; const last = !sl.length || !sl.some(isOn) || isOn(sl[sl.length - 1]);
      b.style.display = last ? 'flex' : 'none'; };
    document.addEventListener('tqkit:slide', tick); setInterval(tick, 700); tick();
  })();
})();
