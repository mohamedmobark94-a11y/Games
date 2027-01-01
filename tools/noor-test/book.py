from playwright.sync_api import sync_playwright as P
from PIL import Image
import sys,os
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/'; os.makedirs('/tmp/nr',exist_ok=True)
err=[]; n=[0]
def shot(p,W=1366,H=680): p.screenshot(path=f'/tmp/nr/k{n[0]}.png'); n[0]+=1
with P() as w:
    b=w.chromium.launch(**({} if 'localhost' in BASE else {'proxy':{'server':os.environ['HTTPS_PROXY']},'args':['--ignore-certificate-errors']}))
    def ctx(W,H,**k):
        c=b.new_context(viewport={'width':W,'height':H},**k); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript')); c.grant_permissions(['clipboard-write','clipboard-read']); p=c.new_page(); p.on('pageerror',lambda e:err.append(str(e)[:250])); p.on('response',lambda r:err.append(f'{r.status} {r.url}') if r.status>=400 else None); return p
    p=ctx(1366,680); U=BASE+'book/index.html?b=menhaj'
    p.goto(U+'&k=stu0&p=71'); p.wait_for_timeout(3500); shot(p)
    p.click('.hot >> nth=2'); p.wait_for_timeout(4500); shot(p)
    p.click('.tqf-l button >> nth=1'); p.wait_for_timeout(200); p.click('.tqf-k button >> nth=0'); p.wait_for_timeout(300)
    p.click('.fw .tqi-rail [data-k=pen]'); bx=p.query_selector('.fw .fb').bounding_box(); x,y=bx['x']+bx['width']*.3,bx['y']+bx['height']*.2   # the word window has the page's pen rail; write far from the word
    p.mouse.move(x,y); p.mouse.down(); [p.mouse.move(x+i*8,y+(i%3)*2) for i in range(14)]; p.mouse.up(); p.wait_for_timeout(300); shot(p); print('ink in the word window:',p.evaluate("document.querySelectorAll('.fw .tqi-rail').length"),'page pen left as it was:',p.evaluate('window.__brd.tool'))
    p.click('.fw [data-w2=x]'); p.wait_for_timeout(300); p.fill('#pj','80'); p.press('#pj','Enter'); p.wait_for_timeout(500); p.click('#les [data-a=play]'); p.wait_for_timeout(2500); shot(p)
    p.click('#next'); p.wait_for_timeout(700); print('window kept after turning the page:',p.query_selector('.fw') is not None, 'page',p.input_value('#pj'))
    f=[x for x in p.frames if 'embed=play' in x.url][0]; f.click('#qx'); p.wait_for_timeout(400); print('closed:',p.query_selector('.fw') is None)
    p.click('#bToc'); p.wait_for_timeout(1800); shot(p)
    m=[x for x in p.frames if 'embed=map' in x.url][0]; m.click('.ls [data-l="harakat9"]'); p.wait_for_timeout(900); print('map →',p.input_value('#pj'),p.inner_text('#les h3'))
    p.click('#sMode [data-m=play]'); p.wait_for_timeout(2200); f=[x for x in p.frames if 'embed=room' in x.url][0]; shot(p)
    f.click('[data-who]'); [(f.fill('#wn',z),f.click('[data-add='+g+']')) for z,g in (('Ali','m'),('Sara','f'))]; f.click('.dlg .btn:not(.w):not(.sm)'); p.wait_for_timeout(500); print('players',f.inner_text('[data-who]'),'games',f.evaluate("document.querySelectorAll('#room [data-g]').length"))
    f.click('#room [data-g=track]'); p.wait_for_timeout(700); f.click('#mk [data-y]'); p.wait_for_timeout(900); shot(p); f.click('[data-r]'); f.click('[data-back]'); p.wait_for_timeout(500); print('back in the book:',p.query_selector('#lroom').is_hidden())
    p.click('#les [data-a=note]'); p.wait_for_timeout(400); shot(p); p.click('.fw [data-w2=x]'); p.click('#les [data-a=link]'); p.wait_for_timeout(300); print('link',p.evaluate('navigator.clipboard.readText()'))
    p.goto(U+'&l=madd9'); p.wait_for_timeout(2000); print('direct link →',p.input_value('#pj'),p.inner_text('#les h3'))
    p.goto(BASE+'noor/?k=stu0,stu1'); p.wait_for_timeout(2500); print('old link →',p.url); 
    p=ctx(1024,768); p.goto(U+'&p=24'); p.wait_for_timeout(2500); p.screenshot(path='/tmp/nr/t0.png'); p.click('#lesTab'); p.wait_for_timeout(400); p.screenshot(path='/tmp/nr/t1.png')
    p=ctx(390,800,is_mobile=True,has_touch=True); p.goto(U+'&p=71'); p.wait_for_timeout(2500); p.screenshot(path='/tmp/nr/m0.png'); p.click('#lesTab'); p.wait_for_timeout(400); p.screenshot(path='/tmp/nr/m1.png'); p.click('#les [data-a=hide]'); p.click('.hot >> nth=2'); p.wait_for_timeout(1500); p.screenshot(path='/tmp/nr/m2.png')
    b.close(); print(err[:8])
C=Image.new('RGB',(2*1376,4*690),'#555')
for i in range(n[0]): C.paste(Image.open(f'/tmp/nr/k{i}.png').convert('RGB'),((i%2)*1376,(i//2)*690))
C.resize((2064,2070)).save('/tmp/nr/KK.png')
C=Image.new('RGB',(2*1034+3*400,810),'#555')
for i,q in enumerate(('t0','t1')): C.paste(Image.open(f'/tmp/nr/{q}.png').convert('RGB'),(i*1034,0))
for i,q in enumerate(('m0','m1','m2')): C.paste(Image.open(f'/tmp/nr/{q}.png').convert('RGB').resize((390,800)),(2068+i*400,0))
C.resize((int(C.width*.62),int(C.height*.62))).save('/tmp/nr/TM.png')
