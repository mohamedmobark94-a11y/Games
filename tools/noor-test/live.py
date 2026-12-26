import os
from playwright.sync_api import sync_playwright as P
mock=open('tools/noor-test/mock.js').read(); e=[]; B='https://mohamedmobark94-a11y.github.io/Games/'
with P() as pw:
    b=pw.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY']} if os.environ.get('HTTPS_PROXY') else None,args=['--ignore-certificate-errors']); c=b.new_context(viewport={'width':1366,'height':680}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=mock,content_type='text/javascript'))
    p=c.new_page(); p.on('pageerror',lambda x:e.append(str(x)[:200])); p.on('response',lambda r:e.append(f'{r.status} {r.url}') if r.status>=400 else None)
    p.goto(B+'noor/?k=stu0,stu1'); p.wait_for_timeout(2500); print('start:',p.inner_text('.go h2').replace('\n',' '))
    p.evaluate("NOORAPP.open('harakat1',0)"); p.evaluate("document.querySelectorAll('.pips button')[2].click()"); p.wait_for_timeout(300); p.click('#qx'); p.wait_for_timeout(300); print('resume:',p.inner_text('.go').replace('\n',' ')); p.click('.go [data-l]'); print('at step',p.evaluate('NOORAPP.PL.i'))
    p.evaluate("(()=>{const b=document.querySelectorAll('.pips button');b[b.length-1].click()})()"); p.wait_for_timeout(300); p.click('#nx'); p.wait_for_timeout(300); print('after finish:',p.inner_text('.go h2').replace('\n',' '))
    print('saved:',p.evaluate("[...new Set(__log.filter(x=>x[0]=='docs'&&x[1]=='upsert').map(x=>x[2].id))]") , p.wait_for_timeout(1500), p.evaluate("[...new Set(__log.filter(x=>x[0]=='docs'&&x[1]=='upsert').map(x=>x[2].id))]"))
    q=c.new_page(); q.goto(B+'app/#today'); q.wait_for_timeout(2500); print('desk links',q.evaluate("[...document.querySelectorAll('a[href*=\"noor/\"]')].filter(a=>a.offsetParent).map(a=>a.textContent.trim()+' '+a.getAttribute('href')).slice(0,4)")); print(e); b.close()
