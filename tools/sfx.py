"""sounds of taps, moves and answers. Samples: Kenney «Interface Sounds» and «UI Audio» (CC0), layered with drums and air made here. No music."""
import glob,os,subprocess,numpy as np
SR=44100; S={os.path.basename(f)[:-4]:f for f in glob.glob('/home/claude/snd/x_*/**/*.wav',recursive=True)}
def ld(n,sp=1.0):
    raw=subprocess.run(['ffmpeg','-v','0','-i',S[n],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; a=np.frombuffer(raw,np.float32).copy()
    if sp!=1: x=np.arange(0,len(a)-1,sp); a=np.interp(x,np.arange(len(a)),a)
    m=np.abs(a).max() or 1; return a/m
def mix(*L):   # (array, at seconds, gain)
    n=max(int(at*SR)+len(a) for a,at,g in L); o=np.zeros(n)
    for a,at,g in L: i=int(at*SR); o[i:i+len(a)]+=a*g
    return o
rng=np.random.default_rng(7)
def air(d,f0,f1,q=.7,shape='hump'):
    n=int(d*SR); x=rng.standard_normal(n); t=np.linspace(0,1,n); f=f0*(f1/f0)**t; lo=bp=0.; o=np.empty(n)
    for i in range(n):
        k=2*np.sin(np.pi*min(f[i],9000)/SR); lo+=k*bp; hi=x[i]-lo-q*bp; bp+=k*hi; o[i]=bp
    e=np.sin(np.pi*t**.7)**1.6 if shape=='hump' else np.exp(-6*t)*np.minimum(1,t*60); o*=e; return o/np.abs(o).max()
def drum(f,d=.22,p=2.4): t=np.arange(int(d*SR))/SR; ph=2*np.pi*np.cumsum(f*(1+p*np.exp(-t*45)))/SR; return np.sin(ph)*np.exp(-t*(5/d))
def wood(f,d=.12): t=np.arange(int(d*SR))/SR; return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.71*t)*np.exp(-t*40)+.2*np.sin(2*np.pi*f*5.1*t)*np.exp(-t*90))*np.exp(-t*32)
def chime(f,d=.7): t=np.arange(int(d*SR))/SR; return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((1,1,5),(2.756,.45,8),(5.4,.2,13),(8.9,.08,22)))*np.minimum(1,t*900)
def room(a,w=.16):  # a small warm room
    o=np.concatenate([a,np.zeros(int(.28*SR))])
    for d,g in((.017,.6),(.029,.5),(.043,.4),(.061,.3),(.089,.22),(.127,.15),(.171,.1)): i=int(d*SR); o[i:i+len(a)]+=a*g*w*2
    return o
def clap(): return mix(*[(air(.05,1500+rng.random()*700,1300,1.1,'hit'),d,1) for d in(0,.011,.023)])
K={
'tap':mix((wood(520),0,.9),(ld('click_002'),0,.35),(drum(170,.09,1),0,.5)),
'soft':mix((ld('select_007',.9),0,.6),(wood(380,.08),0,.5)),
'pick':mix((drum(320,.09,1.6),0,.8),(ld('drop_001',1.05),.0,.7),(ld('pluck_001',1.1),.012,.5)),
'place':mix((ld('drop_003',.9),0,.9),(drum(120,.16,1.4),0,.8),(wood(300),.01,.4)),
'open':mix((ld('open_002'),0,.7),(air(.22,500,2600),0,.35),(wood(620),.02,.4)),
'close':mix((ld('close_002'),0,.7),(air(.2,2400,450),0,.3)),
'step':mix((air(.3,420,2900),0,.75),(wood(440),.1,.5),(ld('drop_002',1.1),.14,.55)),
'back':mix((air(.28,2700,420),0,.7),(wood(360),.1,.5)),
'travel':mix((air(.85,220,3600),0,.8),(air(.6,900,5200),.18,.35),(drum(85,.4,1.2),.46,.9),(chime(1244,.9),.5,.22),(chime(1865,.7),.56,.12)),
'page':mix((ld('scratch_004',1.25),0,.8),(air(.26,1500,5200,.9),0,.6),(ld('drop_001',.7),.2,.35)),
'ok':mix((drum(150,.16,2),0,.7),(wood(660),0,.45),(chime(988,.8),.02,.5),(chime(1319,.8),.09,.5),(ld('glass_001',1.1),.09,.2)),
'ok2':mix((drum(150,.18,2),0,.8),(chime(988,.7),.02,.45),(chime(1319,.8),.09,.45),(chime(1760,.9),.17,.42),(clap(),.17,.35),(clap(),.3,.25)),
'miss':mix((drum(150,.24,.4),0,.8),(wood(262,.18),0,.6),(wood(208,.2),.12,.6)),
'pop':mix((drum(430,.08,2.6),0,1),(ld('pluck_002',1.35),.005,.45),(air(.06,2600,900,.8,'hit'),0,.35)),
'star':mix((chime(1568,.7),0,.5),(chime(2093,.7),.05,.4),(ld('glass_006'),0,.3),(drum(200,.1,1),0,.35)),
'flip':mix((air(.14,900,3800),0,.7),(ld('drop_001',1.2),.09,.6)),
'last':mix(*[(drum(120+4*i,.12,.8),i*.055,.3+.045*i) for i in range(14)],(clap(),.8,.6),(drum(90,.4,1.4),.8,1)),
}
LOUD={'tap':-21,'soft':-25,'pick':-20,'place':-20,'open':-21,'close':-23,'step':-21,'back':-22,'travel':-18,'page':-21,'ok':-17,'ok2':-16,'miss':-20,'pop':-18,'star':-18,'flip':-22,'last':-18}
for k,a in K.items():
    a=room(a.astype(float)); a-=a.mean(); f=int(.02*SR); a[-f:]*=np.linspace(1,0,f); e=np.abs(a)>1e-3*np.abs(a).max(); a=a[:np.where(e)[0][-1]+1]
    w=int(.05*SR); r=max(np.sqrt((a[i:i+w]**2).mean()) for i in range(0,max(1,len(a)-w),w//2 or 1)); a*=10**(LOUD[k]/20)/r; pk=np.abs(a).max(); a=np.tanh(a*1.05) if pk>.85 else a
    p=subprocess.Popen(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','80k',f'out/{k}.mp3'],stdin=subprocess.PIPE); p.communicate(a.astype(np.float32).tobytes()); print(k,round(len(a)/SR,2),'peak',round(np.abs(a).max(),2),os.path.getsize(f'out/{k}.mp3'))
