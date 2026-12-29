# Lot « Finitions » (déc. 2026) : range les images livrées dans le jeu.
# usage : python3 -I outils/kit_finitions.py <dossier des zips décompressés>
# D : planches des niveaux (ciel, feu, bois, brumes) comme le lot 2 ; E : une planche par bâtiment du Port ;
# F + G : ajoutés à la planche des produits ; C : remplace les dessins du jeu des frites ;
# A : meubles dans maison2.js ; B : les 4 premiers Lumis dans kit2.js + leurs cartes.
import json, os, sys, glob, re, io, base64
from PIL import Image
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]
def lot(c): return glob.glob(f'{SRC}/*{c}*')[0]
def man(c): return {x['file']: x for x in json.load(open(lot(c) + '/manifest.json'))['images']}
def bbox(im, t=8): return im.getchannel('A').point(lambda a: 255 if a > t else 0).getbbox()
def webp(im, path, q=88):
    os.makedirs(os.path.dirname(REPO + '/' + path), exist_ok=True)
    im.save(REPO + '/' + path, 'WEBP', quality=q, method=4)
def pack(items, MAXW):
    """items: [(id, image)] -> (atlas, {id: [x,y,w,h]})"""
    items = sorted(items, key=lambda t: -t[1].height)
    X = Y = rh = 0; pos = {}
    for k, im in items:
        if X + im.width > MAXW: X = 0; Y += rh + 2; rh = 0
        pos[k] = [X, Y, im.width, im.height]; X += im.width + 2; rh = max(rh, im.height)
    W = max(p[0] + p[2] for p in pos.values()); H = Y + rh
    at = Image.new('RGBA', (W, H))
    for k, im in items: at.paste(im, tuple(pos[k][:2]))
    return at, pos

idx = json.load(open(REPO + '/art/index.json'))
IMG = idx['images']

