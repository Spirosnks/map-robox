import numpy as np, wave, json, re
LAY=json.load(open('audio/layout.json'))
T=json.loads(re.search(r'export const T = (\{.*?\});',open('src/t.ts').read()).group(1))
SR=44100; FPS=30; DUR=LAY['dur']/FPS; N=int(SR*DUR); t=np.arange(N)/SR
rng=np.random.default_rng(7)
SFX='../builblox-launch/audio/'
def load(path):
    w=wave.open(path); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
    return a.reshape(-1,w.getnchannels()).mean(axis=1)
def place(buf,sig,at):
    i=int(at*SR)
    if i>=len(buf) or i<0: return
    sig=sig[:len(buf)-i]; buf[i:i+len(sig)]+=sig
db=lambda x:10**(x/20)
note=lambda m:440*2**((m-69)/12)
def env(n,a,d):
    x=np.arange(n)/SR; return np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/d)
# --- voice: one take, long pauses tightened (see retime.py)
vo=load('audio/vo.wav'); vo/=np.abs(vo).max()
voice=np.zeros(N); vmask=np.zeros(N)
for a,b,at in LAY['layout']:
    seg=vo[int(a*SR):int(min(b,len(vo)/SR)*SR)].copy(); k=int(0.008*SR)
    if len(seg)<3*k: continue
    seg[:k]*=np.linspace(0,1,k); seg[-k:]*=np.linspace(1,0,k)
    place(voice,seg,at); i=int(at*SR); vmask[i:i+len(seg)]=1
# --- music: bright and driving, 120 BPM
BEAT=0.5; BAR=2.0; S0=T['welcome']/FPS; S1=T['end']/FPS
prog=[[48,55,64,67],[45,57,60,64],[41,53,57,60],[43,55,59,62]]
mus=np.zeros(N); nb=int(DUR/BAR)+1
for b in range(nb):
    ch=prog[b%4]; n=int(2.2*SR); x=np.arange(n)/SR; s=np.zeros(n)
    for m in ch:
        f=note(m); s+=sum(np.sin(2*np.pi*f*k*x)/k**2.2 for k in (1,2,3,4))*np.exp(-x/1.1)
    e=np.minimum(x/0.01,1)*np.minimum((2.2-x)/0.3,1); place(mus,s*e*0.05,b*BAR)
    s=np.zeros(n)
    for m in ch[1:]:
        f=note(m+12); s+=np.sin(2*np.pi*f*x)+np.sin(2*np.pi*f*1.003*x)
    e=np.minimum(x/0.4,1)*np.minimum((2.2-x)/0.4,1); place(mus,s*e*0.012,b*BAR)
