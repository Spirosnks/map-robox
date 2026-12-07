import numpy as np, wave, json, re
LAY=json.load(open('audio/layout.json'))
T=json.loads(re.search(r'export const T = (\{.*?\});',open('src/t.ts').read()).group(1))
SR=44100; FPS=30; DUR=LAY['dur']/FPS; N=int(SR*DUR); t=np.arange(N)/SR
rng=np.random.default_rng(7)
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
# --- music: generated 100 BPM bed, trimmed so its ending lands with the film
def load2(path):
    w=wave.open(path); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
    return a.reshape(-1,w.getnchannels())
EL='audio/el/'
mus=load2(EL+'music_tb2.wav'); cut=0
mus=np.concatenate([mus,np.zeros((N,2))])[:N]
k=int(0.3*SR); duck=1-0.45*np.convolve(vmask,np.ones(k)/k,mode='same'); mus=mus*duck[:,None]*np.clip((DUR-t)/1.2,0,1)[:,None]
# --- SFX
sfx=np.zeros((N,2)); fr=lambda f:f/FPS
CACHE={}
def snd(name):
    if name not in CACHE:
        a=load2(EL+name+'.wav'); e=np.abs(a).max(axis=1); pk=e.max(); i0=max(0,int(np.argmax(e>0.03*pk))-200); a=a[i0:]/pk
        sm=np.convolve(np.abs(a).max(axis=1),np.ones(2000)/2000,mode='same'); CACHE[name]=(a,int(np.argmax(sm)))
    return CACHE[name]
def ev(name,f,g=-12,peak=False,dur=None,pan=0.0):
    a,pk=snd(name); at=fr(f)-(pk/SR if peak else 0)
    if dur:
        n=int(dur*SR); a=a[:n].copy(); k=int(0.06*SR); a[-k:]*=np.linspace(1,0,k)[:,None]
    a=a*db(g)*np.array([min(1,1-pan),min(1,1+pan)])
    i=int(max(0,at)*SR); a=a[:N-i]; sfx[i:i+len(a)]+=a
def boom(f,g=-8,f0=90,dur=0.5):
    n=int(dur*SR); x=np.arange(n)/SR; fq=40+f0*np.exp(-x/0.06); y=np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-x/0.18)*db(g)
    i=int(fr(f)*SR); y=y[:N-i]; sfx[i:i+len(y)]+=y[:,None]
