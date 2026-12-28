# builds tajweed/quran2.js: the second half of the tajweed book (madd, haa, heavy and light, raa, stopping, starting, letters that meet). Same shape as tools/tajweed_data.py; every case is worked out from quran.com's Uthmani text and checked against the mushaf's own marks.
# run: python3 tools/tajweed_data2.py ; the refs shown in lessons are in FAY below
import json,urllib.request,re,html,os,unicodedata
NF=lambda t:unicodedata.normalize('NFD',t)
from collections import Counter
get=lambda u:json.load(urllib.request.urlopen(urllib.request.Request('https://api.quran.com/api/v4/'+u,headers={'User-Agent':'Mozilla/5.0'})))
SG='\u06d6\u06d7\u06d8\u06d9\u06da\u06db'
FA,DA,KA,TF,TD,TK,SH,SK,DG,MD='\u064e','\u064f','\u0650','\u064b','\u064c','\u064d','\u0651','\u0652','\u0670','\u0653'
VW=FA+DA+KA+TF+TD+TK+DG; HV='خصضغطقظ'; HZ='ءأإؤئ'
MK=set('\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0653\u0654\u0655\u0656\u0657\u065e\u0670\u0640')|{chr(c) for c in range(0x6d6,0x6ee)}
def cl(w):
    o=[]; w=w.replace(' ','')
    for i,c in enumerate(w):
        if c in MK and o and not (c=='\u0640' and w[i+1:i+2]=='\u0654'): o[-1]+=c
        else: o.append(c)
    return o
def text():
    f='/tmp/mk/all.json'
    if os.path.exists(f): return json.load(open(f))
    A={}
    for t in('uthmani','qpc_hafs'):
        for v in get('quran/verses/'+t)['verses']: A.setdefault(v['verse_key'],[]).append(v['text_'+t])
    os.makedirs('/tmp/mk',exist_ok=True); json.dump(A,open(f,'w'),ensure_ascii=False); return A
W={}
for k,(a,b) in text().items():
    u=[]
    for t in a.split():
        if u and all(c in MK or c in '۞۩' for c in t): u[-1]+=t
        else: u.append(t)
    q0=b.replace('كـَلَّ','كَلَّ'); u=[t for t in u if t!='۞']; q=[t for t in q0.split() if t!='۞' and not re.fullmatch('[٠-٩]+',t)]
    u=[t.replace('۩','').replace('۞','') for t in u]; q=[re.sub('[۩۞]','',t) for t in q]
    if len(u)==len(q) and all(len(cl(x))==len(cl(y)) for x,y in zip(u,q)): W[k]=list(zip(u,q))
print('ayat usable',len(W))
has=lambda x,m:any(c in x for c in m)
bare=lambda x:not has(x,VW+SH+SK+MD+'\u06df\u06e0\u06e2')
cln=lambda w:''.join(c for c in w if c not in SG)
def vowel(c,j):
    """the vowel a still letter at j is read after"""
    for x in reversed(c[:j]):
        if has(x,DG): return FA
        for v in (FA,DA,KA): 
            if v in x: return v
        if x[0]=='ٱ': return 'w'
