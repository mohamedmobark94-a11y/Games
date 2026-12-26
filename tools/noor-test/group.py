# plays the group games (scenes5.js) to the end with 2, 3 and 6 invented students: python3 tools/noor-test/group.py harakat14,madd2 [games] · add -s WxH lang to save pictures in /tmp/nr
import sys
from playwright.sync_api import sync_playwright as P
SETUP="""([lid,n,lv,look,lg])=>{const A=NOORAPP;A.U.look=look;A.U.lang=lg;A.U.pl=[['a','سالم','m'],['b','هناء','f'],['c','بدر','m'],['d','ليان','f'],['e','راشد','m'],['f','نورة','f']].slice(0,n).map(x=>({id:x[0],n:x[1],g:x[2],age:9}));A.PRG(lv);A.room(lid);return [...document.querySelectorAll('#room h2')].map(x=>x.textContent)}"""
BOT="""async k=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)],R=a=>a[Math.random()*a.length|0];if(!q('#room [data-g='+k+']').length)return 'n/a';q('#room [data-g='+k+']')[0].click();
 for(let i=0;i<5000;i++){if(q('.fin').length)return 'ok';await w(3);const m=q('#mk .btn');if(m.length){R(i%5?m.slice(0,1):m).click();continue}const c=q('.jbd button:not(:disabled),.qo button:not(:disabled),.rcd button,.hxb button:not(.c0):not(.c1),.hds button:not(.gone),.gss button,.vts button:not(.on)');if(c.length)R(c).click()}return 'STUCK'}"""
G='board,rope,relay,hands,guess,lift,all,hexa'.split(',')
a=[x for x in sys.argv[1:]]; pic=None
if '-s' in a: i=a.index('-s'); pic=(a[i+1],a[i+2]); a=a[:i]
les=(a[0] if a else 'harakat14,letters8,madd2').split(','); gs=a[1].split(',') if len(a)>1 else G
with P() as pw:
    W,H=map(int,pic[0].split('x')) if pic else (1280,640); b=pw.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript'))
    if not pic: c.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t>20?t/60:t,...a);")
    p=c.new_page(); err=[]; p.on('pageerror',lambda e:err.append((str(e)+' '+(e.stack or ''))[:420])); p.goto('http://localhost:8765/noor/?solo=1'); p.wait_for_timeout(900); done={}
    if pic:
        from PIL import Image
        I=[]; print(p.evaluate(SETUP,[les[0],int(a[2]) if len(a)>2 else 3,2,a[3] if len(a)>3 else 'kid',pic[1]])); p.wait_for_timeout(500); p.screenshot(path='/tmp/nr/g.png'); I.append(Image.open('/tmp/nr/g.png').convert('RGB'))
        for k in gs:
            if not p.query_selector(f'#room [data-g={k}]'): print('n/a',k); continue
            p.click(f'#room [data-g={k}]'); p.wait_for_timeout(600); q=lambda s:p.query_selector(s)
            def shot(): p.wait_for_timeout(900); p.screenshot(path='/tmp/nr/g.png'); I.append(Image.open('/tmp/nr/g.png').convert('RGB'))
            if k=='board': shot(); p.click('.jbd button >> nth=1')
            if k=='rope': shot(); p.click('.rcd button >> nth=2'); p.click('#mk [data-y]')
            if k=='relay': p.click('#mk [data-y]')
            if k=='guess': p.click('.gss button')
            if k=='hands': p.click('.hds button')
            if k=='lift': p.click('#mk .btn'); [p.click('#mk [data-y]') for _ in range(3)]
            if k=='all': [e.click() for e in p.query_selector_all('.vts [data-a="1"]')]; p.click('#mk .btn')
            if k=='hexa':
                for z in(5,2,6): p.click(f'.hxb [data-i="{z}"]'); p.click('#mk [data-y]')
            shot(); p.click('[data-r]')
        cl=3 if W>H else 6; C=Image.new('RGB',(cl*(W+8),-(-len(I)//cl)*(H+8)),'#555')
        for i,x in enumerate(I): C.paste(x,((i%cl)*(W+8),(i//cl)*(H+8)))
        C.resize((2000,int(2000*C.height/C.width))).save('/tmp/nr/G.png')
    else:
        for l in les:
            for k in gs:
                for n,lv in((2,1),(3,3),(6,2)):
                    p.evaluate(SETUP,[l,n,lv,'kid' if lv<3 else 'teen','both']); r=p.evaluate(BOT,k); done[r]=done.get(r,0)+1
                    if r!='ok': print(l,k,n,lv,r,flush=True)
    print(done,'ERR',sorted(set(err))[:6]); b.close()