# ---------- D : niveaux 2 à 8 des quatre derniers mondes ----------
for c, mondes in [('D1', ['ciel', 'feu']), ('D2', ['bois', 'brumes'])]:
    d = lot(c); M = json.load(open(d + '/manifest.json'))
    for monde in mondes:
        crops = []
        for fam, F in M['families'][monde].items():
            r = F['ratio_largeur_affichage_canevas_n2plus_vs_n1_512'] * 512 / 760
            for s in F['sprites']:
                if s['niveau'] < 2: continue
                id = s['file'][:-4]
                im = Image.open(f'{d}/{s["file"]}').convert('RGBA')
                x0, y0, x1, y1 = bbox(im)
                hw = max(380 - x0, x1 - 380) + 2; top = max(0, y0 - 2); bot = min(760, max(y1, 731))
                crops.append((id, im.crop((380 - hw, top, 380 + hw, bot)), r))
        for S in [0.8, 0.7, 0.6, 0.5]:
            it = [(k, im.resize((round(im.width * S), round(im.height * S)), Image.LANCZOS)) for k, im, r in crops]
            at, pos = pack(it, 2600)
            if at.width * at.height * 4 / 1e6 < 22: break
        f = f'art/mondes/niveaux_{monde}.webp'; webp(at, f)
        for k, im, r in crops:
            IMG[k] = {'f': f, 'w': at.width, 'h': at.height, 'c': pos[k], 'r': round(r / S, 4), 'e': [2, 2]}
        print(monde, S, at.size, os.path.getsize(REPO + '/' + f) // 1000, 'Ko')

# ---------- E : Port, une planche par bâtiment ----------
d = lot('_E_'); ME = man('_E_'); SE = 0.62
groups = {}
for fn in sorted(ME):
    m = re.match(r'(port_.+)_n(\d)\.png$', fn)
    groups.setdefault(m.group(1) if m else 'port_objets', []).append(fn)
for g, fns in groups.items():
    it, meta = [], {}
    for fn in fns:
        x = ME[fn]; im = Image.open(f'{d}/{fn}').convert('RGBA'); x0, y0, x1, y1 = bbox(im)
        if 'ancrage_bas_canvas_px' in x:  # bâtiment : pied au coin avant du socle, centré
            ax, ay = x['ancrage_bas_canvas_px']; hw = max(ax - x0, x1 - ax) + 2
            im = im.crop((ax - hw, max(0, y0 - 2), ax + hw, ay))
            ew, eh = x['emprise_cases']; s = x.get('socle_mesure_px') or (ew + eh) * 96
        else:
            im = im.crop((x0, y0, x1, y1)); s = None
        im = im.resize((round(im.width * SE), round(im.height * SE)), Image.LANCZOS)
        it.append((fn[:-4], im)); meta[fn[:-4]] = s and round(s * SE, 1)
    # friterie et beffroi : la planche prend la place de l'ancien niveau 1 (fichier déjà présent sur l'artifact, plein à 512)
    f = f'art/port3/{g}_n1.webp' if g in ('port_friterie', 'port_beffroi') else f'art/finitions/{g}.webp'
    at, pos = pack(it, 2048); webp(at, f)
    base = meta.get(g + '_n1') or meta.get(g + '_n2')
    for k, im in it:
        e = {'f': f, 'w': im.width, 'h': im.height, 'p': [im.width / 2, im.height], 'c': pos[k]}
        if meta[k]: e.update(s=meta[k], b=base)
        IMG[k] = e
    print(g, at.size, os.path.getsize(REPO + '/' + f) // 1000, 'Ko')
IMG['bois_tas_buches'] = dict(IMG['port_tas_buches'])

# ---------- F + G : dans la planche des produits (le fichier existe déjà partout) ----------
f = 'art/ressources/prod_sac_farine.webp'; old = Image.open(REPO + '/' + f).convert('RGBA')
it = [(k, old.crop((v['c'][0], v['c'][1], v['c'][0] + v['c'][2], v['c'][1] + v['c'][3])))
      for k, v in IMG.items() if v['f'] == f and k not in ('bois_pile_planches', 'ico_planche')]
for c, S in [('_F_', 0.62), ('_G_', 0.62)]:
    d = lot(c)
    for fn in sorted(man(c)):
        im = Image.open(f'{d}/{fn}').convert('RGBA'); im = im.crop(bbox(im))
        it.append((fn[:-4], im.resize((round(im.width * S), round(im.height * S)), Image.LANCZOS)))
at, pos = pack(it, 2048); webp(at, f)
for k, im in it:
    IMG[k] = {'f': f, 'w': im.width, 'h': im.height, 'p': [im.width / 2, im.height], 'c': pos[k]}
IMG['bois_pile_planches'] = dict(IMG['prod_planches']); IMG['ico_planche'] = dict(IMG['ico_planches'])
print('produits', at.size, os.path.getsize(REPO + '/' + f) // 1000, 'Ko')

# ---------- C : jeu des frites (mêmes fichiers) ----------
d = lot('_C_')
for fn in sorted(man('_C_')):
    k = fn[:-4]; im = Image.open(f'{d}/{fn}').convert('RGBA'); im = im.crop(bbox(im))
    hmax = 420 if 'client' in k else 360; S = min(1, hmax / im.height)
    im = im.resize((round(im.width * S), round(im.height * S)), Image.LANCZOS)
    nom = k.replace('_attend', '')
    p = f'art/corrections/{nom}.webp' if not k.endswith('_content') else f'art/finitions/{k}.webp'
    webp(im, p)
    IMG[nom] = {'f': p, 'w': im.width, 'h': im.height, 'p': [im.width / 2, im.height], 'c': [0, 0, im.width, im.height]}

json.dump(idx, open(REPO + '/art/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open(REPO + '/art/index.js', 'w').write('window.ART=' + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n')

def b64(im, q=86):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=4)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
def jsobj(txt, name):
    i = txt.index('window.' + name + '='); j = txt.index('};', i) + 1
    return i, j, json.loads(txt[i + len(name) + 8:j])

# ---------- A : meubles de la maison (maison2.js) ----------
d = lot('_A_'); MA = man('_A_'); p = REPO + '/maison2.js'; t = open(p).read()
i, j, MAK = jsobj(t, 'MAK'); t2 = t[:i] + '\x00' + t[j:]
i2, j2, MAM = jsobj(t2, 'MAM')
for fn, x in MA.items():
    k = fn[:-4]; im = Image.open(f'{d}/{fn}').convert('RGBA')
    MAK[k] = b64(im)
    m = {'w': im.width / 2, 'h': im.height / 2, 'a': [x['point_appui_px'][0] / 2, x['point_appui_px'][1] / 2], 'e': x['emprise_cases']}
    if x.get('placement', '').startswith('mur'): m['mur'] = 1
    MAM[k] = m
t2 = t2[:i2] + 'window.MAM=' + json.dumps(MAM) + ';' + t2[j2 + 1:]
t2 = t2.replace('\x00', 'window.MAK=' + json.dumps(MAK) + ';', 1)
open(p, 'w').write(t2); print('maison2.js', len(t2) // 1000, 'Ko')

# ---------- B : les quatre premiers Lumis (kit2.js) et leurs cartes ----------
d = lot('_B_'); p = REPO + '/kit2.js'; t = open(p).read()
for L, nom in [('L0', 'duplo'), ('L1', 'kartie'), ('L2', 'tiktak'), ('L3', 'brumette')]:
    im = Image.open(f'{d}/lumi_{nom}.png').convert('RGBA'); im = im.crop(bbox(im))
    S = 280 / im.height; im = im.resize((round(im.width * S), 280), Image.LANCZOS)
    u = b64(im)
    t = re.sub(r'"%s": "data:image/[^"]*"' % L, lambda _: f'"{L}": "{u}"', t, count=1)
    t = re.sub(r'"%s": \{"w": [0-9.]+, "h": [0-9.]+\}' % L, f'"{L}": {{"w": {round(140 * im.width / im.height, 2)}, "h": 140}}', t, count=1)
    ca = Image.open(f'{d}/lumi_{nom}_carte.png').convert('RGBA')
    ref = Image.open(REPO + '/cartes/moussu.webp')
    ca = ca.resize((ref.width, round(ca.height * ref.width / ca.width)), Image.LANCZOS)
    webp(ca, f'cartes/{nom}.webp', 86)
open(p, 'w').write(t); print('kit2.js', len(t) // 1000, 'Ko')
