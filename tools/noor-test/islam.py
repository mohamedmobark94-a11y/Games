"""Checks the Islamic Studies book: every screen of every lesson (errors, missing pictures, text cut off), then every game played to its end.
   python3 -m http.server 8765 (from the repo root) ; python3 tools/noor-test/islam.py [look,…] [lang,…] [lesson,…] [WxH]"""
import sys
from playwright.sync_api import sync_playwright as P
A=sys.argv[1:]+['']*4; LK=(A[0] or 'kid,teen,old').split(','); LG=(A[1] or 'both,en,ar').split(','); ONLY=[x for x in A[2].split(',') if x]; W,H=map(int,(A[3] or '1440x810').split('x'))
CUT="""()=>{const o=[],s=document.querySelector('#st'),R=s.getBoundingClientRect(),in_=e=>{for(let p=e;p&&p!==s;p=p.parentElement){const c=getComputedStyle(p);if(c.visibility==='hidden'||c.display==='none'||c.opacity==='0')return 0;}return 1};
 s.querySelectorAll('.bub,.crd button,.hko button,.crdS,.dtx,.dq,.idr>div,.cls button,.rsn,.cue,.shs button,.acd>*,.chn>div,.env,.spk2,.pos,.ppl button,.prs button,.why>div,.tk .fr>span,.wp,.wgn,.stq button,.lnk button,.mem .fr,.say,.cd,.awd,.fin,.wls span,.ch span,.hsh>div,.nfy>div,.nfw,.wsh,.wdy>span,.lnm button,.trc,.stn:not(.fly),.rps button,.fvl,.ans2,.msp .btn').forEach(e=>{if(!in_(e))return;const r=e.getBoundingClientRect();if(!r.width||e.closest('.sky,.fsh,.trn2'))return;
  if(r.left<R.left-3||r.right>R.right+3||(r.bottom>R.bottom+3&&s.scrollHeight<=s.clientHeight+3&&!e.closest('.st'))||r.top<R.top-3)o.push('out '+e.className+' '+e.textContent.slice(0,30));
  if((e.scrollWidth>e.clientWidth+4&&!e.matches('.rps button'))||(e.scrollHeight>e.clientHeight+6&&!e.matches('.wp,.cd')))o.push('cut '+(e.className||e.tagName)+' '+e.textContent.slice(0,30)+' '+e.scrollHeight+'/'+e.clientHeight)});
 if(s.scrollHeight>s.clientHeight+8&&!s.matches('.gr,.hm,.alb'))o.push('scroll '+s.className+' '+s.scrollHeight+'/'+s.clientHeight);
 document.querySelectorAll('#st img').forEach(i=>{if(i.complete&&!i.naturalWidth)o.push('img '+i.src.slice(-50))});return o}"""
