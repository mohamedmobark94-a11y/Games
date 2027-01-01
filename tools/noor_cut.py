# the new spelling voice (Gemini TTS, Sulafat; Mohamed's choice): cuts one recording of many short pieces into assets/voice/ar/sulafat
# prompt used: «Read slowly, pause after each line:» then one piece a line («بَاء كَسْرَتَيْن، بٍ.» for a letter with its vowel, «رَدْ.» for a part, «بَاء.» for a name), 28 to 50 lines a request
# python3 tools/noor_cut.py <recording> <pieces.json: [piece, ...] in the same order> <chunks a piece: 1, 2 or 3>
# The voice may say the instruction first: chunks before the last n * k are left out. It stops when the number does not fit. Then listen: noor/voice.html
import json,os,re,subprocess,sys
R=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets/voice/ar/sulafat/')
NM=dict(zip('ابتثجحخدذرزسشصضطظعغفقكلمنهوي','alif ba ta tha jim hha kha dal dhal ra zay sin shin sad dad taa zaa ayn ghayn fa qaf kaf lam mim nun ha waw ya'.split()))
key=lambda w:'n_'+NM[w] if w in NM else ('h' if len(w)==2 and w!='آ' else 'w')+'-'.join('%x'%(ord(c)-0x600) for c in w)
def chunks(f,d=.2,n=-42,join=.15):
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',f'silencedetect=n={n}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    a=[float(x) for x in re.findall(r'silence_start: ([\d.-]+)',r)]; b=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]+[D]; o=[]; t=0
    for x,y in zip(a+[D],b):
        if x-t>.05: o.append((t,x))
        t=y
    return o,D
def cut(f,L,k,fix=lambda c:c):
    c,D=chunks(f); c=fix(c); n=len(L)*k
    if len(c)<n or len(c)>n+2: sys.exit(f'{f}: {len(c)} chunks for {n}')
    c=c[len(c)-n:]
    for i,w in enumerate(L):
        g=c[i*k:i*k+k]; s=max(0,g[0][0]-.07); e=min(D,g[-1][1]+.14)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',f'{s:.3f}','-to',f'{e:.3f}','-i',f,'-af',f'loudnorm=I=-17:TP=-2,afade=t=in:d=0.02,afade=t=out:st={e-s-.06:.3f}:d=0.06','-ar','24000','-ac','1','-b:a','48k',R+key(w)+'.mp3'],check=True)
    G=sorted(x[:-4] for x in os.listdir(R) if x[0] in 'hw' and x.endswith('.mp3')); open(os.path.join(R,'../../../../noor/voices.js'),'w').write('/* the pieces recorded in assets/voice/ar/sulafat; written by tools/noor_cut.py */\nwindow.NOORSV = Object.fromEntries('+json.dumps(' '.join(G))+".split(' ').map(k => [k, 1]));\n")
    print(f,len(L),'pieces')
if __name__=='__main__': cut(sys.argv[1],json.load(open(sys.argv[2])),int(sys.argv[3]))
