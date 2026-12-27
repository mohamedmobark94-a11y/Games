# builds tajweed/quran.js: ayat (text of quran.com for the Hafs font), every noon sakinah / tanween in them with its rule (checked against the mushaf's own marks), meaning (al-Muyassar) and translation (Saheeh International)
import json,urllib.request,re,html,sys
# families beyond the still noon, each with its own ayat: m still meem, s doubled noon/meem, l the lam of «al», q qalqalah
FAY={'m':'1:7 79:14 81:22 83:4 83:14 83:15 83:17 84:24 85:20 88:22 91:14 95:6 96:14 97:4 100:11 104:8 105:2 105:4 106:4 107:5 109:6 112:3',
 's':'78:1 78:21 79:34 79:41 81:2 81:16 83:16 84:19 86:3 87:11 88:10 88:26 111:4 114:6',
 'l':'1:6 78:2 85:1 85:5 86:3 86:7 86:12 87:16 89:3 92:3 95:1 101:4 101:5 106:2 113:4 114:4 114:6',
 'q':'84:16 85:2 85:12 86:2 86:12 89:8 89:27 90:1 91:15 94:7 96:1 97:5 100:5 105:2 111:5 112:3 113:5'}
# examples that the short surahs do not give, or that are better than the first one found: family, letter -> refs («-» none)
FTB={'m':{'ب':'- 105:4 84:24','م':'- 104:8 2:134','و':'- 109:6 1:7','ف':'- 2:39 91:14'},'l':{'ظ':'48:6','ش':'91:1','ق':'91:2'}}
AY="1:7 78:14 78:34 78:36 79:43 80:16 80:19 80:27 80:37 80:38 81:9 81:20 81:28 83:15 84:19 84:25 86:6 86:7 88:5 88:8 88:10 88:12 89:23 90:2 90:5 91:12 92:3 92:5 92:8 92:19 94:7 95:4 95:6 96:2 96:15 96:16 97:1 97:3 97:5 98:3 98:4 99:7 99:8 101:6 101:7 101:11 104:1 104:4 105:3 105:4 106:4 108:2 111:1 111:2 111:5 112:4 113:2 113:3 113:5".split()
# an example for every letter: in one word (1), in two words (2), after tanween (t); «-» where the rule has no such case
TB={'ء':'6:26 2:62 2:276','ه':'80:37 39:36 13:7','ع':'1:7 96:2 2:181','ح':'108:2 41:42 8:71','غ':'17:51 7:43 95:6','خ':'5:3 106:4 99:7',
 'ي':'- 99:7 99:7','ن':'- 72:2 54:6','م':'- 23:55 97:3','و':'- 2:107 6:102','ل':'- 4:40 54:27','ر':'- 78:36 2:173','ب':'80:27 98:4 22:61',
 'ص':'17:33 107:5 69:6','ذ':'36:10 79:43 3:4','ث':'92:3 101:6 78:14','ك':'81:28 96:11 82:11','ج':'7:64 80:2 88:12','ش':'80:22 113:2 85:9','ق':'94:3 86:10 98:3','س':'96:2 105:4 18:22',
 'د':'81:20 91:10 78:34','ط':'45:29 84:19 14:24','ز':'97:1 91:9 18:74','ف':'82:1 2:90 93:6','ت':'78:40 83:27 85:11','ض':'11:82 88:6 53:22','ظ':'88:17 34:22 34:18'}
