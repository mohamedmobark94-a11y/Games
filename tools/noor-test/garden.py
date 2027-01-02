# tajweed's deep game «بستان التلاوة», played with a mouse as a pen, with pictures of every stage in /tmp/nr/g: garden.py <rule> <kid|teen|beg|old|acad> <ar|both|en> <WxH> [good|bad]
import sys, os
from playwright.sync_api import sync_playwright as P
rule,look,lg,wh,how=(sys.argv[1:]+['']*5)[:5]; W,H=map(int,wh.split('x')); tag=f'{rule.replace(":","_")}-{look}-{wh}'
os.makedirs('/tmp/nr/g',exist_ok=True)
with P() as pw:
    n=0; b=pw.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript'))
    p=c.new_page(); E=[]; p.on('pageerror',lambda e:E.append(str(e)+(e.stack or '')[:300])); mine=':' in rule; p.goto('http://localhost:8765/tajweed/'+(f'?embed=hw&mine={rule}&look={look}&lg={lg}' if mine else '')); p.wait_for_timeout(1500)   # a range like 105:1-5 instead of a rule: «أحكام آياتي»
    if mine: p.wait_for_selector('.gpn .gcd',timeout=20000)
    else: p.evaluate("([r,v,l])=>{TAJ.pick(r);document.querySelector('[data-lg='+l+']').click();TAJ.ver(v);window.__ms=[];TAJ.play('garden')}",[rule,look,lg]); p.wait_for_timeout(1500); n=0
    def shot(t=''):
        global n; n+=1; p.screenshot(path=f'/tmp/nr/g/{tag}-{n:02d}.png'); print(n,t, p.evaluate("(()=>{const o=[];const g=document.querySelector('.gpn');if(g&&innerWidth>820&&g.scrollHeight>g.clientHeight+2)o.push('over '+(g.scrollHeight-g.clientHeight));if(document.querySelector('.gpn')&&g.scrollWidth>g.clientWidth+2)o.push('wide');if(/undefined|NaN/.test(document.querySelector('#st').innerHTML))o.push('undef');const s=document.querySelector('.sc');if(innerWidth>820&&s.scrollHeight>s.clientHeight+2)o.push('sc over '+(s.scrollHeight-s.clientHeight));return o.join()})()"), '|', p.inner_text('.why')[:90].replace('\n',' / '))
    def drag(x0,y0,pts):
        p.mouse.move(x0,y0); p.mouse.down(); [p.mouse.move(x,y,steps=4) for x,y in pts]; p.mouse.up()
    import math
    def ring(i):
        r=p.evaluate("i=>{const r=document.querySelectorAll('.gay button')[i].getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}",i); cx,cy=(r[0]+r[2])/2,(r[1]+r[3])/2; rx,ry=(r[2]-r[0])/2+3,(r[3]-r[1])/2-2
        if how=='bad' and i%2: drag(cx,cy,[(cx+1,cy)]); return
        drag(cx+rx,cy,[(cx+rx*math.cos(t/10*6.28),cy+ry*math.sin(t/10*6.28)) for t in range(1,11)])
    for step in range(60):
        if p.query_selector('.fin'): p.wait_for_timeout(900); p.screenshot(path=f'/tmp/nr/g/{tag}-99.png'); print('fin'); break
        if p.query_selector('.gay button') and p.query_selector('[data-j=w]:not([disabled])'):
            nw=p.evaluate("document.querySelectorAll('.gay button').length"); shot('ayah')
            # the page itself is asked which words are right, by trying them one at a time
            need=p.evaluate("""()=>{const t=document.querySelector('.gay').innerText.replace(/\\s+/g,' ').trim();const r=Object.keys(TJQ.ay).find(r=>TJQ.ay[r].w.join(' ').replace(/\\s+/g,' ').trim()===t);return r?[r,TJQ.ay[r]]:null}""")
            st='u' if mine else p.evaluate("TJL[new URLSearchParams(location.search).get('l')].set||'c'"); kk=p.evaluate("document.querySelector('.gpn').dataset.k"); rl=kk if mine else p.evaluate("TJL[new URLSearchParams(location.search).get('l')].rule"); C=(need[1].get(st) or {}) if need else {}
            ok=[int(i) for i,v in C.items() if rl=='all' or v[0]==rl or len(v)>4 and any(z[0]==rl for z in v[4])]
            if how=='bad' and step<2: bad=[i for i in range(nw) if i not in ok and i-1 not in ok][:1]; ring(bad[0]); shot('one wrong'); p.click('[data-j=w]'); p.wait_for_timeout(500); shot('said why')
            for i in ok or range(nw): ring(i)
            p.wait_for_timeout(400); shot('circled'); p.click('[data-j=w]'); p.wait_for_timeout(1900); shot('opened'); p.wait_for_timeout(2600); continue
        if p.query_selector('.gws button:not([disabled])'):
            w=p.query_selector('.gws button:not([disabled])'); r=w.bounding_box(); k=p.evaluate("(b)=>b.p[2]",w); names=p.evaluate("k=>(TJRULE[k]?TJRULE[k].n:((TJL[new URLSearchParams(location.search).get('l')]||{}).chest||{no:['بلا الحكم','Without it']}).no).map(s=>s.split(':')[0])",k)
            t=p.evaluate("""n=>{const l=[...document.querySelectorAll('[data-b]')],e=l.find(x=>n.some(s=>x.childNodes[0].textContent.trim()===s||x.textContent.trim()===s||(x.querySelector('.en2')||{}).textContent===s));const f=(e||l[0]).getBoundingClientRect(),w=l.find(x=>x!==e).getBoundingClientRect();return [[f.left+f.width/2,f.top+f.height/2],[w.left+w.width/2,w.top+w.height/2]]}""",names)
            if how=='bad' and step%3==0:
                p.mouse.move(r['x']+r['width']/2,r['y']+20); p.mouse.down(); p.mouse.move(*t[1],steps=12); shot('line'); p.mouse.up(); p.wait_for_timeout(300); shot('wrong bed'); p.wait_for_timeout(700)
            drag(r['x']+r['width']/2,r['y']+20,[t[0]]); p.wait_for_timeout(400); 
            if step%3==0: shot('sorted')
            p.wait_for_timeout(700); continue
        if p.query_selector('[data-hold]'):
            shot('read'); h=p.query_selector('[data-hold]').bounding_box(); z=p.query_selector('[data-z]')
            if z and how!='bad' and step%2: z.click()
            else: p.mouse.move(h['x']+60,h['y']+40); p.mouse.down(); p.wait_for_timeout(1500); p.mouse.up()
            p.wait_for_timeout(300); shot('result')
            if how=='bad' and step%2: p.click('.gpn [data-j="0"]'); p.wait_for_timeout(300)
            elif p.query_selector('.gpn [data-j="1"]'): p.click('.gpn [data-j="1"]'); p.wait_for_timeout(2500)
            else: p.click('.gpn [data-j="0"]'); p.wait_for_timeout(200)
            continue
        q=p.query_selector('.sd')
        if q: p.wait_for_timeout(700); shot('dusk'); q.click(force=True); p.wait_for_timeout(700); shot('plant'); continue
        if p.query_selector('.gop button:not([disabled])'): p.query_selector('.gop button:not([disabled])').click(); p.wait_for_timeout(900); continue
        q=p.query_selector('.gpn .btn.go:not([disabled]),.gpn .btn.ok:not([disabled])')
        if q: 
            shot('btn')
            if how=='bad' and p.query_selector('.gay button') and not p.query_selector('.dim'): p.query_selector('.gay button').click(); shot('touched')
            q.click(); p.wait_for_timeout(600); continue
        p.wait_for_timeout(600)
    print('ERR',E[:4]); b.close()
