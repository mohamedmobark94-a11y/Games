# plays every activity made from the book's explanation pages (noor/explain.js) to its end; run from the repo root with the local server on 8765
import sys
from playwright.sync_api import sync_playwright as P
BOT="""async([l,i,pl])=>{const A=NOORAPP,w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden');A.U.pl=pl;A.open(l,0);document.querySelectorAll('.pips button')[i].click();await w(3);
 for(let n=0;n<700;n++){if(!A.PL)return 'left';if(q('.end').length)return 'ok';const h=q('.hold')[0];if(h){const t=q('.xa')[0].textContent,m=/[اىيو]$/.test(t)?2:1;if(!/good/.test(document.querySelector('[data-m]').className)){h.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}));const t0=performance.now();while(performance.now()-t0<m*700)await w(400);h.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}))}await w(300);continue}
  const y=q('#mk [data-y]');if(y.length){y[0].click();await w(3);continue}const b=q('#mk .btn');if(b.length){b[0].click();await w(3);continue}const c=q('#sg [data-v],#sg [data-t]:not(.ok)');if(c.length)c[Math.random()*c.length|0].click();await w(4)}return 'STUCK '+document.querySelector('#sg').innerText.slice(0,60)}"""
with P() as pw:
    b=pw.chromium.launch(); c=b.new_context(viewport={'width':1280,'height':640}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript')); c.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t>20?t/40:t,...a);")
    p=c.new_page(); err=[]; p.on('pageerror',lambda e:err.append((str(e)+' '+(e.stack or ''))[:420])); p.goto('http://localhost:8765/noor/?solo=1'); p.wait_for_timeout(900)
    J=p.evaluate("NOORAPP.LS.flatMap(l=>NOORAPP.plan(l).map((s,i)=>[l.id,i,s.k,s.x]).filter(s=>NOORAPP.XP.step[s[2]]||['mouth','terms3','three'].includes(s[2])))"); print(len(J),'activities; pages left as pictures:',p.evaluate("NOORAPP.LS.flatMap(l=>l.ex||[])")); done={}
    one=[{'id':'a','n':'سالم','g':'m','age':9}]; three=one+[{'id':'b','n':'هناء','g':'f','age':8},{'id':'c','n':'بدر','g':'m','age':11}]
    for l,i,k,x in J:
        for pl in (one,three) if len(sys.argv)<2 else (one,):
            i2=p.evaluate("([l,k,x])=>{NOORAPP.open(l,0);return NOORAPP.PL.st.findIndex(s=>s.k===k&&(s.x||null)===x)}",[l,k,x])
            r=p.evaluate(BOT,[l,i2,pl]); done[r.split()[0]]=done.get(r.split()[0],0)+1
            if r!='ok': print(l,k,x,len(pl),r,flush=True)
    print(done,'ERR',sorted(set(err))[:6]); b.close()
