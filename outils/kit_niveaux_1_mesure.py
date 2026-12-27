import json,os,sys
from PIL import Image
REPO='/home/claude/archipel-des-brumes'
out={}
for d,monde in [('7d48c44b-lumis_iles_grandissent_lot2_lagon','lagon'),('b6cce949-lumis_iles_grandissent_lot2_glaces','glaces')]:
    man=json.load(open(f'{d}/manifest.json'))
    os.makedirs(f'{REPO}/art/mondes/niveaux',exist_ok=True)
    for fam,F in man['families'].items():
        r=F['ratio_largeur_affichage_canevas_n2plus_vs_n1_512']*512/760
        for s in F['sprites']:
            if s['niveau']<2: continue
            fn=s['file']; id=fn[:-4]
            im=Image.open(f'{d}/png/{fn}').convert('RGBA')
            x0,y0,x1,y1=im.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox()
            hw=max(380-x0,x1-380)+2; top=max(0,y0-2); bot=min(760,max(y1,731))
            c=[380-hw,top,2*hw,bot-top]
            dst=f'art/mondes/niveaux/{id}.webp'
            im.save(f'{REPO}/{dst}','WEBP',quality=88,method=4)
            out[id]={'f':dst,'w':760,'h':760,'p':[380,730],'c':c,'r':round(r,4),'e':[2,2]}
json.dump(out,open('lot2_index.json','w'),indent=0)
print(len(out)); print(list(out.items())[:3])
