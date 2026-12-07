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
import os
MUS=os.environ.get('MUSIC',EL+'music_tb2.wav'); START=float(os.environ.get('START','0')); LA=float(os.environ.get('LOOP_A','0')); LB=float(os.environ.get('LOOP_B','0')); OUT=os.environ.get('OUT','public/soundtrack.wav'); cut=0
mus=load2(MUS)
if mus.shape[1]==1: mus=np.repeat(mus,2,axis=1)
if LB>LA:  # loop [LA, LB] with a short crossfade until the film is covered
    k=int(0.04*SR); body=mus[int(LA*SR):int(LB*SR)]; out=mus[int(START*SR):int(LB*SR)]
    while len(out)<N+SR:
        r=np.linspace(0,1,k)[:,None]; out=np.concatenate([out[:-k],out[-k:]*(1-r)+body[:k]*r,body[k:]])
    mus=out
else: mus=mus[int(START*SR):]
body_rms=np.sqrt((mus[:N]**2).mean()); mus=mus*(0.2/max(body_rms,1e-6))
mus[:int(0.05*SR)]*=np.linspace(0,1,int(0.05*SR))[:,None]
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
# 1 intro: word drum
ev('spin',1,-14); ev('pop',T['roblox'],-13)
for i in range(4): ev('tick',T['every']-16+i*4,-10)
ev('impact',T['every'],-8); boom(T['every'],-7,85,0.5); ev('shimmer',T['every']+2,-15)
# 2 search, click, glitch
W(T['except']-6,-10,'whoosh1'); ev('keys',T['which']-2,-12,dur=(T['now']+7-T['which'])/FPS); ev('pop',T['and']-2,-13); ev('keys',T['how']-1,-12,dur=(T['make']+7-T['how'])/FPS)
c=T['make']+15; ev('click',c,-3); e=c+2; ev('buzzer',e,-12); ev('glitch',e,-13); ev('glitch',e+7,-15); ev('deny',e+2,-17); boom(e,-11,60,0.6); W(e+12,-9,'whoosh2')
# 3 until today
ev('impact',T['today'],-6); boom(T['today'],-5,95,0.7); ev('shimmer',T['today']+2,-16)
# 4 meet
W(T['meet']-3,-13,'whoosh3'); ev('pop',T['track']-14,-12); ev('keys',T['track']-4,-14,dur=0.6); ev('pop',T['track']+15,-13)
# 5 catalogue
W(T['over']-5,-9,'whoosh2'); boom(T['over']-5,-9,70,0.5); ev('count',T['over']-2,-10,dur=1.3)
for i in range(6): ev('tick',T['over']+14+i*5,-5); ev('click',T['over']+14+i*5,-11)
L=T['over']+39; ev('impact',L,-6); boom(L,-5,95,0.6); ev('success',L+1,-11)
for i in range(4): W(T['games']-8+i*4,-14,'whoosh3',(-1)**i*0.6); ev('pop',T['games']+i*4,-15,pan=(-1)**i*0.5)
ev('pop',T['tracked'],-12)
# 6 grid, 30 days
W(T['pick']-7,-8,'whoosh2'); boom(T['pick']-5,-9,80,0.5); ev('click',T['pick']+10,-4); ev('pop',T['pick']+11,-13); ev('click',T['thirty']+6,-4)
fx=T['thirty']+9; W(fx,-10,'whoosh1'); ev('shimmer',fx,-13); ev('success',fx+2,-13)
for i in range(5): ev('tick',T['see']+8+i*4,-11,pan=(i-2)*0.3)
for i in range(4): ev('pop',T['blow']+i*4,-12,pan=(i-2)*0.3)
W(T['like']-4,-10,'whoosh3'); boom(T['like'],-9,85,0.4); W(T['days']-3,-13,'whoosh3'); ev('pop',T['days'],-9)
# 7 game page
sw=T['money']-13; ev('click',sw-2,-4); W(sw+1,-8,'whoosh2'); W(T['money']+2,-11,'whoosh1'); ev('impact',T['money']+10,-7); boom(T['money']+10,-6,90,0.6); ev('shimmer',T['money']+12,-15); W(T['money']+34,-12,'whoosh3'); ev('pop',T['money']+40,-9)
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
for i in range(12): ev('tick',T['copies']+5+i*2,-12)
# 8 copy
W(T['found']-7,-8,'whoosh2'); boom(T['found']-2,-9,80,0.4); W(T['hit']-5,-12,'whoosh3'); ev('riser',T['hit']+9-40,-17,dur=1.3)
c=T['hit']+9; ev('click',c,-2); ev('impact',c,-6); boom(c,-4,95,0.6)
m=T['ai']-2; rev=T['ai']+18
W(m+1,-10,'whoosh1'); W(m+4,-12,'whoosh3',0.5); ev('process',m+6,-13,dur=(rev-m-6)/FPS); ev('success',rev,-8); ev('impact',rev,-9); ev('count',rev,-13,dur=(T['identical']-rev)/FPS)
for i in range(1,4): W(rev+i*31,-13,'whoosh3')
st=T['identical']; W(st-4,-11,'whoosh2'); ev('impact',st+4,-4); boom(st+4,-3,100,0.8); ev('pop',st+6,-10); ev('pop',st+10,-10); ev('success',st+6,-8)
# 9 end
W(T['stop']-4,-9,'whoosh2'); ev('impact',T['stop'],-8); boom(T['stop'],-7,90,0.6); W(T['spy']-8,-13,'whoosh3')
for k in ['spy','copy','ship']: ev('impact',T[k],-9); boom(T[k],-6,100,0.45)
ev('shimmer',T['ship']+12,-17); ev('riser',T['voEnd']+8-46,-15,dur=1.5); W(T['voEnd']+2,-10,'whoosh2')
l=T['voEnd']+8; ev('impact',l,-6); boom(l,-5,95,0.8); ev('keys',l+4,-15,dur=0.6); ev('pop',l+14,-11); ev('click',l+46,-5); ev('success',l+47,-9)
mix=voice[:,None]*0.95+mus*0.42+sfx*0.8
mix/=max(1.0,np.abs(mix).max()/0.92)
w=wave.open(OUT,'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR,'bars cut',cut)
