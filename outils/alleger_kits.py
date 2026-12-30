"""Allège les grandes images cachées dans kit2.js et arcade2.js (30 déc. 2026).
30 déc. 18 h : aussi les anciens dessins des bâtiments du village (bpot, bbou…), qui ne servent
plus qu'en secours pendant que les images de art/ (port_*, world_*) arrivent : 1,6 fois leur taille d'affichage.
Pas xm3, xw3, xm4, xf4 : xm3 et xw3 servent d'images dans les jeux pour apprendre.
Ces images (fonds des anciens jeux) sont décodées en entier au démarrage alors que le jeu
montre à leur place les images de art/ (fond_educatif_*, fond_arcade_*). On les garde en
secours, mais en plus petit : même clé, même rapport largeur/hauteur.
Les tailles d'affichage (KM / ARM) ne changent pas : le jeu les dessine toujours à la même taille.
Relancer ne fait rien de plus (une image déjà assez petite n'est pas touchée)."""
import base64, io, json, re
from PIL import Image
R = '/home/claude/archipel-des-brumes/'
# clé : largeur maximale en pixels
CIBLES = {
    'kit2.js': {'d0': 420, 'd1': 420, 'd2': 420, 'kids': 320, 'logo': 320,
                'bpot': 394, 'bbou': 394, 'bliv': 394, 'beco': 384, 'bpha': 328, 'bmar': 328, 'bfri': 256,
                'xw4': 320, 'xf3': 288},
    'arcade2.js': {'q_d_l': 836, 'q_d_c': 836, 'q_d_f': 836, 'q_d_b': 836, 'q_d_m': 836},
}
D = json.JSONDecoder()
for f, cib in CIBLES.items():
    s = open(R + f).read()
    m = re.match(r'window\.(\w+)=', s)
    obj, fin = D.raw_decode(s, m.end())
    avant = len(s)
    for k, lw in cib.items():
        im = Image.open(io.BytesIO(base64.b64decode(obj[k].split(',', 1)[1])))
        if im.width <= lw:
            continue
        h = round(im.height * lw / im.width)
        im = im.convert('RGBA').resize((lw, h), Image.LANCZOS)
        b = io.BytesIO(); im.save(b, 'WEBP', quality=86, method=6)
        obj[k] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
        print(f, k, '->', lw, 'x', h)
    s = s[:m.end()] + json.dumps(obj) + s[fin:]
    open(R + f, 'w').write(s)
    print(f, avant // 1000, '->', len(s) // 1000, 'Ko')
