"""Mix the soundtrack: voice lines, the music bed (ducked under the voice, lifted during the game clips) and effects.
Reads audio/layout.json (timing.py). Output: public/soundtrack-<lang>.wav."""
import numpy as np, wave, json, os
L=json.load(open('audio/layout.json')); T=L['T']; W=L['W']; CLIP=L['clip']; SR=44100; FPS=30; N=int(SR*L['dur']/FPS); t=np.arange(N)/SR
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
# music: one of the user's own tracks (not versioned), from its drop, looped on bar lines
MP=os.environ.get('MUSIC','/tmp/claude-0/s/954815003952/scratchpad/mus/m2.wav'); LA=float(os.environ.get('LOOP_A','21.98')); LB=float(os.environ.get('LOOP_B','52.439'))
src=load2(MP); seg=src[int(LA*SR):int(LB*SR)]; xf=int(0.04*SR); parts=[]
while sum(len(p) for p in parts)<N+SR:
    p=seg.copy(); p[:xf]*=np.linspace(0,1,xf)[:,None]; p[-xf:]*=np.linspace(1,0,xf)[:,None]; parts.append(p)
mus=np.concatenate(parts)[:N]; mus*=0.085/np.sqrt((mus**2).mean())
k=int(0.3*SR); duck=1-0.45*np.convolve(vmask,np.ones(k)/k,mode='same')
c1=fr(T['c1']); dev=fr(T['dev'])
# each game plays its own sound during its clip; the bed drops under the ones that carry music
game=np.zeros((N,2)); lift=np.ones(N)
for i,(g,bed) in enumerate(((0.07,0.9),(0.16,0.15),(0.07,0.9),(0.16,0.15))):
    a=load2(f'audio/game/g{i+1}.wav')[:int(SR*CLIP/FPS)].copy(); a*=g/np.sqrt((a**2).mean()); q=int(0.08*SR); a[:q]*=np.linspace(0,1,q)[:,None]; a[-q:]*=np.linspace(1,0,q)[:,None]
    t0=c1+i*CLIP/FPS; put(game,a,t0); lift=np.minimum(lift,1-(1-bed)*np.clip((t-t0)/0.15,0,1)*np.clip((t0+CLIP/FPS-t)/0.15,0,1))
mus=mus*(duck*lift*np.clip(t/0.4,0,1)*np.clip((N/SR-t)/1.2,0,1))[:,None]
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
for i in range(4):
    for j,o in enumerate((CLIP//3,2*(CLIP//3))): ev('whoosh%d'%(1+(i+j)%3),T['c1']+i*CLIP+o-2,-20,0.5)
flip=W['v2'][6]-4; wall=W['v3'][4]-6; send=W['v7'][8]-3; build=W['v7'][15]-4; p0=W['v6'][3]-5; mil=W['p3'][12]-2
ev('pop',2,-16); ev('count',6,-19,dur=1.6); ev('spin',flip,-12); ev('shimmer',flip+8,-16); ev('count',flip+12,-21,dur=1.8)
ev('whoosh2',wall,-14)
for i in range(10): ev('tick',wall+16+i*3,-15,pan=(i%5-2)*0.2)
ev('whoosh1',T['v4']-4,-13); ev('pop',W['v4'][2],-14); ev('count',W['v4'][8],-18,dur=1.2); ev('success',W['v4'][8]+34,-16)
ev('whoosh3',T['p1']-4,-15); ev('spin',W['p1'][3]-3,-13); ev('shimmer',W['p1'][3],-15); ev('whoosh2',T['p2']-2,-14)
for n in range(0,int((T['p3']-T['p2'])/4)-4,2): ev('tick',T['p2']+4+n*4,-17,pan=-0.5)
ev('whoosh1',W['p2'][7]-3,-14,pan=0.5); ev('process',W['p2'][7]+2,-21,dur=2.0)
ev('whoosh2',T['p3']-4,-14); ev('count',T['p3'],-19,dur=1.6); ev('riser',mil-50,-15); ev('count',mil,-16,dur=0.7); ev('impact',mil+22,-6); ev('success',mil+24,-13)
ev('whoosh1',T['p4']-3,-13); ev('impact',T['p4']+2,-10)
ev('whoosh3',T['v5']-4,-15)
for i in (3,5,9): ev('pop',W['v5'][i]-7,-14); ev('whoosh3',W['v5'][i]+12,-16); ev('glass',W['v5'][i]+17,-6,pan=(i-5)*0.08)
ev('impact',T['v6']-3,-9); ev('neonon',p0,-15,dur=0.7); ev('whoosh2',p0,-15); ev('keys',T['v7']-4,-16,dur=(send-10-T['v7'])/FPS)
ev('click',send,-7); ev('shimmer',send+1,-14); ev('impact',send+10,-9); ev('whoosh1',send+8,-15)
ev('whoosh2',build,-15); ev('process',build+8,-20,dur=2.6)
for i in range(4): ev('tick' if i<3 else 'success',W['v8'][i*2]+2,-13 if i<3 else -11,pan=0.4)
ev('whoosh3',T['v9']-4,-15)
for i in range(4): ev('pop',W['v9'][1]-2+i*3,-14,pan=(i-1.5)*0.25)
ev('riser',T['c1']-52,-15)
for i in range(4): ev('impact',T['c1']+i*CLIP,-9); ev('whoosh1',T['c1']+i*CLIP-3,-13,pan=0.4 if i%2 else -0.4)
ev('whoosh2',T['dev']-2,-13)
for j,i in enumerate((6,8,11)): ev('pop',W['v10'][i],-13,pan=(-0.5,0,0.5)[j])
ev('whoosh3',T['v11']-2,-15); ev('keys',T['v11']+4,-17,dur=0.6); ev('success',W['v11'][4],-15)
ev('impact',W['v12'][2],-6); ev('whoosh1',T['v12']-4,-13)
ev('whoosh3',T['v13']-2,-15); ev('pop',W['v13'][2]-2,-15,pan=-0.4); ev('pop',W['v13'][6]-2,-12,pan=0.4)
ev('riser',T['click']-54,-17); ev('click',T['click'],-6); ev('impact',T['click']+9,-8); ev('shimmer',T['click']+12,-15); ev('pop',T['v14e']-14,-15)
mix=voice*1.0+mus+game+sfx*0.55
pk=np.abs(mix).max(); mix=mix/max(pk,1)*0.97
out=f"public/soundtrack-{L['lang']}.wav"
w=wave.open(out,'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close(); print('ok',out,round(N/SR,1),'peak',round(pk,2))
