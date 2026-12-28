# tajweed book: every rule, step, version and language, and every game to the end. python3 tools/noor-test/tajweed.py [rule] | -s WxH lang version rule : pictures in /tmp/nr/TJ.png
import sys
from playwright.sync_api import sync_playwright as P
BOT="""async k=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)],R=a=>a[Math.random()*a.length|0];TAJ.play(k);for(let i=0;i<4000;i++){if(q('.fin').length)return 'ok';await w(4);const b=q('.mid button:not([hidden]):not(.got)').filter(x=>x.className!=='ok');if(b.length){const x=R(b);x.end?x.end([.5,2,4,6][Math.random()*4|0]):x.click()}}return 'STUCK'}"""
STEPS=('hear','terms','rule','see','book','try','find','read'); RULES=('izhar','idgham','iqlab','ikhfa','four','mikhfa','midgham','mizhar','ghunna','lam','qalqala','tabii','muttasil','munfasil','lazim','aarid','silah','madds','heavy','lamallah','raa','makharij','lisan','hams','shidda','sifat','rel','stopend','signs','wasl')
CHK="""()=>{const e=document.querySelector('#st'),o=[];if(e.innerHTML.includes('undefined')||e.innerHTML.includes('NaN'))o.push('undefined');if(e.scrollWidth-e.clientWidth>2)o.push('wide '+(e.scrollWidth-e.clientWidth));if(innerWidth>820)document.querySelectorAll('.pp').forEach((p,i)=>{const h=p.scrollHeight-p.clientHeight,w=p.scrollWidth-p.clientWidth;(h>2||w>2)&&o.push('page'+i+' over '+h+'/'+w);const z=+getComputedStyle(p).getPropertyValue('--z');z<.7&&o.push('page'+i+' small '+z.toFixed(2))});const n=document.querySelector('#nav');if(n.scrollWidth-n.clientWidth>2)o.push('nav');if(document.documentElement.scrollWidth>innerWidth+2)o.push('body wide');return o}"""
a=sys.argv[1:]; one=[x for x in a if x in RULES]
with P() as pw:
    pic='-s' in a; W,H=map(int,a[1].split('x')) if '-s' in a else (1280,680); b=pw.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript'))
    if not pic: c.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t>20?t/60:t,...a);")
    p=c.new_page(); E=[]; p.on('pageerror',lambda e:E.append((str(e)+(e.stack or ''))[:400])); p.on('requestfailed',lambda r:E.append('FAIL '+r.url[:90]) if 'localhost' in r.url else 0); p.goto('http://localhost:8765/tajweed/'); p.wait_for_timeout(1500)
    if pic:
        from PIL import Image
        I=[]
        def shot(): p.wait_for_timeout(800); p.screenshot(path='/tmp/nr/t.png'); I.append(Image.open('/tmp/nr/t.png').convert('RGB'))
        p.click(f'[data-lg={a[2]}]'); p.click(f'[data-vr={a[3]}]'); shot(); p.evaluate('r=>TAJ.pick(r)',(one or RULES)[0])
        for w in STEPS:
            p.evaluate("w=>TAJ.set(w)",w); n=p.evaluate("TAJ.n()")
            for s in range(n):
                if w in('find','read','book') and 0<s<n-1 or s>3 and w=='see': continue
                p.evaluate("s=>TAJ.sub(s)",s); shot()
        for g in p.evaluate('TAJ.gms()'): p.evaluate("k=>TAJ.play(k)",g); shot()
        n=6 if H>W else 3; C=Image.new('RGB',(n*(W+8),-(-len(I)//n)*(H+8)),'#555')
        for i,x in enumerate(I): C.paste(x,(i%n*(W+8),i//n*(H+8)))
        C.resize((2100,int(2100*C.height/C.width))).save('/tmp/nr/TJ.png'); print(len(I))
    else:
        r={}
        for rl in one or RULES:
            p.evaluate('r=>TAJ.pick(r)',rl)
            for lg in('ar','both','en'):
                p.click(f'[data-lg={lg}]')
                for v in('beg','old','acad'):
                    p.evaluate("v=>TAJ.ver(v)",v)
                    for w in STEPS:
                        p.evaluate("w=>TAJ.set(w)",w); n=p.evaluate("TAJ.n()")
                        for s in range(n): p.evaluate("s=>TAJ.sub(s)",s); p.wait_for_timeout(60); o=p.evaluate(CHK); o and print(rl,lg,v,w,s,o)
            for lv in(1,2,3):
                for n in(0,1,3):
                    p.evaluate("([lv,n])=>{TAJ.U.lv=lv;TAJ.U.pl=[['a','سالم','m'],['b','هناء','f'],['c','بدر','m']].slice(0,n).map(x=>({id:x[0],n:x[1],g:x[2],age:9}))}",[lv,n])
                    for g in p.evaluate('TAJ.gms()'): x=p.evaluate(BOT,g); r[x]=r.get(x,0)+1; x!='ok' and print(rl,g,lv,n,x)
        print(r)
        # a whole lesson by «next», answers, reading judged, finished, and the place kept
        p.evaluate("()=>{TAJ.U.pl=[{id:'a',n:'سالم',g:'m',age:9}];TAJ.pick('izhar');TAJ.ver('beg');TAJ.set('hear')}"); k=0
        while k<60 and not p.query_selector('[data-dn]'):
            k+=1
            if p.query_selector('[data-s="2"]'): p.click('[data-s="2"]'); p.click('[data-r="1"]'); p.wait_for_timeout(150); continue
            if p.query_selector('[data-o]'): p.click('[data-o="0"]'); p.click('[data-o="1"]')
            p.click('[data-mv="1"]'); p.wait_for_timeout(30)
        p.click('[data-dn]'); p.click('[data-home]'); print('lesson in',k,'turns;',p.inner_text('.pts button').replace('\n',' '))
        # the notebook: mistakes come back and leave after being right twice
        n0=p.evaluate("TAJ.items().length"); print('notebook',n0,p.evaluate(BOT,'review'),'left today',p.evaluate("TAJ.items().length"))
    print('ERR',sorted(set(E))[:5]); b.close()
