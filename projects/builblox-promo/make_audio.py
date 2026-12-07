import numpy as np, wave, sys
SR=44100; DUR=21.0; N=int(SR*DUR); t=np.arange(N)/SR
rng=np.random.default_rng(7)
def note(m): return 440*2**((m-69)/12)
def env(n,a,d): 
    x=np.arange(n)/SR; return np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/d)
def place(buf,sig,at):
    i=int(at*SR); 
    if i>=len(buf): return
    sig=sig[:len(buf)-i]; buf[i:i+len(sig)]+=sig
def lp(x,a):
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
# chords per 2s bar (MIDI)
Am=[57,60,64,69]; F=[53,57,60,65]; C=[48,55,60,64]; G=[55,59,62,67]
bars=[Am,Am,F,G, Am,F,C,G, Am,F, Am]   # 11 bars = 22s
# PAD
pad=np.zeros(N)
for b,ch in enumerate(bars):
    n=int(2.2*SR); x=np.arange(n)/SR; s=np.zeros(n)
    for m in ch:
        f=note(m)
        for det in (-0.3,0.3):
            ff=f*(1+det/100)
            s+=sum(np.sin(2*np.pi*ff*k*x)/k**1.6 for k in (1,2,3,4))
    e=np.minimum(x/0.35,1)*np.minimum((2.2-x)/0.3,1)
    place(pad,s*e*0.035,b*2)
# ARP (8th notes) from 3s to 17s, brighter after 8s
arp=np.zeros(N)
pat=[0,2,1,3,2,1,3,2]
for i in range(int(3/0.25),int(17/0.25)):
    tt=i*0.25; ch=bars[int(tt//2)]; m=ch[pat[i%8]]+12
    n=int(0.3*SR); x=np.arange(n)/SR; f=note(m)
    bright=3 if tt>=8 else 2
    s=sum(np.sin(2*np.pi*f*k*x)/k for k in range(1,bright+2))
    place(arp,s*env(n,0.004,0.09)*(0.10 if tt>=8 else 0.06),tt)
# delay on arp
d=int(0.375*SR); arp[d:]+=arp[:-d]*0.35
# KICK 8s..17s each beat, + big at 17
kick=np.zeros(N); duck=np.ones(N)
def mk_kick(amp=1.0):
    n=int(0.32*SR); x=np.arange(n)/SR
    f=45+110*np.exp(-x/0.03); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-x/0.11)*amp
for i in range(16,34):
    place(kick,mk_kick(0.75),i*0.5)
    n=int(0.28*SR); x=np.arange(n)/SR; i0=int(i*0.5*SR)
    duck[i0:i0+n]=np.minimum(duck[i0:i0+n],0.45+0.55*(x/0.28))
place(kick,mk_kick(1.0),17.0)
# HATS offbeat 8..17, CLAP beats 2&4 from 13
hat=np.zeros(N)
for i in range(16,34):
    n=int(0.05*SR); s=rng.standard_normal(n); s=s-lp(s,0.3)
    place(hat,s*env(n,0.001,0.012)*0.10,i*0.5+0.25)
clap=np.zeros(N)
for i in range(26,34):
    if i%2==1:
        n=int(0.18*SR); s=rng.standard_normal(n); s=lp(s,0.5)-lp(s,0.05)
        place(clap,s*env(n,0.002,0.05)*0.35,i*0.5)
# BASS 8th pulse 8..17
bass=np.zeros(N)
for i in range(32,68):
    tt=i*0.25; m=bars[int(tt//2)][0]-12
    if m<36: m+=12
    n=int(0.22*SR); x=np.arange(n)/SR; f=note(m)
    s=np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x)
    place(bass,s*env(n,0.005,0.12)*0.22,tt)
mus=(pad*duck*1.0+arp*(0.5+0.5*duck)+bass*duck+kick+hat+clap)
# section dynamics
g=np.ones(N); g*=np.clip(t/0.6,0,1); g*=np.clip((DUR-t)/2.2,0,1)
mus*=g
# ---- SFX ----
def load(name):
    w=wave.open(f'audio/{name}.wav'); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
    a=a.reshape(-1,w.getnchannels()).mean(axis=1); return a
sfx=np.zeros(N)
def db(x): return 10**(x/20)
def f2s(f): return f/30
events=[
 ('pop',f2s(14),-10),('fs-786514-swoosh-v2',f2s(34),-14),
 ('whoosh',f2s(88),-8),
 ('fs-447909-keyboard-typing',f2s(112),-12),
 ('click',f2s(207),-6),('kenney-interface-drop-001',f2s(208),-10),
 ('impact',f2s(240),-5),
 ('kenney-interface-confirmation-001',f2s(285),-10),('kenney-interface-confirmation-001',f2s(315),-10),('kenney-interface-glass-001',f2s(345),-8),
 ('whoosh',f2s(388),-8),
 ('pop',f2s(400),-9),('pop',f2s(406),-9),('pop',f2s(412),-9),
 ('fs-177242-cinematic-impact',f2s(510),-5),('kenney-interface-glass-001',f2s(556),-9),
]
for name,at,g_ in events:
    a=load(name)
    if 'typing' in name: a=a[:int(2.15*SR)]; a[-2000:]*=np.linspace(1,0,2000)
    place(sfx,a*db(g_),at)
# risers ending exactly on hits
r=load('riser')
place(sfx,r*db(-10),8.0-len(r)/SR); place(sfx,r*db(-8),17.0-len(r)/SR)
# block drop ticks during build (frames 246..330), deterministic
tk=load('kenney-interface-drop-001')
for k in range(22): place(sfx,tk*db(-20+ (k%3)),f2s(248+k*3.6))
mix=mus*0.9+sfx
mix/=max(1.0,np.abs(mix).max()/0.89)
st=np.stack([mix,mix],1)
w=wave.open('audio/mix_raw.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype(np.int16).tobytes()); w.close(); print('ok')
