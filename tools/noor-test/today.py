# «مراجعة اليوم» (today/): with mistakes from every source, good and bad answers, to its end.   python3 tools/noor-test/today.py [site]   pictures in /tmp/nr
import sys, os, json
os.makedirs('/tmp/nr', exist_ok=True)
from playwright.sync_api import sync_playwright as P
B = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'
SRC = {'tq-ay:me': {'st': {'105:1': 3, '105:2': 2, '112:1': 2}, 'err': {'105:3': {'1': {'*': 'forgot'}}, '105:4': {'1': {'2': 'h'}}}, 'upd': '2027'},
       'tq-noor:guest': {'box': {'ذَرَّةٍ': -1, 'سَجَدَ': -1, 'فَتَمَّ': 1}, 'elog': [{'d': '2099-01-01', 'w': 'صَبَرَ', 'u': 'صَ', 'k': 'l'}, {'d': '2099-01-01', 'w': 'قَالَ', 'u': 'ا', 'k': 'm'}]},
       'tq-taj:guest': {'box': {'L:ع': {'n': 2, 'ok': 0, 't': ''}, 'L:ب': {'n': 1, 'ok': 0, 't': ''}}},
       'tq-isl:guest': {'box': {'muslim:q1': {'n': 1, 'd': 'x'}, 'muslim:f1': {'n': 2, 'd': 'x'}}, 'done': {'salam': 1}}}
def run(b, tag, W, H, q, bad, src=SRC):
    c = b.new_context(viewport={'width': W, 'height': H}, ignore_https_errors=True); g = c.new_page(); E = []; g.on('pageerror', lambda e: E.append(str(e)))
    g.add_init_script('if(!sessionStorage.t){sessionStorage.t=1;const s=' + json.dumps(src, ensure_ascii=False) + ';for(const k in s)localStorage.setItem(k,JSON.stringify(s[k]))}')
    g.goto(B + 'today/?' + q); g.wait_for_selector('.home h2', timeout=20000); g.wait_for_timeout(2500); shot = lambda n: g.screenshot(path=f'/tmp/nr/td-{tag}-{n}.png'); shot('0')
    if not g.query_selector('[data-x=start]'): print(tag, 'empty:', g.inner_text('.home')[:80], E); return c.close()
    g.click('[data-x=start]'); g.wait_for_timeout(900); shot('1'); seen = set(); wrong = set()
    for z in range(260):
        if g.query_selector('.fin'): break
        p = g.query_selector('.pn'); f = [x for x in g.frames if 'tajweed' in x.url]
        if f:
            if 't' not in seen: g.wait_for_timeout(2500); seen.add('t'); shot('t')
            try: f[0].evaluate("()=>{const l=[...document.querySelectorAll('.sc .mid button')].filter(b=>!b.disabled&&!b.dataset.hear&&!b.classList.contains('bad'));window.__i=(window.__i||0);if(l.length)l[window.__i++%l.length].click()}")
            except Exception: pass
            g.wait_for_timeout(500); continue
        if not p:
            s = g.query_selector('.sh:not(:disabled):not(.got):not(.now)')
            if s and not g.query_selector('#st.open') and g.query_selector('.hint'):
                try: s.click(timeout=800)
                except Exception: pass
            g.wait_for_timeout(300); continue
        t = g.evaluate("(()=>{const p=document.querySelector('.pn:has(.ask)');if(!p)return '';return p.querySelector('.tagx').innerText.slice(0,12)+(p.querySelector('.hid')?'h':'')+(p.querySelector('[data-o]')?'o':'')+(p.querySelector('.ask').innerText.slice(0,14))})()")
        if not t: g.wait_for_timeout(200); continue
        if t not in seen: seen.add(t); g.wait_for_timeout(700); shot('s%d' % len(seen)); over = g.evaluate("(()=>{const p=document.querySelector('.pn'),s=document.querySelector('.sea');return p?[p.offsetHeight>s.clientHeight,p.scrollWidth>p.clientWidth+3]:0})()"); print('  ', t.replace('\n', ' '), over)
        o = g.query_selector_all('.pn [data-o]:not(:disabled), .pn [data-j]:not(:disabled)')
        try:
            if o: o[-1 if bad else 0].click(timeout=500)
            elif bad and len(wrong) < 3 and t not in wrong: wrong.add(t); g.click('.pn [data-n]', timeout=500)
            else: g.click('.pn [data-y]:not(:disabled)', timeout=500)
        except Exception: pass
        g.wait_for_timeout(450)
    g.wait_for_timeout(2600); shot('9'); print(tag, 'END' if g.query_selector('.fin') else 'STUCK', (g.inner_text('.fin') if g.query_selector('.fin') else '').replace('\n', ' ')[:150], g.evaluate("localStorage['tq-td:guest']")[:420], E)
    c.close()
with P() as pw:
    b = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    run(b, 'k', 1440, 810, 'look=k&lg=both', 1); run(b, 't', 1180, 820, 'look=t&lg=ar', 0); run(b, 'o', 1440, 810, 'look=o&lg=en', 1); run(b, 'ph', 390, 800, 'look=k&lg=both', 0)
    run(b, 'few', 1440, 810, 'look=k&lg=ar', 0, {'tq-ay:me': {'st': {'105:1': 3, '112:1': 2}, 'err': {}}, 'tq-noor:guest': {'box': {'فَتَمَّ': 1}}}); run(b, 'none', 1440, 810, 'look=k&lg=both', 0, {})
    # right on a second day: gone from its own book too
    d = dict(SRC); d['tq-td:guest'] = {'it': {k: {'ok': 1, 'n': 1, 't': '2026-12-01'} for k in ['q:105:3:1', 'r:سَجَدَ', 't:L:ع', 'i:muslim:q1']}, 'log': []}; d['tq-noor:guest'] = {'box': {'سَجَدَ': -1}}
    c0 = run; run(b, 'gone', 1440, 810, 'look=k&lg=ar', 0, d)
    b.close()
