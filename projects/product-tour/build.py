import json,subprocess,re
CH=['TrackBlox','Créer un jeu','Miniatures','Modèles 3D','Idées & Analyse']
# key: chapter, clip, from, to (seconds of the clip shown during the line)
M={'intro':(-1,None,0,0),'t1a':(0,'filter',0,3.2),'t1b':(0,'filter',3.2,11),'t2':(0,'players',0,7),'t3':(0,'gamepage',0,9),'t4':(0,'revenue',0,5),'t5':(0,'gamepasses',0,7),'t6':(0,'geo',0,6),'t7':(0,'forecast',0,5),
'c1a':(1,'creategame',0,3),'c1b':(1,'creategame',3,6),'c1c':(1,'creategame',6,8.2),'c1d':(1,'creategame',8.2,10),'c1e':(1,'download',0,4),
'm1a':(2,'thumbnail',0,3),'m1b':(2,'thumbnail',3,6.8),'m1c':(2,'thumbnail',6.8,9),'d1a':(3,'model3d',0,3.4),'d1b':(3,'model3d',3.4,10),'i1':(4,'ideas',0,4),'a1':(4,'analysis',0,4),'outro':(5,None,0,0)}
segs=[];t=0.3;prev=None
for l in open('vo/lines.tsv'):
    k,txt=l.rstrip('\n').split('\t'); ch,clip,a,b=M[k]
    j=json.load(open(f'vo/{k}.json')); st=j['al']['character_start_times_seconds']
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{k}.wav']))
    words=[]; off=0
    m=re.match(r'\[[^\]]*\]\s*',txt)
    if m: off=m.end()
    for w in re.finditer(r'\S+',txt[off:]):
        words.append([w.group(),round(st[off+w.start()],3)])
    # display fixes: "trois D" -> "3D", drop lone punctuation
    out=[];i=0
    while i<len(words):
        w,s=words[i]
        if w=='trois' and i+1<len(words) and words[i+1][0].startswith('D'):
            out.append(['3D'+words[i+1][0][1:],s]); i+=2; continue
        if w in (':',';','!','?') and out: out[-1][0]+=' '+w; i+=1; continue
        out.append([w,s]); i+=1
    # chunks: break after sentence punctuation or at 7 words
    chunks=[];cur=[]
    for w,s in out:
        cur.append([w,s])
        if re.search(r'[.:!?]$',w): chunks.append(cur);cur=[]
    if cur:
        if chunks and len(cur)<=2: chunks[-1]+=cur
        else: chunks.append(cur)
    if prev is not None and prev!=ch: t+=0.45
    segs.append({'k':k,'ch':ch,'clip':clip,'a':a,'b':b,'start':round(t,3),'dur':round(dur,3),'chunks':chunks})
    t+=dur+0.1; prev=ch
json.dump({'total':round(t+0.8,2),'segs':segs,'ch':CH},open('src/data.json','w'),ensure_ascii=False)
print(round(t+0.8,2)); [print(s['k'],s['start'],[' '.join(w for w,_ in c) for c in s['chunks']]) for s in segs]
