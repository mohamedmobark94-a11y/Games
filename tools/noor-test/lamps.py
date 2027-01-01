# the ayah board after the merge (2027-01-02): «فوانيس الآيات» played to the end (drag, tap, wrong answers, mending), the short games by a bot, «المزيد», old links.
#   python3 tools/noor-test/lamps.py [site url]      pictures in /tmp/nr
import sys, os, re
os.makedirs('/tmp/nr', exist_ok=True)
from playwright.sync_api import sync_playwright as P
B = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'
def lamps(g, tag, drag, bad):
    shot = lambda n: g.screenshot(path=f'/tmp/nr/lp-{tag}-{n}.png')
    g.click('[data-game=lamps]'); g.wait_for_selector('.lf', timeout=20000); g.wait_for_timeout(700); shot('1')
    n = g.eval_on_selector_all('.slot', 'e=>e.length'); slip = 0
    for p in range(n):
        for u in range(n):
            f = g.query_selector(f'.lf[data-u="{u}"]:not(.gone)')
            if not f or g.query_selector_all('.slot')[p].evaluate("e=>e.classList.contains('full')"): continue
            if u != p and not bad: continue
            if u != p: slip += 1
            if slip > 2 and u != p: continue
            r = f.query_selector('.gr').bounding_box(); s = g.query_selector_all('.slot')[p].bounding_box()
            if drag: g.mouse.move(r['x']+r['width']/2, r['y']+40); g.mouse.down(); g.mouse.move(s['x']+s['width']/2, s['y']+70, steps=6); g.mouse.up()
            else:
                f.query_selector('.gr').click()
                if g.evaluate("document.body.className[0]") != 'k': g.query_selector_all('.slot')[p].click()
            g.wait_for_timeout(260)
            if u != p and slip == 1: g.wait_for_timeout(500); shot('1w')
    shot('1z'); g.wait_for_selector('[data-ls]', timeout=6000); g.wait_for_timeout(900); shot('2'); t = 0
    while g.query_selector('[data-ls]') and t < 60:
        for i in range(n):
            e = g.query_selector(f'.lan.full:not(.lit)[data-p="{i}"]')
            if e: k = g.eval_on_selector_all('.lit', 'e=>e.length'); e.click(); g.wait_for_timeout(150); t += 1
            if e and g.eval_on_selector_all('.lit', 'e=>e.length') > k: break
        if t and t < n + 2: shot('2m')
        g.wait_for_timeout(1700)
    g.wait_for_selector('[data-r1]', timeout=8000); shot('3')
    for i in range(n):
        g.wait_for_selector('[data-r3]', timeout=8000)
        if bad and i == 1: g.click('[data-r2]'); g.click('[data-r2]'); g.wait_for_timeout(300); shot('3h'); g.click('[data-r1]')
        elif bad and i == 2: g.click('[data-r3]')
        else: g.keyboard.press('Space')
        g.wait_for_timeout(1300)
    while not g.query_selector('.lbx h2'):
        if g.query_selector('[data-r4]'): shot('4'); g.click('[data-r4]')
        elif g.query_selector('.lpan [data-r1]'): g.click('.lpan [data-r1]')
        g.wait_for_timeout(600)
    g.wait_for_timeout(1800); shot('5')
    print(tag, n, 'lanterns', g.inner_text('.lbx').replace('\n', ' ')[:90], g.evaluate("JSON.stringify([AYAH.S.s, JSON.parse(localStorage['tq-ay:me']).play, JSON.parse(localStorage['tq-ay:me']).st])"))
