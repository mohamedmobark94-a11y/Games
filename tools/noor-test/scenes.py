# plays every scene game of the given lessons to its end, alone and as a group (python3 tools/noor-test/scenes.py harakat7,letters3)
import sys
from playwright.sync_api import sync_playwright as P
BOT="""async([lid,k,n,lv])=>{const A=NOORAPP,w=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>[...document.querySelectorAll(s)];A.U.pl=[['a','سالم','m'],['b','هناء','f'],['c','بدر','m']].slice(0,n).map(x=>({id:x[0],n:x[1],g:x[2],age:9}));A.PRG(lv);A.room(lid);if(!q('#room [data-g='+k+']').length)return 'n/a';q('#room [data-g='+k+']')[0].click();
 for(let i=0;i<1500;i++){if(q('.fin').length)return 'ok';await w(4);const y=q('#mk [data-y]');if(q('.go1').length){q('.go1')[0].click();continue}
  if(q('.hvb').length){q('.hvb')[0].click();continue}const cr=q('.crt:not(.gn):not(.dim)');if(cr.length){const e=cr[Math.random()*cr.length|0],h=e.querySelector('.hr1');if(h)h.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const t=q('.flw button:not(.ful),.nts button');if(t.length){e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));t[Math.random()*t.length|0].click()}else e.click();await w(6);continue}
  const o=q('.obj:not(.ok)');if(o.length&&!y.length&&!q('.qz1').length){o[Math.random()*o.length|0].click();continue}if(y.length){(i%9===4?q('#mk [data-n]')[0]:y[0]).click();continue}
  if(q('.drm').length){const t=q('.say .big1')[0],b=q('#mk .btn')[0];if(t&&b&&!q('.say .pts').length){const m=i%5?A.beats(t.textContent):1;for(let j=0;j<m;j++)q('.drm')[0].click();b.click()}continue}const mb=q('#mk .btn');if(mb.length){mb[0].click();continue}
  const z=q('.qz1 button:not(:disabled)');if(z.length){z[Math.random()*z.length|0].click();continue}const c=q('.kit,.rbt,.st3 .wgn,.bln:not(.pop),.fsh:not(.got),.bfy,.blk button:not(.gone),.mbx button,.shl button:not(.opn),.pk2,.hny button:not(.gone),.bks button,.shp,.prk button,.wds button,.bng button:not(.on)');if(c.length){const b=c[Math.random()*c.length|0];b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));b.click()}}return 'STUCK'}"""
with P() as pw:
    b=pw.chromium.launch(); c=b.new_context(viewport={'width':1280,'height':640}); c.route('**/supabase.min.js',lambda r:r.fulfill(body=open('tools/noor-test/mock.js').read(),content_type='text/javascript')); c.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,t>20?t/60:t,...a);")
    p=c.new_page(); err=[]; p.on('pageerror',lambda e:err.append((str(e)+' '+(e.stack or ''))[:420])); p.goto('http://localhost:8765/noor/?solo=1'); p.wait_for_timeout(900); bad=0; done={}
    for l in (sys.argv[1] if len(sys.argv)>1 else 'harakat7,letters3,madd2,join4,shadda5,final3').split(','):
        for k in p.evaluate("NOORAPP.SC.map(x=>x.k).filter(k=>k!=='fly7')") if len(sys.argv)<3 else sys.argv[2].split(','):
            for n,lv in((1,1),(1,3),(3,2)):
                r=p.evaluate(BOT,[l,k,n,lv]); done[r]=done.get(r,0)+1
                if r=='STUCK': print(l,k,n,lv,r,flush=True)
    print(done,'ERR',sorted(set(err))[:6]); b.close()
