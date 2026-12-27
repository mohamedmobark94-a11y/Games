# builds tajweed/quran.js: ayat (text of quran.com for the Hafs font), every noon sakinah / tanween in them with its rule (checked against the mushaf's own marks), meaning (al-Muyassar) and translation (Saheeh International)
import json,urllib.request,re,html,sys
AY="1:7 78:36 80:19 81:20 84:25 88:5 88:10 92:5 95:6 96:2 96:16 97:3 97:5 99:7 101:11 105:3 106:4 108:2 111:2 112:4 113:3 113:5".split()
TB={'ء':['6:26 وينون','2:62 من ءامن','2:276 كفار أثيم'],'ه':['80:37 منهم','13:33 من هاد','13:7 قوم هاد'],'ع':['1:7 أنعمت','96:2 من علق','2:181 سميع عليم'],'ح':['108:2 وٱنحر','41:42 من حكيم','8:71 عليم حكيم'],'غ':['17:51 فسينغضون','7:43 من غل','95:6 أجر غير'],'خ':['5:3 وٱلمنخنقة','106:4 من خوف','99:7 ذرة خيرا']}
get=lambda u:json.load(urllib.request.urlopen(urllib.request.Request('https://api.quran.com/api/v4/'+u,headers={'User-Agent':'Mozilla/5.0'})))
MK=set('\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0653\u0654\u0655\u0656\u0657\u065e\u0670\u0640')|{chr(c) for c in range(0x6d6,0x6ee)}
def cl(w):
    o=[]; w=w.replace(' ','')
    for i,c in enumerate(w):
        if c in MK and o and not (c=='\u0640' and w[i+1:i+2]=='\u0654'): o[-1]+=c
        else: o.append(c)
    return o
K=lambda l:'izhar' if l in 'ءأإآؤئهعحغخ' else 'iqlab' if l=='ب' else 'idgham' if l in 'يرملون' else 'ikhfa'
def case(w,nx):
    c=cl(w)
    for j,x in enumerate(c):
        tn=any(m in x for m in '\u064b\u064c\u064d')
        if tn or x[0]=='ن' and not any(m in x for m in '\u064e\u064f\u0650\u0651\u0670'):
            one=not tn and j<len(c)-1
            if not one and not nx: return ['stop',j,'t' if tn else 'n','']
            l=c[j+1][0] if one else cl(nx)[0][0]
            if l=='ٱ': return None
            if l=='\u0640': l='ء'
            k=K(l)
            if one and k=='idgham': k='mutlaq'
            clear=not any(m in x for m in '\u06e2\u06ed') if tn else '\u0652' in x
            assert (k in('izhar','mutlaq'))==clear,(w,nx,k,x)
            return [k,j,'t' if tn else '1' if one else '2',l]
def words(key): return [(w['text_uthmani'].strip(),w['text_qpc_hafs'].strip()) for w in get(f'verses/by_key/{key}?words=true&word_fields=text_uthmani,text_qpc_hafs')['verse']['words'] if w['char_type_name']=='word']
bare=lambda s:''.join(c for c in s if c not in MK).replace('أ','ا').replace('ء','').replace('ؤ','و').replace('ئ','ي')
out={'ay':{},'tb':{},'pairs':[]}
for k in AY:
    ws=words(k); cs={}
    assert all(len(cl(a))==len(cl(b)) for a,b in ws),k
    for i,(w,q) in enumerate(ws):
        c=case(w,ws[i+1][0] if i+1<len(ws) else '')
        if c: cs[i]=c
    v=get(f'verses/by_key/{k}?translations=20')['verse']; tr=re.sub(r'<sup.*?</sup>','',v['translations'][0]['text']); tf=html.unescape(re.sub('<[^>]+>','',get(f'tafsirs/16/by_ayah/{k}')['tafsir']['text']))
    out['ay'][k]={'w':[q for _,q in ws],'c':cs,'en':tr,'ar':tf}
for l,xs in TB.items():
    r=[]
    for x in xs:
        k,*t=x.split(' '); ws=words(k); b=[bare(w) for w,_ in ws]; i=next((i for i in range(len(ws)) if b[i:i+len(t)]==[bare(z) for z in t]),None); assert i is not None,(x,b)
        c=case(ws[i][0],ws[i+1][0] if len(t)>1 else ''); assert c and c[0]=='izhar',(x,c); r.append({'r':k,'w':[q for _,q in ws[i:i+len(t)]],'c':c})
    out['tb'][l]=r
Q=json.load(open('/tmp/mk/q.json')) if len(sys.argv)<2 else {}; seen=set()
for ch,vs in Q.items():
    for a,ws in vs.items():
        for i,(w,q,_) in enumerate(ws):
            nx=ws[i+1] if i+1<len(ws) else ('','',0); c=case(w,nx[0])
            if not c or c[0] in('stop','mutlaq'): continue
            t=[q.strip()] if c[2]=='1' else [q.strip(),nx[1].strip()]
            if any(m in ''.join(t) for m in '\u06d6\u06d7\u06d8\u06d9\u06da\u06db ') or tuple(t) in seen: continue
            assert len(cl(w))==len(cl(q)),(w,q)
            seen.add(tuple(t)); out['pairs'].append([f'{ch}:{a}',t]+c)
open('tajweed/quran.js','w').write('/* made by tools/tajweed_data.py from quran.com (Uthmani text for the Hafs font); do not type ayat here by hand */\nwindow.TJQ='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
from collections import Counter; print(len(out['pairs']),Counter(p[2] for p in out['pairs'])); print({k:[' '.join(z['w']) for z in v] for k,v in out['tb'].items()}); print(out['ay']['108:2'],out['ay']['106:4']['c'],out['ay']['1:7']['c'])
