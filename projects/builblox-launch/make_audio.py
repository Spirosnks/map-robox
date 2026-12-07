import numpy as np, wave, json
_wm=json.load(open('src/warp.json')); _xs=[a for a,b in _wm['map']]; _ys=[b for a,b in _wm['map']]
W=lambda old: float(np.interp(old,_ys,_xs)); Ws=lambda sec: W(sec*30)/30
SR=44100; DUR=_wm['dur']/30; N=int(SR*DUR); t=np.arange(N)/SR
rng=np.random.default_rng(11)
def note(m): return 440*2**((m-69)/12)
def env(n,a,d):
    x=np.arange(n)/SR; return np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/d)
def place(buf,sig,at):
    i=int(at*SR)
    if i>=len(buf) or i<0: return
    sig=sig[:len(buf)-i]; buf[i:i+len(sig)]+=sig
def lp(x,a):
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
f2s=lambda f: W(f)/30
# 120 BPM, 2 s bars. C major, bright: C - G - Am - F
Cc=[48,55,60,64]; G=[43,55,59,62]; Am=[45,57,60,64]; F=[41,53,57,60]
prog=[Cc,G,Am,F]; bars=[prog[i%4] for i in range(24)]
pad=np.zeros(N)
for b,ch in enumerate(bars):
    n=int(2.2*SR); x=np.arange(n)/SR; s=np.zeros(n)
    for m in ch[1:]:
        f=note(m)
        for det in (-0.25,0.25):
            ff=f*(1+det/100); s+=sum(np.sin(2*np.pi*ff*k*x)/k**1.8 for k in (1,2,3))
    e=np.minimum(x/0.3,1)*np.minimum((2.2-x)/0.3,1); place(pad,s*e*0.03,b*2)
