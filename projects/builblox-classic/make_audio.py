import numpy as np, wave
SR=44100; FPS=30; DUR=1160/FPS; N=int(SR*DUR); t=np.arange(N)/SR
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
# --- voice: one take, re-laid with breathing gaps at four sentence boundaries
vo=load('audio/vo.wav'); vo/=np.abs(vo).max()
cuts=[0,4.56,10.63,18.56,25.68,len(vo)/SR]; offs=[45,70,115,145,190]
voice=np.zeros(N); vmask=np.zeros(N)
for (a,b),o in zip(zip(cuts[:-1],cuts[1:]),offs):
    seg=vo[int(a*SR):int(b*SR)].copy(); k=int(0.01*SR); seg[:k]*=np.linspace(0,1,k); seg[-k:]*=np.linspace(1,0,k)
    place(voice,seg,a+o/FPS); i=int((a+o/FPS)*SR); vmask[i:i+len(seg)]=1
# --- music: calm, 100 BPM, soft piano-like chords + light pulse
BEAT=0.6; BAR=2.4
prog=[[48,55,64,67],[45,57,60,64],[41,53,57,60],[43,55,59,62]]
mus=np.zeros(N)
nb=int(DUR/BAR)+1
for b in range(nb):
    ch=prog[b%4]; n=int(2.6*SR); x=np.arange(n)/SR; s=np.zeros(n)
    for m in ch:
        f=note(m); s+=sum(np.sin(2*np.pi*f*k*x)/k**2.2 for k in (1,2,3,4))*np.exp(-x/1.3)
    e=np.minimum(x/0.01,1)*np.minimum((2.6-x)/0.4,1); place(mus,s*e*0.05,b*BAR)
    # soft pad
    s=np.zeros(n)
    for m in ch[1:]:
        f=note(m+12); s+=np.sin(2*np.pi*f*x)+np.sin(2*np.pi*f*1.003*x)
    e=np.minimum(x/0.5,1)*np.minimum((2.6-x)/0.5,1); place(mus,s*e*0.012,b*BAR)
pat=[2,3,1,3,2,3,1,2]
for i in range(int(7.0/0.3),int(36/0.3)):
    tt=i*0.3; ch=prog[int(tt//BAR)%4]; m=ch[pat[i%8]]+12
    n=int(0.4*SR); x=np.arange(n)/SR; f=note(m)
    place(mus,(np.sin(2*np.pi*f*x)+0.3*np.sin(4*np.pi*f*x))*env(n,0.004,0.11)*0.035,tt)
for i in range(int(7.2/BEAT),int(32.4/BEAT)):
    tt=i*BEAT; n=int(0.25*SR); x=np.arange(n)/SR; f=46+70*np.exp(-x/0.03)
    place(mus,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.09)*0.16,tt)
    n=int(0.04*SR); s=rng.standard_normal(n); s=s-np.convolve(s,np.ones(8)/8,mode='same'); place(mus,s*env(n,0.001,0.01)*0.022,tt+BEAT/2)
mus*=np.clip(t/0.4,0,1)*np.clip((DUR-t)/2.5,0,1)
k=int(0.25*SR); duck=1-0.5*np.convolve(vmask,np.ones(k)/k,mode='same'); mus*=duck
# --- SFX
sfx=np.zeros(N); fr=lambda f:f/FPS
def ev(name,f,g): place(sfx,load(SFX+name+'.wav')*db(g),fr(f))
ev('fs-786514-swoosh-v2',5,-18)
ty=load(SFX+'fs-447909-keyboard-typing.wav')
for f0,dur in [(97,1.75),(774,1.1)]:
    a=ty[:int(dur*SR)].copy(); a[-1500:]*=np.linspace(1,0,1500); place(sfx,a*db(-10),fr(f0))
ev('click',171,-9); ev('whoosh',194,-17)
for f in [246,285,313]: ev('fs-786514-swoosh-v2',f,-19); ev('tick',f+8,-12)
ev('whoosh',349,-18); ev('whoosh',428,-17)
for i in range(4): ev('pop',439+26+i*13+10,-17)
for i in range(4): ev('pop',536+6+i*5,-17)
ev('click',574,-12)
for f in [613,633,647]: ev('pop',f,-15)
ev('pop',705,-12); ev('pop',729,-12)
ev('click',816,-9); ev('whoosh',830,-17); ev('click',871,-9); ev('kenney-interface-confirmation-001',880,-12)
ev('fs-786514-swoosh-v2',960,-17); ev('kenney-interface-glass-001',1082,-14)
mix=voice*0.9+mus*0.9+sfx*0.8
mix/=max(1.0,np.abs(mix).max()/0.92)
st=np.stack([mix,mix],1)
w=wave.open('public/soundtrack.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR)