PLAY="""async k=>{const w=t=>new Promise(r=>setTimeout(r,t)),$$=s=>[...document.querySelectorAll('#st '+s)],L=ISL[ISM.X.ID],vis=b=>!b.disabled&&!b.matches('.gone,.got,.ok,.off,.op'),end=()=>document.querySelector('#st .fin'),txt=x=>{const d=document.createElement('div');d.innerHTML=ISM.X.S(x);return d.textContent};ISM.play(k);await w(30);
 const cut=(%s)();let g=0;
 if(k==='draw'){document.querySelector('[data-ok]').click();}
 else if(k==='order'){for(const s of L.o){$$('.stq button').find(b=>b.dataset.x===s).click();await w(5)}}
 else if(k==='link'){const f=(b,t,x)=>{const r=b.querySelector('i').getBoundingClientRect();(x||b).dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:r.left+5,clientY:r.top+5,pointerId:1,pointerType:'pen'}))};for(const a of $$('[data-a]')){const b=$$('[data-b]').find(z=>z.dataset.b===a.dataset.a);f(a,'pointerdown');f(b,'pointermove',document.querySelector('.lnk'));f(b,'pointerup',document.querySelector('.lnk'));await w(5)}}
 else if(k==='words'){const e=(c,t)=>{const b=document.querySelector('[data-c="'+c.join(',')+'"]'),r=b.getBoundingClientRect();b.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:1,pointerType:'pen'}))};for(const [a,b] of ISM.X.solve()){e(a,'pointerdown');e(b,'pointermove');e(b,'pointerup');await w(5)}}
 else if(k==='build'){for(let i=0;i<4000&&!end();i++){const r=$$('.rps [data-j^=a]').filter(vis);if(r.length){r[0].click();$$('.rps [data-j]').find(z=>z.dataset.j==='b'+r[0].dataset.j.slice(1)).click()}else{const b=$$('[data-j]').filter(z=>!z.disabled);if(b.length)b[g++%%b.length].click()}const m=(%s)();m.forEach(x=>cut.includes(x)||x.startsWith('out stn')||cut.push(x));await w(4)}}
 else if(k==='time'){for(let i=0;i<5;i++){$$('.tq button')[0].click();await w(120)}return cut}
 else for(let i=0;i<4000&&!end();i++){let b;if(k==='dua'||k==='spell'){b=$$('[data-j]').filter(vis);if(b.length)b[i%%b.length].click()}
  else if(k==='mem'){const o=$$('.op:not(.ok)');if(o.length<2){const c=$$('.mem button').filter(vis),T=c.map(z=>z.querySelector('.fr').textContent);let d=0;for(const p of L.m){const x=c[T.indexOf(txt(p[0]))],y=c[T.indexOf(txt(p[1]))];if(x&&y){x.click();y.click();d=1;break}}}}
  else if(k==='pop'){const s=L.s,A=(s.B.length>s.A.length?s.B:s.A).map(txt);b=$$('[data-j]').filter(vis).find(z=>A.includes(z.textContent));if(b)b.click()}
  else {b=k==='tf'?$$('[data-y]'):$$('[data-j],[data-y]').filter(vis);if(b.length){b[g++%%b.length].click()}}
  await w(4)}
 for(let i=0;i<900&&!end();i++)await w(4);if(!end())cut.push('NOT FINISHED');else cut.push(...(%s)().map(x=>'end '+x));return cut}"""%(CUT,CUT,CUT)
