/* Qur'an homework stations for hw/stations.js (loaded after it by hw/play.html).
   The text is never typed in: it comes from the quran.com API (Uthmani script, word by word), the ayah
   audio is Husary al-Mu'allim (everyayah.com), word audio from quran.com, the meaning from التفسير الميسر
   and the English from Saheeh International (quran.com resources 16 and 20).

   - qfill  : «أكمل الآية» {t:'qfill', s:36, from:49, to:54, rounds:3, level:1|2|3, distract:3}
              blanks in the ayat + word cards (some are NOT in the ayat). Tap a blank then a card, tap a card,
              or drag it. Right = chime + the word is recited; wrong = oops + shake. Every round has more blanks.
              🔀 other blanks · levels · 🔍 zoom · 🔊 each ayah · 📖 meaning.   Score: one point per round with no mistake.
   - qwrite : «اكتب الآية» {t:'qwrite', s:36, from:49, to:51, mode:'trace'|'memory'|'both'}
              the ayat drawn on mushaf paper; the student writes word by word with a pen or finger
              (pen in use → the resting hand does not write; ✋ button = write with the finger).
              trace  : the word is shown faded; the page checks that the ink follows the letters
                       (right = the word stays in his handwriting + chime + recited; wrong = oops, try again).
              memory : the word is hidden (only its box); he writes from memory, taps 👁 to compare, then ✓ / ✗.
              both   : trace first, then from memory.
              The picture of his handwriting is sent with the homework (📥 Submissions).   Score: one point per ayah (≤ 1 mistake). */
