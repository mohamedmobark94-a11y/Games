# «رحلة المنطاد» (noor/scenes7.js): python3 tools/noor-test/fly7.py [lessons] [WxH] [lang]   plays it to its end with drags, presses and some mistakes; pictures in /tmp/nr
import sys, os
os.makedirs('/tmp/nr', exist_ok=True)
from playwright.sync_api import sync_playwright as P
LS = (sys.argv[1] if len(sys.argv) > 1 else 'harakat7,madd2,shadda5').split(','); W, H = map(int, (sys.argv[2] if len(sys.argv) > 2 else '1440x810').split('x')); lg = sys.argv[3] if len(sys.argv) > 3 else 'both'
with P() as pw:
    b = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); c = b.new_context(viewport={'width': W, 'height': H}); c.route('**/supabase.min.js', lambda r: r.fulfill(body=open('tools/noor-test/mock.js').read(), content_type='text/javascript')); g = c.new_page(); E = []; g.on('pageerror', lambda e: E.append(str(e) + (e.stack or '')[:200])); g.goto('http://localhost:8765/noor/?solo=1'); g.wait_for_timeout(1000)
    print('lessons that have it:', g.evaluate("(()=>{const x=NOORAPP.SC.find(z=>z.k==='fly7'),l=NOORAPP.LS||[];return l.filter(L=>x.can(L)).length+' / '+l.length})()"))
    for L in LS:
        r = g.evaluate("([l,lg])=>{const A=NOORAPP;A.U.lang=lg;A.U.pl=[{id:'a',n:'سالم',g:'m',age:9}];A.PRG(1);A.room(l);const x=A.SC.find(z=>z.k==='fly7'),L=(A.LS||[]).find(z=>z.id===l);if(L&&!x.can(L))return 'n/a';const b=document.querySelector('[data-g=fly7]');if(!b)return 'no card';b.click();return 'on'}", [L, lg])
        if r != 'on': print(L, r); continue
        seen = set(); k = 0; t0 = 0
        def shot(n):
            if n not in seen: seen.add(n); g.wait_for_timeout(150); g.screenshot(path=f'/tmp/nr/f7-{L}-{W}-{n}.png')
        for z in range(400):
            g.wait_for_timeout(250)
            if g.query_selector('.fin'): shot('9'); break
            if g.query_selector('.stg'): shot('s%d' % g.eval_on_selector_all('.stg u.d', 'e=>e.length')); continue
            if g.query_selector('.hvb'): g.wait_for_timeout(700); shot('8'); g.click('.hvb'); continue
            if g.query_selector('.blw') and not g.query_selector('.cld.ok'):
                g.wait_for_timeout(1400); shot('2'); lgk = g.evaluate("document.querySelector('.st').__fly&&document.querySelector('.st').__fly.lg"); k += 1; x = g.query_selector('.blw').bounding_box(); two = bool(lgk) != (k % 4 == 1); g.mouse.move(x['x'] + 60, x['y'] + 30); g.mouse.down(); g.wait_for_timeout(1000 if two else 220); g.mouse.up(); g.wait_for_timeout(450); shot('2b' if k % 4 == 1 else '2c'); g.wait_for_timeout(600); continue
            if g.query_selector('.v-a') and not g.query_selector('.rgb.ok'):
                g.wait_for_timeout(1300); shot('1'); t = g.evaluate("document.querySelector('.say [data-hear]').dataset.hear"); k += 1; v = {'\u064e': 'a', '\u064f': 'u', '\u0650': 'i'}[t[1]]; w = v if k % 3 else [q for q in 'aui' if q != v and g.query_selector('.v-' + q)][0]
                s = g.query_selector('.bsh').bounding_box(); e = g.query_selector('.v-' + w).bounding_box(); g.mouse.move(s['x'] + s['width']/2, s['y'] + s['height']/2); g.mouse.down(); g.mouse.move(e['x'] + e['width']/2, e['y'] + e['height']/2, steps=8); g.mouse.up(); g.wait_for_timeout(900); shot('1b' if w != v else '1c'); g.wait_for_timeout(900); continue
            if g.query_selector('#mk [data-y]'):
                g.wait_for_timeout(1000); shot('3'); k += 1
                if k % 3 == 0: g.click('#mk [data-n]'); g.wait_for_timeout(500); shot('3b')
                if g.query_selector('#mk [data-y]'): g.click('#mk [data-y]'); g.wait_for_timeout(1300); shot('3c')
        print(L, 'end' if g.query_selector('.fin') else 'STUCK', sorted(seen), E[:3])
    b.close()
