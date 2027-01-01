# the surah and ayah lists of the first screen of ayah/ (assets/tq-pick.js): python3 tools/noor-test/pick.py [site url]
import sys, os
os.makedirs("/tmp/nr", exist_ok=True)
from playwright.sync_api import sync_playwright as P
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/ayah/'
with P() as pw:
    b=pw.chromium.launch()
    for W,H,lg in((1440,810,'en'),(390,800,'both')):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=W<500); p=c.new_page(); E=[]; p.on('pageerror',lambda e:E.append(str(e))); n=[0]
        def s(): n[0]+=1; p.screenshot(path=f'/tmp/nr/pk{W}-{n[0]}.png')
        p.goto(B+'?lg='+lg); p.wait_for_timeout(2500); s()
        p.click('[data-pk=hs]'); p.wait_for_timeout(400); p.fill('.tqpk input','humaz'); p.wait_for_timeout(200); print('surah found',p.evaluate("[...document.querySelectorAll('.tqpk-r:not([hidden])')].map(r=>r.innerText.replace(/\\n/g,' '))")); p.keyboard.press('Enter'); p.wait_for_timeout(1200); s()
        p.click('[data-pk=ht]'); p.wait_for_timeout(1500); s(); p.click('.tqpk-r[data-n="8"]'); p.wait_for_timeout(600); s()
        p.click('[data-pk=hf]'); p.wait_for_timeout(500); p.fill('.tqpk input','نار'); p.wait_for_timeout(200); print('word',p.evaluate("[...document.querySelectorAll('.tqpk-r:not([hidden])')].map(r=>r.dataset.n)")); p.keyboard.press('Escape'); print('closed',p.query_selector('.tqpk') is None)
        # a long surah: number, a word, and the order from <= to
        p.click('[data-pk=hs]'); p.fill('.tqpk input','2'); p.keyboard.press('Enter'); p.wait_for_timeout(300); p.click('[data-pk=hf]'); p.fill('.tqpk input','٢٥٥'); p.wait_for_timeout(5000); print('at 255',p.evaluate("(()=>{const r=document.querySelector('.cur'),l=r.parentNode.getBoundingClientRect(),q=r.getBoundingClientRect();return [r.dataset.n,q.top>=l.top-2&&q.top<l.bottom,r.innerText.slice(0,40)]})()"),'unfilled',p.evaluate("document.querySelectorAll('.wt').length")); s(); p.keyboard.press('Enter'); p.wait_for_timeout(800); print('from-to',p.evaluate("[hs.value,hf.value,ht.value]")); s()
        p.click('[data-pk=ht]'); p.wait_for_timeout(600); print('before from: disabled',p.evaluate("document.querySelectorAll('.tqpk-r:disabled').length")); p.click('.tqpk-x'); p.click('[data-x=start]'); p.wait_for_timeout(2500); print('board',p.inner_text('.ref')); print(E); c.close()
    b.close()
