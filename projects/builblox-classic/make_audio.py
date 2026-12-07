import numpy as np, wave
SR=44100; FPS=30; DUR=1075/FPS; N=int(SR*DUR); t=np.arange(N)/SR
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
# --- voice: one take, with two short breathing gaps
vo=load('audio/vo.wav'); vo/=np.abs(vo).max()
cuts=[0,15.57,28.98,len(vo)/SR]; offs=[6,32,47]
voice=np.zeros(N); vmask=np.zeros(N)
for (a,b),o in zip(zip(cuts[:-1],cuts[1:]),offs):
    seg=vo[int(a*SR):int(b*SR)].copy(); k=int(0.01*SR); seg[:k]*=np.linspace(0,1,k); seg[-k:]*=np.linspace(1,0,k)
    place(voice,seg,a+o/FPS); i=int((a+o/FPS)*SR); vmask[i:i+len(seg)]=1
# --- music: bright and driving, 120 BPM
BEAT=0.5; BAR=2.0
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
for i in range(int(2.75/0.25),int(33.5/0.25)):
    tt=i*0.25; ch=prog[int(tt//BAR)%4]; m=ch[pat[i%8]]+12
    n=int(0.35*SR); x=np.arange(n)/SR; f=note(m)
    place(mus,(np.sin(2*np.pi*f*x)+0.35*np.sin(4*np.pi*f*x))*env(n,0.004,0.09)*0.04,tt)
for i in range(int(2.75/BEAT),int(30.5/BEAT)):
    tt=i*BEAT
    if 23.8<=tt<25.4: continue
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
ev('pop',12,-12); ev('fs-786514-swoosh-v2',76,-15); ev('pop',82,-11); ev('impact',96,-13)
ev('whoosh',134,-17)
ty=load(SFX+'fs-447909-keyboard-typing.wav')
for f0,dur in [(148,0.9),(768,0.75)]:
    a=ty[:int(dur*SR)].copy(); a[-1500:]*=np.linspace(1,0,1500); place(sfx,a*db(-9),fr(f0))
ev('click',192,-7); ev('kenney-interface-confirmation-001',196,-15); ev('whoosh',246,-16)
for f in [295,339,391]: ev('fs-786514-swoosh-v2',f,-17); ev('pop',f+10,-14)
ev('pop',274,-14); ev('whoosh',430,-16); ev('whoosh',486,-15)
ev('pop',496,-13); ev('pop',528,-13)
for i in range(4): ev('tick',496+26+i*13+10,-12)
for i in range(4): ev('pop',595+i*4,-16)
ev('click',625,-9)
for f in [656,673,689]: ev('pop',f,-13)
ev('impact',715,-10); ev('impact',741,-10)
ev('click',804,-7); ev('whoosh',814,-16); ev('click',854,-7); ev('kenney-interface-confirmation-001',860,-10)
ev('fs-786514-swoosh-v2',904,-15); ev('pop',910,-12); ev('kenney-interface-glass-001',1000,-13)
mix=voice*0.9+mus*0.9+sfx*0.8
mix/=max(1.0,np.abs(mix).max()/0.92)
st=np.stack([mix,mix],1)
w=wave.open('public/soundtrack.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype(np.int16).tobytes()); w.close(); print('ok',DUR)