def madd(w,nx,last):
    """all madds of a word: [rule, place, type, letter]"""
    c=cl(cln(w)); o=[]
    if c[-1]=='ا\u06df' and len(c)>2: c=c[:-1]
    n=len(c)
    for j,x in enumerate(c):
        b=x[0]; pv=c[j-1] if j else ''
        small=has(x,'\u06e5\u06e6'); dag=DG in x and b!='ٱ'
        if small and b=='ه' and j==n-1:  # the haa of «him»
            if MD in x:
                if nx: o.append(['munfasil',j,'2','ء'])
            elif not last: o.append(['tabii',j,'s','و' if DA in x else 'ي'])
            continue
        plain=bare(x)
        L='ا' if (b in 'اىو' and dag and not has(x,FA+DA+KA) or b=='ا' and plain and FA in pv and not has(pv,TF)) or dag else 'و' if b=='و' and bare(x) and DA in pv else 'ي' if b in 'يى' and bare(x) and KA in pv and TK not in pv else ''
        if MD in x and not L: L='ا' if b=='ا' or dag else 'و' if b=='و' else 'ي' if b in 'يى' else ''
        if j==n-2 and last and not L and b in 'وي' and SK in x and FA in pv and not has(c[-1],TF): o.append(['leen',j,'e',b]); continue
        if b=='ا' and has(pv,TF) and j==n-1 and last and SH not in x: o.append(['tabii',j,'e','ا']); continue
        if not L or small: continue
        if MD in x:
            if j==n-1:
                if not nx: return None
                if cl(nx)[0][0] not in HZ: return None
                o.append(['munfasil',j,'2','ء']); continue
            y=c[j+1]
            if j<=1 and w.startswith(('يَـٰٓ','وَيَـٰٓ','هَـٰٓ')) and w[:2]!='هَآ': o.append(['munfasil',j,'1','ء'])
            elif y[0] in HZ or y[0]=='\u0640' and '\u0654' in y: o.append(['muttasil',j,'1','ء'])
            elif SH in y or SK in y: o.append(['lazim',j,'1',y[0]])
            else: return None
            continue
        if j==n-1:
            if nx and nx[0]=='ٱ': continue
            o.append(['tabii',j,'s',L]); continue
        y=c[j+1]
        if SK in y or SH in y and j<n-1: return None
        # the word's last letter, when we stop on it
        if last and j==n-2 and y[0] not in 'اىٱ' and not has(y,TF) and not has(y,'\u06e5\u06e6') and not (y[0] in 'وي' and bare(y)): o.append(['aarid',j,'e',y[0]]); continue
        o.append(['tabii',j,'s',L])
    return o
def haa(w,nx,last):
    c=cl(cln(w)); x=c[-1]; b=''.join(y[0] for y in c)
    if x[0]!='ه' or len(c)<2 or last or has(x,FA+TF+TD+TK) or b.endswith(('لله','إله','وجه','فقه','كره','شبه','سفيه','فوكه','فواكه','ينته')) or 'لَـٰه' in w: return []
    if MD in x and not nx: return []
    if has(x,'\u06e5\u06e6'): return [['hk',len(c)-1,'2','ء']] if MD in x else [['hs',len(c)-1,'s','و' if DA in x else 'ي']]
    if not has(x,DA+KA): return []
    p=c[-2]; why='قبل' if has(p,SK) or p[0] in 'اويى' and bare(p) or DG in p else 'بعد' if nx.startswith('ٱ') else ''
    return [['hn',len(c)-1,'s',why]] if why else []
def raa(w,nx,last):
    c=cl(cln(w)); o=[]
    for j,x in enumerate(c):
        if x[0]!='ر': continue
        end=last and j==len(c)-1
        if not end and has(x,VW): o.append(['rlight',j,'s','kasra'] if has(x,KA+TK) else ['rheavy',j,'s','open']); continue
        p=c[j-1] if j else ''; z='before'
        if end and p and p[0] in 'اوىي' and (bare(p) or has(p,DG+SK+MD)): 
            if p[0]=='ي' and has(p,SK) or p[0] in 'يى' and bare(p): r='rlight'; z='yaa'
            else: r='rheavy'; z='alif'
        elif end and SK in p:
            v=vowel(c,j-1)
            if v==KA and p[0] in HV: return None
            r='rlight' if v==KA else 'rheavy'; z='two'
        else:
            v=vowel(c,j)
            if v in(None,'w'): r='rheavy'; z='wasl'
            elif v==KA:
                nh=j<len(c)-1 and c[j+1][0] in HV
                if nh and KA in c[j+1]: return None
                ws=c[0][0]=='ٱ' and j==1; r='rheavy' if nh or ws else 'rlight'; z='heavy' if nh else 'wasl' if ws else z
            else: r='rheavy'
        o.append([r,j,'e' if end else 's',z])
    if w and any(z in ''.join(y[0] for y in c) for z in('مجرىها',)): return None
    return o
