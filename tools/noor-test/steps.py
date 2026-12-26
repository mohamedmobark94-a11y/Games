import os,sys
from playwright.sync_api import sync_playwright as P
B='http://localhost:8765/noor/?solo=1'; mock=open('tools/noor-test/mock.js').read(); err=[]
with P() as pw:
    b=pw.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'localhost'} if os.environ.get('HTTPS_PROXY') else None,args=['--ignore-certificate-errors'])
    c=b.new_context(viewport={'width':1366,'height':700}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=mock,content_type='text/javascript'))
    p=c.new_page(); p.on('pageerror',lambda e:err.append(str(e)[:300])); p.on('response',lambda r:err.append(f'{r.status} {r.url}') if r.status>=400 else None)
    p.goto(B); p.wait_for_timeout(1500);
    # every lesson, every step renders
    r=p.evaluate("""async()=>{const A=NOORAPP,o=[];const w=ms=>new Promise(r=>setTimeout(r,ms));A.U.pl=[{id:'x',n:'سالم',g:'m',age:9}];
     for(const L of A.LS){A.open(L.id,0);const st=A.PL.st;for(let i=0;i<st.length;i++){document.querySelectorAll('.pips button')[i].click();await w(2);const g=document.querySelector('#sg');if(!g.children.length||/الخطوة التالية/.test(g.textContent))o.push(L.id+' '+st[i].k+' EMPTY');if(g.classList.contains('sc'))continue;if(g.scrollWidth>g.clientWidth+2)o.push(L.id+' '+st[i].k+' wide '+(g.scrollWidth-g.clientWidth));if(g.scrollHeight>g.clientHeight+4&&st[i].k!='page')o.push(L.id+' '+st[i].k+' tall '+(g.scrollHeight-g.clientHeight))}}
     return o}""")
    from collections import Counter
    print(len(r),Counter((x.split()[1],x.split()[2]) for x in r)); print([x for x in r if 'EMPTY' in x][:20]); print(r[:25])
    print(p.evaluate("NOORAPP.LS.map(l=>l.id+':'+NOORAPP.plan(l).map(s=>s.k).join(',')).filter((_,i)=>[0,7,8,10,11,12,19,20,21,28,32,42,55,75,90,110,120].includes(i))"))
    print(p.evaluate("['كَتَبَ','رَبَّنَا','قُلُوبٌ','مَدْرَسَةٌ','آدَمُ','قَرِيبًا','يَسُرُّ'].map(w=>w+' '+NOORAPP.beats(w)+' '+NOORAPP.syl(w).join('|')+' '+NOORAPP.long(w))"))
    b.close(); print('ERR',Counter(err).most_common(8))