# pluck arp 8ths from 5 s (prompt) to 42.3 s, brighter from 14 s (build)
arp=np.zeros(N); pat=[1,2,3,2,1,3,2,3]
for i in range(int(Ws(5)/0.25),int(Ws(42.3)/0.25)):
    tt=i*0.25; ch=bars[int(tt//2)]; m=ch[pat[i%8]]+12
    n=int(0.3*SR); x=np.arange(n)/SR; f=note(m); br=4 if tt>=Ws(14) else 2
    s=sum(np.sin(2*np.pi*f*k*x)/k for k in range(1,br+1))
    place(arp,s*env(n,0.004,0.08)*(0.085 if tt>=Ws(14) else 0.05),tt)
d=int(0.375*SR); arp[d:]+=arp[:-d]*0.3
# drums 14 s .. 42.3 s (break 27.8-28.2 before test, 32-32.3 before change)
kick=np.zeros(N); duck=np.ones(N); hat=np.zeros(N); clap=np.zeros(N); bass=np.zeros(N)
def mk_kick(a=1.0):
    n=int(0.3*SR); x=np.arange(n)/SR; f=48+110*np.exp(-x/0.03); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.1)*a
for i in range(int(Ws(14)*2),int(Ws(42.3)*2)+1):
    tt=i*0.5
    if Ws(18.0)<=tt<Ws(20.0) or tt>=Ws(42.3): continue   # breakdown under "No install" 
    place(kick,mk_kick(0.6),tt)
    n=int(0.25*SR); x=np.arange(n)/SR; i0=int(tt*SR); duck[i0:i0+n]=np.minimum(duck[i0:i0+n],0.5+0.5*(x/0.25))
    n=int(0.05*SR); s=rng.standard_normal(n); s=s-lp(s,0.3); place(hat,s*env(n,0.001,0.012)*0.07,tt+0.25)
    if i%2==1:
        n=int(0.18*SR); s=rng.standard_normal(n); s=lp(s,0.5)-lp(s,0.05); place(clap,s*env(n,0.002,0.05)*0.22,tt)
for i in range(int(Ws(14)*4),int(Ws(42.3)*4)+2):
    tt=i*0.25
    if Ws(18.0)<=tt<Ws(20.0) or tt>=Ws(42.3): continue
    m=bars[int(tt//2)][0]
    if m<40: m+=12
    n=int(0.22*SR); x=np.arange(n)/SR; f=note(m-12 if m>=48 else m)
    place(bass,(np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x))*env(n,0.005,0.12)*0.16,tt)
mus=pad*duck+arp*(0.5+0.5*duck)+bass*duck+kick+hat+clap
g=np.clip(t/0.5,0,1)*np.clip((DUR-t)/3.0,0,1)
g*=np.where(t>Ws(44.1), 0.55, 1.0)
mus*=g
# duck under voice
vg=np.ones(N); vg[int(0.0*SR):int((_xs[-2]/30+1.0)*SR)]=0.40
k=int(0.12*SR); vg=np.convolve(vg,np.ones(k)/k,mode='same')
mus*=vg
# SFX
def load(name):
    w=wave.open(f'audio/{name}.wav'); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
    return a.reshape(-1,w.getnchannels()).mean(axis=1)
sfx=np.zeros(N); db=lambda x:10**(x/20)
ev=[('tick',4,-14),('tick',9,-14),('fs-786514-swoosh-v2',34,-14),('pop',40,-12),
 ('whoosh',86,-9),('impact',92,-6),
 ('whoosh',148,-10),('click',255+110,-99),
 ('pop',200,-12),
 ('pop',259,-14),('pop',262,-14),('pop',265,-14),('pop',268,-14),('kenney-interface-confirmation-001',279,-12),
 ('whoosh',303,-10),('click',313,-5),('fs-786514-swoosh-v2',323,-10),
 ('pop',353,-13),('pop',365,-13),('pop',374,-13),('pop',380,-13),('pop',384,-13),('click',403,-6),
 ('whoosh',418,-8),('impact',420,-7),
 ('whoosh',538,-8),('impact',541,-9),('pop',564,-9),
 ('fs-786514-swoosh-v2',600,-12),
 ('whoosh',838,-9),('click',880,-99),('kenney-interface-drop-001',900,-8),('kenney-interface-confirmation-001',926,-7),
 ('whoosh',963,-10),('click',980,-7),('tick',992,-12),('tick',1000,-12),('click',1012,-5),('pop',1024,-9),('fs-177242-cinematic-impact',1045,-9),('kenney-interface-confirmation-001',1050,-8),
 ('whoosh',1073,-9),('click',1086,-6),('fs-786514-swoosh-v2',1133,-10),('pop',1140,-9),
 ('whoosh',1168,-10),('click',1187,-6),('fs-786514-swoosh-v2',1194,-10),('kenney-interface-drop-001',1215,-8),('kenney-interface-confirmation-001',1236,-6),
 ('whoosh',1268,-8),('fs-177242-cinematic-impact',1332,-4),('kenney-interface-glass-001',1366,-10)]
for name,fr,g_ in ev:
    if g_<-90: continue
    place(sfx,load(name)*db(g_),f2s(fr))
# feature list: flash + pop on each card (voice-synced), drop ticks while building
for fr in [675,699,714,734,750,765,781]:
    place(sfx,load('pop')*db(-9),f2s(fr)); place(sfx,load('fs-786514-swoosh-v2')*db(-18),f2s(fr-2))
place(sfx,load('impact')*db(-9),f2s(805))
tk=load('kenney-interface-drop-001')
for k in range(26): place(sfx,tk*db(-21+(k%3)),f2s(434+k*3.1))
ty=load('fs-447909-keyboard-typing')
for fr,dur in [(162,1.05),(1029,0.4)]:
    a=ty[:int(dur*SR)].copy(); a[-1500:]*=np.linspace(1,0,1500); place(sfx,a*db(-13),f2s(fr))
r=load('riser'); place(sfx,r*db(-13),f2s(420)-len(r)/SR); place(sfx,r*db(-12),f2s(1332)-len(r)/SR)
mix=mus*0.8+sfx*0.9
mix/=max(1.0,np.abs(mix).max()/0.89)
st=np.stack([mix,mix],1)
w=wave.open('audio/mix_raw.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype(np.int16).tobytes()); w.close(); print('ok')