def allah(w,pw):
    c=cl(cln(w)); b=''.join(x[0] for x in c); i=b.find('لله')
    if i<0 or SH not in c[i+1] or b.endswith('ظلله'): return []
    if not (b in('ٱلله','للهم','ٱللهم') or b[i:] in('لله','للهم')): return []
    pre=[x for x in c[:i+1] if x[0]!='ٱ' and has(x,FA+DA+KA)]
    if pre: v=KA if KA in pre[-1] else FA
    elif not pw: v=FA
    else:
        p=cl(cln(pw)); v=None
        for x in reversed(p):
            if has(x,TF+TD+TK) or KA in x: v=KA; break
            if has(x,FA+DA) or DG in x: v=FA; break
        if v is None: return None
    return [['alight' if v==KA else 'aheavy',i+1,'s','ل']]
def heavy(w):
    c=cl(cln(w)); return [['heavy',j,'s',x[0]] for j,x in enumerate(c) if x[0] in HV][:1]
def thin(w):
    c=cl(cln(w)); b=''.join(x[0] for x in c)
    if any(l in b for l in HV+'ر') or 'لله' in b: return None
    for j,x in enumerate(c):
        if x[0] in 'سدتذكثه' and has(x,FA+DA+KA): return ['thin',j,'s',x[0]]
def ends(w):
    c=cl(cln(w)); x=c[-1]; n=len(c)-1
    if len(c)<3: return []
    if x[0]=='ة': return [['sh',n,'e','ة']]
    if x[0] in 'اى' and has(c[-2],TF) or x[0]=='ء' and TF in x: return [['sa',n-1 if x[0] in 'اى' else n,'e','ا']]
    if has(x,FA+DA+KA+TD+TK) and not has(x,'\u06e5\u06e6\u0670') and x[0] not in 'اىو' and not (x[0]=='ه'): return [['ss',n,'e',x[0]]]
    return []
def sign(w):  # from the Hafs-font text, the one shown: its stop signs are those of the current Madinah mushaf
    t={'\u06d8':'wm','\u06d9':'wla','\u06da':'wj','\u06d7':'wq','\u06d6':'ws','\u06db':'w3'}
    return [[t[m],len(cl(w))-1,'s',m] for m in t if m in w][:1]
NOUN=('ٱسم','ٱبن','ٱمرأ','ٱمرؤ','ٱمرئ','ٱثن')
KASR=('ٱمشوا','ٱقضوا','ٱبنوا','ٱئتو','ٱئتون')  # the third letter's damma is not original
def wasl(w):
    c=cl(cln(w)); b=''.join(x[0] for x in c)
    if c[0][0]!='ٱ' or len(c)<3: return []
    if b[1]=='ل' and not b.startswith(('ٱلتق','ٱلتف','ٱلتم')): return [['ba',0,'s','ل']]
    t=c[1] if SH in c[1] else c[2]; y=b[1] if SH in c[1] else b[2]
    if b.startswith(NOUN+KASR) or b.startswith('ٱئ'): return [['bi',0,'s','اسم' if b.startswith(NOUN) else 'عارض']] if not b.startswith('ٱئ') else []
    if not has(t,FA+DA+KA): return []
    return [['bu' if DA in t else 'bi',0,'s',DA if DA in t else KA if KA in t else FA]]
PL=[set('طدت'),set('ظذث'),set('صزس'),set('بم'),set('قك'),set('لر')]
def meet(w,nx):
    c=cl(cln(w)); o=[]; nc=cl(nx) if nx else []
    for j,x in enumerate(c):
        if len(x)>1 or x in 'اىيونمٱءأإآؤئ' or x=='ل' and j<len(c)-1: continue
        y=c[j+1] if j<len(c)-1 else nc[0] if nc else ''
        if not y or SH not in y or j==0 or c[j-1][0]=='ٱ' and x=='ل': continue
        a,b=x,y[0]; r='mithl' if a==b else 'jins' if any(a in s and b in s for s in PL[:4]) else 'qarb'
        o.append([r,j,'1' if j<len(c)-1 else '2',b])
    return o
