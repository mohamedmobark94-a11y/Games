# tajweed page: every way and every game to the end. python3 tools/noor-test/tajweed.py | -s WxH lang look : pictures in /tmp/nr/TJ*.png
import sys
from playwright.sync_api import sync_playwright as P
BOT="""async k=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)],R=a=>a[Math.random()*a.length|0];TAJ.play(k);for(let i=0;i<4000;i++){if(q('.fin').length)return 'ok';await w(4);const b=q('.mid button:not([hidden]):not(.got)').filter(x=>x.className!=='ok');if(b.length)R(b).click()}return 'STUCK'}"""
a=sys.argv[1:]
with P() as pw:
    pic='-s' in a; W,H=map(int,a[1].split('x')) if pic else (1280,680); b=pw.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript'))
    if not pic: c.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t>20?t/60:t,...a);")
    p=c.new_page(); E=[]; p.on('pageerror',lambda e:E.append((str(e)+(e.stack or ''))[:400])); p.on('requestfailed',lambda r:E.append('FAIL '+r.url[:90]) if 'localhost' in r.url else 0); p.goto('http://localhost:8765/tajweed/?l=izhar&w=easy'); p.wait_for_timeout(1500)
    if pic:
        from PIL import Image
        I=[]
        def shot(n=''): p.wait_for_timeout(700); p.screenshot(path='/tmp/nr/t.png'); I.append(Image.open('/tmp/nr/t.png').convert('RGB'))
        p.click(f'[data-lg={a[2]}]'); p.click(f'[data-lk={a[3]}]')
        for w,s in (('easy',0),('easy',2),('easy',3),('acad',0),('pic',0),('pic',2),('pic',6),('listen',0),('matn',0),('apply',1),('games',0)):
            p.evaluate("([w,s])=>{TAJ.set(w);TAJ.sub(s)}",[w,s]); (w=='acad') and p.evaluate("document.querySelector('#st').scrollTop=430"); shot()
        for g in ('fish','place','chest','next','hunt','race'):
            p.evaluate("k=>TAJ.play(k)",g); p.wait_for_timeout(500); p.query_selector_all('.mid button')[0].click(); shot()
        n=6 if H>W else 3; C=Image.new('RGB',(n*(W+8),-(-len(I)//n)*(H+8)),'#555')
        for i,x in enumerate(I): C.paste(x,(i%n*(W+8),i//n*(H+8)))
        C.resize((2100,int(2100*C.height/C.width))).save('/tmp/nr/TJ.png')
    else:
        r={}
        for lk in('kid','teen'):
            for lg in('ar','both','en'):
                p.click(f'[data-lg={lg}]'); p.click(f'[data-lk={lk}]')
                for w in('easy','acad','pic','listen','matn','apply','games'):
                    p.evaluate("w=>TAJ.set(w)",w); n=p.evaluate("TAJ.n()")
                    for s in range(n): p.evaluate("s=>TAJ.sub(s)",s); o=p.evaluate("(()=>{const e=document.querySelector('#st');return [e.scrollWidth-e.clientWidth,e.innerText.includes('undefined')||e.innerHTML.includes('undefined')]})()"); (o[0]>2 or o[1]) and print(lk,lg,w,s,o)
        for lv in(1,2,3):
            for n in(0,1,3):
                p.evaluate("([lv,n])=>{TAJ.U.lv=lv;TAJ.U.pl=[['a','سالم','m'],['b','هناء','f'],['c','بدر','m']].slice(0,n).map(x=>({id:x[0],n:x[1],g:x[2],age:9}))}",[lv,n])
                for g in('fish','place','chest','next','hunt','race'): x=p.evaluate(BOT,g); r[x]=r.get(x,0)+1; x!='ok' and print(g,lv,n,x)
        print(r)
    print('ERR',sorted(set(E))[:5]); b.close()
