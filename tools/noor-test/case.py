# «المحقق الصغير» (islam/case.js): every case to its end with the glass, drags and some mistakes.   python3 tools/noor-test/case.py [lessons] [WxH] [lang] [kid|teen|old]   pictures in /tmp/nr
import sys, os
os.makedirs('/tmp/nr', exist_ok=True)
from playwright.sync_api import sync_playwright as P
a = sys.argv[1:] + [''] * 4; W, H = map(int, (a[1] or '1440x810').split('x')); lg = a[2] or 'both'; look = a[3] or 'kid'
with P() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': W, 'height': H}); c.route('**/supabase.min.js', lambda r: r.fulfill(body='window.supabase=null', content_type='text/javascript')); g = c.new_page(); E = []; g.on('pageerror', lambda e: E.append(str(e) + (e.stack or '')[:200])); g.on('response', lambda r: E.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    g.add_init_script(f"localStorage.setItem('tq-isl-u', JSON.stringify({{pl:[],mode:'{look}',lang:'{lg}',lv:1}}))")
    for L in (a[0] or 'truth,teachers,parents,clean,zakah,masjid,sleep').split(','):
        g.goto('http://localhost:8765/islam/?l=' + L + '&s=try'); g.wait_for_selector('[data-g=case]', timeout=8000); g.click('[data-g=case]'); g.wait_for_selector('.lns'); g.wait_for_timeout(1300)
        over = lambda: g.evaluate("(()=>{const s=document.querySelector('.sc'),p=document.querySelector('.msp');const o=[];if(innerWidth>820&&s.scrollHeight>s.clientHeight+2)o.push('sc '+(s.scrollHeight-s.clientHeight));if(innerWidth>820&&p&&p.scrollHeight>p.clientHeight+2)o.push('pan');if(p&&p.scrollWidth>p.clientWidth+2)o.push('wide');if(/undefined|NaN/.test(s.innerHTML))o.push('undef');return o.join()})()"); O = {}
        def shot(n): O[n] = over(); g.screenshot(path=f'/tmp/nr/cs-{L}-{W}-{n}.png')
        pts = g.evaluate("[...document.querySelectorAll('[data-h]')].map(u=>[parseFloat(u.style.left),parseFloat(u.style.top)])"); v = g.query_selector('.dtv').bounding_box(); P2 = lambda q: (v['x'] + v['width'] * q[0] / 100, v['y'] + v['height'] * q[1] / 100)
        g.mouse.move(*P2(pts[1]), steps=5); g.wait_for_timeout(200); shot('1')
        for q in pts: g.mouse.move(*P2(q), steps=4); g.mouse.down(); g.mouse.up(); g.wait_for_timeout(250)
        g.wait_for_timeout(300); shot('1b'); tried = {}
        for z in range(60):
            g.wait_for_timeout(500)
            if g.query_selector('.fin'): break
            if g.query_selector('.msp [data-v]:not(:disabled)'): shot('2') if '2' not in O else None; g.click('.msp [data-v="%d"]' % (z % 2)); g.wait_for_timeout(200); shot('2b') if '2b' not in O else None
            elif g.query_selector('.bk.sm .nt:not(.off):not(.y)') and not g.query_selector('.nt.y'):
                n = g.query_selector('.bk.sm .nt:not(.off)'); r = n.bounding_box()
                if z % 2 and W > 820: g.mouse.move(r['x'] + 30, r['y'] + 20); g.mouse.down(); g.mouse.move(v['x'] + v['width'] / 2, v['y'] + v['height'] / 2, steps=6); g.mouse.up()
                else: n.click()
                g.wait_for_timeout(350)
                if g.query_selector('.nt.y') and '2c' not in O: shot('2c')
            elif g.query_selector('.hko [data-j]:not(:disabled)'): shot('3') if '3' not in O else None; g.query_selector('.hko [data-j]:not(:disabled)').click()
            elif g.query_selector('.hrd [data-k]:not(:disabled)'):
                shot('4'); [x.click() for x in g.query_selector_all('.hrd [data-k]')]; g.click('[data-end]'); g.wait_for_timeout(600); shot('4b')
        g.wait_for_timeout(900); shot('9') if g.query_selector('.sc') else g.screenshot(path=f'/tmp/nr/cs-{L}-{W}-9.png'); print(L, 'end' if g.query_selector('.fin') else 'STUCK', {k: x for k, x in O.items() if x}, E[:4])
    print('lessons with a case', g.evaluate("Object.keys(ISL).length")); b.close()
