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
# --- music: generated 120 BPM bed, extended on bar boundaries so its ending lands with the film
def load2(path):
    w=wave.open(path); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
    return a.reshape(-1,w.getnchannels())
EL='audio/el/'
m0=load2(EL+'music.wav'); BAR=2.0; MEND=32.0
need=DUR-0.6-MEND; nb=max(0,int(round(need/BAR)))
def cat(x,y,k=int(0.02*SR)):
    r=np.linspace(0,1,k)[:,None]; return np.concatenate([x[:-k],x[-k:]*(1-r)+y[:k]*r,y[k:]])
head=m0[:int(24*SR)]; rep=m0[int(16*SR):int((16+nb*BAR)*SR)] if nb<=4 else np.concatenate([m0[int(8*SR):int(24*SR)]]*2)[:int(nb*BAR*SR)]
mus=cat(cat(head,rep),m0[int(24*SR):]) if nb>0 else m0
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
c1=T['hit']+12; a2=c1+13; b2=T['hxh']-24; ready=b2-18; span=(ready-a2-6)/4
# intro
ev('pop',T['meet']+1,-14); ev('pop',T['lovable']+1,-12)
W(T['but']-1,-11,'whoosh2',-0.3); ev('spin',T['roblox']-6,-10); ev('shimmer',T['roblox']+10,-20)
ev('riser',T['builblox']-48,-16,dur=1.6); W(T['welcome']-3,-13,'whoosh3'); ev('impact',T['builblox'],-9); boom(T['builblox'],-10)
# prompt
W(T['type']-6,-14,'whoosh3'); ev('keys',T['type']+3,-13,dur=0.85)
W(T['hit']-4,-17,'whoosh3',0.3); ev('click',c1,-4); boom(c1,-8,80,0.4); ev('impact',c1,-14)
# thinking
W(a2+1,-13,'whoosh2'); ev('process',a2+4,-15,dur=(ready-a2-4)/FPS)
for i in range(4): ev('tick',a2+6+(i+1)*span,-11)
ev('success',ready,-9); boom(ready,-12,70,0.35)
# carousel
W(T['hxh']-22,-11,'whoosh2'); boom(T['hxh']-4,-11,60,0.4)
for i,k in enumerate(['pac','box','gta']): W(T[k]-1,-12,'whoosh3',0.4*(-1)**i); ev('pop',T[k]+3,-13); ev('keys',T[k]-4,-18,dur=0.3)
W(T['any']+2,-12,'whoosh1'); ev('riser',T['chat']-10-40,-17,dur=1.4)
W(T['chat']-16,-8,'whoosh2'); boom(T['chat']-21,-7,95,0.6); ev('impact',T['chat']-21,-11)
# interface
ev('pop',T['chat'],-12,pan=-0.5); ev('pop',T['right'],-12,pan=0.5)
for i in range(4): ev('tick',T['chat']-4+26+i*13+10,-14)
# models
W(T['models']-6,-13,'whoosh3')
for i in range(5): ev('pop',T['models']+4+i*3,-16,pan=(i-2)*0.3)
ev('click',T['models']+28,-6); ev('success',T['models']+29,-16); boom(T['models']+28,-13,70,0.3)
# devices
W(T['build']-6,-13,'whoosh3'); W(T['build']+11,-12,'whoosh1',-0.5); W(T['tablet']-1,-13,'whoosh3',0.2); W(T['mobile']-1,-13,'whoosh3',0.6)
for k,o in [('build',16),('tablet',5),('mobile',5)]: ev('pop',T[k]+o,-15)
# no install / no code: the words shatter
W(T['noinst']-4,-13,'whoosh2')
for k in ['noinst','nocode']: ev('glass',T[k]+10,-6); boom(T[k]+10,-7,85,0.45); ev('impact',T[k]+10,-13)
# change
W(T['change']-6,-13,'whoosh3'); ev('keys',T['change']+4,-13,dur=0.7)
c=T['ask']+12; ev('click',c,-4); boom(c,-9,80,0.4)
# play / publish
W(T['play']-5,-11,'whoosh2'); W(T['publish']-6,-16,'whoosh3')
c=T['publish']+14; ev('click',c,-4); boom(c,-8,80,0.4); ev('success',c+4,-8)
# end
ev('riser',T['end']-52,-15,dur=1.7); W(T['end']-9,-10,'whoosh2'); ev('impact',T['end']-2,-8); boom(T['end']-2,-8,75,0.6)
W(T['end']+10,-14,'whoosh1'); ev('shimmer',T['end']+12,-18); ev('pop',T['say'],-15); ev('pop',T['leave'],-15); ev('success',T['voEnd']-5,-12)
mix=voice[:,None]*0.95+mus*0.3+sfx*0.8
mix/=max(1.0,np.abs(mix).max()/0.92)
w=wave.open('public/soundtrack.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR,'bars added',nb)