def cases(f,k):
    ws=[a for a,_ in W[k]]; n=len(ws); R={}
    for i,w in enumerate(ws):
        nx=ws[i+1] if i<n-1 else ''; last=i==n-1 or w[-1] in SG and f=='x'
        r={'d':lambda:madd(w,nx,last),'h':lambda:haa(w,nx,last),'r':lambda:raa(w,nx,last),'a':lambda:allah(w,ws[i-1] if i else ''),'k':lambda:heavy(w),'e':lambda:ends(w) if last else [],'y':lambda:sign(W[k][i][1]),'b':lambda:wasl(w),'i':lambda:meet(w,nx)}[f]()
        R[i]=r
    return R
S='أإآؤئ'
FAR=['lazim','muttasil','munfasil','aarid','leen','tabii']
def pick(f,r):
    """one case a word shows, the others after it"""
    if not r: return None
    if f=='d': r=sorted(r,key=lambda c:FAR.index(c[0]))
    a=r[0]; ex=[c for c in r[1:] if c[0]!=a[0]]; return a+[ex] if ex else a

FAY={'d':'1:2 1:3 1:5 1:7 93:1 93:2 91:1 91:2 90:3 100:1 92:2 87:3 87:5 99:3 79:1 110:1 80:12 78:26 84:1 86:1 85:1 77:9 78:19 79:31 69:16 74:55 108:1 97:1 97:2 109:1 80:17 74:1 86:2 75:1 73:1 80:11 90:7 76:27 71:6 74:40 78:1 69:1 69:2 69:3 80:33 79:34 93:7 89:18 107:1 107:2 109:6 114:1 113:1 106:1 106:2 106:3 106:4 90:8 90:9 95:1 105:1',
 'h':'20:31 89:26 90:7 73:3 38:58 26:170 37:76 79:16 68:50 19:22 84:10 76:26 104:3 26:70 110:3','r':'1:2 103:1 103:2 97:1 108:3 110:3 74:3 74:7 75:7 70:5 82:6 89:1 89:5 106:2 81:19 86:2 70:7 84:10 94:5 100:11 89:28 78:21 74:49 88:21','a':'1:1 1:2 112:1 112:2 110:1 110:2 72:18 104:6 96:14 98:2 69:33 95:8 33:3 84:23 85:20 71:17',
 'k':'1:6 113:1 113:3 100:1 93:1 86:1 101:1 112:1 97:1 90:1 91:1 103:1 95:4 84:16 89:27 87:3 91:9 96:2','y':'36:76 54:6 37:138 26:11 51:21 3:34 48:19 3:74 16:18 37:24 37:9 104:4 37:170 2:2 30:5 31:9 21:26 61:13 7:184 10:65 44:11',
 'b':'1:6 20:31 15:46 43:70 73:8 71:3 71:10 50:34 70:31 77:29 29:30 38:42 89:28 1:2 95:8 101:1','i':'90:8 79:18 89:17 74:14 109:4 54:15 77:20 23:93 4:158 43:39 71:12 26:22 37:29','e':'88:1 88:2 101:1 104:6 110:3 100:1 103:2 112:1 78:6 90:3 101:7 110:2 1:2 89:22 95:7'}