W=lambda f,g=-13,n='whoosh1',pan=0.0: ev(n,f,g,peak=True,pan=pan)
# 1 intro
ev('spin',1,-14); ev('pop',T['roblox'],-13); W(T['every']-6,-11,'whoosh2'); ev('impact',T['every'],-9); boom(T['every'],-8,80,0.4)
for i in range(4): ev('pop',T['every']+3+i*2,-15,pan=0.5)
# 2 search, click, error
W(T['except']-5,-11,'whoosh1'); ev('keys',T['except']+8,-12,dur=1.9)
c=T['makes']+12; ev('click',c,-3); e=c+3; ev('buzzer',e,-3); ev('deny',e+2,-10); boom(e,-6,60,0.5); ev('glitch',e,-12)
# 3 until today
F=T['until']-7; W(F,-8,'whoosh2'); boom(F,-7,70,0.6); ev('impact',T['today'],-6); boom(T['today'],-5,95,0.7); ev('shimmer',T['today']+2,-16)
# 4 meet
W(T['meet']-3,-13,'whoosh3'); ev('pop',T['track']-14,-12); ev('keys',T['track']-4,-14,dur=0.6); ev('pop',T['track']+15,-13)
# 5 catalogue
W(T['over']-5,-9,'whoosh2'); boom(T['over']-5,-9,70,0.5); ev('count',T['over'],-9,dur=1.4); ev('impact',T['over']+40,-7); boom(T['over']+40,-6,95,0.6)
for i in range(4): W(T['games']-8+i*4,-14,'whoosh3',(-1)**i*0.6); ev('pop',T['games']+i*4,-15,pan=(-1)**i*0.5)
ev('pop',T['tracked'],-12)
# 6 grid, 30 days
W(T['pick']-7,-8,'whoosh2'); boom(T['pick']-5,-9,80,0.5); ev('click',T['pick']+10,-4); ev('pop',T['pick']+11,-13); ev('click',T['thirty']+6,-4)
fx=T['thirty']+9; W(fx,-10,'whoosh1'); ev('shimmer',fx,-13); ev('success',fx+2,-13)
for i in range(5): ev('tick',T['see']+8+i*4,-11,pan=(i-2)*0.3)
for i in range(4): ev('pop',T['blow']+i*4,-12,pan=(i-2)*0.3)
W(T['like']-4,-10,'whoosh3'); boom(T['like'],-9,85,0.4); W(T['days']-3,-13,'whoosh3'); ev('pop',T['days'],-9)
# 7 game page
sw=T['money']-13; ev('click',sw-2,-4); W(sw+1,-8,'whoosh2'); W(T['money']+4,-12,'whoosh3'); ev('impact',T['money']+12,-7); boom(T['money']+12,-6,90,0.6); ev('count',T['money']+12,-14,dur=0.7)
W(T['month']-8,-11,'whoosh1'); ev('shimmer',T['month']+4,-15)
ev('impact',T['wow'],-5); boom(T['wow'],-4,100,0.7); ev('success',T['wow']+2,-10)
for k in ['players','visits','revenue']: W(T[k]-5,-12,'whoosh3'); ev('pop',T[k],-8); boom(T[k],-11,75,0.3)
W(T['live']-6,-10,'whoosh2'); ev('impact',T['live'],-9); boom(T['live'],-8,85,0.4); ev('tick',T['live']+6,-11); ev('tick',T['live']+10,-11); W(T['live']+16,-14,'whoosh3',0.5)
W(T['pass']-7,-8,'whoosh2'); boom(T['pass']-3,-9,80,0.4); ev('pop',T['pass']+1,-9,pan=-0.3); ev('pop',T['pass']+12,-9,pan=0.3)
W(T['robux']-6,-11,'whoosh3'); ev('impact',T['robux'],-8); boom(T['robux'],-7,90,0.5); ev('count',T['robux']+2,-13,dur=0.7); W(T['robux']+24,-13,'whoosh1')
W(T['where']-7,-8,'whoosh2'); boom(T['where']-3,-9,80,0.4); ev('pop',T['where']+1,-10); W(T['where']+15,-13,'whoosh3',0.5); ev('pop',T['where']+20,-10,pan=0.5)
W(T['when']-6,-11,'whoosh1'); ev('pop',T['when'],-9); ev('count',T['when']+2,-16,dur=0.6)
W(T['rivals']-6,-10,'whoosh2')
for i in range(5): ev('pop',T['rivals']+1+i*4,-11,pan=(i-2)*0.3)
W(T['copies']-6,-10,'whoosh1'); boom(T['copies'],-10,70,0.4)
for i in range(12): ev('tick',T['copies']+5+i*4,-11)
# 8 copy
W(T['found']-7,-8,'whoosh2'); boom(T['found']-2,-9,80,0.4); W(T['hit']-5,-12,'whoosh3'); ev('riser',T['hit']+9-40,-17,dur=1.3)
c=T['hit']+9; ev('click',c,-2); ev('impact',c,-6); boom(c,-4,95,0.6)
m=T['ai']-2; b=T['stop']-9; ready=b-24; span=(ready-m-8)/3
W(m+1,-10,'whoosh1'); ev('process',m+6,-13,dur=(ready-m-6)/FPS)
for i in range(3): ev('tick',m+8+(i+1)*span,-8)
ev('success',ready,-6); boom(ready,-10,70,0.35)
# 9 end
W(T['stop']-4,-9,'whoosh2'); ev('impact',T['stop'],-8); boom(T['stop'],-7,90,0.6); W(T['spy']-8,-13,'whoosh3')
for k in ['spy','copy','ship']: ev('impact',T[k],-9); boom(T[k],-6,100,0.45)
ev('shimmer',T['ship']+12,-17); ev('riser',T['voEnd']+8-46,-15,dur=1.5); W(T['voEnd']+2,-10,'whoosh2')
l=T['voEnd']+8; ev('impact',l,-6); boom(l,-5,95,0.8); ev('keys',l+4,-15,dur=0.6); ev('pop',l+14,-11); ev('click',l+46,-5); ev('success',l+47,-9)
mix=voice[:,None]*0.95+mus*0.42+sfx*0.8
mix/=max(1.0,np.abs(mix).max()/0.92)
w=wave.open('public/soundtrack.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR,'bars cut',cut)
