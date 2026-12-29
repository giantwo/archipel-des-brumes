"""Range des planches qui ne sont pas dans la version Claude (limite de 512 fichiers)
sous un fichier déjà en ligne (« hôte »), comme prod_sac_farine.webp.
L'image de l'hôte reste en haut à gauche (même rectangle) ; la planche est collée dessous.
Met à jour art/index.json et art/index.js (champ f et décalage de c).
Les fichiers d'origine restent dans le dépôt. Ne pas relancer sur un hôte déjà rempli
(le script s'arrête si l'hôte a déjà une planche : champ « hote » dans l'index)."""
import json, sys
from PIL import Image
R = '/home/claude/archipel-des-brumes/'
HOTES = {
 'art/finitions/port_atelier_inventeur.webp': 'art/batiments/bat_atelier_inventeur_n1_avant.webp',
 'art/finitions/port_chantier_naval.webp': 'art/batiments/bat_chantier_naval_n1_avant.webp',
 'art/finitions/port_etable.webp': 'art/batiments/bat_etable_n1_avant.webp',
 'art/finitions/port_ferme_carottes.webp': 'art/batiments/bat_ferme_carottes_mauves_n1_avant.webp',
 'art/finitions/port_kiosque_musique.webp': 'art/batiments/bat_kiosque_musique_n1_avant.webp',
 'art/finitions/port_musee_lumis.webp': 'art/batiments/bat_musee_lumis_n1_avant.webp',
 'art/finitions/port_observatoire.webp': 'art/batiments/bat_observatoire_n1_avant.webp',
 'art/finitions/port_scierie.webp': 'art/batiments/bat_scierie_n1_avant.webp',
 'art/finitions/port_serre.webp': 'art/batiments/bat_serre_n1_avant.webp',
 'art/finitions/port_tour_guet.webp': 'art/batiments/bat_tour_guet_n1_avant.webp',
 'art/finitions/port_potager.webp': 'art/port3/port_potager_n1.webp',
 'art/finitions/port_objets.webp': 'art/port3/port_bateau_peche.webp',
 'art/mondes/niveaux_ciel.webp': 'art/pieces/piece_vent.webp',
 'art/mondes/niveaux_bois.webp': 'art/pieces/piece_fleur.webp',
 'art/mondes/niveaux_feu.webp': 'art/pieces/piece_feu.webp',
 'art/mondes/niveaux_brumes.webp': 'art/pieces/piece_lune.webp',
 'art/port/port_paysage_horloge.webp': 'art/pieces/piece_glace.webp',
 'art/port/port_paysage_voiles.webp': 'art/pieces/piece_soleil.webp',
}
ix = json.load(open(R + 'art/index.json'))
im = ix['images']
fn = lambda v: v['f'] if v['f'].startswith('art/') else 'art/' + v['f']
for src, hote in HOTES.items():
    if any(fn(v) == hote and v.get('hote') for v in im.values()):
        sys.exit('déjà fait : ' + hote)
    H = Image.open(R + hote).convert('RGBA'); P = Image.open(R + src).convert('RGBA')
    oy = H.height + 4
    A = Image.new('RGBA', (max(H.width, P.width), oy + P.height), (0, 0, 0, 0))
    A.paste(H, (0, 0)); A.paste(P, (0, oy))
    n = 0
    for k, v in im.items():
        if fn(v) == hote and not v.get('c'):
            v['c'] = [0, 0, H.width, H.height]
        if fn(v) == src:
            v['f'] = hote; v['hote'] = 1
            v['c'] = [v['c'][0], v['c'][1] + oy, v['c'][2], v['c'][3]] if v.get('c') else [0, oy, P.width, P.height]
            n += 1
    A.save(R + hote, 'WEBP', quality=90, method=4)
    print(src, '->', hote, n, 'images', A.size)
json.dump(ix, open(R + 'art/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open(R + 'art/index.js', 'w').write('window.ART=' + json.dumps(ix, ensure_ascii=False, separators=(',', ':')) + ';\n')