EX={'d':{'tabii':'2:30 قَالَ,90:6 يَقُولُ,2:11 قِيلَ','badal':'103:3 ءَامَنُوا,2:101 أُوتُوا,3:173 إِيمَـٰنًا','iwad':'110:3 تَوَّابًۢا,110:2 أَفْوَاجًا,100:1 ','silah':'110:3 إِنَّهُۥ,84:10 كِتَـٰبَهُۥ,26:70 ','muttasil':'110:1 جَآءَ,2:49 سُوٓءَ,67:27 سِيٓـَٔتْ','munfasil':'108:1 إِنَّآ,2:14 قَالُوٓا,51:21 وَفِىٓ,109:1 يَـٰٓأَيُّهَا,90:7 يَرَهُۥٓ','lazim':'80:33 ٱلصَّآخَّةُ,1:7 ٱلضَّآلِّينَ,69:1 ٱلْحَآقَّةُ','aarid':'1:2 ٱلْعَـٰلَمِينَ,1:5 نَسْتَعِينُ,107:1 بِٱلدِّينِ','leen':'106:1 قُرَيْشٍ,106:3 ٱلْبَيْتِ,106:4 خَوْفٍۭ'},
 'h':{'hs':'110:3 إِنَّهُۥ,84:10 كِتَـٰبَهُۥ,26:70 قَوْمِهِۦ','hk':'90:7 يَرَهُۥٓ,20:31 بِهِۦٓ,89:26 وَثَاقَهُۥٓ','hn':'73:3 مِنْهُ,26:70 لِأَبِيهِ,68:50 فَٱجْتَبَـٰهُ'},
 'r':{'rheavy':'1:2 رَبِّ,2:25 رُزِقُوا,2:87 مَرْيَمَ,55:2 ٱلْقُرْءَانَ,103:1 وَٱلْعَصْرِ,103:2 خُسْرٍ,89:28 ٱرْجِعِىٓ,78:21 مِرْصَادًا','rlight':'72:6 رِجَالٌ,20:24 فِرْعَوْنَ,89:5 حِجْرٍ,100:11 لَّخَبِيرٌۢ,86:17 ٱلْكَـٰفِرِينَ'},
 'a':{'aheavy':'112:1 ٱللَّهُ,110:1 ٱللَّهِ,112:2 ٱللَّهُ','alight':'1:1 ٱللَّهِ,1:2 لِلَّهِ,110:2 ٱللَّهِ'},
 'e':{'ss':'1:2 ,112:1 ,103:2 ','sh':'101:1 ,104:1 ,101:7 ','sa':'110:3 ,110:2 ,89:22 '},
 'y':{'wm':'36:76 ,54:6 ','wj':'26:11 ,37:138 ,51:21 ','wq':'3:34 ,16:18 ,3:163 ','ws':'37:24 ,37:9 ,44:11 ','w3':'2:2 رَيْبَ,2:2 فِيهِ'},
 'b':{'ba':'1:2 ٱلْحَمْدُ,1:7 ٱلْمَغْضُوبِ,101:1 ٱلْقَارِعَةُ','bu':'15:46 ٱدْخُلُوهَا,20:31 ٱشْدُدْ,2:21 ٱعْبُدُوا','bi':'1:6 ٱهْدِنَا,89:28 ٱرْجِعِىٓ,71:10 ٱسْتَغْفِرُوا,73:8 ٱسْمَ,70:38 ٱمْرِئٍ,38:6 ٱمْشُوا'},
 'i':{'mithl':'2:60 ٱضْرِب,4:78 يُدْرِككُّمُ,5:61 قَد','jins':'109:4 عَبَدتُّمْ,3:72 وَقَالَت,43:39 إِذ,11:42 ٱرْكَب,7:176 يَلْهَث','qarb':'23:93 قُل,77:20 نَخْلُقكُّم,4:158 بَل'}}
def cutq(q): return ''.join(c for c in q if c not in SG)
def entry(f,k,i,c,keep=0):
    ws=W[k]; q=ws[i][1]; w=[q if f=='y' else cutq(q)]; c=list(c[:4])
    if f=='a' and ws[i][0][0]=='ٱ' and i: w=[cutq(ws[i-1][1])]+w; c[2]='p'
    elif c[2]=='2': w.append(cutq(ws[i+1][1]))
    return {'r':k,'w':w,'c':c}
