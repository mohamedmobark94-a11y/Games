/* TQWorld: the place behind every lesson screen, and the way from one step to the next. One engine for the three books (Mohamed 2026-12-29).
     TQWorld.show(st, {pl, look, ord, key, lang, pic, name})  after the page has drawn its screen
        st   the stage. It stays the page's own; the picture stands behind it in its own layer
        pl   the heading of the step: s start · l learn · p practise · g games · m my mission (as in tq-one.js)
        look 'k' children · 't' young people · 'o' adults          ord  the place of the screen in the lesson (bigger = later)
        key  the lesson. Same key and ord (a change of language) = nothing moves          pic  the screen's own world, in place of the station's
     TQWorld.hide(st, {pl, name, lang})  a screen with a world of its own (a game, the contents page)
     TQWorld.pan(i)                      the camera moves a little (the next line of a story)
   The pictures (assets/img/place/<look>-<pl>.webp) keep their things at the edges and an empty middle, so the lesson stays big and the place is still seen.
   Nothing here moves by itself except a few slow specks at the edges: he shares his screen, and a moving picture makes the call blurry. */
window.TQWorld = (() => {
  const B = new URL('img/place/', document.currentScript.src).href, RM = matchMedia('(prefers-reduced-motion: reduce)'),
    NAME = {s: ['نبدأ', 'Start'], l: ['نتعلّم', 'Learn'], p: ['نتدرّب', 'Practise'], g: ['ألعاب', 'Games'], m: ['مهمّتي', 'My mission']},
    PAN = [0, -3, 2.4, -1.4, 3, -2.4, 1.2], url = (look, pl) => look === 'o' && pl === 'g' ? new URL('../play/bg-lounge.jpg', B).href : B + look + '-' + pl + '.webp';
  let lay = null, cur = '', at = null, was = null, ro = null, S = null, mark = null, tt = 0, pre = {};
  const sfx = (n, v, r) => window.TQR && TQR.sfx && TQR.sfx(n, v, r);
  function place(st){ if(S === st && lay && lay.isConnected) return; if(lay) lay.remove(); if(ro) ro.disconnect(); S = st; cur = ''; const p = st.parentElement; if(getComputedStyle(p).position === 'static') p.style.position = 'relative'; lay = document.createElement('div'); lay.className = 'tqw'; lay.setAttribute('aria-hidden', 'true'); p.insertBefore(lay, st); const f = () => { if(!lay) return; lay.style.cssText = 'left:' + st.offsetLeft + 'px;top:' + st.offsetTop + 'px;width:' + st.offsetWidth + 'px;height:' + st.offsetHeight + 'px;border-radius:' + getComputedStyle(st).borderRadius; }; f(); ro = new ResizeObserver(f); ro.observe(st); ro.observe(p); }
  const pan = i => { const e = lay && lay.querySelector('.tqw-p:last-of-type'); if(e) e.style.setProperty('--px', PAN[Math.abs(i) % PAN.length] + '%'); };
  function picture(u, dir, far){ const old = [...lay.querySelectorAll('.tqw-p')], e = document.createElement('div'); e.className = 'tqw-p'; e.style.backgroundImage = 'url("' + u + '")'; lay.insertBefore(e, lay.querySelector('.tqw-d')); const ms = far ? 720 : 480;
    old.slice(0, -1).forEach(o => o.remove()); const o = old[old.length - 1]; if(!o) return; if(RM.matches){ o.remove(); return; }
    /* travel: we walk into the old place and come out in the new one */
    const x = (document.documentElement.dir === 'rtl' ? 1 : -1) * dir * (far ? 9 : 5);
    o.animate([{scale: 1, opacity: 1}, {scale: far ? 1.55 : 1.12, translate: x + '% 0', opacity: 1, offset: .55}, {scale: far ? 1.9 : 1.2, translate: x * 1.5 + '% 0', opacity: 0}], {duration: ms, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards'}); setTimeout(() => o.remove(), ms + 40);
    e.animate([{scale: far ? 1.4 : 1.12, translate: -x + '% 0', opacity: 0}, {opacity: 0, offset: .28}, {opacity: 1, offset: .62}, {scale: 1, translate: '0 0', opacity: 1}], {duration: ms, easing: 'cubic-bezier(.2,.7,.2,1)'}); }
  /* the things on the screen come in one after another, from the side we are walking to */
  function parts(st){ let l = [st], n = 0; while(n++ < 5){ const m = l.flatMap(e => { const k = [...e.children].filter(c => c.offsetWidth && !c.matches('script,style,canvas')); return e === st || (k.length && k.length < 9 && e.offsetWidth * e.offsetHeight > st.offsetWidth * st.offsetHeight * .42 && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(e).backgroundColor) && !e.matches('.stage,.act2,svg')) ? k : [e]; }); if(m.length === l.length && m.every((x, i) => x === l[i]) || m.length > 14) break; l = m; } return l.slice(0, 14); }
  function enter(st, dir, wait){ if(RM.matches || !st.animate) return; const x = (document.documentElement.dir === 'rtl' ? -1 : 1) * dir * 54; parts(st).forEach((e, i) => { if(e === st || getComputedStyle(e).position === 'fixed') return; e.animate([{opacity: 0, transform: 'translate(' + x + 'px,14px) scale(.965)'}, {opacity: 1, offset: .5}, {opacity: 1, transform: 'none'}], {duration: 400, delay: wait + Math.min(i, 7) * 55, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'backwards'}); }); }
  function leaf(st, dir){ if(RM.matches) return; const rtl = document.documentElement.dir === 'rtl', left = (dir > 0) === rtl, e = document.createElement('div'); e.className = 'tqw-leaf ' + (left ? 'l' : 'r'); e.style.cssText = lay.style.cssText; e.innerHTML = '<i></i>'; st.parentElement.appendChild(e); e.firstChild.animate([{transform: 'rotateY(0)'}, {transform: 'rotateY(' + (left ? 180 : -180) + 'deg)'}], {duration: 640, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards'}); setTimeout(() => e.remove(), 650); }
  function title(st, o){ document.querySelectorAll('.tqw-t').forEach(e => e.remove()); const n = o.name || NAME[o.pl]; if(!n || RM.matches) return; const e = document.createElement('div'); e.className = 'tqw-t'; e.setAttribute('aria-hidden', 'true'); e.style.cssText = 'left:' + (st.offsetLeft + st.offsetWidth / 2) + 'px;top:' + (st.offsetTop + st.offsetHeight / 2) + 'px'; e.innerHTML = '<b>' + (o.lang === 'en' ? n[1] : n[0]) + '</b>' + (o.lang === 'both' ? '<small>' + n[1] + '</small>' : ''); st.parentElement.appendChild(e); clearTimeout(tt); tt = setTimeout(() => e.remove(), 1000); }
  /* the mark on the row of steps slides to the new step */
  function slide(){ const e = document.querySelector('.sts .on,.pips .on'); if(!e) return mark = null; const r = e.getBoundingClientRect(), o = mark; mark = r.left; if(o == null || RM.matches || Math.abs(o - r.left) < 4) return; e.animate([{transform: 'translateX(' + (o - r.left) + 'px)', zIndex: 2, position: 'relative'}, {transform: 'none', zIndex: 2, position: 'relative'}], {duration: 380, easing: 'cubic-bezier(.3,1.2,.4,1)'}); }
  /* a few slow specks, only near the edges: petals for children, light dust for the others */
  function specks(k){ let d = lay.querySelector('.tqw-d'); if(!d){ d = document.createElement('div'); d.className = 'tqw-d'; d.innerHTML = Array.from({length: 9}, (_, i) => '<i style="--x:' + (i % 2 ? 84 + (i * 7) % 15 : (i * 5) % 16) + '%;--t:' + (13 + (i * 37) % 11) + 's;--w:-' + (i * 29) % 19 + 's;--z:' + (.7 + (i % 3) * .3) + '"></i>').join(''); lay.appendChild(d); } d.dataset.k = k; }
  const ahead = (look, pl) => { const u = url(look, 'slpgm'['slpgm'.indexOf(pl) + 1] || 's'); if(pre[u]) return; pre[u] = 1; setTimeout(() => { new Image().src = u; }, 900); };
  return {
    url,
    show(st, o){ place(st); const u = o.pic || url(o.look, o.pl), same = was && was.key === o.key, ord = o.ord || 0, dir = same ? Math.sign(ord - was.ord) : 1, far = !same || was.pl !== o.pl, still = same && !dir && cur === u && !was.hid; st.dataset.tqw = o.look; lay.hidden = false; lay.dataset.k = o.look;
      const first = !cur; if(cur !== u){ picture(u, dir || 1, far && !first); cur = u; } specks(o.look === 'k' ? 'petal' : 'dust'); ahead(o.look, o.pl); pan(ord); slide(); if(still) return; const book = st.classList.contains('bk') && o.look === 'o';
      if(was || !first){ if(far){ title(st, o); sfx('travel', .9); } else if(book) sfx('page'); else sfx(dir < 0 ? 'back' : 'step'); }
      if(first && !was){ was = {key: o.key, ord, pl: o.pl}; return; }
      if(book && !far) leaf(st, dir || 1); else enter(st, dir || 1, far && was ? 260 : 40); was = {key: o.key, ord, pl: o.pl}; },
    hide(st, o){ delete st.dataset.tqw; if(lay) lay.hidden = true; cur = ''; if(lay) lay.querySelectorAll('.tqw-p').forEach(e => e.remove()); if(o){ slide(); title(st, o); was = {key: o.key, ord: o.ord || 0, pl: o.pl, hid: 1}; } else was = null; },
    pan
  };
})();
