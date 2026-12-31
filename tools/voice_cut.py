# cuts recorded English lines into files and checks each one by listening to it (faster-whisper), against the text; words the voice added are left out
# python3 tools/voice_cut.py <dir> <out prefix, e.g. assets/voice/puck/islam/salah->   ; <dir> has lines.json [[id, text] ...] and the recordings p1, p2 ... (8 lines each)
# read the last column: a line that starts or ends short must be cut again by hand
import json,subprocess,re,sys,os,difflib
from faster_whisper import WhisperModel
S=sys.argv[1]; L=json.load(open(S+'/lines.json')); O=sys.argv[2]
m=WhisperModel('small',device='cpu',compute_type='int8')
import numpy as np
def au(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True).stdout,np.float32)
n=lambda s:re.findall(r"[a-z]+",s.lower().replace('ﷺ','peace be upon him').replace('’',"'").replace("'",''))
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
for f,ls in [(f'p{i//8+1}',L[i:i+8]) for i in range(0,len(L),8)]:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{S}/{f}','-ar','24000','-ac','1',f'{S}/{f}.wav'],check=True)
    r=subprocess.run(['ffmpeg','-i',f'{S}/{f}.wav','-af','silencedetect=n=-42dB:d=0.35','-f','null','-'],capture_output=True,text=True).stderr
    a=[float(x) for x in re.findall(r'silence_start: ([\d.-]+)',r)]; b=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]; D=dur(f'{S}/{f}.wav'); 
    if len(b)<len(a): b.append(D)
    sil=list(zip(a,b))
    W=[(w.start,w.end,n(w.word)) for s in m.transcribe(au(f'{S}/{f}.wav'),language='en',word_timestamps=True,beam_size=5)[0] for w in s.words]
    hy=[(t,i) for i,w in enumerate(W) for t in w[2]]; ex=[(t,k) for k,(_,t2) in enumerate(ls) for t in n(t2)]
    sm=difflib.SequenceMatcher(None,[x[0] for x in ex],[x[0] for x in hy],autojunk=False); rng={}
    for i,j,c in sm.get_matching_blocks():
        for q in range(c): k=ex[i+q][1]; w=hy[j+q][1]; rng.setdefault(k,[w,w]); rng[k][0]=min(rng[k][0],w); rng[k][1]=max(rng[k][1],w)
    cuts=[]
    for k in range(len(ls)):
        s0=W[rng[k][0]][0]; e0=W[rng[k][1]][1]
        st=max([y for x,y in sil if y<=s0+.45] or [0]); en=min([x for x,y in sil if x>=e0-.35] or [D]); cuts.append((max(0,st-.06),min(D,en+.18)))
    for k,(id,t) in enumerate(ls):
        s,e=cuts[k]; o=O+id+'.mp3'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(s),'-to',str(e),'-i',f'{S}/{f}.wav','-af','loudnorm=I=-18:TP=-2','-ar','24000','-ac','1','-b:a','64k',o],check=True)
        h=' '.join(x.text for x in m.transcribe(au(o),language='en',beam_size=5)[0]); q=difflib.SequenceMatcher(None,n(t),n(h)).ratio()
        print(f'{id} {s:.2f}-{e:.2f} {q:.2f} |{h}')
