"""Mix the film soundtrack: voice lines, a soft intro bed, effects, then the gameplay trailer's own audio from the click on.
Reads audio/layout.json (timing.py). Output: public/soundtrack.wav (en) or public/soundtrack-fr.wav (not versioned)."""
import numpy as np, wave, json
L=json.load(open('audio/layout.json')); T=L['T']; SR=44100; FPS=30; N=int(SR*L['dur']/FPS); t=np.arange(N)/SR
TRAILER_FROM=0.0
db=lambda x:10**(x/20); fr=lambda f:f/FPS
def load2(path):
    w=wave.open(path); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
    a=a.reshape(-1,w.getnchannels()); return np.repeat(a,2,axis=1) if a.shape[1]==1 else a
def put(buf,sig,at):
    i=int(max(0,at)*SR)
    if i>=N: return
    sig=sig[:N-i]; buf[i:i+len(sig)]+=sig
voice=np.zeros((N,2)); vmask=np.zeros(N)
for path,at in L['lines']:
    a=load2(path); a=a/np.abs(a).max(); put(voice,a,at); i=int(at*SR); vmask[i:i+len(a)]=1
play=fr(T['play']); click=fr(T['click'])
# intro bed, ducked under the voice, handing over at the click
mus=load2('audio/el/intro.wav'); mus=np.concatenate([mus,mus,np.zeros((N,2))])[:N]; mus*=0.17/np.sqrt((mus[:int(play*SR)]**2).mean())
k=int(0.3*SR); duck=1-0.5*np.convolve(vmask,np.ones(k)/k,mode='same')
mus=mus*duck[:,None]*np.clip(t/0.4,0,1)[:,None]*np.clip((click+0.25-t)/0.5,0,1)[:,None]
# the trailer's own music and sounds
tr=load2('audio/trailer.wav')[int(TRAILER_FROM*SR):]; tr*=0.2/np.sqrt((tr**2).mean())
tr[:int(0.12*SR)]*=np.linspace(0,1,int(0.12*SR))[:,None]; game=np.zeros((N,2)); put(game,tr,play)
game*=np.clip((N/SR-t)/0.5,0,1)[:,None]
# effects
sfx=np.zeros((N,2)); CACHE={}
def snd(name):
    if name not in CACHE:
        a=load2('audio/el/'+name+'.wav'); e=np.abs(a).max(axis=1); pk=e.max(); i0=max(0,int(np.argmax(e>0.03*pk))-200); CACHE[name]=a[i0:]/pk
    return CACHE[name]
def ev(name,f,g=-12,dur=None,pan=0.0):
    a=snd(name)
    if dur:
        n=int(dur*SR); a=a[:n].copy(); q=int(0.06*SR); a[-q:]*=np.linspace(1,0,q)[:,None]
    put(sfx,a*db(g)*np.array([min(1,1-pan),min(1,1+pan)]),fr(f))
land=T['l2']+24
ev('pop',2,-16); ev('whoosh3',20,-18); ev('click',T['mic'],-8); ev('neonon',T['mic']+1,-20,dur=0.5)
ev('whoosh2',T['l2']-4,-17,pan=0.3)
for i in range(5): ev('pop',land+i*3+9,-13,pan=(i-2)*0.15)
ev('click',T['send'],-8); ev('shimmer',T['send']+1,-15); ev('whoosh1',T['send']+8,-17)
ev('process',T['r1']+14,-19,dur=1.4)
for i in range(5): ev('tick',T['r1']+30+i*7,-15,pan=(i-2)*0.2)
ev('whoosh3',T['r2'],-18); ev('keys',T['r2']+8,-17,dur=1.6)
for i in range(4): ev('tick',T['r2']+26+i*10,-14,pan=0.4)
ev('whoosh2',T['r3'],-16); ev('process',T['r3']+12,-20,dur=2.6); ev('count',T['r3']+14,-20,dur=2.6)
ev('riser',T['ready']-50,-17); ev('success',T['ready']+2,-11); ev('pop',T['ready']+10,-14)
ev('click',T['click'],-7); ev('impact',T['play']-1,-9); ev('whoosh1',T['play']-2,-13)
ev('success',T['play']+170,-17,pan=0.4); ev('whoosh2',T['end'],-15); ev('pop',T['end']+40,-16)
mix=voice*0.95+mus+game+sfx*0.8
pk=np.abs(mix).max(); mix=mix/max(pk,1)*0.97
out='public/soundtrack-fr.wav' if L['lang']=='fr' else 'public/soundtrack.wav'
w=wave.open(out,'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',out,round(N/SR,1),'peak',round(pk,2))