n=bad=gm=0
with P() as pw:
    b=pw.chromium.launch()
    for lk in LK:
        for lg in LG:
            c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce'); c.route('**/supabase.min.js',lambda r:r.fulfill(body='',content_type='text/javascript')); c.route('**everyayah**',lambda r:r.abort())
            p=c.new_page(); er=[]; p.on('pageerror',lambda e:er.append('ERR '+str(e)[:160]+' '+(e.stack or '')[:260])); p.on('response',lambda r:er.append(f'{r.status} {r.url[-60:]}') if r.status>=400 and 'localhost' in r.url else 0)
            p.goto('http://localhost:8765/islam/'); p.wait_for_timeout(1500); p.evaluate("([m,l])=>{document.querySelector('[data-vr='+m+']').click();document.querySelector('[data-lg='+l+']').click();ISM.U.lv=2}",[lk,lg]); p.wait_for_timeout(300)
            def rep(w,l):
                global bad
                for x in dict.fromkeys(l+er): bad+=1; print(lk,lg,w,'|',x)
                er.clear()
            rep('map',p.evaluate(CUT))
            for id in ONLY or p.evaluate("Object.keys(ISL)"):
                p.evaluate("i=>ISM.pick(i)",id)
                for st in p.evaluate("ISM.steps()"):
                    for i in range(p.evaluate("s=>ISM.screens(s).length",st)):
                        p.evaluate("([s,i])=>ISM.go(s,i)",[st,i]); p.wait_for_timeout(60); n+=1
                        fn=p.evaluate('i=>ISM.screens()[i].f',i)
                        if fn in('rev','sit','tale','kase','hands'): p.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t));for(const q of ['.rvk button','.hko button','.chs button','.chs button','.chs button','.chs button','.chs button'])for(const b of document.querySelectorAll('#st '+q)){if(!b.disabled&&!(b.closest('.hko')&&document.querySelector('.hko .y')))b.click();await w(5)}if(document.querySelector('.fvh')){await w(1700);document.querySelectorAll('.fvl').forEach(b=>b.click());await w(20);if(!document.querySelector('.hka .ans'))window.__bad=1}const tb=document.querySelector('.trc');if(tb){for(const i of tb.querySelectorAll('[data-f]')){const r=i.getBoundingClientRect();tb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:1,pointerType:'pen'}));await w(5)}await w(1400);for(const b of document.querySelectorAll('.lnm .chs button')){if(!document.querySelector('.lnm .chs .y'))b.click();await w(5)}}for(let q=0;q<4;q++){const b=document.querySelector('.ctl2 [data-c="'+(q<2?1:0)+'"]');if(b)b.click();await w(5)}if(document.querySelector('.hsh'))await w(3000);const wb=document.querySelector('.wsh');if(wb){const c=wb.querySelector('canvas'),P=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:x,clientY:y,pointerId:1,pointerType:'pen'}));for(let k=0;k<5;k++){for(let q=0;q<60&&!wb.classList.contains('dirty');q++)await w(50);const r=c.getBoundingClientRect();for(let y=.01;y<1;y+=.06){P('pointerdown',r.left+r.width*.1,r.top+r.height*y);P('pointermove',r.left+r.width*.9,r.top+r.height*y);P('pointerup',r.left+r.width*.9,r.top+r.height*y)}}await w(1500);for(let q=0;q<3;q++)for(const b of document.querySelectorAll('.lnm .chs button')){if(!b.disabled&&!document.querySelector('.lnm .chs .y'))b.click();await w(5)}if(!document.querySelector('.hka .ans'))window.__bad=1}const nf=document.querySelector('.nfy');if(nf){const P=(e,t,x,y)=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:x,clientY:y,pointerId:1,pointerType:'pen'}));for(const i of nf.children){const r=i.getBoundingClientRect();P(nf,'pointerdown',r.left+8,r.top+8);P(nf,'pointermove',r.right-8,r.bottom-8);P(nf,'pointerup',r.right-8,r.bottom-8);await w(20)}await w(2100);const c=document.querySelector('.nfw canvas');if(c){const r=c.getBoundingClientRect();for(let k=.04;k<1;k+=.07){P(c,'pointerdown',r.left+4,r.top+r.height*k);P(c,'pointermove',r.right-4,r.top+r.height*k);P(c,'pointerup',r.right-4,r.top+r.height*k)}await w(100)}if(!document.querySelector('.hka .ans'))window.__bad=1}if(document.querySelector('.trc,.hsh')&&!document.querySelector('.hka .ans'))window.__bad=1;if(document.querySelector('.bld')){await w(1000);document.querySelectorAll('.acs button').forEach(b=>b.click())}await w(560)}""")
                        if fn=='hook': p.evaluate("()=>{const t=document.createElement('div');t.innerHTML=ISM.X.S(ISL[ISM.X.ID].h[1]);[...document.querySelectorAll('.hko button')].find(b=>b.textContent===t.textContent).click()}")
                        if st=='learn': p.evaluate("()=>document.querySelectorAll('.crd button').forEach(b=>b.click())"); p.evaluate("()=>{const b=document.querySelectorAll('#st [data-y]');b.forEach(x=>x.click())}")
                        if st=='do': p.evaluate("()=>document.querySelectorAll('.tk').forEach(b=>b.click())")
                        p.wait_for_timeout(40); rep(f'{id} {st} {i+1}',p.evaluate(CUT)+(['HANDS NOT FINISHED'] if p.evaluate("()=>{const b=window.__bad;window.__bad=0;return !!b}") else []))
                p.evaluate("()=>ISM.award()"); p.wait_for_timeout(1700); rep(id+' award',p.evaluate(CUT))
                p.evaluate("()=>{window.__st=window.__st||window.setTimeout;window.setTimeout=(f,t,...a)=>__st(f,(t||0)/40,...a)}")
                for g in [x for x in p.evaluate("ISM.games()") if x!='case']:   # case.py plays the detective
                    gm+=1; rep(f'{id} game {g}',p.evaluate(PLAY,g))
                p.evaluate("()=>{window.setTimeout=window.__st}")
            p.evaluate("ISM.play('exam')"); p.wait_for_timeout(50); rep('exam',p.evaluate(CUT)); c.close()
    b.close()
print('screens',n,'games',gm,'notes',bad)