pat=[2,3,1,3,2,3,1,2]
for i in range(int(S0/0.25),int((S1+2)/0.25)):
    tt=i*0.25; ch=prog[int(tt//BAR)%4]; m=ch[pat[i%8]]+12
    n=int(0.35*SR); x=np.arange(n)/SR; f=note(m)
    place(mus,(np.sin(2*np.pi*f*x)+0.35*np.sin(4*np.pi*f*x))*env(n,0.004,0.09)*0.04,tt)
brk=(T['noinst']/FPS-0.3,T['nocode']/FPS+0.6)
for i in range(int(S0/BEAT)+1,int(S1/BEAT)):
    tt=i*BEAT
    if brk[0]<=tt<brk[1]: continue
    n=int(0.25*SR); x=np.arange(n)/SR; f=46+80*np.exp(-x/0.03)
    place(mus,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.09)*0.2,tt)
    n=int(0.04*SR); s=rng.standard_normal(n); s=s-np.convolve(s,np.ones(8)/8,mode='same'); place(mus,s*env(n,0.001,0.01)*0.03,tt+BEAT/2)
    if i%2==1:
        n=int(0.15*SR); s=rng.standard_normal(n); s=np.convolve(s,np.ones(6)/6,mode='same')-np.convolve(s,np.ones(60)/60,mode='same'); place(mus,s*env(n,0.002,0.04)*0.06,tt)
    m=prog[int(tt//BAR)%4][0]-12; n=int(0.4*SR); x=np.arange(n)/SR; f=note(m)
    place(mus,(np.sin(2*np.pi*f*x)+0.4*np.sin(4*np.pi*f*x))*env(n,0.005,0.14)*0.09,tt+BEAT/2)
mus*=np.clip(t/0.3,0,1)*np.clip((DUR-t)/2.5,0,1)
k=int(0.25*SR); duck=1-0.5*np.convolve(vmask,np.ones(k)/k,mode='same'); mus*=duck
# --- SFX
sfx=np.zeros(N); fr=lambda f:f/FPS
def ev(name,f,g): place(sfx,load(SFX+name+'.wav')*db(g),fr(f))
def boom(f,g=-6,f0=95,dur=0.7):
    n=int(dur*SR); x=np.arange(n)/SR; fq=38+f0*np.exp(-x/0.07); place(sfx,np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-x/0.22)*db(g),fr(f))
def sweep(f,g=-14,dur=0.28,up=True):
    n=int(dur*SR); x=np.arange(n)/SR; s=rng.standard_normal(n); k=np.linspace(60,4,n) if up else np.linspace(4,60,n)
    y=np.empty(n); acc=0.0
    for i in range(n): acc+=(s[i]-acc)/k[i]; y[i]=acc
    y=y-np.convolve(y,np.ones(200)/200,mode='same'); e=np.sin(np.pi*x/dur)**2; place(sfx,y*e*db(g)*3,fr(f)-dur*0.6)
def keys(f0,f1,g=-13):
    c=load(SFX+'click.wav'); f=f0
    while f<f1:
        place(sfx,c*db(g+rng.uniform(-3,2))*(0.8+0.4*rng.random()),fr(f)); f+=rng.uniform(1.4,2.6)
def neon(f,g=-15):
    FL=[0,1,0.1,0.85,0.25,1,0.55,1,0.8,1]; n=int(0.9*SR); x=np.arange(n)/SR
    gate=np.array([FL[min(len(FL)-1,int(v*FPS))] for v in x])*np.exp(-np.clip(x-0.33,0,None)/0.16)
    k=int(0.004*SR); gate=np.convolve(gate,np.ones(k)/k,mode='same')
    hum=sum(np.sin(2*np.pi*100*h*x+h)/h for h in (1,2,3,5,7,9,12))*0.35
    hi=rng.standard_normal(n); hi=hi-np.convolve(hi,np.ones(12)/12,mode='same'); buzz=hi*(0.5+0.5*np.sign(np.sin(2*np.pi*100*x)))*0.5
    y=(hum+buzz)*gate
    for j,v in enumerate(FL):
        if v>0.8 and (j==0 or FL[j-1]<0.6):
            m=int(0.012*SR); c=rng.standard_normal(m)*np.exp(-np.arange(m)/(0.002*SR)); i0=int(j/FPS*SR); y[i0:i0+m]+=c*1.6
    place(sfx,y*db(g),fr(f))
W=lambda f,g=-13: (sweep(f,g), ev('whoosh',f-3,g-5))
ev('pop',T['meet']+1,-12); ev('pop',T['meet']+7,-10)
for kf,off in [('lovable',4),('roblox',5),('idea',6),('get',14),('any',14),('models',14),('publish',10),('say',10),('leave',14)]: neon(T[kf]+off)
W(T['but']-2); ev('riser',T['roblox']+1-60,-17)
ev('fs-786514-swoosh-v2',T['roblox']-6,-10); boom(T['roblox']+8,-12,70,0.4); ev('pop',T['roblox']+8,-10)
W(T['welcome']-6); ev('pop',T['welcome']+5,-11); boom(T['builblox'],-8,70,0.5); ev('impact',T['builblox'],-13)
W(T['type']-8,-15); keys(T['type']+3,T['type']+28)
c=T['hit']+12; ev('click',c,-5); boom(c,-7,80,0.45); ev('kenney-interface-confirmation-001',c+3,-13)
W(T['hit']-6,-17); W(T['get']-6,-17)
W(T['hxh']-22,-12); boom(T['hxh']-4,-10,60,0.4)
for k in ['pac','box','gta']: W(T[k]-4,-12); ev('pop',T[k]+3,-11); keys(T[k]-4,T[k]+4,-17)
W(T['any']-2,-12); sweep(T['any']+25,-15,0.6)
W(T['chat']-10,-12); boom(T['chat']-2,-10,60,0.4); ev('pop',T['chat'],-11); ev('pop',T['right'],-11)
for i in range(4): ev('tick',T['chat']-4+26+i*13+10,-12)
W(T['models']-8,-13)
for i in range(4): ev('pop',T['models']+5+i*3,-15)
ev('click',T['models']+28,-7); boom(T['models']+28,-12,70,0.35)
W(T['build']-8,-13); W(T['build']+9,-15); W(T['tablet']-3,-15); W(T['mobile']-3,-15)
for k in ['build','tablet','mobile']: ev('pop',T[k]+8 if k=='build' else T[k]+5,-13)
W(T['noinst']-6,-13)
for k in ['noinst','nocode']: boom(T[k]+9,-5,85,0.5); ev('impact',T[k]+9,-9); sweep(T[k]+10,-14,0.2,False)
W(T['change']-8,-13); keys(T['change']+4,T['change']+24)
c=T['ask']+12; ev('click',c,-5); boom(c,-8,80,0.45)
W(T['play']-6,-12); W(T['publish']-8,-16)
c=T['publish']+14; ev('click',c,-5); boom(c,-7,80,0.45); ev('kenney-interface-confirmation-001',c+5,-8)
W(T['end']-12,-12); ev('pop',T['end']-2,-11); boom(T['end']+4,-8,70,0.6); ev('kenney-interface-glass-001',T['voEnd']-4,-12)
mix=voice*0.95+mus*0.8+sfx*0.85
mix/=max(1.0,np.abs(mix).max()/0.92)
st=np.stack([mix,mix],1)
w=wave.open('public/soundtrack.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR)
