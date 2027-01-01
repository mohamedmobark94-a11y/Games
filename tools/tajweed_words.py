# builds tajweed/words.js: where al-Husary (al-Mushaf al-Mu'allim) says each word and each pair of words of the ayat in quran.js and quran2.js
# also TJPW: the words of the games (pairs and tables, also from ayat outside quran.js) → from,to
# python3 tools/tajweed_words.py   (needs node, ffmpeg, numpy; reads api.quran.com recitation 12 = Husary Muallim, and the mp3 of everyayah for the trim)
import json,re,subprocess,urllib.request,time,os,collections
import numpy as np
from concurrent.futures import ThreadPoolExecutor
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T='/tmp/tjw/'; os.makedirs(T,exist_ok=True)
J=json.loads(subprocess.run(['node','-e','global.window=global;for(const f of ["quran","lessons","noon","quran2","meem","madd","letters"])eval(require("fs").readFileSync("'+R+'/tajweed/"+f+".js","utf8"));const P=[];for(const k in TJQ){if(/^pairs/.test(k))TJQ[k].forEach(p=>P.push([p[0],p[1],p[4]]));else if(/^tb/.test(k))for(const l in TJQ[k])TJQ[k][l].forEach(x=>x&&P.push([x.r,x.w,x.c[2]]))}console.log(JSON.stringify({A:Object.fromEntries(Object.entries(TJQ.ay).map(([r,a])=>[r,a.w])),P}))'],capture_output=True,text=True).stdout); A=J['A']
n=lambda w:re.sub('[\u06d6-\u06db\u06de\u06e9\u06dc\u200f\u00a0\u2009\\s]','',w)
def get(u):
    for i in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://api.quran.com/api/v4/'+u,headers={'User-Agent':'Mozilla/5.0'}),timeout=40))
        except Exception as e: time.sleep(2+i*2); er=e
    raise er
def chapter(c):
    o={};p=1
    while p:
        j=get(f'recitations/12/by_chapter/{c}?fields=segments&per_page=50&page={p}')
        for a in j['audio_files']: o[a['verse_key']]=a['segments']
        p=j['pagination']['next_page']
    w={};p=1
    while p:
        j=get(f'verses/by_chapter/{c}?words=true&word_fields=text_qpc_hafs&per_page=50&page={p}')
        for v in j['verses']: w[v['verse_key']]=[x['text_qpc_hafs'] for x in v['words'] if x['char_type_name']=='word']
        p=j['pagination']['next_page']
    return o,w
S={};WD={}
with ThreadPoolExecutor(6) as ex:
    for o,w in ex.map(chapter,sorted({int(r.split(':')[0]) for r in A}|{int(x[0].split(':')[0]) for x in J['P']})): S.update(o); WD.update(w)
def span(r,i,k):
    s={}
    for x in S.get(r) or []: s[x[1]]=None if x[1] in s else x
    q=[s.get(j+1) for j in range(i,i+k)]
    if any(x is None or x[1]-x[0]!=1 for x in q) or any(q[j+1][2]-q[j][3]>160 for j in range(k-1)): return None
    return [q[0][2],q[-1][3]]
url=lambda r:'https://everyayah.com/data/Husary_Muallim_128kbps/%03d%03d.mp3'%tuple(map(int,r.split(':')))
def pcm(r):
    f=T+r.replace(':','_')+'.mp3'
    if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(url(r),headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read())
    return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','quiet','-i',f,'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True).stdout,np.float32)
def trim(r,i,k,x,last=False):
    """cut at the quietest moment near each end of the reciter's timing (words are joined in recitation), or after the voice at the end of the ayah"""
    sp=span(r,i,k)
    if not sp: return None,x
    if x is None: x=pcm(r)
    fr=np.array([np.sqrt((x[j:j+160]**2).mean()) for j in range(0,len(x)-160,160)]); T=lambda ms:max(0,min(len(fr)-1,int(ms/10)))
    q=lambda a,b:(T(a)+int(np.argmin(fr[T(a):T(b)+1])))*10 if T(b)>T(a) else a
    s=q(sp[0]-150,sp[0]+90)
    if last:
        mx=fr[T(sp[0]):T(sp[1])+1].max(); on=np.where(fr[T(sp[0]):]>mx*.03)[0]; e=sp[0]+(on[-1]+1)*10+120 if len(on) else sp[1]
    else: e=q(sp[1]-120,sp[1]+160)
    return [s,e],x
def one(r):
    o=[]; x=None
    for i in range(len(A[r])):
        for k in (1,2):
            if i+k>len(A[r]): continue
            t,x=trim(r,i,k,x,i+k>=len(WD.get(r) or A[r]))
            if t: o.append('%d,%d,%d,%d'%(i,k,t[0],t[1]))
    return r,' '.join(o)
def pair(q):
    r,ws,kind=q; a=[n(z) for z in WD.get(r,[])]; b=[n(z) for z in ws]; h=[i for i in range(len(a)-len(b)+1) if a[i:i+len(b)]==b]
    if not h or len(b)>2: return None
    i=h[-1] if kind=='e' else h[0]; t,_=trim(r,i,len(b),None,i+len(b)>=len(a)); return (r+'|'+' '.join(b),'%d,%d'%tuple(t)) if t else None
with ThreadPoolExecutor(8) as ex: O=dict(x for x in ex.map(one,sorted(A)) if x[1]); PW=dict(x for x in ex.map(pair,J['P']) if x)
open(R+'/tajweed/words.js','w').write('/* al-Husary (al-Mushaf al-Mu\'allim, everyayah) word by word: where each word (k = 1) and each pair of words (k = 2) of our ayat starts and ends, in ms.\n   From the reciter\'s word timings on quran.com, then trimmed to the voice; a word read twice, or timed together with another, is left out (the whole ayah plays).\n   Made by tools/tajweed_words.py. TJSEG[ayah] = "i,k,from,to …" (i = the word, from 0) */\nwindow.TJSEG = '+json.dumps(O,separators=(',',':'))+';\nwindow.TJPW = '+json.dumps(PW,separators=(',',':'),ensure_ascii=False)+';\n')
print(len(O),'ayat')
