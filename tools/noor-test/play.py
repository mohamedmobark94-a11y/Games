import os,sys
from playwright.sync_api import sync_playwright as P
from collections import Counter
B='http://localhost:8765/noor/?solo=1'; mock=open('tools/noor-test/mock.js').read(); err=[]
BOT="""async([id,k,pl])=>{const A=NOORAPP,w=ms=>new Promise(r=>setTimeout(r,ms));A.U.pl=pl;A.U.vs=pl.length>2;A.open(id,0);const L=A.PL.L;let g=A.GAMES.find(x=>x.k===k);if(g&&!g.can(L))return 'n/a';
 A.PL.st[0]={k};document.querySelectorAll('.pips button')[0].click();const q=(s)=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden');let last=0;
 for(let n=0;n<900;n++){await w(3);if(!A.PL)return 'left';if(q('.end').length||A.PL.i>0)return 'ok '+n+' turn'+A.PL.turn;if(k==='hid'&&!q('.hid b').length)return 'ok '+n;if(k==='hot'&&A.PL.dn[0])return 'ok '+n;
  const y=q('#mk [data-y]');if(y.length&&!(k==='twin'&&0)){(n%7===3?q('#mk [data-n]')[0]:y[0]).click();continue}
  const m=q('#mk .btn');if(m.length){m[0].click();continue}
  const st=q('#sg .btn:not(.w)').filter(b=>!b.dataset.p);if(['race','dice','gone','hot'].includes(k)&&st.length){st[0].click();continue}if(k==='trace'){st[0].click();continue}
  const c=q('#sg [data-v],#sg [data-t],#sg [data-b],#sg [data-c]:not(.d):not(.o),#sg [data-x]:not(.d),#sg [data-o]').filter(b=>!b.classList.contains('pp')&&!b.classList.contains('a')&&!b.classList.contains('b'));if(c.length)c[Math.random()*c.length|0].click()}
 return 'STUCK '+document.querySelector('#sg').innerText.slice(0,80)}"""
with P() as pw:
    b=pw.chromium.launch(); c=b.new_context(viewport={'width':1366,'height':700}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=mock,content_type='text/javascript')); c.route('**/fonts.*/**',lambda r:r.abort()); c.route('**/*.mp3',lambda r:r.abort())
    c.add_init_script("const st=window.setTimeout,si=window.setInterval;window.setTimeout=(f,t,...a)=>st(f,t>20?t/40:t,...a);window.setInterval=(f,t,...a)=>si(f,t/40,...a);")
    p=c.new_page(); p.on('pageerror',lambda e:err.append(str(e)[:300])); p.goto(B); p.wait_for_timeout(800)
    one=[{'id':'a','n':'سالم','g':'m','age':9}]; three=one+[{'id':'b','n':'هناء','g':'f','age':8},{'id':'c','n':'بدر','g':'m','age':11}]
    ks=p.evaluate("NOORAPP.GAMES.map(g=>g.k).filter(k=>!NOORAPP.SC.some(s=>s.k===k))"); res={}   # the scene games are played by scenes.py
    for ln in (sys.argv[1].split(',')):
        for k in ks+(['rule','cards','blend','quran'] if ln not in('letters9',) else ['rule','cards','popl'])+(['three','mouth','terms'] if ln=='harakat1' else []):
            for pl,nm in((one,1),(three,3)):
                r=p.evaluate(BOT,[ln,k,pl]);print(ln,k,nm,r[:90],flush=True) if r[:2] not in('ok','n/') else None; res.setdefault(k,[]).append((r.split()[0],ln,nm,r))
    for ln,k in [] if len(sys.argv)<3 else [('letters1','tf'),('letters2','pic'),('letters3','how'),('letters3','pic'),('letters10','sort'),('letters11','sort'),('letters11','pop'),('letters11','how'),('letters14','popl'),('letters14','duel'),('join2','pos'),('join5','pos'),('join9','pos'),('join10','find'),('join11','find'),('join9','find'),('harakat16','chain')]:
        r=p.evaluate(BOT,[ln,k,one]); res.setdefault(k+'*',[]).append((r.split()[0],ln,1,r))
    for k,v in res.items(): print(k,dict(Counter(x[0] for x in v)),[x[1:] for x in v if x[0] in('STUCK','left')][:3])
    b.close(); print('ERR',Counter(err).most_common(6))
