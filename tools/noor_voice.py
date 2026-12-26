# spoken pieces for the Noor games: python3 tools/noor_voice.py pieces.json  (a JSON list of every piece of NOORAPP.SA.spell(word), look-alike words included; clips not in the list are deleted)
import json,re,os,sys,time,subprocess,tempfile
from concurrent.futures import ThreadPoolExecutor
from gtts import gTTS
R=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets/voice/ar/noor/'); os.makedirs(R,exist_ok=True)
N=dict(zip('ابتثجحخدذرزسشصضطظعغفقكلمنهوي',"أَلِف بَاء تَاء ثَاء جِيم حَاء خَاء دَال ذَال رَاء زَاي سِين شِين صَاد ضَاد طَاء ظَاء عَيْن غَيْن فَاء قَاف كَاف لَام مِيم نُون هَاء وَاو يَاء".split())); N['أ']=N['إ']=N['ء']='هَمْزَة'
V={'َ':'فَتْحَة','ِ':'كَسْرَة','ُ':'ضَمَّة','ً':'فَتْحَتَيْن','ٍ':'كَسْرَتَيْن','ٌ':'ضَمَّتَيْن'}
key=lambda w:'-'.join('%x'%(ord(c)-0x600) for c in w)
J={}; K=json.load(open(sys.argv[1])); need=[x for x in K if len(x)==2]
for x in K: J[('h' if len(x)==2 else 'w')+key(x)]=(N[x[0]]+' '+V[x[1]]+'، '+x) if len(x)==2 else x.replace('ى','ا')
for f in os.listdir(R):
    if f[:-4] not in J: os.remove(R+f)
def one(kv):
    k,t=kv; f=R+k+'.mp3'
    if os.path.exists(f): return 0
    raw=tempfile.mktemp('.mp3')
    for a in range(6):
        try:
            gTTS(t,lang='ar').save(raw)
            S='silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
            subprocess.run(['ffmpeg','-loglevel','error','-y','-i',raw,'-af',S,'-ac','1','-b:a','40k',f],check=True); os.remove(raw); return 0
        except Exception as e: err=repr(e)[:120]; time.sleep(4*(a+1))
    print('FAIL',k,t,err,flush=True); return 1
print(len(J),flush=True)
with ThreadPoolExecutor(5) as ex: print('failed',sum(ex.map(one,J.items())),flush=True)
