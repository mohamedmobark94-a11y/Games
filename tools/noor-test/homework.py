# a game as homework: the page plays alone, hands its score to the homework page (hwkit), and the teacher's "send as homework" window builds the right rows (invented data)
from playwright.sync_api import sync_playwright as P
PLAY="""async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)];for(let i=0;i<900;i++){if(q('.fin').length)return 'ok';const c=q('.kit,.rbt,.bfy,.bln:not(.pop),.pk2,.hny button:not(.gone)');if(c.length){const b=c[Math.random()*c.length|0];b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));b.click()}await w(60)}return 'STUCK'}"""
with P() as pw:
    b=pw.chromium.launch(); c=b.new_context(viewport={'width':1100,'height':760}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript')); err=[]
    p=c.new_page(); p.on('pageerror',lambda e:err.append(str(e)[:300])); u='http://localhost:8765/hw/noor.html?l=harakat17&g=fly,miss&lv=1&look=kid&lg=both'
    p.goto('http://localhost:8765/robots.txt'); p.set_content('<iframe id="h" style="width:1000px;height:740px" src="'+u+'&embed=1&lang=en&name=Salim"></iframe>'); p.evaluate("window.R=[];addEventListener('message',e=>{if(e.data&&e.data.tq==='hw')R.push(e.data)})"); p.wait_for_timeout(3500)
    f=[x for x in p.frames if 'embed=hw' in x.url][0]; p.screenshot(path='/tmp/nr/hw1.png')
    for k in ('fly','miss'):
        f.click(f'#room [data-g={k}]'); p.wait_for_timeout(500); print(k,f.evaluate(PLAY)); p.wait_for_timeout(400)
        if k=='miss': p.screenshot(path='/tmp/nr/hw2.png')
        else: f.click('.fin [data-b]')
    print([x['result'] for x in p.evaluate("R") if x['kind']=='result'][-1]); print([x['h'] for x in p.evaluate("R") if x['kind']=='height'][-3:])
    q=c.new_page(); q.set_viewport_size({'width':390,'height':780}); q.goto(u.replace('fly,miss','bird')+'&lang=ar'); q.wait_for_timeout(2500); q.screenshot(path='/tmp/nr/hw3.png')
    t=c.new_page(); t.on('pageerror',lambda e:err.append(str(e)[:300])); t.goto('http://localhost:8765/book/index.html?b=menhaj&k=stu1&l=harakat17'); t.wait_for_timeout(1600); t.click('#sMode [data-m=play]'); t.wait_for_timeout(1800); g=[x for x in t.frames if 'embed=room' in x.url][0]; t.screenshot(path='/tmp/nr/hw4.png'); g.click('[data-sh=fly]'); t.wait_for_timeout(400); g.click('.dlg [data-g=bird]'); t.screenshot(path='/tmp/nr/hw5.png')
    ok=g.query_selector('.dlg [data-ok]')
    if ok: ok.click(); t.wait_for_timeout(700); t.screenshot(path='/tmp/nr/hw6.png'); print('rows',t.evaluate("0"),g.evaluate("JSON.stringify(window.__INS||0)"))
    b.close(); print('ERR',err)
