/* TQMind: small habits that help a student understand and remember (Mohamed 2027-01-02), for any page.
     TQMind.auto(kind) / TQMind.auto(kind, true|false)   does the voice start by itself? The teacher decides, this device remembers. kind: 'l' a single letter (starts on) · 'w' a word he must read (starts off: he tries first) · 'g' the games (starts on)
     TQMind.rest({look, lang, girl, letter})   half a minute of movement or calm breathing between two parts of the lesson
     TQMind.ideas(part, lang) → one idea for the teacher for this part of the lesson ('s' start · 'l' learn · 'p' practise · 'g' games · 'm' end)
     TQMind.praise(how, lang) → words about what he DID, never about how clever he is. how: 'alone' | 'help' | 'fixed'
   The ideas behind it: try before you are told (retrieval), time to think after a question, help in small steps that fades, praise for effort and method, explaining it yourself, judging yourself honestly, a short movement break. */
window.TQMind = (() => {
  const B = new URL('img/', document.currentScript.src).href, KD = new URL('../tajweed/kids/', document.currentScript.src).href;
  const ls = (k, v) => { try{ if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(_){} return null; }, sfx = (n, v, r) => window.TQR && TQR.sfx(n, v, r), DEF = {l: 1, w: 0, g: 1};
  const auto = (k, v) => { if(v !== undefined){ ls('tq-auto-' + k, v ? '1' : '0'); return !!v; } const x = ls('tq-auto-' + k); return x == null ? !!DEF[k] : x === '1'; };
  const PR = {alone: [['قرأتها وحدك!', 'You read it on your own!'], ['ركّزت فقرأتها صحيحة', 'You focused, and you read it right'], ['فكّرت قبل أن تقرأ، أحسنت!', 'You thought before you read. Well done!']], help: [['حاولت حتى وصلت!', 'You kept trying until you got it!'], ['استعملت المساعدة جيدًا', 'You used the help well']], fixed: [['صحّحتها بنفسك!', 'You corrected it yourself!'], ['الخطأ علّمك شيئًا جديدًا', 'That mistake taught you something new']]};
  const praise = (h, lang) => { const p = PR[h][Math.random() * PR[h].length | 0]; return lang === 'en' ? p[1] : lang === 'both' ? p[0] + '<small dir="ltr">' + p[1] + '</small>' : p[0]; };
  const ID = {
    s: [['ابدأ بكلمة سهلة يعرفها، فالنجاح الأول يفتح قلبه للدرس.', 'Start with an easy word he knows. A first success opens his heart to the lesson.'], ['اسأله عن الدرس السابق قبل أن تذكّره به. التذكّر نفسه تعلّم.', 'Ask about the last lesson before you remind him. Remembering is learning.']],
    l: [['فكرة واحدة فقط، ثم اسأله: قلها بكلامك.', 'Only one idea, then ask: say it in your own words.'], ['بعد السؤال انتظر ثلاث ثوانٍ في صمت، ثم ساعد.', 'After a question wait three quiet seconds, then help.'], ['اسأله: ما الفرق بين هذين؟ المقارنة تثبّت القاعدة.', 'Ask: how are these two different? Comparing makes the rule stay.']],
    p: [['دعه يحاول أولًا، ثم أعطه أصغر مساعدة تكفيه.', 'Let him try first. Then give the smallest help that is enough.'], ['إذا أخطأ فاسأله: أيّ حرف نراجع؟ قد يصحّح وحده.', 'If he makes a mistake ask: which letter shall we check? He may correct it alone.'], ['امدح ما فعله: «نظرت إلى الحركة»، لا «أنت ذكي».', 'Praise what he did: “you looked at the vowel”, not “you are clever”.']],
    g: [['اتركه يختار اللعبة أو المستوى. الاختيار يزيد حماسه.', 'Let him choose the game or the level. Choosing gives energy.'], ['بعد الخطأ اسأله: لماذا كانت الأخرى صحيحة؟', 'After a mistake ask: why was the other one right?']],
    m: [['اجعله يشرح لك قاعدة اليوم، فمن علّم فهم.', 'Let him teach you today’s rule. We understand what we teach.'], ['اختم بكلمة يقرؤها جيدًا، فآخر شعور يبقى معه.', 'End with a word he reads well. The last feeling stays with him.']]};
  let at = 0; const ideas = (p, lang) => { const l = ID[p] || ID.p, x = l[at++ % l.length]; return lang === 'en' ? x[1] : lang === 'both' ? x[0] + '<small dir="ltr">' + x[1] + '</small>' : x[0]; };
  /* ---------- the break ---------- */
  const MV = [
    {k: 'air', ar: 'اكتب في الهواء', en: 'Write in the air', sa: 'ارفع إصبعك واكتب هذا الحرف كبيرًا، ثم كبيرًا جدًا', se: 'Lift your finger and write this letter big, then very big', s: 20, kid: 1, lt: 1},
    {k: 'up', ar: 'قف وتمدّد', en: 'Stand and stretch', sa: 'ارفع يديك إلى السماء، ثم المس قدميك', se: 'Hands up to the sky, then touch your feet', s: 20},
    {k: 'sta', ar: 'تحرّك ثم اثبت', en: 'Move, then freeze', sa: 'هزّ يديك ورجليك، وعندما ينتهي الوقت اثبت', se: 'Shake your arms and legs. Freeze when the time ends', s: 15, kid: 1},
    {k: 'br', ar: 'تنفّس معي', en: 'Breathe with me', sa: 'خذ نفسًا عندما تكبر الدائرة، وأخرجه عندما تصغر', se: 'Breathe in as the circle grows, breathe out as it shrinks', s: 24},
    {k: 'eye', ar: 'أرح عينيك', en: 'Rest your eyes', sa: 'انظر إلى شيء بعيد، ثم أغمض عينيك قليلًا', se: 'Look at something far away, then close your eyes for a moment', s: 20}];
  let box = null, tm = 0, last = ''; const close = () => { clearInterval(tm); if(box){ box.remove(); box = null; } };
  function rest(o){ o = o || {}; const lg = (o.lang && o.lang()) || 'ar', look = (o.look && o.look()) || 'k', T = (a, e) => lg === 'en' ? e : lg === 'both' ? a + '<small dir="ltr">' + e + '</small>' : a, Tt = (a, e) => lg === 'en' ? e : a, lt = o.letter && o.letter(), L = MV.filter(m => (look !== 'o' || !m.kid) && (!m.lt || lt) && m.k !== last), m = L[Math.random() * L.length | 0]; last = m.k; close();
    box = document.createElement('div'); box.className = 'tqm'; box.dir = lg === 'en' ? 'ltr' : 'rtl'; box.style.backgroundImage = 'url(' + B + 'place/' + look + '-m.webp)'; const who = look === 'o' ? '' : KD + (look === 'k' ? o.girl && o.girl() ? 'mr' : 'om' : o.girl && o.girl() ? 'sl' : 'ys') + '-show.webp';
    box.innerHTML = '<div class="tqm-c">' + (m.k === 'air' ? '<div class="tqm-l">' + lt + '</div>' : m.k === 'br' ? '<div class="tqm-b"><i></i></div>' : who ? '<img alt="" src="' + who + '">' : '') + '<h2>' + T(m.ar, m.en) + '</h2><p>' + T(m.sa, m.se) + '</p><div class="tqm-t"><i style="--s:' + m.s + 's"></i></div><div class="tqm-r"><button type="button" data-o>' + Tt('حركة أخرى', 'Another one') + '</button><button type="button" class="tqm-g" data-x>' + Tt('نكمل الدرس', 'Back to the lesson') + '</button></div></div>';
    document.body.appendChild(box); sfx('open', .8); box.querySelector('[data-o]').onclick = () => rest(o); box.querySelector('[data-x]').onclick = () => { close(); sfx('back', .8); }; let n = m.s; tm = setInterval(() => { if(--n <= 0){ clearInterval(tm); if(box) box.classList.add('dn'); sfx('star', .7); } }, 1000); }
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && box){ e.stopPropagation(); close(); } }, true);
  return {auto, praise, ideas, rest, close};
})();
