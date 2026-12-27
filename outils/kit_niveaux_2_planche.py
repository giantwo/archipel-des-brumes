import json,os
from PIL import Image
REPO='/home/claude/archipel-des-brumes'
idx=json.load(open('lot2_index.json')); out={}
for monde in ['lagon','glaces']:
  for S in [1.0,0.85,0.75]:
    items=[(k,v) for k,v in idx.items() if k.startswith('world_'+monde)]
    crops=[]
    for k,v in items:
        im=Image.open(REPO+'/'+v['f']); x,y,w,h=v['c']; cr=im.crop((x,y,x+w,y+h))
        if S!=1: cr=cr.resize((round(w*S),round(h*S)),Image.LANCZOS)
        crops.append((k,v,cr))
    crops.sort(key=lambda t:-t[2].height)
    MAXW=2600; X=Y=0; rh=0; pos=[]
    for k,v,cr in crops:
        if X+cr.width>MAXW: X=0; Y+=rh+2; rh=0
        pos.append((X,Y)); X+=cr.width+2; rh=max(rh,cr.height)
    H=Y+rh; W=max(p[0]+c[2].width for p,c in zip(pos,crops))
    print(monde,S,W,H,W*H*4/1e6,'Mo')
    if W*H*4/1e6<22: break
  at=Image.new('RGBA',(W,H))
  for (k,v,cr),(X,Y) in zip(crops,pos):
      at.paste(cr,(X,Y)); out[k]={'f':f'art/mondes/niveaux_{monde}.webp','w':W,'h':H,'c':[X,Y,cr.width,cr.height],'r':round(v['r']/S,4),'e':[2,2]}
  at.save(f'{REPO}/art/mondes/niveaux_{monde}.webp','WEBP',quality=88,method=4)
  print(os.path.getsize(f'{REPO}/art/mondes/niveaux_{monde}.webp')//1000,'Ko')
json.dump(out,open('lot2_atlas.json','w'))