MORE='2:33 1 ب,5:20 1 ب,20:99 1 ب,27:8 2 ب,42:27 t ب,31:28 t ب,22:61 t ب'.split(',')  # iqlab is rare in the short surahs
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
VW='\u064b\u064c\u064d\u064e\u064f\u0650\u0670'; SH='\u0651'; SK='\u0652'; QM='ءأإآئؤبغحجكوخفعقيمه'; SM='طثصرتضذندسظزشل'
def fam(w,nx,f,last):
    """every case of one family in a word: [rule, place, 1 next letter in the word | 2 in the next word | s the letter itself | e at the stop, letter], checked against the mushaf's own marks"""
    c=cl(w); o=[]; n=cl(nx) if nx else []; dot=lambda t:'ء' if t=='\u0640' else t
    for j,x in enumerate(c):
        l,ms=x[0],x[1:]
        if f=='m' and l=='م' and not any(m in x for m in VW+SH):
            one=j<len(c)-1; t=dot(c[j+1][0] if one else n[0][0]) if one or n else ''
            if not t: o.append(['stop',j,'2','']); continue
            assert t!='ٱ',(w,nx); k='mikhfa' if t=='ب' and not one else 'midgham' if t=='م' else 'mizhar'
            assert (k=='mizhar')==(SK in x),(w,nx,k,x); o.append([k,j,'1' if one else '2',t])
        if f=='s' and l in 'نم' and SH in x: o.append(['ghunna' if j else 'join',j,'s',l])
        if f=='l' and l=='ل' and j and c[j-1][0]=='ٱ' and j<len(c)-1:
            t=dot(c[j+1][0])
            if SH in x or t=='ل': o.append(['name',j,'s',t]); continue
            k='qamari' if SK in x else 'shamsi'; assert t in (QM if k=='qamari' else SM),(w,k,t); assert k=='qamari' or SH in c[j+1],w; o.append([k,j,'1',t])
        if f=='q' and l in 'قطبجد':
            if last and j==len(c)-1: o.append(['kubra',j,'e',l])
            elif SK in x: o.append(['sughra',j,'s',l])
    return o
def neg(w,f):
    """a word with no case of the family, for «is it or not?»: the letter to look at and why it is not"""
    c=cl(w)
    for j,x in enumerate(c[:-1]):
        if f=='s' and j and x[0] in 'نم' and SH not in x and any(m in x for m in VW): return ['light',j,'s',x[0]]
        if f=='q' and j and x[0] in 'قطبجد' and SH not in x and any(m in x for m in '\u064e\u064f\u0650'): return ['moving',j,'s',x[0]]
        if f=='q' and x[0] in 'سلفرعهحمنشكتثغخ' and SK in x: return ['still',j,'s',x[0]]
def words(key): return [(w['text_uthmani'].strip(),w['text_qpc_hafs'].strip()) for w in get(f'verses/by_key/{key}?words=true&word_fields=text_uthmani,text_qpc_hafs')['verse']['words'] if w['char_type_name']=='word']
out={'ay':{},'tb':{},'pairs':[]}
W={}
for k in dict.fromkeys(AY+' '.join(FAY.values()).split()):
    ws=W[k]=words(k); cs={}
    assert all(len(cl(a))==len(cl(b)) for a,b in ws),k
    for i,(w,q) in enumerate(ws):
        c=case(w,ws[i+1][0] if i+1<len(ws) else '')
        if c: cs[i]=c
    v=get(f'verses/by_key/{k}?translations=20')['verse']; tr=re.sub(r'<sup.*?</sup>','',v['translations'][0]['text']); tf=html.unescape(re.sub('<[^>]+>','',get(f'tafsirs/16/by_ayah/{k}')['tafsir']['text']))
    out['ay'][k]={'w':[q for _,q in ws],'c':cs,'en':tr,'ar':tf}
for f,x in FAY.items():
    for k in x.split():
        m={}; n=len(W[k])
        for i,(w,q) in enumerate(W[k]):
            r=fam(w,W[k][i+1][0] if i+1<n else '',f,i==n-1); assert len(r)<2 and not (r and r[0][0] in('join','name')),(f,k,w,r)
            assert not (f=='l' and w.startswith(('لِل','لِّل'))),(k,w)
            if r: m[i]=r[0]
        assert m,(f,k); out['ay'][k][f]=m