with P() as pw:
    b = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
    for tag, W, H, q, drag, bad in [('fil-k', 1440, 810, 's=105&from=1&to=5&look=k&lg=both', 0, 1), ('rahman-t', 1440, 810, 's=55&from=16&to=21&look=t&lg=ar', 1, 1), ('kursi-o', 1440, 810, 's=2&from=255&to=255&look=o&lg=en', 1, 0), ('ikhlas-ipad', 1180, 820, 's=112&from=1&to=4&look=k&lg=both', 1, 0), ('phone', 390, 800, 's=105&from=1&to=5&look=k&lg=both', 0, 1)]:
        c = b.new_context(viewport={'width': W, 'height': H}, ignore_https_errors=True); g = c.new_page(); E = []; g.on('pageerror', lambda e: E.append(str(e)))
        g.goto(B + 'ayah/?m=games&' + q); g.wait_for_selector('.deep', timeout=20000); g.wait_for_timeout(600); g.screenshot(path=f'/tmp/nr/lp-{tag}-0.png')
        try: lamps(g, tag, drag, bad)
        except Exception as e: g.screenshot(path=f'/tmp/nr/lp-{tag}-X.png'); print(tag, 'STUCK', str(e)[:200])
        print(E); c.close()
    # the short games: every one answered to its end (without the voice, so nothing waits for it)
    for look in 'kt':
        c = b.new_context(viewport={'width': 1440, 'height': 810}, ignore_https_errors=True); g = c.new_page(); g.route('**/*.mp3', lambda r: r.abort()); E = []; g.on('pageerror', lambda e: E.append(str(e))); g.goto(B + f'ayah/?m=games&s=105&from=1&to=5&look={look}&lg=ar'); g.wait_for_selector('.gms')
        for k in g.eval_on_selector_all('.gms [data-game]', 'e=>e.map(x=>x.dataset.game)'):
            g.click(f'.gms [data-game={k}]'); g.wait_for_timeout(1500); f = [x for x in g.frames if 'halaqa' in x.url][0]; wide = ''
            for z in range(160):
                if f.query_selector('.jend .sts3'): break
                f.evaluate("""()=>{const q=s=>[...document.querySelectorAll(s)],g=window.__g=window.__g||{i:0};const r=q('[data-rok]')[0];if(r)return r.click();const c=q('.jmc:not(.got)');if(c.length){const t=e=>e.textContent;g.i++;return c[g.i%c.length].click()}const a=q('[data-o]:not(.bad),[data-sq]:not([style*=hidden]),[data-h]');if(a.length)a[(g.i++)%a.length].click()}""")
                if z == 2: wide = f.evaluate("(()=>{const w=document.querySelector('.jbd');return w.scrollHeight>w.clientHeight+4||w.scrollWidth>w.clientWidth+4?'OVER':''})()")
                g.wait_for_timeout(380)
            print(look, k, 'end' if f.query_selector('.jend .sts3') else 'not ended', wide, f.inner_text('.jend .jq')[:60] if f.query_selector('.jend .sts3') else ''); g.screenshot(path=f'/tmp/nr/sg-{look}-{k}.png'); g.click('[data-x=shelf]'); g.wait_for_timeout(300)
        g.click('[data-x=pick]'); g.click('.gms [data-game=qorder]'); g.click('.gms [data-game=qfill]'); g.click('[data-x=pick]'); g.click('[data-jn="6"]'); g.click('[data-game=mix]'); g.wait_for_timeout(800); print('own journey', re.search(r't=([^&]*)', [x for x in g.frames if 'halaqa' in x.url][0].url).group(1)); g.click('[data-x=shelf]')
        g.click('[data-x=more]'); g.wait_for_timeout(300); g.screenshot(path=f'/tmp/nr/more-{look}.png'); g.click('[data-mo=rec]'); g.wait_for_timeout(1200); g.click('.recb'); g.wait_for_timeout(500); print('record', g.query_selector('.recp audio') is not None); g.click('.recp button')
        g.click('[data-x=more]')
        with g.expect_file_chooser() as fc: g.click('[data-mo=pic]')
        fc.value.set_files('assets/img/play/balloon.webp'); g.wait_for_timeout(2500); g.screenshot(path=f'/tmp/nr/pic-{look}.png'); print('picture', [x for x in g.frames if 'img=1' in x.url][0].query_selector('.pic img') is not None); g.click('.ovl > .btn'); print(E); c.close()
    c = b.new_context(ignore_https_errors=True); g = c.new_page()
    for u in ['hw/halaqa.html', 'hw/halaqa.html?s=112&from=1&to=4&t=qfill&theme=teen&go=1']: g.goto(B + u); g.wait_for_timeout(2500); print(u, '->', g.url.split('/')[-1], g.evaluate("AYAH.S.mode + ' ' + !!document.querySelector('.deep,.home')"))
    b.close()
