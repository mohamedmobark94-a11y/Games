# plays the games for older learners (scenes4.js) to the end with real answers and some mistakes: python3 tools/noor-test/older.py harakat14,madd2 [games]
import sys
from playwright.sync_api import sync_playwright as P
BOT="""async([lid,k,n,lv])=>{const A=NOORAPP,w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)],R=a=>a[Math.random()*a.length|0];A.U.look='teen';A.U.pl=[['a','سالم','m'],['b','هناء','f']].slice(0,n).map(x=>({id:x[0],n:x[1],g:x[2],age:30}));A.PRG(lv);A.room(lid);if(!q('#room [data-g='+k+']').length)return 'n/a';q('#room [data-g='+k+']')[0].click();
 for(let i=0;i<4000;i++){if(q('.fin').length)return 'ok';await w(3);const y=q('#mk [data-y],#mk [data-q]');
  if(k==='four'&&!y.length){const c=q('.c4b button');if(c.length)R(c).click();continue}
  if(k==='search'){const t=q('.say .big1')[0],b=q('.wsg button'),N=Math.sqrt(b.length);if(!t||!b.length)continue;const p=[...t.textContent.replace(/[\\u064B-\\u0652\\u0670]/g,'')];let hit=0;if(i%7===3){b[0].click();b[2].click();continue}for(let s=0;s<b.length&&!hit;s++)for(const[dx,dy]of[[1,0],[0,1],[1,1]]){const x=s%N,z=s/N|0;if(p.every((c,j)=>x+dx*j<N&&z+dy*j<N&&b[(z+dy*j)*N+x+dx*j].textContent===c)){b[s].click();b[(z+dy*(p.length-1))*N+x+dx*(p.length-1)].click();hit=1;break}}continue}
  if(k==='safe'){const d=q('.dls>div');if(!d.length)continue;R(q('.dls>div:not(.ok) button').concat(d.every(x=>x.className==='ok')?q('.dls button'):[]))?.click();q('#mk .btn')[0]?.click();continue}
  if(y.length){R(i%9===4?y.slice(-1):y).click();continue}
  const c=q('.tls button,.kbd button,.kb3 button,.qo button:not(:disabled)').filter(b=>b.style.visibility!=='hidden');if(c.length){if(i%60===9&&q('.hlp button:not(:disabled)').length)q('.hlp button:not(:disabled)')[0].click();R(c).click();continue}
  const mb=q('#mk .btn');if(mb.length){mb[0].click();continue}}return 'STUCK'}"""
with P() as pw:
    b=pw.chromium.launch(); c=b.new_context(viewport={'width':1280,'height':640}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript')); c.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t>20?t/60:t,...a);")
    p=c.new_page(); err=[]; p.on('pageerror',lambda e:err.append((str(e)+' '+(e.stack or ''))[:420])); p.goto('http://localhost:8765/noor/?solo=1'); p.wait_for_timeout(900); done={}
    for l in (sys.argv[1] if len(sys.argv)>1 else 'harakat14,letters8,madd2').split(','):
        for k in sys.argv[2].split(',') if len(sys.argv)>2 else 'cross,search,safe,show,secs,type,sent,pace,four'.split(','):
            for n,lv in((1,1),(1,3),(2,2)):
                r=p.evaluate(BOT,[l,k,n,lv]); done[r]=done.get(r,0)+1
                if r not in('ok','n/a'): print(l,k,n,lv,r,flush=True)
    print(done,'ERR',sorted(set(err))[:6]); b.close()
