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
m0=load2(EL+'music_tb.wav'); BAR=2.4; MEND=57.0
cut=int(round((MEND-(DUR-0.5))/BAR))  # bars to remove from the middle
def cat(x,y,k=int(0.02*SR)):
    r=np.linspace(0,1,k)[:,None]; return np.concatenate([x[:-k],x[-k:]*(1-r)+y[:k]*r,y[k:]])
mus=cat(m0[:int(24*SR)],m0[int((24+cut*BAR)*SR):]) if cut>0 else m0
mus=np.concatenate([mus,np.zeros((N,2))])[:N]
k=int(0.3*SR); duck=1-0.5*np.convolve(vmask,np.ones(k)/k,mode='same'); mus=mus*duck[:,None]*np.clip((DUR-t)/0.8,0,1)[:,None]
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
ev('spin',2,-13); ev('pop',T['knows']+1,-14)
for i in range(5): ev('tick',T['knows']+12+i*6,-13)
ev('neonon',T['every']-1,-9); boom(T['every'],-10,70,0.4)
# 2 search
W(T['except']-4,-12,'whoosh2'); ev('keys',T['except']+2,-13,dur=1.1); ev('keys',T['cash'],-13,dur=0.95); W(T['cash']-3,-17,'whoosh3')
e=T['cash']+50; ev('glitch',e,-7); ev('deny',e+3,-8); boom(e,-9,60,0.4)
# 3 until today
ev('riser',T['until']-46,-15,dur=1.5); W(T['until']-2,-11,'whoosh2'); ev('impact',T['today'],-7); boom(T['today'],-6,95,0.7); ev('neonon',T['today'],-12)
# 4 meet
W(T['meet']-3,-13,'whoosh3'); ev('pop',T['track']-14,-12); ev('keys',T['track']-4,-14,dur=0.6); ev('shimmer',T['track']+14,-17); ev('pop',T['by']-2,-13)
# 5 catalogue
W(T['whole']-4,-10,'whoosh2'); boom(T['whole']-4,-10,70,0.5); W(T['measured']-2,-12,'whoosh1')
for i in range(4): W(T['measured']+8+i*3,-14,'whoosh3',(-1)**i*0.6); ev('pop',T['measured']+16+i*3,-15,pan=(-1)**i*0.5)
W(T['like']-9,-9,'whoosh2'); boom(T['like']-9,-8,90,0.5)
# 6 snipe
c=T['like']+15; ev('click',c,-5); ev('pop',c+1,-13); W(c+7,-12,'whoosh1'); W(T['days']-2,-15,'whoosh3'); ev('pop',T['days']+1,-10); ev('neonon',T['days'],-14)
ev('count',T['money']+2,-11,dur=0.8); ev('impact',T['money']+2,-8); boom(T['money']+2,-7,90,0.6); ev('success',T['money']+22,-11)
# 7 stats
W(T['players']-5,-11,'whoosh2')
for k in ['players','visits','revenue']: ev('pop',T[k],-9); ev('count',T[k],-17,dur=0.5); boom(T[k],-13,70,0.3)
ev('pop',T['revenue']+12,-13); ev('neonon',T['live'],-10); ev('shimmer',T['live']+2,-17); ev('tick',T['live']+14,-11); ev('tick',T['live']+18,-11); ev('tick',T['live']+22,-11)
# 8 store
W(T['pass']-5,-11,'whoosh2'); W(T['pass']+6,-14,'whoosh3',-0.5); W(T['pass']+12,-14,'whoosh3',0.5)
for i in range(3): ev('tick',T['pass']+12+i*8,-10)
W(T['robux']-2,-15,'whoosh3'); ev('count',T['robux']+4,-10,dur=1.0); ev('impact',T['robux']+4,-9); boom(T['robux']+4,-8,85,0.5)
# 9 where
W(T['where']-5,-11,'whoosh2'); W(T['where']+6,-14,'whoosh3',-0.5); W(T['where']+12,-14,'whoosh3',0.5)
for i in range(7): ev('tick',T['where']+12+i*3,-15)
W(T['when']-3,-13,'whoosh1'); ev('neonon',T['when'],-12); ev('count',T['when']+4,-16,dur=0.8)
# 10 rivals
W(T['rivals']-5,-11,'whoosh2')
for i in range(5): W(T['rivals']+6+i*3,-15,'whoosh3',(i-2)*0.3); ev('pop',T['rivals']+12+i*3,-15,pan=(i-2)*0.3)
W(T['copies']-6,-10,'whoosh1'); boom(T['copies']-2,-10,70,0.4)
for i in range(8): ev('tick',T['copies']+6+i*3,-13,pan=(-1)**i*0.4)
# 11 copy
W(T['found']-5,-11,'whoosh2'); W(T['found']+11,-13,'whoosh3',0.5); ev('riser',T['hit']+12-44,-16,dur=1.4)
c=T['hit']+12; ev('click',c,-3); ev('impact',c,-7); boom(c,-5,95,0.6); W(c+12,-12,'whoosh1')
m=c+12; b=T['stop']-9; ready=b-22; span=(ready-m-8)/3
ev('process',m+6,-14,dur=(ready-m-6)/FPS)
for i in range(3): ev('tick',m+8+(i+1)*span,-9)
ev('success',ready,-7); boom(ready,-11,70,0.35)
# 12 end
W(T['stop']-4,-9,'whoosh2'); ev('impact',T['stop'],-8); boom(T['stop'],-7,90,0.6); W(T['spy']-8,-13,'whoosh3')
for k in ['spy','copy','ship']: ev('impact',T[k],-9); boom(T[k],-6,100,0.45); ev('neonon',T[k],-15)
ev('shimmer',T['ship']+12,-17); ev('riser',T['voEnd']+8-46,-15,dur=1.5); W(T['voEnd']+2,-10,'whoosh2')
l=T['voEnd']+8; ev('impact',l,-6); boom(l,-5,95,0.8); ev('keys',l+4,-15,dur=0.6); ev('pop',l+14,-11); ev('click',l+46,-5); ev('success',l+47,-9)
mix=voice[:,None]*0.95+mus*0.3+sfx*0.8
mix/=max(1.0,np.abs(mix).max()/0.92)
w=wave.open('public/soundtrack.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR,'bars cut',cut)
