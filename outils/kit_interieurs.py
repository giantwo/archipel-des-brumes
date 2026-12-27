import json,os
from PIL import Image
REPO='/home/claude/archipel-des-brumes'; P='lumis_iles_grandissent_lot1_interieurs/png/'
os.makedirs(REPO+'/art/interieurs',exist_ok=True)
S=0.8; out={}
for w in ['port','lagon','glaces','ciel','bois','feu','brumes']:
    parts=[]
    for e in [1,2,3,4]:
        cad=Image.open(f'{P}interieur_{w}_e{e}_cadre.png').convert('RGBA')
        dec=Image.open(f'{P}interieur_{w}_e{e}_deco.png').convert('RGBA')
        fond=Image.alpha_composite(cad,dec)
        av=Image.open(f'{P}interieur_{w}_e{e}_avant.png').convert('RGBA')
        for nom,im in [('fond',fond),('avant',av)]:
            b=im.getchannel('A').getbbox(); cr=im.crop(b)
            cr=cr.resize((round(cr.width*S),round(cr.height*S)),Image.LANCZOS)
            parts.append((f'int_{w}_e{e}_{nom}',cr,b))
    # rangement : 2 colonnes
    W=max(p[1].width for p in parts)*2+4; x=y=0; rowh=0; pos=[]
    col=[0,0]; 
    for i,(id,cr,b) in enumerate(parts):
        k=(i//2)%2  # étapes 1,3 à gauche ; 2,4 à droite
        X=k*(W//2); Y=col[k]; col[k]+=cr.height+2; pos.append((X,Y))
    H=max(col); at=Image.new('RGBA',(W,H),(0,0,0,0))
    for (id,cr,b),(X,Y) in zip(parts,pos):
        at.paste(cr,(X,Y)); out[id]={'f':f'art/interieurs/interieur_{w}.webp','w':W,'h':H,'c':[X,Y,cr.width,cr.height],'o':[b[0],b[1],b[2]-b[0],b[3]-b[1]]}
    at.save(f'{REPO}/art/interieurs/interieur_{w}.webp','WEBP',quality=86,method=4)
    print(w,at.size,os.path.getsize(f'{REPO}/art/interieurs/interieur_{w}.webp')//1000,'Ko')
# textures 256
tex=Image.new('RGB',(256*7,256*4))
for i,w in enumerate(['port','lagon','glaces','ciel','bois','feu','brumes']):
    for j,n in enumerate(['mur_%s_1','mur_%s_2','sol_%s_1','sol_%s_2']):
        t=Image.open(P+(n%w)+'.png').convert('RGB').reduce(2); tex.paste(t,(i*256,j*256))
        out['tex_'+(n%w)]={'f':'art/interieurs/textures.webp','w':256*7,'h':1024,'c':[i*256,j*256,256,256]}
tex.save(f'{REPO}/art/interieurs/textures.webp','WEBP',quality=88,method=4)
print('tex',os.path.getsize(f'{REPO}/art/interieurs/textures.webp')//1000)
json.dump(out,open('lot1_index.json','w'))