def one(k,t,l):
    ws=words(k)
    for i,(w,q) in enumerate(ws):
        c=case(w,ws[i+1][0] if i+1<len(ws) else '')
        if c and c[2]==t and (c[3]==l or l=='ء' and c[3] in 'أإآؤئ') and c[0]==K(l):
            assert len(cl(w))==len(cl(q)); return {'r':k,'w':[q] if t=='1' else [q,ws[i+1][1]],'c':c}
    raise SystemExit(f'no {l} {t} in {k}: '+' '.join(w for w,_ in ws))
for l,x in TB.items(): out['tb'][l]=[None if k=='-' else one(k,t,l) for k,t in zip(x.split(),'12t')]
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
for m in MORE:
    k,t,l=m.split(); z=one(k,t,l)
    if tuple(z['w']) not in seen: seen.add(tuple(z['w'])); out['pairs'].append([k,z['w']]+z['c'])
for f in FAY:
    P=[]; N=[]; T={}; seen=set()
    for ch,vs in Q.items():
        for a,ws in vs.items():
            n=len(ws)
            for i,(w,q,_) in enumerate(ws):
                r=fam(w,ws[i+1][0] if i+1<n else '',f,i==n-1); t=(q.strip(),)
                if any(m in q for m in '\u06d6\u06d7\u06d8\u06d9\u06da\u06db') or len(cl(w))!=len(cl(q)): continue
                if len(r)==1 and r[0][0] not in('stop','join','name'):
                    if r[0][2]=='2': t+=(ws[i+1][1].strip(),)
                    if t+(r[0][2],) in seen or f=='l' and w.startswith(('لِل','لِّل')): continue
                    seen.add(t+(r[0][2],)); e=[f'{ch}:{a}',list(t)]+r[0]; P.append(e); l='ء' if r[0][3] in 'أإآؤئ' else r[0][3]; T.setdefault(l,[]).append(e)
                elif not r and f in 'sq' and t not in seen:
                    c=neg(w,f)
                    if c: seen.add(t); N.append([f'{ch}:{a}',list(t)]+c)
    ex=lambda e:{'r':e[0],'w':e[1],'c':e[2:]}; tb={}
    for l,es in T.items():
        if f=='m': o=[next((e for e in es if e[4]=='1'),None)]+[e for e in es if e[4]=='2'][:2]
        elif f=='q': o=[next((e for e in es if e[2]=='sughra'),None),next((e for e in es if e[2]=='kubra'),None)]
        else: o=es[:3]
        tb[l]=[ex(e) if e else None for e in o]
    for l,x in FTB.get(f,{}).items():
        o=[]
        for k in x.split():
            if k=='-': o.append(None); continue
            ws=words(k); hit=None
            for i,(w,q) in enumerate(ws):
                r=fam(w,ws[i+1][0] if i+1<len(ws) else '',f,i==len(ws)-1)
                if r and r[0][3]==l and not hit: hit={'r':k,'w':[q]+([ws[i+1][1]] if r[0][2]=='2' else []),'c':r[0]}
            assert hit,(f,l,k); o.append(hit)
        tb[l]=o
    if f=='l':
        w=words('92:1')[0]; tb['ل']=[{'r':'92:1','w':[w[1]],'c':['shamsi',2,'s','ل']}]; assert cl(w[0])[2][0]=='ل' and SH in cl(w[0])[2]
        assert set(tb)==set('ء')|set(QM+SM)-set('أإآئؤ'),set(QM+SM)-set(tb)
    N=N[::max(1,len(N)//60)][:60]; out['pairs_'+f]=P+N; out['tb_'+f]=tb
    print(f,len(P),len(N),{l:[' '.join(z['w']) if z else '-' for z in v] for l,v in tb.items()})
open('tajweed/quran.js','w').write('/* made by tools/tajweed_data.py from quran.com (Uthmani text for the Hafs font); do not type ayat here by hand */\nwindow.TJQ='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
from collections import Counter; print(len(out['pairs']),Counter(p[2] for p in out['pairs'])); print({k:[' '.join(z['w']) if z else '-' for z in v] for k,v in out['tb'].items()}); print(out['ay']['108:2'],out['ay']['106:4']['c'],out['ay']['1:7']['c'])