(function(){
  /* tajweed rules by quran.com class: [Arabic, English, why] — also used by hw/journey.js */
  window.TQ_RULES = {madda_normal: ['مد طبيعي', 'Natural madd', 'حركتان، لا همز ولا سكون بعده'], madda_permissible: ['مد جائز', 'Permissible madd', 'منفصل أو عارض للسكون'], madda_obligatory: ['مد واجب متصل', 'Obligatory madd', 'همزة بعد حرف المد في نفس الكلمة'], madda_necessary: ['مد لازم', 'Necessary madd', 'سكون أصلي بعد حرف المد: ٦ حركات'],
      ghunnah: ['غنة', 'Ghunnah', 'نون أو ميم مشددة'], ikhafa: ['إخفاء حقيقي', 'Ikhfaʾ', 'نون ساكنة أو تنوين قبل حروف الإخفاء'], ikhafa_shafawi: ['إخفاء شفوي', 'Ikhfaʾ shafawi', 'ميم ساكنة قبل الباء'], iqlab: ['إقلاب', 'Iqlab', 'نون ساكنة أو تنوين قبل الباء'],
      idgham_ghunnah: ['إدغام بغنة', 'Idgham with ghunnah', 'نون ساكنة أو تنوين قبل (ينمو)'], idgham_wo_ghunnah: ['إدغام بغير غنة', 'Idgham without ghunnah', 'نون ساكنة أو تنوين قبل اللام أو الراء'], idgham_shafawi: ['إدغام شفوي', 'Idgham shafawi', 'ميم ساكنة قبل ميم'],
      qalaqah: ['قلقلة', 'Qalqalah', 'حرف من (قطب جد) ساكن'], laam_shamsiyah: ['لام شمسية', 'Shamsi laam', 'لام «ال» تُدغم ولا تُنطق']};
  const API = 'https://api.quran.com/api/v4/', WBW = 'https://audio.qurancdn.com/';
  const FONT = '"Amiri Quran","Amiri",serif';
  const CSS = `
.qtool{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:8px 0}
.qtool button{font:inherit;font-weight:800;font-size:.92rem;border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;min-height:42px;min-width:42px;padding:0 10px;cursor:pointer}
.qtool button.on{border-color:var(--gold);background:color-mix(in srgb,var(--gold) 25%,var(--card))}
.qtool .sw{width:30px;height:30px;min-width:30px;min-height:30px;border-radius:50%;padding:0;border:3px solid #fff}
.qtool .sw.on{box-shadow:0 0 0 3px var(--gold)}
.qpaper{background:#FFFBF0;color:#1d1d1d;border-radius:16px;border:3px double #C9A227;box-shadow:inset 0 0 0 6px #FFF3D6,inset 0 0 0 7px #E8D29A;padding:14px 16px;direction:rtl;overflow:auto;max-height:72vh}
.qtext{font:400 calc(1.9rem * var(--qz,1))/2.35 ${FONT};text-align:center;word-spacing:.08em}



.qmem .qmtop{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px}
.qmem .qmbar{display:flex;gap:6px;flex-wrap:wrap}
.qmem .qmbar button{font:inherit;font-weight:700;border:2px solid var(--line,#2B5274);border-radius:12px;padding:2px 10px;min-height:38px;cursor:pointer;background:transparent;color:inherit}
.qmem .qmpaper{min-height:46vh;display:flex;align-items:center;justify-content:center;padding:22px 18px;max-height:none}
.qmem .qmpaper .qtext{font-size:calc(3.3rem * var(--qz,1));line-height:2.1}
.qmem .qcf{font-size:1.15em}
.qhf{font-family:'QHafs','Amiri Quran',serif;font-size:1.15em}
.qw.say{background:#FFE066!important;box-shadow:0 0 0 5px #FFB703;border-radius:12px}
.qbub{position:fixed;z-index:9500;background:#FFFBEA;border:4px solid #F2C14E;border-radius:22px;padding:4px 22px;font-size:clamp(70px,11vw,140px);line-height:1.5;color:#1d1d1d;box-shadow:0 14px 40px rgba(0,0,0,.35);direction:rtl;pointer-events:none;animation:qbIn .35s cubic-bezier(.3,1.7,.5,1)}
.qbub.out{opacity:0;transform:scale(.7);transition:.35s}
@keyframes qbIn{from{transform:scale(.3);opacity:0}}
.qreact{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0 2px}
.qreact button{font:inherit;font-size:1.6rem;border:2px solid var(--line,#2B5274);border-radius:18px;padding:2px 12px;min-height:54px;cursor:pointer;background:var(--card,#fff);color:inherit;display:flex;align-items:center;gap:6px;transition:transform .15s}
.qreact button:hover{transform:scale(1.08)}.qreact small{font-size:.85rem;font-weight:800}
.qban{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%) scale(1);z-index:9600;background:linear-gradient(135deg,#FFF6D5,#FFE08A);color:#5a3b00;border:5px solid #fff;border-radius:999px;padding:14px 40px;font:900 clamp(34px,6vw,72px)/1.2 Cairo,'Baloo Bhaijaan 2',sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.35);animation:qbanIn .5s cubic-bezier(.3,1.7,.5,1);pointer-events:none;white-space:nowrap}
.qban span{display:inline-block;margin-inline-end:12px;animation:qbanJ .5s ease-in-out infinite alternate}
.qban.out{opacity:0;transform:translate(-50%,-80%) scale(.8);transition:.45s}
@keyframes qbanIn{from{transform:translate(-50%,-50%) scale(.2);opacity:0}}
@keyframes qbanJ{to{transform:translateY(-10px) rotate(-12deg) scale(1.15)}}
.qrain{position:fixed;top:-60px;z-index:9550;pointer-events:none;animation:qrain linear forwards}
@keyframes qrain{to{transform:translateY(115vh) rotate(380deg)}}
.qmdet{margin-top:8px;border:2px dashed var(--line,#2B5274);border-radius:16px;padding:6px 10px}
.qmdet summary{cursor:pointer;font-weight:800;text-align:center}
.qlet{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:6px 0;direction:rtl}
.qlet button{font:700 1.7rem/1 'QHafs','Amiri Quran',serif;min-width:52px;min-height:52px;border:2px solid var(--line,#2B5274);border-radius:14px;cursor:pointer;background:var(--card,#fff);color:inherit}
.qlet button.on{background:#FF6B6B;border-color:#FF6B6B;color:#fff;transform:scale(1.12)}
.qlet .qtg{font:inherit;font-weight:800;font-size:1rem}
.qlcount,.qlhint{font-weight:800;margin-inline-start:6px}
.qlx{color:#E11D48;-webkit-text-stroke:1px #E11D48;text-shadow:0 0 14px rgba(225,29,72,.85),0 0 4px rgba(255,200,0,.9);animation:qlxP 1.1s ease-in-out infinite alternate}
.qlx.hide{color:inherit;-webkit-text-stroke:0;text-shadow:none;animation:none}
.qlq{cursor:pointer;transition:color .15s}.qlq:hover{color:#1E78E0}
.qlq.sel{color:#E11D48;-webkit-text-stroke:1.2px #E11D48;text-shadow:0 0 16px rgba(225,29,72,.9),0 0 5px #FFD24A;animation:qlxP 1s ease-in-out infinite alternate}
.qlq.done{color:#1FA463;-webkit-text-stroke:.6px #1FA463}
.qlz{margin:8px auto 0;max-width:720px;background:#FFF8E6;border:2px dashed #F2C14E;border-radius:18px;padding:10px 14px;text-align:center}
html[lang=en] .qlz{direction:ltr}html[lang=en] .qlz .ans b{display:inline-block;direction:rtl}
.qlz .q{font-weight:900;font-size:1.25rem;color:#7a4b00}
.qlz .ans{font-size:1.35rem;font-weight:900;color:#0F7B5F;margin:6px 0}
.qlz .ans b{font-family:'QHafs','Amiri Quran',serif;font-size:2.2rem;color:#E11D48;margin:0 6px}
.qlz .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:6px}
.qlz .row button{font:inherit;font-weight:800;min-height:48px;padding:0 16px;border-radius:14px;border:2px solid #DCE6F0;background:#fff;cursor:pointer}
.qlz .row .ok{background:#1FA463;border-color:#1FA463;color:#fff}.qlz .row .no{background:#FFF1F0;border-color:#F3B4AE;color:#B42318}
.qlz .sc{font-weight:800;color:#5B6B7C;font-size:.95rem}
@keyframes qlxP{to{text-shadow:0 0 18px rgba(225,29,72,.9),0 0 4px #fff}}
.qcf{font-size:1.25em;line-height:2.1;word-spacing:0}
.qw{cursor:pointer;border-radius:10px;padding:0 .04em;transition:background .2s}
.qw:hover{background:rgba(242,193,78,.25)}
.qw.say{background:#C7F0D8;box-shadow:0 0 0 3px #7FD8A6}
.qw.qe{cursor:default}.qw.qe:hover{background:none}
.qmset{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;font-weight:800;margin:6px 0}
.qmset select{font:inherit;font-weight:700;border:2px solid var(--line,#2B5274);border-radius:12px;padding:2px 8px;min-height:40px;background:var(--card,#fff);color:inherit}
.qtg{font:inherit;font-weight:800;border:2px solid var(--line,#2B5274);border-radius:999px;padding:4px 14px;min-height:40px;cursor:pointer;background:transparent;color:inherit}
.qtg.on{background:var(--gold,#F2C14E);border-color:var(--gold,#F2C14E);color:#1b1b1b}
.qlan{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0;direction:rtl}
.qlan button{border:0;background:transparent;cursor:pointer;display:flex;flex-direction:column;align-items:center;padding:2px 4px;border-radius:14px;color:inherit;font-weight:800}
.qlan img{width:58px;height:76px;object-fit:contain;filter:grayscale(.25) brightness(.9);transition:.3s}
.qlan .lit img{filter:drop-shadow(0 0 10px #FFC53D) drop-shadow(0 0 4px #FFE08A);animation:lanOn .6s cubic-bezier(.3,1.7,.5,1)}
.qlan .cur{background:rgba(242,193,78,.22);outline:2px solid var(--gold,#F2C14E)}
@keyframes lanOn{0%{transform:scale(.6)}70%{transform:scale(1.2)}100%{transform:scale(1)}}
.qay{border-radius:12px;transition:background .3s;padding:0 .1em}
.qay.play{background:#FFF0B8;box-shadow:0 0 0 4px #FFE58A}
.qtext.tj tajweed.ham_wasl,.qtext.tj tajweed.slnt,.qtext.tj tajweed.laam_shamsiyah{color:#AAAAAA}
.qtext.tj tajweed.madda_normal{color:#537FFF}.qtext.tj tajweed.madda_permissible{color:#4050FF}.qtext.tj tajweed.madda_necessary{color:#000EBC}.qtext.tj tajweed.madda_obligatory{color:#2144C1}
.qtext.tj tajweed.qalaqah{color:#DD0008}.qtext.tj tajweed.ikhafa_shafawi{color:#D500B7}.qtext.tj tajweed.ikhafa{color:#9400A8}.qtext.tj tajweed.idgham_shafawi{color:#58B800}
.qtext.tj tajweed.iqlab{color:#26BFFD}.qtext.tj tajweed.idgham_ghunnah{color:#169777}.qtext.tj tajweed.idgham_wo_ghunnah{color:#169200}.qtext.tj tajweed.idgham_mutajanisayn,.qtext.tj tajweed.idgham_mutaqaribayn{color:#A1A1A1}.qtext.tj tajweed.ghunnah{color:#FF7E1E}
.qleg{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;font-size:.85rem;font-weight:700;margin-top:6px}
.qleg i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-inline-end:4px;vertical-align:middle}
.qphase{text-align:center;font-weight:800;font-size:1.25rem;min-height:1.7em;margin:8px 0;color:var(--gold,#C99A2E)}
.qctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.qctl button{font:inherit;font-weight:800;border:2px solid var(--line,#2B5274);border-radius:16px;padding:6px 14px;min-height:50px;cursor:pointer;background:var(--card,#fff);color:inherit}
.qctl .big{background:var(--teal,#2EC4B6);border-color:var(--teal,#2EC4B6);color:#062b28;font-size:1.15rem;min-width:130px}
.qctl .okb{background:#2ECC71;border-color:#2ECC71;color:#06301a}
.qctl .recon{background:#FF6B6B;border-color:#FF6B6B;color:#fff;animation:recP 1s infinite}
@keyframes recP{50%{opacity:.6}}
.qmk{background:#FDE68A;color:#B91C1C;border-radius:8px;padding:0 .08em;box-shadow:0 0 0 3px #F59E0B inset}
.qhid{position:relative;color:transparent;background:linear-gradient(135deg,#FCD34D,#F59E0B);border-radius:10px;cursor:pointer;transition:.25s}
.qhid.peek{color:inherit;background:#FEF3C7}
.qam{color:#B8860B;font-size:.8em;white-space:nowrap;margin:0 .15em}
.qay{display:inline}
.qay .qsnd,.qay .qmn{font:inherit;font-size:.5em;vertical-align:middle;border:0;background:#F3E3B3;color:#6B4E00;border-radius:999px;width:1.9em;height:1.9em;cursor:pointer;margin:0 .1em;padding:0;line-height:1}
.qw{cursor:pointer;border-radius:8px}
.qb{display:inline-block;vertical-align:middle;min-width:2.4em;height:1.35em;border:0;border-bottom:3px solid #C9A227;background:#FFF0C2;border-radius:8px;margin:0 .12em;cursor:pointer;font:inherit;color:#1d6b3a;padding:0 .2em;line-height:1.2;transition:background .2s}
.qb.sel{background:#FFE08A;box-shadow:0 0 0 3px #F5B942;animation:qpulse 1s infinite}
.qb.ok{background:#DDF5E5;border-bottom-color:#2ECC71;cursor:default;animation:none}
.qb.no{background:#FFD9D4;border-bottom-color:#E74C3C}
@keyframes qpulse{50%{box-shadow:0 0 0 6px rgba(245,185,66,.35)}}
.qpool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:rtl;margin-top:12px;min-height:60px}
.qchip{font:400 calc(1.55rem * var(--qz,1))/1.7 ${FONT};background:#FFFDF7;color:#13303F;border:3px solid #E2B85C;border-radius:14px;padding:0 14px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 3px 0 rgba(0,0,0,.18)}
.qchip.used{visibility:hidden}
.qghost{position:fixed;z-index:9999;pointer-events:none;opacity:.9;transform:translate(-50%,-60%) scale(1.08)}
.qmean{font:500 .95rem/1.7 var(--f-ui);background:rgba(0,0,0,.18);border-radius:12px;padding:8px 12px;margin-top:8px;text-align:start}
.qmean .en{direction:ltr;font-family:var(--f-en);display:block;margin-top:4px}
.qboard{position:relative;margin:0 auto;touch-action:none}
.qboard canvas{position:absolute;inset:0;display:block}
.qwrap{background:#FFFBF0;border-radius:16px;border:3px double #C9A227;overflow:auto;max-height:70vh;direction:ltr;-webkit-overflow-scrolling:touch}
.qhint{text-align:center;font-size:.9rem;color:var(--muted);margin-top:4px}
.qfx{position:absolute;pointer-events:none}
/* 🎈 balloons (young students) */
.qbsky{position:relative;height:clamp(300px,46vh,460px);border-radius:20px;overflow:hidden;background:linear-gradient(#CFEAFF,#F2FAFF);border:3px solid #fff;box-shadow:inset 0 0 0 2px #DCE6F0;margin-top:10px;direction:rtl}
.qbal{position:absolute;bottom:-170px;min-width:112px;min-height:112px;padding:22px 16px 26px;border:0;border-radius:50% 50% 48% 48%/58% 58% 42% 42%;color:#fff;font:400 calc(1.5rem * var(--qz,1))/1.4 ${FONT};cursor:pointer;
  background:radial-gradient(circle at 32% 28%,#ffffffaa 0 10%,transparent 11%),var(--c);box-shadow:inset -8px -10px 0 rgba(0,0,0,.12);animation:qbUp var(--d) linear infinite;animation-delay:var(--dl);text-shadow:0 1px 2px rgba(0,0,0,.3)}
.qbal:after{content:'';position:absolute;left:50%;bottom:-38px;width:2px;height:38px;background:#9AA9B8}
.qbal.pop{animation:qbPop .35s ease-out forwards!important}
.qbal.no{animation-play-state:paused;filter:saturate(.4)}
@keyframes qbUp{0%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(calc(-1 * clamp(300px,46vh,460px) * .6)) rotate(3deg)}100%{transform:translateY(calc(-1 * clamp(300px,46vh,460px) - 170px)) rotate(-3deg)}}
@keyframes qbPop{to{transform:scale(1.8);opacity:0}}
/* 🃏 memory cards (older students) */
.qmgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin-top:10px;direction:rtl;perspective:900px}
.qmc{position:relative;min-height:110px;border:0;padding:0;background:none;cursor:pointer;transform-style:preserve-3d;transition:transform .45s}
.qmc .f,.qmc .b{position:absolute;inset:0;border-radius:16px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;padding:8px;box-sizing:border-box}
.qmc .b{background:linear-gradient(135deg,var(--acc,#1E78E0),color-mix(in srgb,var(--acc,#1E78E0) 55%,#fff));color:#fff;font-size:38px;box-shadow:0 4px 0 rgba(0,0,0,.15)}
.qmc .f{background:#FFFDF7;border:3px solid #E2B85C;transform:rotateY(180deg);font:400 calc(1.25rem * var(--qz,1))/1.7 ${FONT};color:#13303F;text-align:center}
.qmc.up{transform:rotateY(180deg)}.qmc.got .f{border-color:#1FA463;background:#EFFBF4}.qmc.got{cursor:default}`;
  const ZK = 'tq-qzoom';
  let zoom = 1; try{ zoom = +localStorage.getItem(ZK) || 1; }catch(_){}
  const setZoom = z => { zoom = Math.max(.7, Math.min(2.2, Math.round(z * 10) / 10)); try{ localStorage.setItem(ZK, zoom); }catch(_){} return zoom; };
  const nameAr = s => (window.TQQ ? TQQ.nameOf(s, 'ar') : 'سورة ' + s), nameEn = s => (window.TQQ ? TQQ.nameOf(s, 'en') : 'Surah ' + s);
  const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const letters = t => String(t).replace(/[^ء-يٱ]/g, '');
  const bare = t => letters(t).replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');

  /* ---- the text (cached) ---- */
  const cache = {};
  function ayah(s, a){
    const k = s + ':' + a;
    if(!cache[k]) cache[k] = fetch(API + 'verses/by_key/' + k + '?words=true&word_fields=text_uthmani&translations=20').then(r => r.json()).then(j => {
      const v = j.verse, W = [];
      (v.words || []).forEach(w => {
        if(w.char_type_name !== 'word') return;
        const t = w.text_uthmani || w.text;
        if(!letters(t) && W.length){ W[W.length - 1].t += ' ' + t; return; }   /* a pause sign on its own joins the word before it */
        W.push({t, au: w.audio_url, m: (w.translation || {}).text || ''});
      });
      const tr = ((v.translations || [])[0] || {}).text || '';
      return {s, n: a, words: W, en: tr.replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/<[^>]+>/g, '')};
    });
    return cache[k];
  }
  const mus = t => window.TQFix ? TQFix.mus(t) : t;   /* for text shown in the QHafs font only (.qhf, .qlz b): assets/tq-fix.js */
  const range = (s, from, to) => { const out = []; for(let a = from; a <= to; a++) out.push(ayah(s, a)); return Promise.all(out); };
  const tafs = {};
  const meaning = (s, a) => tafs[s + ':' + a] = tafs[s + ':' + a] || fetch(API + 'tafsirs/16/by_ayah/' + s + ':' + a).then(r => r.json()).then(j => String((j.tafsir || {}).text || '').replace(/<[^>]+>/g, ''));
  const hasAyah = (s, a) => !window.TQQ || a <= TQQ.ayat[s - 1];

  /* word audio / ayah audio, one at a time */
  let au = null;
  const sound = url => { try{ if(window.TQFX && TQFX.muted) return; if(au) au.pause(); au = new Audio(url); au.play().catch(() => {}); }catch(_){} };
  const sayWord = w => w && w.au && sound(WBW + w.au);
  const sayAyah = (s, a) => { if(window.TQFX && TQFX.ayah) TQFX.ayah(s, a); };
  /* a sparkle at a place on the page (TQFX.ok needs an element) */
  const fxAt = (fn, host, x, y, w, h) => { const d = document.createElement('div'); d.className = 'qfx'; d.style.cssText += 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px';
    host.appendChild(d); try{ fn(d); }catch(_){} setTimeout(() => d.remove(), 900); };

  function ext(C){
    const {g, T, L, E, ok, bad, shuffle} = C;
    if(!document.getElementById('tqQuranCss')){ const st = document.createElement('style'); st.id = 'tqQuranCss'; st.textContent = CSS; document.head.appendChild(st); }
    const loading = x => { g.innerHTML = '<div class="card">' + C.head(x) + '<div class="qhint">⏳ ' + L('بيجهّز الآيات…', 'Getting the ayat ready…') + '</div></div>'; };
    const failed = x => { g.innerHTML = '<div class="card">' + C.head(x) + '<div class="qhint">⚠️ ' + L('لم تُحمَّل الآيات. تأكد من الإنترنت وحاول مرة أخرى.', 'The ayat did not load. Check the internet and try again.') + '</div><div class="row"><button class="btn" data-rt>' + L('حاول مرة أخرى', 'Try again') + '</button></div></div>';
      g.querySelector('[data-rt]').onclick = () => C.redraw(); };
    const ref = x => '<div class="qhint" style="font-weight:800;color:var(--gold)">' + (E() ? 'Surah ' + nameEn(x.s) + ': ' + (x.to > x.from ? 'ayat ' + x.from + ' to ' + x.to : 'ayah ' + x.from) : 'سورة ' + nameAr(x.s) + ': ' + (x.to > x.from ? 'الآيات من ' + arNum(x.from) + ' إلى ' + arNum(x.to) : 'الآية ' + arNum(x.from))) + '</div>';
    const zoomBtns = '<button type="button" data-z="-1" title="' + L('صغّر', 'Smaller') + '">🔍−</button><button type="button" data-z="1" title="' + L('كبّر', 'Bigger') + '">🔍+</button>';
    const bindMeaning = (root, s) => root.querySelectorAll('[data-mn]').forEach(b => b.onclick = async () => {
      const a = +b.dataset.mn, box = root.querySelector('[data-mbox="' + a + '"]'); if(!box) return;
      if(!box.hidden){ box.hidden = true; return; }
      box.hidden = false; box.innerHTML = '⏳';
      let ar = ''; try{ ar = await meaning(s, a); }catch(_){}
      const v = await ayah(s, a);
      box.innerHTML = '<b>' + L('المعنى', 'Meaning') + ' (' + arNum(a) + '):</b> ' + (ar || '—') + (v.en ? '<span class="en">' + v.en + '</span>' : '');
    });

    /* ================= أكمل الآية ================= */
    function qfill(x, i){
      const my = C.state.gen, R = x.rounds || 3, PCT = [0, .2, .35, .5];
      let r = 0, right = 0, A = null, extra = [], level = Math.max(1, Math.min(3, x.level || 1));
      loading(x);
      const lo = Math.max(1, x.from - 3), hi = x.to + 3;
      Promise.all([range(x.s, x.from, x.to), Promise.all([...Array(hi - lo + 1)].map((_, k) => lo + k).filter(a => (a < x.from || a > x.to) && hasAyah(x.s, a)).map(a => ayah(x.s, a).catch(() => null)))])
        .then(([a, o]) => { if(my !== C.state.gen) return; A = a; extra = [].concat(...o.filter(Boolean).map(v => v.words)); round(); })
        .catch(() => { if(my === C.state.gen) failed(x); });
      function round(){
        if(my !== C.state.gen) return;
        if(r >= R) return C.endCard(x, i, right, R);
        const lv = Math.min(3, level + r);
        /* blanks: words with 2+ letters, spread over the ayat */
        const all = []; A.forEach((v, ai) => v.words.forEach((w, wi) => { if(letters(w.t).length >= 2) all.push([ai, wi]); }));
        const n = Math.max(2, Math.min([0, 6, 9, 12][lv], Math.round(all.length * PCT[lv]))), pick = shuffle(all).slice(0, n);
        const B = {}; pick.forEach(p => B[p[0] + ':' + p[1]] = {ai: p[0], wi: p[1], w: A[p[0]].words[p[1]], done: false});
        const keys = Object.keys(B).sort((p, q) => { const a = p.split(':').map(Number), b = q.split(':').map(Number); return a[0] - b[0] || a[1] - b[1]; });
        const ans = new Set(keys.map(k => bare(B[k].w.t))), seen = new Set();
        const dis = shuffle(extra.filter(w => letters(w.t).length >= 2 && !ans.has(bare(w.t)) && !seen.has(bare(w.t)) && seen.add(bare(w.t)))).slice(0, x.distract == null ? Math.min(4, 1 + lv) : x.distract);
        const cards = shuffle(keys.map(k => ({w: B[k].w, real: true})).concat(dis.map(w => ({w, real: false}))));
        let sel = keys[0], miss = 0; const wrongs = [];
        const draw = () => {
          g.innerHTML = '<div class="card">' + C.head(x) + ref(x) +
            '<div class="qtool">' + [1, 2, 3].map(l => '<button type="button" data-lv="' + l + '" class="' + (l === lv ? 'on' : '') + '">' + [L('سهل', 'Easy'), L('متوسط', 'Medium'), L('صعب', 'Hard')][l - 1] + '</button>').join('') +
            '<button type="button" data-new>🔀 ' + L('فراغات أخرى', 'Other blanks') + '</button>' + zoomBtns + '</div>' +
            '<div class="qpaper"><div class="qtext" style="--qz:' + zoom + '">' + A.map((v, ai) => '<span class="qay">' + v.words.map((w, wi) => { const b = B[ai + ':' + wi];
              return b ? '<button type="button" class="qb' + (b.done ? ' ok' : '') + (!b.done && sel === ai + ':' + wi ? ' sel' : '') + '" data-b="' + ai + ':' + wi + '" style="min-width:' + Math.max(2.2, letters(w.t).length * .62) + 'em">' + (b.done ? w.t : '') + '</button>'
                : '<span class="qw" data-w="' + ai + ':' + wi + '">' + w.t + '</span>'; }).join(' ') +
              ' <span class="qam">﴿' + arNum(v.n) + '﴾</span><button type="button" class="qsnd" data-sa="' + v.n + '" title="' + L('اسمع الآية', 'Listen') + '">🔊</button><button type="button" class="qmn" data-mn="' + v.n + '" title="' + L('المعنى', 'Meaning') + '">📖</button></span> ').join('') + '</div>' +
              A.map(v => '<div class="qmean" data-mbox="' + v.n + '" hidden></div>').join('') + '</div>' +
            C.help({ar: '👆 اضغط على الفراغ ثم على الكلمة المناسبة (أو اسحب الكلمة إلى الفراغ). انتبه: هناك كلمات ليست من الآيات!', en: '👆 Tap a blank, then the right word (or drag the word to the blank). Careful: some words are NOT in the ayat!'}) +
            '<div class="qpool" style="--qz:' + zoom + '">' + cards.map((c, k) => '<div class="qchip' + (c.used ? ' used' : '') + '" data-c="' + k + '">' + c.w.t + '</div>').join('') + '</div>' +
            '<div class="fb" data-fb></div>' + C.meta(r, R, right) + '</div>';
          bind();
        };
        const fb = t => { const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = t; };
        function place(k, key){
          const c = cards[k], b = B[key]; if(!c || c.used || !b || b.done) return;
          const el = g.querySelector('[data-b="' + key + '"]'), ch = g.querySelector('[data-c="' + k + '"]');
          if(bare(c.w.t) === bare(b.w.t)){
            b.done = true; c.used = true; sel = keys.find(q => !B[q].done) || null;
            draw(); const nb = g.querySelector('[data-b="' + key + '"]'); ok(nb); setTimeout(() => sayWord(b.w), 380);
            fb('✅ ' + L('أحسنت!', 'Great job!'));
            if(keys.every(q => B[q].done)){
              if(!miss) right++;
              C.mark('🧩 ' + L('أكمل', 'Fill') + ': ' + nameAr(x.s) + ' ' + x.from + '–' + x.to + ' (' + keys.length + ' ' + L('فراغ', 'blanks') + ')', miss ? 'غلط في: ' + wrongs.join('، ') : 'كله صح من أول مرة', !miss);
              fb(miss ? '👍 ' + L('انتهيت! راجع الكلمات التي أخطأت فيها.', 'Done! Review the words you missed.') : '🌟 ' + L('ممتاز! من غير ولا غلطة', 'Excellent! No mistakes'));
              setTimeout(() => { if(my !== C.state.gen) return; r++; round(); }, 1600);
            }
          } else {
            miss++; wrongs.push(c.w.t + ' ← ' + b.w.t);
            if(ch) bad(ch); if(el){ el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 700); }
            fb('❌ ' + (c.real ? L('هذه الكلمة من الآيات لكن مكانها ليس هنا. استمع إلى الآية 🔊 وحاول.', 'This word is in the ayat, but not here. Listen 🔊 and try.') : L('هذه الكلمة ليست في الآيات أبدًا! 🙂', 'This word is not in the ayat at all! 🙂')));
          }
        }
        function bind(){
          g.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { level = +b.dataset.lv - r; level = Math.max(1 - r, level); round(); });
          g.querySelector('[data-new]').onclick = () => round();
          g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); draw(); });
          g.querySelectorAll('[data-sa]').forEach(b => b.onclick = () => sayAyah(x.s, +b.dataset.sa));
          bindMeaning(g, x.s);
          g.querySelectorAll('[data-w]').forEach(s => s.onclick = () => { const p = s.dataset.w.split(':').map(Number); sayWord(A[p[0]].words[p[1]]); });
          g.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const k = b.dataset.b; if(B[k].done){ sayWord(B[k].w); return; } sel = k; g.querySelectorAll('.qb.sel').forEach(y => y.classList.remove('sel')); b.classList.add('sel'); if(window.TQFX && TQFX.tap) TQFX.tap(); });
          /* a card: tap = into the chosen blank; drag = into the blank it is dropped on */
          g.querySelectorAll('[data-c]').forEach(ch => {
            ch.onpointerdown = e => {
              if(cards[+ch.dataset.c].used) return;
              e.preventDefault(); const k = +ch.dataset.c, x0 = e.clientX, y0 = e.clientY; let gh = null;
              const mv = ev => { if(!gh && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8){ gh = ch.cloneNode(true); gh.classList.add('qghost'); document.body.appendChild(gh); ch.style.opacity = '.35'; }
                if(gh){ gh.style.left = ev.clientX + 'px'; gh.style.top = ev.clientY + 'px'; } };
              const up = ev => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
                if(gh){ gh.remove(); ch.style.opacity = ''; const t = document.elementFromPoint(ev.clientX, ev.clientY), b = t && t.closest && t.closest('[data-b]'); if(b && !B[b.dataset.b].done) place(k, b.dataset.b); }
                else{ const tgt = sel && !B[sel].done ? sel : keys.find(q => !B[q].done); if(tgt) place(k, tgt); } };
              addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
            };
          });
        }
        draw();
      }
    }

    /* ================= اكتب الآية ================= */
    function qwrite(x, i){
      const my = C.state.gen, mode = x.mode || 'trace';
      const passes = mode === 'both' ? ['trace', 'memory'] : [mode];
      let A = null, pi = 0, ai = 0, right = 0, color = '#C0392B', width = 1, finger = false, penSeen = false;
      const total = passes.length * (x.to - x.from + 1);
      loading(x);
      range(x.s, x.from, x.to).then(a => { if(my !== C.state.gen) return; A = a; return (document.fonts && document.fonts.load ? Promise.all([document.fonts.load('40px "Amiri Quran"', 'بِسْمِ'), document.fonts.load('40px "Amiri"', 'بِسْمِ')]) : null); })
        .then(() => { if(my === C.state.gen && A) start(); }).catch(() => { if(my === C.state.gen) failed(x); });
      let W = [], cur = 0, strokes = [], miss = 0, lay = null, peek = false, wrongs = [];
      function start(){
        if(my !== C.state.gen) return;
        if(pi >= passes.length) return C.endCard(x, i, right, total);
        if(ai >= A.length){ pi++; ai = 0; return start(); }
        W = A[ai].words.map(w => ({w, ink: null})); cur = 0; strokes = []; miss = 0; peek = false; wrongs = [];
        shell();
      }
      const mem = () => passes[pi] === 'memory';
      function shell(){
        const v = A[ai];
        g.innerHTML = '<div class="card">' + C.head(x) + ref(x) +
          '<div class="qhint" style="font-size:1rem;color:var(--ink)">' + (mem() ? '🧠 ' + L('اكتب من حفظك', 'Write from memory') : '✍️ ' + L('اكتب فوق الكلمة الباهتة', 'Write over the faded word')) + ' — ' + L('آية', 'Ayah') + ' ' + (E() ? v.n : arNum(v.n)) +
          ' <button type="button" class="play" style="min-height:36px;padding:2px 10px" data-sa>🔊</button> <button type="button" class="play" style="min-height:36px;padding:2px 10px" data-mn="' + v.n + '">📖</button></div>' +
          '<div class="qmean" data-mbox="' + v.n + '" hidden></div>' +
          '<div class="qtool">' + ['#C0392B', '#1F5FAD', '#1E8449', '#222'].map(c => '<button type="button" class="sw' + (c === color ? ' on' : '') + '" data-col="' + c + '" style="background:' + c + '" aria-label="color"></button>').join('') +
            [[.7, '—'], [1, '━'], [1.5, '▬']].map(w => '<button type="button" data-wd="' + w[0] + '" class="' + (w[0] === width ? 'on' : '') + '">' + w[1] + '</button>').join('') +
            '<button type="button" data-undo title="' + L('تراجع', 'Undo') + '">↶</button><button type="button" data-clr title="' + L('امسح الكلمة', 'Clear the word') + '">🧽</button>' + zoomBtns +
            '<button type="button" data-fg class="' + (finger ? 'on' : '') + '">✋ ' + L('الكتابة بالصباع', 'Write with the finger') + '</button></div>' +
          '<div class="qwrap" data-wrap><div class="qboard" data-board><canvas data-bg></canvas><canvas data-ink></canvas></div></div>' +
          '<div class="qhint" data-pen>' + (penSeen && !finger ? L('وضع القلم يعمل، فإذا استندت يدك على الشاشة فلن تكتب.', 'A pen is in use, so a hand resting on the page does not write.') : '') + '</div>' +
          '<div class="row" data-acts></div><div class="fb" data-fb></div>' + C.meta(pi * A.length + ai, total, right) + '</div>';
        const $ = s => g.querySelector(s);
        $('[data-sa]').onclick = () => sayAyah(x.s, v.n); bindMeaning(g, x.s);
        g.querySelectorAll('[data-col]').forEach(b => b.onclick = () => { color = b.dataset.col; g.querySelectorAll('[data-col]').forEach(y => y.classList.toggle('on', y === b)); paint(); });
        g.querySelectorAll('[data-wd]').forEach(b => b.onclick = () => { width = +b.dataset.wd; g.querySelectorAll('[data-wd]').forEach(y => y.classList.toggle('on', y === b)); });
        $('[data-undo]').onclick = () => { strokes.pop(); peek = false; paint(); acts(); };
        $('[data-clr]').onclick = () => { strokes = []; peek = false; paint(); acts(); };
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); layout(); });
        $('[data-fg]').onclick = () => { finger = !finger; $('[data-fg]').classList.toggle('on', finger); penNote(); };
        layout(); pen(); acts();
      }
      const penNote = () => { const p = g.querySelector('[data-pen]'); if(p) p.textContent = penSeen && !finger ? L('وضع القلم يعمل، فإذا استندت يدك على الشاشة فلن تكتب.', 'A pen is in use, so a hand resting on the page does not write.') : ''; };
      const fb = t => { const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = t; };
      function acts(){
        const a = g.querySelector('[data-acts]'); if(!a) return;
        if(mem()){
          a.innerHTML = !peek ? '<button class="btn" data-peek>👁 ' + L('قارن بالمصحف', 'Compare') + '</button>' :
            '<button class="btn" style="background:var(--ok);color:#073" data-yes>✓ ' + L('كتبتها صح', 'I got it right') + '</button><button class="btn" style="background:var(--bad);color:#4a0d06" data-no>✗ ' + L('غلطت', 'I got it wrong') + '</button>';
          const p = a.querySelector('[data-peek]'); if(p) p.onclick = () => { if(!strokes.length){ fb(L('اكتب الكلمة الأول ✍️', 'Write the word first ✍️')); return; } peek = true; paint(); acts(); };
          const y = a.querySelector('[data-yes]'); if(y) y.onclick = () => accept();
          const n = a.querySelector('[data-no]'); if(n) n.onclick = () => { miss++; wrongs.push(W[cur].w.t); bad(n); strokes = []; peek = false; fb('💪 ' + L('انظر إلى الكلمة واكتبها مرة أخرى', 'Look at the word and write it again')); W[cur].show = true; paint(); acts(); };
        } else {
          a.innerHTML = '<button class="btn" data-chk>✓ ' + L('أكملت الكلمة', 'Word done') + '</button>';
          a.querySelector('[data-chk]').onclick = () => check(true);
        }
      }
      /* ---- layout: the ayah drawn on canvas, word by word, right to left ---- */
      function layout(){
        const wrap = g.querySelector('[data-wrap]'), board = g.querySelector('[data-board]'); if(!wrap) return;
        const fs = Math.round(44 * zoom), lh = fs * 2.3, pad = fs * .5, Wd = Math.max(wrap.clientWidth - 6, 280) * Math.max(1, zoom * .9);
        const c = document.createElement('canvas').getContext('2d'); c.font = fs + 'px ' + FONT; c.direction = 'rtl';
        const gap = fs * .45; let xr = Wd - pad, line = 0; const pos = [];
        W.forEach((o, k) => { const m = c.measureText(o.w.t), w = Math.ceil(m.width);
          if(xr - w < pad && xr < Wd - pad - 1){ line++; xr = Wd - pad; }
          pos.push({x: xr - w, y: pad + line * lh, w, h: lh}); xr -= w + gap; });
        /* the ayah number after the last word */
        const nm = '﴿' + arNum(A[ai].n) + '﴾', nw = c.measureText(nm).width;
        if(xr - nw < pad){ line++; xr = Wd - pad; }
        const H = pad * 2 + (line + 1) * lh;
        lay = {fs, lh, pos, Wd, H, num: {t: nm, x: xr - nw, y: pad + line * lh}};
        board.style.width = Wd + 'px'; board.style.height = H + 'px';
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        board.querySelectorAll('canvas').forEach(cv => { cv.width = Wd * dpr; cv.height = H * dpr; cv.style.width = Wd + 'px'; cv.style.height = H + 'px'; cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
        paint();
        const p = pos[cur]; if(p) wrap.scrollTo({left: Math.max(0, p.x - wrap.clientWidth / 2), top: Math.max(0, p.y - 20), behavior: 'smooth'});
      }
      const word = (ctx, o, p, fill, a) => { ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.font = lay.fs + 'px ' + FONT; ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = fill; ctx.fillText(o.w.t, p.x + p.w, p.y + lay.lh * .62); ctx.restore(); };
      /* his strokes are stored relative to the word's box and font size, so they survive a zoom */
      const toAbs = (pt, p) => [p.x + p.w - pt[0] * lay.fs, p.y + pt[1] * lay.fs, pt[2]];
      const drawStroke = (ctx, s, p) => { const pts = s.pts.map(q => toAbs(q, p)); ctx.save(); ctx.strokeStyle = s.c; ctx.lineCap = ctx.lineJoin = 'round';
        for(let k = 1; k < pts.length; k++){ ctx.lineWidth = s.w / 10 * lay.fs * .075 * (.6 + .8 * (pts[k][2] == null ? .5 : pts[k][2])); ctx.beginPath(); ctx.moveTo(pts[k - 1][0], pts[k - 1][1]); ctx.lineTo(pts[k][0], pts[k][1]); ctx.stroke(); }
        if(pts.length === 1){ ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], s.w / 10 * lay.fs * .05, 0, 7); ctx.fill(); }
        ctx.restore(); };
      function paint(){
        if(!lay) return;
        const bg = g.querySelector('[data-bg]'), ink = g.querySelector('[data-ink]'); if(!bg) return;
        const b = bg.getContext('2d'), k = ink.getContext('2d');
        b.clearRect(0, 0, lay.Wd, lay.H); k.clearRect(0, 0, lay.Wd, lay.H);
        b.strokeStyle = '#EADBB0'; b.lineWidth = 1;   /* writing lines */
        for(let y = lay.fs * .5 + lay.lh * .62 + lay.fs * .12; y < lay.H; y += lay.lh){ b.beginPath(); b.moveTo(lay.fs * .3, y); b.lineTo(lay.Wd - lay.fs * .3, y); b.stroke(); }
        W.forEach((o, n) => { const p = lay.pos[n];
          if(o.ink){ o.ink.forEach(s => drawStroke(b, s, p)); return; }
          if(n === cur){ b.save(); b.fillStyle = 'rgba(245,185,66,.16)'; b.strokeStyle = '#F5B942'; b.lineWidth = 2; b.setLineDash([6, 5]);
            const r = [p.x - lay.fs * .2, p.y + lay.fs * .15, p.w + lay.fs * .4, lay.lh - lay.fs * .3]; b.fillRect(...r); b.strokeRect(...r); b.restore(); }
          if(!mem() || o.show) word(b, o, p, '#1d1d1d', n === cur ? .38 : .2);
          else if(n === cur && peek) word(b, o, p, '#1E8449', .45);
          else if(n !== cur){ b.save(); b.strokeStyle = '#D9C48A'; b.setLineDash([3, 4]); b.strokeRect(p.x, p.y + lay.lh * .3, p.w, lay.lh * .45); b.restore(); }
        });
        b.save(); b.font = Math.round(lay.fs * .8) + 'px ' + FONT; b.fillStyle = '#B8860B'; b.textAlign = 'left'; b.direction = 'rtl'; b.fillText(lay.num.t, lay.num.x, lay.num.y + lay.lh * .62); b.restore();
        const p = lay.pos[cur]; if(p) strokes.forEach(s => drawStroke(k, s, p));
      }
      /* ---- the pen ---- */
      function pen(){
        const cv = g.querySelector('[data-ink]'), wrap = g.querySelector('[data-wrap]'); if(!cv) return;
        let s = null, pan = null, tmr = null;
        const local = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * lay.Wd / r.width, (e.clientY - r.top) * lay.H / r.height]; };
        cv.onpointerdown = e => {
          if(e.pointerType === 'pen' && !penSeen){ penSeen = true; penNote(); }
          if(e.pointerType === 'touch' && penSeen && !finger){ pan = [e.clientX, e.clientY, wrap.scrollLeft, wrap.scrollTop]; return; }   /* the resting hand: move the page, do not write */
          if(e.pointerType === 'touch' && !penSeen && !finger && !e.isPrimary) return;
          if(cur >= W.length) return;
          clearTimeout(tmr); e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(_){}
          const p = lay.pos[cur], q = local(e);
          s = {c: color, w: width * 10, id: e.pointerId, pts: [[(p.x + p.w - q[0]) / lay.fs, (q[1] - p.y) / lay.fs, e.pressure || .5]]};
          strokes.push(s); paint();
        };
        cv.onpointermove = e => {
          if(pan && e.pointerType === 'touch'){ wrap.scrollLeft = pan[2] - (e.clientX - pan[0]); wrap.scrollTop = pan[3] - (e.clientY - pan[1]); return; }
          if(!s || e.pointerId !== s.id) return; e.preventDefault();
          const p = lay.pos[cur], ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
          (ev.length ? ev : [e]).forEach(x2 => { const q = local(x2); s.pts.push([(p.x + p.w - q[0]) / lay.fs, (q[1] - p.y) / lay.fs, x2.pressure || .5]); });
          const k = cv.getContext('2d'); k.clearRect(0, 0, lay.Wd, lay.H); strokes.forEach(st => drawStroke(k, st, p));
        };
        const end = e => { if(pan && e.pointerType === 'touch'){ pan = null; return; } if(!s || e.pointerId !== s.id) return; s = null;
          if(!mem()) tmr = setTimeout(() => check(false), 750); else acts(); };
        cv.onpointerup = end; cv.onpointercancel = end;
      }
      /* ---- does the ink follow the letters? glyph and ink drawn small, then compared ---- */
      function score(){
        const p = lay.pos[cur], o = W[cur], sc = .5, mg = lay.fs * .7;
        const w = Math.ceil((p.w + mg * 2) * sc), h = Math.ceil((lay.lh + mg) * sc), ox = p.x - mg, oy = p.y - mg / 2;
        const mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x2 = c.getContext('2d'); x2.setTransform(sc, 0, 0, sc, -ox * sc, -oy * sc); return [c, x2]; };
        const [gc, gx] = mk(), [dc, dx] = mk(), [ic, ix] = mk(), [jc, jx] = mk();
        word(gx, o, p, '#000');
        dx.font = gx.font = lay.fs + 'px ' + FONT; word(dx, o, p, '#000');
        dx.save(); dx.font = lay.fs + 'px ' + FONT; dx.direction = 'rtl'; dx.textAlign = 'right'; dx.lineWidth = lay.fs * .3; dx.lineJoin = 'round'; dx.strokeStyle = '#000'; dx.strokeText(o.w.t, p.x + p.w, p.y + lay.lh * .62); dx.restore();
        const thick = lay.fs * .18;
        const inkPath = (x2, lw) => strokes.forEach(st => { const pts = st.pts.map(q => toAbs(q, p)); x2.save(); x2.strokeStyle = '#000'; x2.fillStyle = '#000'; x2.lineCap = x2.lineJoin = 'round'; x2.lineWidth = lw;
          x2.beginPath(); pts.forEach((q, k) => k ? x2.lineTo(q[0], q[1]) : x2.moveTo(q[0], q[1])); if(pts.length === 1) x2.arc(pts[0][0], pts[0][1], lw / 2, 0, 7); x2.stroke(); x2.restore(); });
        inkPath(ix, lay.fs * .06); inkPath(jx, lay.fs * .06 + thick * 2);
        const G = gx.getImageData(0, 0, w, h).data, D = dx.getImageData(0, 0, w, h).data, I = ix.getImageData(0, 0, w, h).data, J = jx.getImageData(0, 0, w, h).data;
        let g1 = 0, cov = 0, i1 = 0, prec = 0;
        for(let k = 3; k < G.length; k += 4){ if(G[k] > 110){ g1++; if(J[k] > 60) cov++; } if(I[k] > 60){ i1++; if(D[k] > 60) prec++; } }
        /* ink far from the word (outside its box) also counts against him */
        let all = 0, out = 0; strokes.forEach(st => st.pts.forEach(q => { const a = toAbs(q, p); all++; if(a[0] < ox || a[0] > ox + w / sc || a[1] < oy || a[1] > oy + h / sc) out++; }));
        const o2 = all ? out / all : 0;
        return {cov: g1 ? cov / g1 : 0, prec: (i1 ? prec / i1 : 0) * (1 - o2), ink: g1 ? i1 / g1 : 0, out: o2};
      }
      function check(force){
        if(mem() || cur >= W.length || !strokes.length){ if(force && !strokes.length) fb(L('اكتب الكلمة الأول ✍️', 'Write the word first ✍️')); return; }
        const r = score();
        if(r.cov >= .55 && r.prec >= .6) return accept();
        if(force || r.out > .4 || (r.prec < .5 && r.ink > .35) || r.ink > 2.6){
          miss++; wrongs.push(W[cur].w.t);
          const p = lay.pos[cur], b = g.querySelector('[data-board]');
          fxAt(bad, b, p.x, p.y, p.w, lay.lh); strokes = []; paint();
          fb('❌ ' + (r.prec < .5 ? L('امشِ على حروف الكلمة الباهتة تمامًا 🙂', 'Follow the letters of the faded word 🙂') : L('أكمل حروف الكلمة كلها ونقاطها', 'Finish all the letters and dots')));
        }
      }
      function accept(){
        const o = W[cur], p = lay.pos[cur], b = g.querySelector('[data-board]');
        o.ink = strokes; strokes = []; peek = false;
        fxAt(ok, b, p.x, p.y, p.w, lay.lh); setTimeout(() => sayWord(o.w), 380);
        fb('✅ ' + L('أحسنت!', 'Great job!'));
        cur++; paint(); acts();
        const wrap = g.querySelector('[data-wrap]'), q = lay.pos[cur]; if(q && wrap) wrap.scrollTo({left: Math.max(0, q.x - wrap.clientWidth / 2), top: Math.max(0, q.y - 20), behavior: 'smooth'});
        if(cur >= W.length) done();
      }
      function done(){
        const v = A[ai], good = miss <= 1; if(good) right++;
        C.mark((mem() ? '🧠 ' : '✍️ ') + L('كتابة', 'Writing') + ': ' + nameAr(x.s) + ' ' + v.n + (mem() ? ' (من الحفظ)' : ''), miss ? 'غلط في: ' + wrongs.join('، ') : 'كله صح', good);
        /* the picture of his handwriting goes with the homework */
        const bg = g.querySelector('[data-bg]');
        try{ if(bg && TQHW.image) bg.toBlob(bl => bl && TQHW.image(bl, '✍️ ' + nameAr(x.s) + ' ' + v.n + (mem() ? ' (من الحفظ)' : '')), 'image/png'); }catch(_){}
        fb(good ? '🌟 ' + L('ممتاز! أكملت الآية', 'Excellent! Ayah done') : '👍 ' + L('أكملت الآية', 'Ayah done'));
        const a = g.querySelector('[data-acts]'); if(a) a.innerHTML = '<button class="btn" data-go>' + L('التالية ⬅', 'Next ➜') + '</button>';
        a.querySelector('[data-go]').onclick = () => { ai++; start(); };
        if(window.TQFX) TQFX.win();
      }
    }

    /* ================= رتّب الآية ================= */
    /* {t:'qorder', s, from, to}: the words of each ayah (long ayat in parts of ≤ 8 words) are shuffled; tap them in order. */
    function qorder(x, i){
      const my = C.state.gen; let A = null, R = [], r = 0, right = 0;
      loading(x);
      range(x.s, x.from, x.to).then(a => { if(my !== C.state.gen) return; A = a;
        /* short ayat are joined (≥ 5 words a round); long ones are cut in parts of ≤ 8 words */
        let grp = [];
        const flush = () => { if(!grp.length) return; const v = grp[grp.length - 1]; R.push({v, vs: grp.slice(), part: [].concat(...grp.map(g2 => g2.words)), pre: [], last: true}); grp = []; };
        a.forEach(v => { const w = v.words;
          if(w.length > 8){ flush(); const n = Math.ceil(w.length / 8), sz = Math.ceil(w.length / n); for(let k = 0; k < w.length; k += sz) R.push({v, part: w.slice(k, k + sz), pre: w.slice(0, k), last: k + sz >= w.length}); return; }
          grp.push(v); if(grp.reduce((t, g2) => t + g2.words.length, 0) >= 5) flush(); });
        flush();
        round(); }).catch(() => { if(my === C.state.gen) failed(x); });
      function round(){
        if(my !== C.state.gen) return;
        if(r >= R.length) return C.endCard(x, i, right, R.length);
        const it = R[r], cards = shuffle(it.part.map((w, k) => ({w, k}))); let got = 0, miss = 0;
        const draw = () => {
          g.innerHTML = '<div class="card">' + C.head(x) + ref(x) + '<div class="qtool">' + zoomBtns + '<button type="button" data-sa>🔊 ' + L('اسمع الآية', 'Listen') + '</button><button type="button" data-mn="' + it.v.n + '">📖</button></div>' +
            '<div class="qpaper"><div class="qtext" style="--qz:' + zoom + '">' + (it.pre.length ? '<span style="opacity:.45">' + it.pre.map(w => w.t).join(' ') + '</span> ' : '') +
            it.part.slice(0, got).map((w, k) => { let t = '<span style="color:#1E8449">' + w.t + '</span>'; if(it.vs){ let c = 0; for(const v2 of it.vs){ c += v2.words.length; if(k === c - 1 && v2 !== it.v) t += ' <span class="qam">﴿' + arNum(v2.n) + '﴾</span>'; } } return t; }).join(' ') + (got < it.part.length ? ' <span class="qb sel" style="min-width:3em"></span>' : '') +
            (got >= it.part.length && it.last ? ' <span class="qam">﴿' + arNum(it.v.n) + '﴾</span>' : '') + '</div><div class="qmean" data-mbox="' + it.v.n + '" hidden></div></div>' +
            C.help({ar: '👆 اضغط على الكلمات بترتيب الآية.', en: '👆 Tap the words in the order of the ayah.'}) +
            '<div class="qpool" style="--qz:' + zoom + '">' + cards.map((c, k) => '<div class="qchip' + (c.k < got ? ' used' : '') + '" data-c="' + k + '">' + c.w.t + '</div>').join('') + '</div>' +
            '<div class="fb" data-fb></div>' + C.meta(r, R.length, right) + '</div>';
          g.querySelector('[data-sa]').onclick = () => sayAyah(x.s, it.v.n); bindMeaning(g, x.s);
          g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); draw(); });
          g.querySelectorAll('[data-c]').forEach(ch => ch.onclick = () => {
            const c = cards[+ch.dataset.c]; if(c.k < got) return;
            if(bare(c.w.t) === bare(it.part[got].t)){
              got++; draw(); ok(g.querySelector('.qtext')); setTimeout(() => sayWord(it.part[got - 1]), 300);
              if(got >= it.part.length){ if(!miss) right++;
                C.mark('🔀 ' + L('رتّب', 'Order') + ': ' + nameAr(x.s) + ' ' + (it.vs ? it.vs[0].n + (it.vs.length > 1 ? '–' + it.v.n : '') : it.v.n), miss ? miss + ' غلطة' : 'كله صح من أول مرة', !miss);
                const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = miss ? '👍 ' + L('تمام!', 'Done!') : '🌟 ' + L('ممتاز!', 'Excellent!');
                setTimeout(() => { if(my !== C.state.gen) return; r++; round(); }, 1500); }
            } else { miss++; bad(ch); const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = '❌ ' + L('ليست هذه الكلمة التالية. استمع إلى الآية 🔊', 'Not the next word. Listen to the ayah 🔊'); }
          });
        };
        draw();
      }
    }


    /* ================= 🎈 بالونات الكلمات (للصغار) ================= */
    /* {t:'qballoon', s, from, to}: the words of each ayah (≤ 7 at a time) float up as balloons; he pops them in the order of the ayah. */
    function qballoon(x, i){
      const my = C.state.gen; let R = [], r = 0, right = 0;
      const COL = ['#FF6B6B', '#FFB547', '#1FA463', '#1E78E0', '#D9579B', '#7B61FF', '#16C7C7'];
      loading(x);
      range(x.s, x.from, x.to).then(a => { if(my !== C.state.gen) return;
        a.forEach(v => { const w = v.words; for(let k = 0; k < w.length; k += 7) R.push({v, part: w.slice(k, k + 7), pre: w.slice(0, k), last: k + 7 >= w.length}); });
        round(); }).catch(() => { if(my === C.state.gen) failed(x); });
      function round(){
        if(my !== C.state.gen) return;
        if(r >= R.length) return C.endCard(x, i, right, R.length);
        const it = R[r], cards = shuffle(it.part.map((w, k) => ({w, k}))); let got = 0, miss = 0;
        g.innerHTML = '<div class="card">' + C.head(x) + ref(x) + '<div class="qtool">' + zoomBtns + '<button type="button" data-sa>🔊 ' + L('اسمع الآية', 'Listen') + '</button></div>' +
          '<div class="qpaper"><div class="qtext" data-line style="--qz:' + zoom + '"></div></div>' +
          C.help({ar: '🎈 فرقع البالونات بترتيب كلمات الآية!', en: '🎈 Pop the balloons in the order of the ayah!'}) +
          '<div class="qbsky" style="--qz:' + zoom + '">' + cards.map((c, k) => { const n = cards.length, lane = (k + .5) * (100 / n);
            return '<button type="button" class="qbal" data-c="' + k + '" style="--c:' + COL[k % COL.length] + ';left:calc(' + lane + '% - 48px);--d:' + (15 + Math.random() * 6).toFixed(1) + 's;--dl:-' + (Math.random() * 12).toFixed(1) + 's">' + c.w.t + '</button>'; }).join('') + '</div>' +
          '<div class="fb" data-fb></div>' + C.meta(r, R.length, right) + '</div>';
        const line = () => { g.querySelector('[data-line]').innerHTML = (it.pre.length ? '<span style="opacity:.45">' + it.pre.map(w => w.t).join(' ') + '</span> ' : '') +
          it.part.slice(0, got).map(w => '<span style="color:#1E8449">' + w.t + '</span>').join(' ') + (got < it.part.length ? ' <span class="qb sel" style="min-width:3em"></span>' : it.last ? ' <span class="qam">﴿' + arNum(it.v.n) + '﴾</span>' : ''); };
        line();
        g.querySelector('[data-sa]').onclick = () => sayAyah(x.s, it.v.n);
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); round(); });
        g.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
          const c = cards[+b.dataset.c]; if(b.classList.contains('pop')) return;
          if(bare(c.w.t) === bare(it.part[got].t)){
            got++; b.classList.add('pop'); ok(g.querySelector('.qtext')); sayWord(c.w); line();
            if(got >= it.part.length){ if(!miss) right++;
              C.mark('🎈 ' + L('بالونات', 'Balloons') + ': ' + nameAr(x.s) + ' ' + it.v.n, miss ? miss + ' غلطة' : 'كله صح', !miss);
              const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = miss ? '👍 ' + L('أحسنت!', 'Well done!') : '🌟 ' + L('ممتاز! ولا غلطة', 'Excellent! No mistakes');
              setTimeout(() => { if(my !== C.state.gen) return; r++; round(); }, 1600); }
          } else { miss++; bad(b); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 900);
            const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = '🤔 ' + L('ليست هذه. اسمع الآية 🔊 وابحث عن الكلمة التالية', 'Not this one. Listen 🔊 and find the next word'); }
        });
      }
    }

    /* ================= 🃏 بطاقات الذاكرة (للكبار) ================= */
    /* {t:'qmatch', s, from, to}: each ayah is cut in two halves; all halves lie face down; he turns two at a time to find the halves
       of the same ayah. Moves and time are counted; his best for this passage is kept. */
    function qmatch(x, i){
      const my = C.state.gen; let A = null;
      loading(x);
      range(x.s, x.from, x.to).then(a => { if(my !== C.state.gen) return; A = a.filter(v => v.words.length >= 2); if(!A.length) A = a; play(); }).catch(() => { if(my === C.state.gen) failed(x); });
      function play(){
        const pick = A.length > 6 ? shuffle(A.slice()).slice(0, 6) : A, cards = [];
        pick.forEach(v => { const w = v.words, h = Math.max(1, Math.ceil(w.length / 2));
          cards.push({n: v.n, t: w.slice(0, h).map(y => y.t).join(' ') + ' …', s: 1});
          cards.push({n: v.n, t: w.length > 1 ? '… ' + w.slice(h).map(y => y.t).join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span>' : '<span class="qam">﴿' + arNum(v.n) + '﴾</span>', s: 2}); });
        const D = shuffle(cards), key = 'tq-qmatch-' + x.s + '-' + x.from + '-' + x.to, best = +localStorage.getItem(key) || 0;
        let open = [], moves = 0, pairs = 0, t0 = Date.now(), lock = false;
        g.innerHTML = '<div class="card">' + C.head(x) + ref(x) + '<div class="qtool">' + zoomBtns + '</div>' +
          C.help({ar: '🃏 اقلب بطاقتين: ابحث عن نصفَي الآية نفسها. اقرأ كل بطاقة بصوت عالٍ!', en: '🃏 Turn two cards: find the two halves of the same ayah. Read each card aloud!'}) +
          '<div class="qhint" data-st></div><div class="qmgrid" style="--qz:' + zoom + '">' + D.map((c, k) => '<button type="button" class="qmc" data-k="' + k + '"><span class="b">' + (c.s === 1 ? '📖' : '✨') + '</span><span class="f">' + c.t + '</span></button>').join('') + '</div>' +
          '<div class="fb" data-fb></div></div>';
        const stat = () => { g.querySelector('[data-st]').textContent = L('المحاولات: ', 'Moves: ') + moves + ' · ' + L('الأزواج: ', 'Pairs: ') + pairs + '/' + pick.length + (best ? ' · 🏆 ' + L('أفضل رقم: ', 'Best: ') + best : ''); };
        stat();
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); g.querySelector('.qmgrid').style.setProperty('--qz', zoom); });
        g.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
          if(lock || b.classList.contains('up')) return;
          b.classList.add('up'); open.push(b); if(open.length < 2) return;
          moves++; const [p, q] = open.map(e => D[+e.dataset.k]); open = open.slice();
          if(p.n === q.n && p.s !== q.s){ open.forEach(e => e.classList.add('got')); pairs++; ok(open[1]); sayAyah(x.s, p.n);
            C.mark('🃏 ' + L('بطاقات', 'Cards') + ': ' + nameAr(x.s) + ' ' + p.n, 'وجد النصفين', true); open = []; stat();
            if(pairs >= pick.length){ const sec = Math.round((Date.now() - t0) / 1000), rec = !best || moves < best; if(rec) try{ localStorage.setItem(key, moves); }catch(_){}
              const f = g.querySelector('[data-fb]'); if(f) f.innerHTML = '🏁 ' + moves + L(' محاولة في ', ' moves in ') + sec + L(' ثانية', ' s') + (rec ? ' · 🏆 ' + L('رقم قياسي جديد!', 'New record!') : '');
              if(window.TQFX) TQFX.win(); setTimeout(() => { if(my === C.state.gen) C.endCard(x, i, pick.length, pick.length); }, 2600); }
          } else { lock = true; const pair = open; open = []; stat(); bad(pair[1]); setTimeout(() => { pair.forEach(e => e.classList.remove('up')); lock = false; }, 1100); }
        });
      }
    }

    /* ================= إيه الآية اللي بعدها؟ ================= */
    /* {t:'qnext', s, from, to}: shows an ayah, he picks how the NEXT one starts (from 3 choices). */
    function qnext(x, i){
      const my = C.state.gen; let A = null, R = [], r = 0, right = 0;
      loading(x);
      const lo = Math.max(1, x.from - 2), hi = x.to + 2;
      Promise.all([...Array(hi - lo + 1)].map((_, k) => lo + k).filter(a => hasAyah(x.s, a)).map(a => ayah(x.s, a).catch(() => null))).then(a => {
        if(my !== C.state.gen) return; A = a.filter(Boolean);
        const at = n => A.find(v => v.n === n);
        for(let n = x.from; n <= x.to; n++){ const nx = at(n + 1); if(at(n) && nx && (n + 1 <= x.to || x.from === x.to)) R.push({v: at(n), nx}); }
        if(!R.length && at(x.from - 1)) R.push({v: at(x.from - 1), nx: at(x.from)});
        R = shuffle(R); round(); }).catch(() => { if(my === C.state.gen) failed(x); });
      const start = v => v.words.slice(0, Math.min(4, v.words.length)).map(w => w.t).join(' ') + ' …';
      function round(){
        if(my !== C.state.gen) return;
        if(r >= R.length) return C.endCard(x, i, right, R.length);
        const it = R[r], others = shuffle(A.filter(v => v.n !== it.nx.n && v.n !== it.v.n)).slice(0, 2);
        const opts = shuffle([it.nx].concat(others)); let miss = 0;
        g.innerHTML = '<div class="card">' + C.head(x) + ref(x) + '<div class="qtool">' + zoomBtns + '</div>' +
          '<div class="qpaper"><div class="qtext" style="--qz:' + zoom + '">' + it.v.words.map(w => w.t).join(' ') + ' <span class="qam">﴿' + arNum(it.v.n) + '﴾</span><button type="button" class="qsnd" data-sa="' + it.v.n + '">🔊</button></div></div>' +
          C.help({ar: '🤔 بماذا تبدأ الآية التالية؟', en: '🤔 How does the NEXT ayah start?'}) +
          '<div class="qpool" style="flex-direction:column;--qz:' + zoom + '">' + opts.map((o, k) => '<div class="qchip" style="cursor:pointer" data-o="' + k + '">' + start(o) + '</div>').join('') + '</div>' +
          '<div class="fb" data-fb></div>' + C.meta(r, R.length, right) + '</div>';
        g.querySelector('[data-sa]').onclick = () => sayAyah(x.s, it.v.n);
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); round(); });
        g.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
          const o = opts[+b.dataset.o], f = g.querySelector('[data-fb]');
          if(o.n === it.nx.n){ ok(b); b.style.borderColor = '#2ECC71'; b.style.background = '#DDF5E5'; if(!miss) right++;
            C.mark('⏭ ' + L('الآية التالية', 'Next ayah') + ': ' + nameAr(x.s) + ' ' + it.v.n + ' ← ' + it.nx.n, miss ? 'غلط مرة' : 'صح', !miss);
            if(f) f.innerHTML = '✅ ' + L('أحسنت! اسمعها 🔊', 'Great job! Listen 🔊'); setTimeout(() => sayAyah(x.s, it.nx.n), 400);
            g.querySelectorAll('[data-o]').forEach(y => y.onclick = null);
            setTimeout(() => { if(my !== C.state.gen) return; r++; round(); }, 2600);
          } else { miss++; bad(b); if(f) f.innerHTML = '❌ ' + L('حاول مرة أخرى', 'Try again'); }
        });
      }
    }

    /* ================= صيد الكلمات (للصغار) ================= */
    /* {t:'qhunt', s, from, to, rounds:8}: a word is recited (quran.com word audio); the child taps it in the ayat. */
    function qhunt(x, i){
      const my = C.state.gen, N = x.rounds || 8; let A = null, P = [], r = 0, right = 0;
      loading(x);
      range(x.s, x.from, x.to).then(a => { if(my !== C.state.gen) return; A = a;
        const all = []; a.forEach((v, ai) => v.words.forEach((w, wi) => { if(letters(w.t).length >= 2 && w.au) all.push([ai, wi]); }));
        const seen = new Set(); P = shuffle(all).filter(p => { const k = bare(A[p[0]].words[p[1]].t); if(seen.has(k)) return false; seen.add(k); return true; }).slice(0, N);
        round(); }).catch(() => { if(my === C.state.gen) failed(x); });
      function round(){
        if(my !== C.state.gen) return;
        if(r >= P.length) return C.endCard(x, i, right, P.length);
        const [ta, tw] = P[r], target = A[ta].words[tw]; let miss = 0;
        g.innerHTML = '<div class="card">' + C.head(x) + ref(x) +
          '<div class="qtool"><button type="button" data-say style="font-size:1.25rem;min-height:56px;padding:0 22px;background:var(--gold);color:#1b1b1b;border-color:var(--gold)">🔊 ' + L('اسمع الكلمة', 'Hear the word') + '</button>' + zoomBtns + '</div>' +
          C.help({ar: '🎯 استمع إلى الكلمة وابحث عنها في الآيات واضغط عليها!', en: '🎯 Listen to the word, find it in the ayat and tap it!'}) +
          '<div class="qpaper"><div class="qtext" style="--qz:' + Math.max(zoom, 1.15) + '">' + A.map((v, ai) => v.words.map((w, wi) => '<span class="qw" data-h="' + ai + ':' + wi + '" style="padding:0 .08em">' + w.t + '</span>').join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span> ').join('') + '</div></div>' +
          '<div class="fb" data-fb></div>' + C.meta(r, P.length, right) + '</div>';
        const say = () => sayWord(target);
        g.querySelector('[data-say]').onclick = say; setTimeout(say, 450);
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); round(); });
        g.querySelectorAll('[data-h]').forEach(el => el.onclick = () => {
          const [a2, w2] = el.dataset.h.split(':').map(Number), f = g.querySelector('[data-fb]');
          if(bare(A[a2].words[w2].t) === bare(target.t)){
            el.style.background = '#CFF5DC'; el.style.color = '#1E8449'; ok(el); if(!miss) right++;
            C.mark('🎯 ' + L('صيد', 'Hunt') + ': ' + target.t, miss ? 'بعد ' + miss + ' محاولة' : 'من أول مرة', !miss);
            if(f) f.innerHTML = '🌟 ' + L('أحسنت! وجدتها', 'Bravo! You found it');
            g.querySelectorAll('[data-h]').forEach(y => y.onclick = null);
            setTimeout(() => { if(my !== C.state.gen) return; r++; round(); }, 1500);
          } else { miss++; bad(el); if(f) f.innerHTML = '🙂 ' + L('ليست هذه. استمع مرة أخرى 🔊', 'Not this one. Listen again 🔊'); setTimeout(say, 500); }
        });
      }
    }

    /* ================= أسئلة اختيار (السابقة / البداية / النهاية / استمع / الحكم / الإخفاء) ================= */
    const short = (v, k, end) => end ? '… ' + v.words.slice(-k).map(w => w.t).join(' ') : v.words.slice(0, k).map(w => w.t).join(' ') + ' …';
    const around = x => { const lo = Math.max(1, x.from - 2), hi = x.to + 2, L2 = []; for(let a = lo; a <= hi; a++) if(hasAyah(x.s, a)) L2.push(a); return Promise.all(L2.map(a => ayah(x.s, a).catch(() => null))).then(a => a.filter(Boolean)); };
    const inR = (x, v) => v.n >= x.from && v.n <= x.to;
    /* one engine for all multiple-choice stations: R = [{paper, help, opts:[html], a, say, mark:[label, okText]}] */
    function choose(x, i, build, icon, name){
      const my = C.state.gen; let R = [], r = 0, right = 0;
      loading(x);
      build().then(rs => { if(my !== C.state.gen) return; R = rs.slice(0, x.rounds || 8); if(!R.length) return failed(x); round(); }).catch(() => { if(my === C.state.gen) failed(x); });
      function round(){
        if(my !== C.state.gen) return;
        if(r >= R.length) return C.endCard(x, i, right, R.length);
        const it = R[r]; let miss = 0;
        g.innerHTML = '<div class="card">' + C.head(x) + ref(x) + '<div class="qtool">' + zoomBtns + (it.say ? '<button type="button" data-sa style="' + (it.big ? 'font-size:1.2rem;min-height:54px;padding:0 20px;background:var(--gold);color:#1b1b1b;border-color:var(--gold)' : '') + '">🔊 ' + L('اسمع', 'Listen') + '</button>' : '') + '</div>' +
          (it.paper ? '<div class="qpaper"><div class="qtext" style="--qz:' + zoom + '">' + it.paper + '</div></div>' : '') +
          C.help(it.help) +
          '<div class="qpool" style="' + (it.col === false ? '' : 'flex-direction:column;') + '--qz:' + zoom + '">' + it.opts.map((o, k) => '<div class="qchip' + (it.plain ? ' qplain' : '') + '" style="cursor:pointer" data-o="' + k + '">' + o + '</div>').join('') + '</div>' +
          '<div class="fb" data-fb></div>' + C.meta(r, R.length, right) + '</div>';
        const sa = g.querySelector('[data-sa]'); if(sa) sa.onclick = () => sayAyah(x.s, it.say);
        if(it.auto && it.say) setTimeout(() => sayAyah(x.s, it.say), 450);
        g.querySelectorAll('[data-hd]').forEach(h => h.onclick = () => h.classList.toggle('peek'));
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); round(); });
        g.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
          const k = +b.dataset.o, f = g.querySelector('[data-fb]');
          if(k === it.a){ ok(b); b.style.borderColor = '#2ECC71'; b.style.background = '#DDF5E5'; b.style.color = '#14532d'; if(!miss) right++;
            C.mark(icon + ' ' + name + ': ' + nameAr(x.s) + ' ' + it.mark, miss ? 'غلط ' + miss + ' مرة' : 'صح من أول مرة', !miss);
            if(f) f.innerHTML = '✅ ' + L('أحسنت!', 'Great job!') + (it.why ? '<br><small>' + it.why + '</small>' : '');
            g.querySelectorAll('[data-hd]').forEach(h => h.classList.add('peek'));
            if(it.after) setTimeout(() => sayAyah(x.s, it.after), 400);
            g.querySelectorAll('[data-o]').forEach(y => y.onclick = null);
            setTimeout(() => { if(my !== C.state.gen) return; r++; round(); }, it.after ? 2800 : 1900);
          } else { miss++; bad(b); if(f) f.innerHTML = it.no ? it.no() : '❌ ' + L('حاول مرة أخرى', 'Try again'); if(it.retry) it.retry(b); }
        });
      }
    }
    const pick3 = (pool, right, show) => { const seen = new Set([show(right)]); const o = []; shuffle(pool).forEach(v => { const t = show(v); if(o.length < 2 && !seen.has(t)){ seen.add(t); o.push(v); } }); return o; };
    const mc = (right, wrong, show) => { const all = shuffle([right].concat(wrong)); return {opts: all.map(show), a: all.indexOf(right)}; };
    const full = v => v.words.map(w => w.t).join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span>';

    /* ⏮ the ayah BEFORE it */
    function qprev(x, i){
      choose(x, i, () => around(x).then(A => { const at = n => A.find(v => v.n === n), R = [];
        A.filter(v => inR(x, v) && at(v.n - 1) && (v.n - 1 >= x.from || x.from === x.to)).forEach(v => { const pv = at(v.n - 1), w = pick3(A.filter(y => y.n !== v.n && y.n !== pv.n), pv, y => short(y, 4)), m = mc(pv, w, y => short(y, 4));
          R.push({paper: full(v), help: {ar: '🤔 ما الآية التي قبلها؟', en: '🤔 Which ayah comes BEFORE it?'}, opts: m.opts, a: m.a, say: v.n, after: pv.n, mark: pv.n + ' → ' + v.n}); });
        return shuffle(R); }), '⏮', L('الآية السابقة', 'Previous ayah'));
    }
    /* 🚪 how does the ayah START? */
    function qfirst(x, i){
      choose(x, i, () => around(x).then(A => shuffle(A.filter(v => inR(x, v) && v.words.length >= 4)).map(v => { const k = Math.max(2, Math.min(4, Math.floor(v.words.length / 2)));
        const w = pick3(A.filter(y => y.n !== v.n && y.words.length >= 2), v, y => short(y, k)), m = mc(v, w, y => short(y, k));
        return {paper: '<span class="qb" style="min-width:4em"></span> ' + v.words.slice(k).map(y => y.t).join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span>', help: {ar: '🚪 بماذا تبدأ هذه الآية؟', en: '🚪 How does this ayah start?'}, opts: m.opts, a: m.a, after: v.n, mark: v.n}; })), '🚪', L('بداية الآية', 'Ayah start'));
    }
    /* 🏁 how does the ayah END? */
    function qend(x, i){
      choose(x, i, () => around(x).then(A => shuffle(A.filter(v => inR(x, v) && v.words.length >= 4)).map(v => { const k = Math.max(2, Math.min(4, Math.floor(v.words.length / 2)));
        const w = pick3(A.filter(y => y.n !== v.n && y.words.length >= 2), v, y => short(y, k, 1)), m = mc(v, w, y => short(y, k, 1));
        return {paper: v.words.slice(0, v.words.length - k).map(y => y.t).join(' ') + ' <span class="qb" style="min-width:4em"></span>', help: {ar: '🏁 كيف تنتهي الآية؟', en: '🏁 How does the ayah end?'}, opts: m.opts, a: m.a, after: v.n, mark: v.n}; })), '🏁', L('نهاية الآية', 'Ayah end'));
    }
    /* 🎧 listen to al-Husary, pick the ayah */
    function qhear(x, i){
      choose(x, i, () => around(x).then(A => shuffle(A.filter(v => inR(x, v))).map(v => { const w = pick3(A.filter(y => y.n !== v.n), v, y => short(y, 5)), m = mc(v, w, y => short(y, 5));
        return {help: {ar: '🎧 استمع إلى القارئ، ثم اختر الآية التي سمعتها', en: '🎧 Listen to the reciter, then pick the ayah you heard'}, opts: m.opts, a: m.a, say: v.n, auto: 1, big: 1, mark: v.n}; })), '🎧', L('استمع واختر', 'Listen & pick'));
    }
    /* 🎨 which tajweed rule is coloured? (marks from quran.com) */
    const RULES = window.TQ_RULES;
    const tjc = {}, tajw = (s, a) => tjc[s + ':' + a] = tjc[s + ':' + a] || fetch(API + 'quran/verses/uthmani_tajweed?verse_key=' + s + ':' + a).then(r => r.json()).then(j => ((j.verses || [])[0] || {}).text_uthmani_tajweed || '');
    function qrule(x, i){
      choose(x, i, () => { const L2 = []; for(let a = x.from; a <= x.to; a++) L2.push(a);
        return Promise.all(L2.map(a => tajw(x.s, a).then(h => ({a, h})).catch(() => null))).then(V => { const segs = [];
          V.filter(Boolean).forEach(v => { let n = 0; v.h.replace(/<tajweed class=([a-z_]+)>/g, (m, c) => { if(RULES[c]) segs.push({a: v.a, h: v.h, c, n}); n++; return m; }); });
          const by = {}; segs.forEach(sg => (by[sg.c] = by[sg.c] || []).push(sg));
          const R = []; let keys = shuffle(Object.keys(by)), k = 0;
          while(R.length < Math.min(8, segs.length) && keys.length){ const c = keys[k % keys.length], lst = by[c]; const sg = lst.splice(Math.floor(Math.random() * lst.length), 1)[0]; if(!lst.length){ keys = keys.filter(y => y !== c); } else k++; if(!sg) continue;
            let n = 0; const html = sg.h.replace(/<span class=end>.*?<\/span>/g, '').replace(/<tajweed class=([a-z_]+)>(.*?)<\/tajweed>/g, (m, c2, inner) => n++ === sg.n ? '<mark class="qmk">' + inner + '</mark>' : inner).trim();
            const wrong = shuffle(Object.keys(RULES).filter(y => y !== sg.c)).slice(0, 3), all = shuffle([sg.c].concat(wrong));
            R.push({paper: html + ' <span class="qam">﴿' + arNum(sg.a) + '﴾</span>', help: {ar: '🎨 ما حكم التجويد في الجزء الملوّن؟', en: '🎨 Which tajweed rule is in the coloured part?'}, opts: all.map(y => '<span style="font-family:Cairo,sans-serif;font-weight:800;font-size:.62em">' + (E() ? RULES[y][1] + ' · ' + RULES[y][0] : RULES[y][0]) + '</span>'), a: all.indexOf(sg.c), col: false, say: sg.a, why: RULES[sg.c][0] + ': ' + RULES[sg.c][2], mark: sg.a + ' (' + RULES[sg.c][0] + ')'}); }
          return R; }); }, '🎨', L('خمّن الحكم', 'Tajweed rule'));
    }
    /* 🙈 words under stickers: he recites from memory, the teacher marks it (more stickers each round) */
    function qhide(x, i){
      const P = [.35, .6, 1];
      choose(x, i, () => range(x.s, x.from, x.to).then(A => A.map((v, k) => { const p = P[Math.min(2, Math.floor(k * 3 / Math.max(1, A.length)))], n = p >= 1 ? v.words.length : Math.max(1, Math.round(v.words.length * p)), hid = new Set(shuffle(v.words.map((_, j) => j)).slice(0, n));
        return {paper: v.words.map((w, j) => hid.has(j) ? '<span class="qhid" data-hd>' + w.t + '</span>' : w.t).join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span>', help: {ar: '🙈 اقرأ الآية كاملة من حفظك. اضغط على الملصق إذا احتجت إلى تلميح.', en: '🙈 Recite the whole ayah from memory. Tap a sticker for a hint.'},
          opts: ['✅ ' + L('قرأها صحيحة', 'Recited it right'), '🔁 ' + L('يحتاج إلى مراجعة', 'Needs more review')], a: 0, col: false, say: v.n, after: v.n, mark: v.n,
          no: () => { g.querySelectorAll('[data-hd]').forEach(h => h.classList.add('peek')); setTimeout(() => sayAyah(x.s, v.n), 300); return '🔁 ' + L('ظهرت الكلمات: استمع ثم اقرأ مرة أخرى', 'The words are shown: listen, then read again'); }}; })), '🙈', L('اخفِ كلمات', 'Hidden words'));
    }
    /* ❌⭕ XO — a gift game at the end (the class XO page inside the station) */
    function xo(x, i){
      g.innerHTML = '<div class="card">' + C.head(x) + '<iframe src="../games/xo-showdown.html" title="XO" style="width:100%;height:min(78vh,860px);border:0;border-radius:16px;background:#0E1F2E"></iframe>' + C.nextBtn(i) + '</div>';
      C.bindNext(); C.finish(i);
    }

    /* Quran.com look: the same page fonts (QCF v2; v4 = colour tajweed) and word-by-word glyphs */
    const QG = {}, glyphs = (s2, a) => QG[s2 + ':' + a] = QG[s2 + ':' + a] || fetch(API + 'verses/by_key/' + s2 + ':' + a + '?words=true&word_fields=code_v2,page_number').then(r => r.json()).then(j => (j.verse.words || []).map(w => ({g: w.code_v2, p: w.page_number, au: w.char_type_name === 'word' ? w.audio_url : '', end: w.char_type_name === 'end'})));
    try{ if(!window.__qhf){ window.__qhf = 1; const f = new FontFace('QHafs', 'url(https://static.qurancdn.com/fonts/quran/hafs/uthmanic_hafs/UthmanicHafs1Ver18.woff2)'); document.fonts.add(f); f.load().catch(() => {}); } }catch(_){}
    const FL = {}, FOK = {}, fam = (pg, col) => '\'qcf' + (col ? '4' : '2') + 'p' + pg + '\',\'Amiri Quran\',serif';
    const qcf = (pg, col) => { const k = (col ? 4 : 2) + ':' + pg; if(FL[k]) return FL[k];
      const u = col ? 'https://verses.quran.foundation/fonts/quran/hafs/v4/colrv1/woff2/p' + pg + '.woff2' : 'https://static.qurancdn.com/fonts/quran/hafs/v2/woff2/p' + pg + '.woff2';
      try{ const f = new FontFace('qcf' + (col ? '4' : '2') + 'p' + pg, 'url(' + u + ')', {display: 'block'}); document.fonts.add(f); FL[k] = f.load().then(() => { FOK[k] = 1; }).catch(() => null); }catch(_){ FL[k] = Promise.resolve(); } return FL[k]; };
    /* 🎙️ احفظ معي — memorise with al-Husary: repeat ×N, speed, «repeat with me» gaps (bells), colour tajweed, record & compare, a lantern lights for each ayah */
    function qmem(x, i){
      const my = C.state.gen, K = 'tq-mem', LS = (() => { try{ return JSON.parse(localStorage.getItem(K)) || {}; }catch(_){ return {}; } })();
      const S = Object.assign({rep: 3, speed: 1, span: 1, echo: true, color: true}, LS), save = () => { try{ localStorage.setItem(K, JSON.stringify(S)); }catch(_){} };
      const LAN = (C.base || '../') + 'assets/img/lib/quran/';
      let LM = false, LT = '', LQ = false, LZ = false, ZS = null, ZR = false, ZN = 0; let A = [], H = {}, Q = {}, cur = 0, lit = new Set(), tok = 0, playing = -1, rec = {}, mr = null, phase = '';
      const au = new Audio(); au.preload = 'auto';
      const url = a => 'https://everyayah.com/data/Husary_Muallim_128kbps/' + String(x.s).padStart(3, '0') + String(a).padStart(3, '0') + '.mp3';
      const chunk = () => S.span === 'all' ? A : A.slice(cur, cur + (+S.span));
      loading(x);
      range(x.s, x.from, x.to).then(V => { A = V; return Promise.all(V.map(v => glyphs(x.s, v.n).then(w => { Q[v.n] = w; return Promise.all([...new Set(w.map(y => y.p))].map(pg => qcf(pg, S.color))); }).catch(() => tajw(x.s, v.n).then(h => { H[v.n] = h; }).catch(() => {})))); }).then(() => { if(my === C.state.gen) draw(); }).catch(() => { if(my === C.state.gen) failed(x); });
      const txt = v => Q[v.n] && Q[v.n].every(w => FOK[(S.color ? 4 : 2) + ':' + w.p]) ? '<span class="qcf" style="font-family:' + fam(Q[v.n][0].p, S.color) + '">' + Q[v.n].map(w => '<span class="qw' + (w.end ? ' qe' : '') + '"' + (w.au ? ' data-wa="' + w.au + '"' : '') + ' style="font-family:' + fam(w.p, S.color) + '">' + w.g + '</span>').join('') + '</span>' : (S.color && H[v.n] ? H[v.n].replace(/<span class=end>.*?<\/span>/g, '').trim() : v.words.map(w => w.t).join(' ')) + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span>';
      const sel = (id, opts, val) => '<select data-set="' + id + '">' + opts.map(o => '<option value="' + o[0] + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
      function draw(){
        if(my !== C.state.gen) return;
        const ch = chunk(), all = A.length;
        const lan = '<div class="qlan">' + A.map((v, k) => '<button type="button" data-ln="' + k + '" class="' + (lit.has(v.n) ? 'lit' : '') + (ch.includes(v) ? ' cur' : '') + '"><img src="' + LAN + (lit.has(v.n) ? 'lantern-on.webp' : 'lantern-off.webp') + '" alt=""><span>' + arNum(v.n) + '</span></button>').join('') + '</div>';
        const ltrs = LM ? [...new Set(ch.flatMap(v => [...(v.words.map(w => w.t).join(' '))].map(base).filter(Boolean)))] : [];
        g.innerHTML = '<div class="card qmem">' +
          '<div class="qmtop">' + ref(x) + '<span class="qmbar">' + zoomBtns + '<button type="button" data-mn="' + ch[0].n + '">📖 ' + L('المعنى', 'Meaning') + '</button><button type="button" class="qtg' + (LM ? ' on' : '') + '" data-lm>🔤 ' + L('الحروف', 'Letters') + '</button><button type="button" class="qtg' + (LZ ? ' on' : '') + '" data-lz>🎯 ' + L('اسأل عن حرف', 'Ask a letter') + '</button></span></div>' +
          (LM ? '<div class="qlet">' + ltrs.map(c => '<button type="button" data-lt="' + c + '" class="' + (c === LT ? 'on' : '') + '">' + c + '</button>').join('') +
            (LT ? '<button type="button" class="qtg' + (LQ ? ' on' : '') + '" data-lq>👆 ' + L('ابحث بنفسك', 'Find it yourself') + '</button><span class="qlcount" data-lc></span>' : '<span class="qlhint">' + L('اختر حرفًا', 'Pick a letter') + '</span>') + '</div>' : '') +
          '<div class="qpaper qmpaper"><div class="qtext' + (S.color ? ' tj' : '') + '" style="--qz:' + zoom + '">' + ch.map(v => '<span class="qay' + (playing === v.n ? ' play' : '') + '" data-ay="' + v.n + '">' + (LZ ? quizTxt(v) : LM && LT ? letterTxt(v) : txt(v)) + '</span>').join(' ') + '</div></div>' + (LZ ? quizPanel() : '') +
          '<div class="qmean" data-mbox="' + ch[0].n + '" hidden></div>' +
          '<div class="qphase" data-ph>' + (phase || '') + '</div>' +
          '<div class="qctl">' +
            '<button type="button" data-nav="-1" title="' + L('السابق', 'Previous') + '">⏮</button>' +
            (tok ? '<button type="button" class="big" data-stop>⏸ ' + L('إيقاف', 'Stop') + '</button>' : '<button type="button" class="big" data-play>▶ ' + L('ابدأ', 'Start') + '</button>') +
            '<button type="button" data-nav="1" title="' + L('التالي', 'Next') + '">⏭</button>' +
            '<button type="button" data-rec class="' + (mr ? 'recon' : '') + '">' + (mr ? '⏹ ' + L('أوقف التسجيل', 'Stop recording') : '🎙️ ' + L('سجّل صوتك', 'Record yourself')) + '</button>' +
            (rec[ch[0].n] ? '<button type="button" data-me>▶ ' + L('اسمع صوتك', 'Hear yourself') + '</button>' : '') +
            '<button type="button" class="okb" data-done>✅ ' + L('حفظتُها', 'Memorised it') + '</button></div>' +
          '<div class="qreact">' + RX.map((r, k) => '<button type="button" data-rx="' + k + '" title="' + L(r[1], r[2]) + '">' + r[0] + '<small>' + L(r[1], r[2]) + '</small></button>').join('') + '</div>' +
          lan +
          '<details class="qmdet"' + (S.open ? ' open' : '') + '><summary>⚙️ ' + L('إعدادات التكرار والتجويد', 'Repeat & tajweed settings') + '</summary><div class="qmset">🔁 ' + sel('rep', [1,2,3,4,5,6,7,8,9,10].map(n => [n, n + '×']), S.rep) +
            ' ⏩ ' + sel('speed', [[.75, '0.75x'], [1, '1x'], [1.25, '1.25x'], [1.5, '1.5x'], [2, '2x']], S.speed) +
            ' 📏 ' + sel('span', [[1, L('آية', '1 ayah')], [2, L('آيتان', '2 ayat')], [3, L('٣ آيات', '3 ayat')], ['all', L('السورة كلها', 'All')]], S.span) +
            '<button type="button" class="qtg' + (S.echo ? ' on' : '') + '" data-tg="echo">🗣️ ' + L('ردّد معي', 'Repeat with me') + '</button>' +
            '<button type="button" class="qtg' + (S.color ? ' on' : '') + '" data-tg="color">🎨 ' + L('تجويد ملوّن', 'Colour tajweed') + '</button></div>' +
            (S.color ? '<div class="qleg">' + [['#9400A8', 'إخفاء', 'Ikhfaʾ'], ['#169777', 'إدغام', 'Idgham'], ['#26BFFD', 'إقلاب', 'Iqlab'], ['#FF7E1E', 'غنة', 'Ghunnah'], ['#DD0008', 'قلقلة', 'Qalqalah'], ['#537FFF', 'مد', 'Madd'], ['#AAAAAA', 'لا يُنطق', 'Silent']].map(c => '<span><i style="background:' + c[0] + '"></i>' + L(c[1], c[2]) + '</span>').join('') + '</div>' : '') + '</details>' +
          C.meta(lit.size, all, lit.size) + '</div>';
        const det = g.querySelector('.qmdet'); if(det) det.ontoggle = () => { S.open = det.open; save(); };
        g.querySelectorAll('[data-rx]').forEach(b => b.onclick = () => react(+b.dataset.rx));
        const lm = g.querySelector('[data-lm]'); if(lm) lm.onclick = () => { LM = !LM; LZ = false; LT = ''; LQ = true; draw(); };
        const lz = g.querySelector('[data-lz]'); if(lz) lz.onclick = () => { LZ = !LZ; LM = false; ZS = null; ZR = false; draw(); };
        /* the letter is hidden at first: the student finds it himself (the teacher can still show them all) */
        g.querySelectorAll('[data-lt]').forEach(b => b.onclick = () => { LT = b.dataset.lt; LQ = true; found.clear(); draw(); sayLetter(LT); });
        bindQuiz();
        const lq = g.querySelector('[data-lq]'); if(lq) lq.onclick = () => { LQ = !LQ; draw(); };
        bindLetters();
        g.querySelectorAll('[data-set]').forEach(el => el.onchange = () => { const k = el.dataset.set; S[k] = k === 'span' ? (el.value === 'all' ? 'all' : +el.value) : +el.value; save(); if(k === 'speed') au.playbackRate = S.speed; stop(); });
        g.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { S[b.dataset.tg] = !S[b.dataset.tg]; save(); if(b.dataset.tg === 'color') Promise.all(Object.values(Q).flat().map(w => w.p).filter((v2, k, a) => a.indexOf(v2) === k).map(pg => qcf(pg, S.color))).then(draw, draw); else draw(); });
        g.querySelectorAll('[data-wa]').forEach(w => w.onclick = () => { try{ au.pause(); }catch(_){} pop(w); const a2 = new Audio(WBW + w.dataset.wa); a2.play().catch(() => {}); });
        g.querySelectorAll('[data-ln]').forEach(b => b.onclick = () => { stop(); cur = +b.dataset.ln; if(S.span === 'all') S.span = 1; draw(); });
        g.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { setZoom(zoom + .15 * b.dataset.z); draw(); });
        g.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => { stop(); try{ if(window.TQBoard && window.__tqPB) __tqPB.clear(); }catch(_){} const n = S.span === 'all' ? 0 : +S.span; cur = Math.max(0, Math.min(A.length - 1, cur + n * b.dataset.nav)); draw(); });
        const pb = g.querySelector('[data-play]'); if(pb) pb.onclick = play;
        const sb = g.querySelector('[data-stop]'); if(sb) sb.onclick = stop;
        g.querySelector('[data-rec]').onclick = record;
        const me = g.querySelector('[data-me]'); if(me) me.onclick = () => { stop(); new Audio(rec[ch[0].n]).play(); };
        g.querySelector('[data-done]').onclick = e => done(e.currentTarget);
        bindMeaning(g, x.s);
      }
      /* 🔤 letters inside the ayah (Quran.com Uthmani Hafs text font, so one letter can be coloured) */
      function base(ch2){ if(/[أإآٱا]/.test(ch2)) return 'ا'; if(ch2 === 'ؤ') return 'و'; if(ch2 === 'ئ') return 'ي'; if(ch2 === 'ى') return 'ى'; return /[ء-ي]/.test(ch2) && !/[ـ]/.test(ch2) ? ch2 : ''; }
      function letterTxt(v){ let n = 0; const hidden = LQ;
        return '<span class="qhf">' + v.words.map((w, wi) => '<span class="qw qlw" data-wi="' + v.n + ':' + wi + '">' + [...mus(w.t)].map(c => base(c) === LT ? '<span class="qlx' + (hidden && !found.has(v.n + ':' + wi) ? ' hide' : '') + '">' + c + '</span>' : c).join('') + '</span>').join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span></span>'; }
      const found = new Set();
      /* 🎯 «اسأل عن حرف»: the teacher taps any letter of the ayah (or 🎲); it glows, nothing is written.
         The student says the letter's name and its ḥaraka; the teacher presses ✅ (praise + the answer appears) or 🔁. */
      const MARK = /[\u064B-\u065F\u0670\u06D6-\u06ED\u08F0-\u08F2]/;
      const LNAME = {'ا': ['ألف', 'Alif'], 'ٱ': ['ألف وصل', 'Alif (waṣl)'], 'أ': ['همزة على ألف', 'Hamzah on alif'], 'إ': ['همزة تحت ألف', 'Hamzah under alif'], 'آ': ['ألف ممدودة', 'Alif with madd'],
        'ء': ['همزة', 'Hamzah'], 'ؤ': ['همزة على واو', 'Hamzah on wāw'], 'ئ': ['همزة على ياء', 'Hamzah on yāʾ'], 'ب': ['باء', 'Bāʾ'], 'ت': ['تاء', 'Tāʾ'], 'ث': ['ثاء', 'Thāʾ'], 'ج': ['جيم', 'Jīm'], 'ح': ['حاء', 'Ḥāʾ'],
        'خ': ['خاء', 'Khāʾ'], 'د': ['دال', 'Dāl'], 'ذ': ['ذال', 'Dhāl'], 'ر': ['راء', 'Rāʾ'], 'ز': ['زاي', 'Zāy'], 'س': ['سين', 'Sīn'], 'ش': ['شين', 'Shīn'], 'ص': ['صاد', 'Ṣād'], 'ض': ['ضاد', 'Ḍād'],
        'ط': ['طاء', 'Ṭāʾ'], 'ظ': ['ظاء', 'Ẓāʾ'], 'ع': ['عين', 'ʿAyn'], 'غ': ['غين', 'Ghayn'], 'ف': ['فاء', 'Fāʾ'], 'ق': ['قاف', 'Qāf'], 'ك': ['كاف', 'Kāf'], 'ل': ['لام', 'Lām'], 'م': ['ميم', 'Mīm'],
        'ن': ['نون', 'Nūn'], 'ه': ['هاء', 'Hāʾ'], 'و': ['واو', 'Wāw'], 'ي': ['ياء', 'Yāʾ'], 'ى': ['ألف مقصورة', 'Alif maqṣūrah'], 'ة': ['تاء مربوطة', 'Tāʾ marbūṭah']};
      function hName(m){
        const has = c => m.indexOf(c) >= 0, out = [];
        if(has('\u0651')) out.push(['شدّة', 'shaddah']);
        if(has('\u064B') || has('\u08F0')) out.push(['تنوين فتح', 'tanwīn fatḥ']); else if(has('\u064D') || has('\u08F2')) out.push(['تنوين كسر', 'tanwīn kasr']); else if(has('\u064C') || has('\u08F1')) out.push(['تنوين ضم', 'tanwīn ḍamm']);
        else if(has('\u064E')) out.push(['فتحة', 'fatḥah']); else if(has('\u0650')) out.push(['كسرة', 'kasrah']); else if(has('\u064F')) out.push(['ضمة', 'ḍammah']);
        else if(has('\u0652') || has('\u06E1')) out.push(['سكون', 'sukūn']);
        if(has('\u0670')) out.push(['ألف خنجرية (مدّ)', 'small alif (madd)']);
        if(has('\u0653')) out.push(['علامة مدّ', 'madd sign']);
        return out.length ? out : [['بلا حركة (حرف مدّ أو لا يُنطق)', 'no mark (madd letter or silent)']];
      }
      function clusters(t){ const out = []; [...t].forEach(c => { if(MARK.test(c) || c === '\u0640') { if(out.length) out[out.length - 1].m += c; } else out.push({c, m: ''}); }); return out; }
      function quizTxt(v){
        return '<span class="qhf">' + v.words.map((w, wi) => '<span class="qw">' + clusters(w.t).map((k, ki) => { const id = v.n + ':' + wi + ':' + ki;
          return LNAME[k.c] ? '<span class="qlq' + (ZS === id ? ' sel' : '') + '" data-q="' + id + '">' + mus(k.c + k.m) + '</span>' : mus(k.c + k.m); }).join('') + '</span>').join(' ') + ' <span class="qam">﴿' + arNum(v.n) + '﴾</span></span>'; }
      function zInfo(id){ const [n, wi, ki] = id.split(':').map(Number), v = A.find(y => y.n === n); if(!v) return null; const k = clusters(v.words[wi].t)[ki]; return k ? {k, name: LNAME[k.c], h: hName(k.m)} : null; }
      function quizPanel(){
        if(!ZS) return '<div class="qlz"><div class="q">👆 ' + L('اضغط على أي حرف في الآية، أو', 'Tap any letter in the ayah, or') + ' <button type="button" data-zr style="font:inherit;font-weight:800;border:2px solid #F2C14E;border-radius:12px;background:#fff;cursor:pointer;padding:2px 12px">🎲 ' + L('حرف عشوائي', 'Random letter') + '</button></div>' + (ZN ? '<div class="sc">⭐ ' + ZN + '</div>' : '') + '</div>';
        const z = zInfo(ZS); if(!z) return '';
        return '<div class="qlz"><div class="q">❓ ' + L('ما اسم هذا الحرف؟ وما حركته؟', 'What is this letter? And its ḥaraka?') + '</div>' +
          (ZR ? '<div class="ans"><b>' + mus(z.k.c + z.k.m) + '</b> ' + L(z.name[0], z.name[1]) + ' · ' + z.h.map(x => L(x[0], x[1])).join(' + ') + '</div>' : '') +
          '<div class="row"><button type="button" class="ok" data-zok>✅ ' + L('صح — أحسنت', 'Right — well done') + '</button><button type="button" class="no" data-zno>🔁 ' + L('حاول مرة أخرى', 'Try again') + '</button>' +
          '<button type="button" data-zsh>👁️ ' + L('أظهر الإجابة', 'Show answer') + '</button><button type="button" data-zr>🎲 ' + L('حرف آخر', 'Another letter') + '</button></div>' + (ZN ? '<div class="sc">⭐ ' + ZN + '</div>' : '') + '</div>';
      }
      function bindQuiz(){
        if(!LZ) return;
        g.querySelectorAll('[data-q]').forEach(el => el.onclick = e => { e.stopPropagation(); ZS = el.dataset.q; ZR = false; draw(); const s2 = g.querySelector('.qlq.sel'); if(s2) pop(s2); });
        const pick = () => { const all = [...g.querySelectorAll('[data-q]')].map(x => x.dataset.q).filter(x => x !== ZS); if(!all.length) return; ZS = all[Math.floor(Math.random() * all.length)]; ZR = false; draw(); const s2 = g.querySelector('.qlq.sel'); if(s2) pop(s2); };
        g.querySelectorAll('[data-zr]').forEach(b => b.onclick = pick);
        const ok = g.querySelector('[data-zok]'); if(ok) ok.onclick = () => { ZR = true; ZN++; react(ZN % 5); draw(); };
        const no = g.querySelector('[data-zno]'); if(no) no.onclick = () => { const s2 = g.querySelector('.qlq.sel'); if(s2) s2.animate([{transform: 'translateX(0)'}, {transform: 'translateX(-8px)'}, {transform: 'translateX(8px)'}, {transform: 'translateX(0)'}], {duration: 320});
          const b2 = document.createElement('div'); b2.className = 'qban'; b2.innerHTML = '<span>💪</span>' + L('حاول مرة أخرى', 'Try again'); document.body.appendChild(b2); setTimeout(() => b2.classList.add('out'), 1200); setTimeout(() => b2.remove(), 1700); };
        const sh = g.querySelector('[data-zsh]'); if(sh) sh.onclick = () => { ZR = true; draw(); };
      }
      function bindLetters(){
        if(!(LM && LT)) return;
        const ws = [...g.querySelectorAll('.qlw')], need = ws.filter(w => w.querySelector('.qlx')).length, lc = g.querySelector('[data-lc]');
        const upd = () => { if(lc) lc.textContent = LQ ? '🔎 ' + ws.filter(w => found.has(w.dataset.wi) && w.querySelector('.qlx')).length + ' / ' + need : '✨ ' + g.querySelectorAll('.qlx').length + ' ' + L('مرة', 'times'); };
        upd();
        ws.forEach(w => w.onclick = () => { if(!LQ){ pop(w); return; }
          if(w.querySelector('.qlx')){ if(found.has(w.dataset.wi)) return; found.add(w.dataset.wi); w.querySelectorAll('.qlx').forEach(z => z.classList.remove('hide')); chime(1); pop(w); upd();
            if(ws.filter(z => z.querySelector('.qlx')).every(z => found.has(z.dataset.wi))) setTimeout(() => react(0), 500); }
          else w.animate([{transform: 'translateX(0)'}, {transform: 'translateX(-8px)'}, {transform: 'translateX(8px)'}, {transform: 'translateX(0)'}], {duration: 300}); });
      }
      const LCODE = c => ({'ا': '627', 'ى': '627'})[c] || c.charCodeAt(0).toString(16);
      const sayLetter = c => { try{ new Audio((C.base || '../') + 'assets/audio/hats-sounds/clips/s_' + LCODE(c) + '_a.mp3').play().catch(() => {}); }catch(_){} };
      /* the word pops up big (and stays highlighted) */
      function pop(w){ g.querySelectorAll('.qw.say').forEach(y => y.classList.remove('say')); w.classList.add('say');
        const r = w.getBoundingClientRect(), b = document.createElement('div'); b.className = 'qbub'; b.innerHTML = w.innerHTML; b.style.fontFamily = getComputedStyle(w).fontFamily;
        document.body.appendChild(b); const bw = b.offsetWidth; b.style.left = Math.max(8, Math.min(innerWidth - bw - 8, r.left + r.width / 2 - bw / 2)) + 'px'; b.style.top = Math.max(8, r.top - b.offsetHeight - 10) + 'px';
        setTimeout(() => b.classList.add('out'), 1700); setTimeout(() => b.remove(), 2100); }
      /* 👏 reactions: big emoji rain + banner + Arabic praise voice */
      const RX = [['👏', 'تصفيق', 'Applause', 'well_done'], ['🌟', 'ممتاز', 'Excellent', 'excellent'], ['💯', 'ما شاء الله', 'Masha’Allah', 'mashaallah'], ['❤️', 'قراءة جميلة', 'Beautiful reading', 'beautiful'], ['🎉', 'جزاك الله خيرًا', 'Jazak Allahu khayran', 'jazak']];
      function clap(){ try{ const ac = window.__qac = window.__qac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume();
        for(let k = 0; k < 14; k++){ const t = ac.currentTime + k * .09 + Math.random() * .03, len = .06, buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = buf.getChannelData(0); for(let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 3);
          const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), gn = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 1400 + Math.random() * 700; gn.gain.value = .55; src.buffer = buf; src.connect(bp).connect(gn).connect(ac.destination); src.start(t); } }catch(_){} }
      /* sound effects only — no spoken voice */
      function chime(k){ try{ const ac = window.__qac = window.__qac || new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume();
        const N = [[523, 659, 784, 1047], [659, 784, 988, 1319], [587, 740, 880, 1175], [523, 784, 1047, 1568]][(k - 1) % 4];
        N.concat([N[3] * 1.26]).forEach((f, j) => { const t = ac.currentTime + j * .11, o = ac.createOscillator(), gn = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(.22, t + .02); gn.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(gn).connect(ac.destination); o.start(t); o.stop(t + .55); });
        for(let j = 0; j < 8; j++){ const t = ac.currentTime + .5 + j * .05, o = ac.createOscillator(), gn = ac.createGain(); o.type = 'sine'; o.frequency.value = 2000 + Math.random() * 2500; gn.gain.setValueAtTime(.06, t); gn.gain.exponentialRampToValueAtTime(.001, t + .15); o.connect(gn).connect(ac.destination); o.start(t); o.stop(t + .16); } }catch(_){} }
      function react(k){ const r = RX[k];
        if(k === 0) clap(); else chime(k);
        const ban = document.createElement('div'); ban.className = 'qban'; ban.innerHTML = '<span>' + r[0] + '</span>' + L(r[1], r[2]) + (k === 0 ? '!' : ''); document.body.appendChild(ban); setTimeout(() => ban.classList.add('out'), 1900); setTimeout(() => ban.remove(), 2400);
        for(let j = 0; j < 26; j++){ const e = document.createElement('div'); e.className = 'qrain'; e.textContent = r[0]; e.style.left = Math.random() * 100 + 'vw'; e.style.fontSize = (28 + Math.random() * 40) + 'px'; e.style.animationDelay = Math.random() * .6 + 's'; e.style.animationDuration = (1.8 + Math.random() * 1.2) + 's'; document.body.appendChild(e); setTimeout(() => e.remove(), 3800); } }
      const ph = t => { phase = t; const el = g.querySelector('[data-ph]'); if(el) el.innerHTML = t; };
      const hi = n => { playing = n; g.querySelectorAll('[data-ay]').forEach(el => el.classList.toggle('play', +el.dataset.ay === n)); };
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const cue = k => { try{ window.TQFX && TQFX.cue && TQFX.cue(k); }catch(_){} };
      const playOne = n => new Promise(res => { au.src = url(n); au.playbackRate = S.speed; au.onended = () => res(au.duration || 3); au.onerror = () => res(3); au.play().catch(() => res(3)); });
      async function play(){
        const t = ++tok, ch = chunk(); draw();
        for(let r = 1; r <= S.rep; r++){
          for(const v of ch){
            if(t !== tok || my !== C.state.gen) return;
            if(r === 1 && v === ch[0]) cue('listen');
            ph('🎧 ' + L('استمع', 'Listen') + ' · ' + arNum(v.n) + ' · ' + r + '/' + S.rep); hi(v.n);
            const d = await playOne(v.n); if(t !== tok) return;
            if(S.echo){ cue('repeat'); ph('🗣️ ' + L('ردّد الآن…', 'Now repeat…') + ' · ' + arNum(v.n)); hi(v.n); await wait(Math.max(1500, d / S.speed * 1000 * 1.1)); if(t !== tok) return; }
          }
        }
        hi(-1); tok = 0;
        if(S.echo){ cue('alone'); ph('⭐ ' + L('الآن اقرأ وحدك، ثم اضغط «حفظتُها»', 'Now read alone, then press “Memorised it”')); }
        else ph('✅ ' + L('انتهى التكرار', 'Repeats done'));
        draw();
      }
      function stop(){ tok = 0; try{ au.pause(); }catch(_){} playing = -1; phase = ''; draw(); }
      async function record(){
        const n = chunk()[0].n;
        if(mr){ mr.stop(); return; }
        try{ stop(); const st = await navigator.mediaDevices.getUserMedia({audio: true}); const parts = []; mr = new MediaRecorder(st);
          mr.ondataavailable = e => parts.push(e.data);
          mr.onstop = () => { st.getTracks().forEach(t2 => t2.stop()); rec[n] = URL.createObjectURL(new Blob(parts, {type: mr.mimeType || 'audio/webm'})); mr = null; ph('🎙️ ' + L('تم التسجيل: اسمع صوتك ثم صوت الحصري', 'Recorded: hear yourself, then al-Husary')); draw(); };
          mr.start(); ph('🔴 ' + L('يسجّل… اقرأ الآية', 'Recording… read the ayah')); draw();
        }catch(_){ mr = null; ph('⚠️ ' + L('لم يُسمح بالمايك', 'Microphone not allowed')); }
      }
      function done(b){
        stop(); const ch = chunk(); ch.forEach(v => lit.add(v.n)); react(lit.size >= A.length ? 0 : 1 + Math.floor(Math.random() * 4));
        C.mark('🎙️ ' + L('احفظ معي', 'Memorise') + ': ' + nameAr(x.s) + ' ' + ch.map(v => v.n).join('،'), 'حفظها', true);
        if(lit.size >= A.length){ draw(); setTimeout(() => { if(my === C.state.gen) C.endCard(x, i, lit.size, A.length); }, 1800); return; }
        if(S.span !== 'all'){ const nx = A.findIndex(v => !lit.has(v.n)); cur = nx < 0 ? cur : nx; }
        draw();
      }
    }
    return {qfill, qwrite, qorder, qballoon, qmatch, qnext, qhunt, qprev, qfirst, qend, qhear, qrule, qhide, qmem, xo};
  }
  window.TQQH = {ext, icons: {qfill: '🧩', qwrite: '✍️', qorder: '🔀', qballoon: '🎈', qmatch: '🃏', qnext: '⏭', qhunt: '🎯', qprev: '⏮', qfirst: '🚪', qend: '🏁', qhear: '🎧', qrule: '🎨', qhide: '🙈', qmem: '🎙️', xo: '❌'}, max: x => x.t === 'qmem' ? x.to - x.from + 1 : ['qprev', 'qfirst', 'qend', 'qhear', 'qrule', 'qhide'].includes(x.t) ? Math.min(x.rounds || 8, x.t === 'qrule' ? 8 : x.to - x.from + 1) : x.t === 'qfill' ? (x.rounds || 3) : x.t === 'qhunt' ? (x.rounds || 8) : x.t === 'qorder' ? (x.est || (x.to - x.from + 1)) : x.t === 'qballoon' ? (x.to - x.from + 1) : x.t === 'qmatch' ? Math.min(6, x.to - x.from + 1) : x.t === 'qnext' ? Math.max(1, x.to - x.from) : x.t === 'qwrite' ? ((x.mode === 'both' ? 2 : 1) * (x.to - x.from + 1)) : 0};
})();