if __name__=='__main__':
    q1=open('tajweed/quran.js').read(); AY1=json.loads(q1[q1.index('window.TJQ=')+11:q1.rindex(';')])['ay']; out={'ay':{},'x':{}}
    for f,l in FAY.items():
        for k in l.split():
            R=cases(f,k); assert all(r is not None for r in R.values()),(f,k,[W[k][i][0] for i,r in R.items() if r is None]); m={i:pick(f,r) for i,r in R.items() if r}; assert m,(f,k); out['ay'].setdefault(k,{})[f]=m
    for k,a in out['ay'].items():
        if k in AY1: continue
        v=get(f'verses/by_key/{k}?translations=20')['verse']; a['w']=[q for _,q in W[k]]; a['en']=re.sub(r'<sup.*?</sup>','',v['translations'][0]['text']); a['ar']=html.unescape(re.sub('<[^>]+>','',get(f'tafsirs/16/by_ayah/{k}')['tafsir']['text']))
    for f,T in EX.items():
        tb=out['x']['tb_'+f]={}
        for key,l in T.items():
            tb[key]=[]
            for e in l.split(','):
                k,t=e.split(' ',1); R=cases(f,k); hit=None; rule={'badal':'tabii','iwad':'tabii','silah':'tabii'}.get(key,key)
                for i,r in R.items():
                    for c in r or []:
                        if c[0]==rule and (not t or NF(t) in NF(W[k][i][0])) and (key!='iwad' or c[2]=='e') and (key!='silah' or '\u06e5' in W[k][i][0] or '\u06e6' in W[k][i][0]) and not hit: 
                            if key=='silah' and c[3] not in 'وي' or key=='silah' and cl(cln(W[k][i][0]))[c[1]][0]!='ه': continue
                            hit=entry(f,k,i,c)
                assert hit,(f,key,e,W[k]); tb[key].append(hit)
    H=[]
    for k in ('2:1','19:1','36:1','50:1','68:1'):
        a,q=W[k][0] if k in W else ('',''); 
        if a: c=cl(cln(a)); H.append({'r':k,'w':[cutq(q)],'c':['lazim',next((j for j,x in enumerate(c) if MD in x),9),'s','']})
    out['x']['tb_d']['harfi']=H
    tb=out['x']['tb_k']={}
    for l in HV:
        o=[]
        for v in (FA,DA,KA):
            for k in sorted(W,key=lambda k:(-(int(k.split(':')[0])>77),int(k.split(':')[0]))):
                h=next((entry('k',k,i,['heavy',j,'s',l]) for i,(a,_) in enumerate(W[k]) for j,x in enumerate(cl(cln(a))) if x[0]==l and v in x and len(cl(a))<7),None)
                if h: o.append(h); break
        assert len(o)==3,l; tb[l]=o
    order=sorted(W,key=lambda k:(int(k.split(':')[0])<50,-int(k.split(':')[0])))
    for f in 'dhrakeybi':
        P={}; seen=set(); N=[]
        for k in order:
            R=cases(f,k)
            for i,r in R.items():
                w=W[k][i][0]
                if f=='k' and not r:
                    t=thin(w)
                    if t and len(N)<60 and cln(w) not in seen: seen.add(cln(w)); e=entry(f,k,i,t); N.append([k,e['w']]+e['c'])
                    continue
                if not r or len({c[0] for c in r})>1 or len(cl(w))>10 or f!='y' and k in W and any(c in w for c in SG) and r[0][2]!='s': continue
                c=r[0]; e=entry(f,k,i,c); t=' '.join(e['w'])
                if c[2]=='2' and any(c2 in W[k][i][0] for c2 in SG): continue
                if len(t)>30 or t in seen: continue
                L=P.setdefault(c[0]+(c[3] if f=='k' else 'e' if f=='r' and c[2]=='e' else ''),[])
                if len(L)<(14 if f=='k' else 24 if f=='r' and c[2]=='e' else 48): seen.add(t); L.append([k,e['w']]+e['c'])
        out['x']['pairs_'+f]=[p for l in P.values() for p in l]+N; print(f,{a:len(b) for a,b in P.items()},len(N))
    js='/* made by tools/tajweed_data2.py from quran.com (Uthmani text for the Hafs font); do not type ayat here by hand */\n(function(){const X='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\nfor(const k in X.ay) TJQ.ay[k]=Object.assign(TJQ.ay[k]||{},X.ay[k]);Object.assign(TJQ,X.x);})();\n'
    open('tajweed/quran2.js','w').write(js); print(len(js))
    for f in EX: print(f,{a:[' '.join(z['w'])+str(z['c'][1:]) for z in b] for a,b in out['x']['tb_'+f].items()})
    print({l:[' '.join(z['w']) for z in b] for l,b in out['x']['tb_k'].items()})
    for k in ('1:7','76:27','74:40','110:3','90:7'): print(k,out['ay'].get(k))
