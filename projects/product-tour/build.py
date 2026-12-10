import json,subprocess,re,glob,os,shutil,sys
sys.path.insert(0,'.')
from shots import S,CH
segs=[];t=0.3;prev=None
for k,ch,src,zoom,hl,txt in S:
    d=[p for p in glob.glob('vo3/p*/') if os.path.exists(p+k+'.json')][0]
    shutil.copy(d+k+'.wav','public/vo/'+k+'.wav')
    j=json.load(open(d+k+'.json')); st=j['al']['character_start_times_seconds']
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',d+k+'.wav']))
    off=0; m=re.match(r'\[[^\]]*\]\s*',txt)
    if m: off=m.end()
    words=[[w.group(),round(st[off+w.start()],3)] for w in re.finditer(r'\S+',txt[off:])]
    out=[];i=0
    while i<len(words):
        w,s=words[i]
        if w=='trois' and i+1<len(words) and words[i+1][0].startswith('D'): out.append(['3D'+words[i+1][0][1:],s]); i+=2; continue
        if w in (':',';','!','?') and out: out[-1][0]+=' '+w; i+=1; continue
        out.append([w,s]); i+=1
    chunks=[];cur=[]
    for w,s in out:
        cur.append([w,s])
        if re.search(r'[.:!?]$',w) or (len(cur)>=9 and w.endswith(',')): chunks.append(cur);cur=[]
    if cur:
        if chunks and len(cur)<=2: chunks[-1]+=cur
        else: chunks.append(cur)
    if prev is not None and prev!=ch: t+=0.5
    seg={'k':k,'ch':ch,'start':round(t,3),'dur':round(dur,3),'chunks':chunks,'zoom':zoom,'hl':hl}
    if src.startswith('clip:'): _,c,a,b=src.split(':'); seg.update(clip=c,a=float(a),b=float(b),img=None)
    else: seg.update(img=src,clip=None,a=0,b=0)
    segs.append(seg); t+=dur+0.12; prev=ch
json.dump({'total':round(t+0.8,2),'segs':segs,'ch':CH},open('src/data.json','w'),ensure_ascii=False)
sys.stderr.write(str(round(t+0.8,2))+'\n')
