# L'Archipel des Lumis — feuille de route jusqu'au 4 janvier 2027

Ce fichier guide chaque séance de développement. Chaque séance démarre sans souvenir des précédentes : **tout ce qu'il faut savoir est ici**. Lis-le en entier avant de toucher au code, puis mets à jour le **Journal** en bas.

## La demande (Noël 2026)

Les retours du joueur, mot pour mot dans l'esprit :

1. Bâtiments plus écartés, parce qu'on doit pouvoir les **agrandir** en jouant. Surtout **la maison, qui peut devenir un énorme palais**.
2. Quand on touche un bâtiment : choix **Jouer** ou **Améliorer**. Tout est payant pour améliorer.
3. Palais très grand → on peut ajouter un **enclos**.
4. Palais au maximum → on peut construire des **pièces-pièges** : une **carotte mauve** à l'intérieur, la pièce se ferme quand un lapin arrive. Le piège est accroché à une **corde** qui se coupe quand le lapin mange la carotte ; le piège tombe sur lui. Le personnage va récupérer le lapin dans un **sac bien scellé** et le place dans l'**enclos**. Pour recharger, on **rachète des carottes** avec des ressources.
5. **Agrandir les îles** et construire d'autres bâtiments dessus.
6. Faire évoluer les bâtiments permet de **gérer des ressources**. Exemple : améliorer le potager fait pousser de **vrais arbres** qu'on transforme en bois.
7. **Îles plus grandes** (aujourd'hui elle paraît minuscule).
8. Quand on a une nouvelle île : **voir toutes les îles en même temps**, monter sur les bateaux, aller sur les autres îles.
9. Puis : « continue jusqu'au 4 janvier de développer le jeu de ton côté pour arriver à une version géniale. Surprends-moi, va voir les meilleurs studios et inspire-toi des mécaniques. »

Déjà corrigé le 25 décembre (voir Journal) : pose et déplacement des bâtiments et des meubles, défilement au doigt, billets du marché, fonds moins flous, déplacer la carte sans bouger le héros, héros hors cadre (nuit des lapins), perspective des frites (ombres), Lumis plus rares qui repartent, croix pour fermer les fenêtres, bouton « Retourner ».

## Inspirations (ce qu'on prend, adapté à des enfants de 6 à 12 ans)

- **Supercell — Hay Day** : chaînes de production simples (planter → récolter → transformer), tableau de commandes, un camion qui livre. Ici : 1 toucher pour récolter, pas de minuteries longues, temps compté en *parties jouées* ou en minutes de jeu, jamais en heures réelles.
- **Supercell — Clash of Clans** : chaque bâtiment a des niveaux visibles, l'amélioration change le dessin. Menu au toucher : *Jouer* / *Améliorer* avec le coût affiché.
- **Nintendo — Animal Crossing** : l'île qu'on façonne, les visiteurs qui viennent et repartent, le plaisir de décorer. Le bateau vers les autres îles.
- **Toca Boca** : on glisse les objets du doigt, sans explications ; « un bon jouet n'a pas besoin de mode d'emploi ». Tout doit marcher au doigt dès 5-6 ans.
- **King — Candy Crush** : progression sans fin, chaque île est un « niveau » ; récompenses fréquentes.
- **Pokémon** : collection des 104 Lumis (album, familles, pouvoirs).

Règles pour un jeu d'enfant : une action = un toucher ; pas de texte long ; voix (speak) pour les consignes ; jamais de pénalité dure ; pas d'achat réel, pas de pub.

## Nouvelle consigne du 26 décembre (prioritaire)

L'auteur veut une **version très aboutie début janvier**. Ses mots : « le gameplay sur mobile est trop compliqué, tu dois aussi faire des tests et améliorer ce qui ne va pas ». Il y a maintenant **6 séances par jour** (8 h 54, 11 h 54, 14 h 54, 17 h 54, 20 h 54, 23 h 54). Les dates écrites dans le plan ne comptent plus : prends l'étape suivante, dans l'ordre.

**Alterner construire et tester.** Si la dernière entrée du Journal est une séance de construction, la suivante est une séance **TEST** ; après une séance TEST, on construit. Une étape non finie se termine d'abord.

**Séance TEST** : ne rien ajouter, jouer et réparer.
1. Jouer comme un enfant de 6 ans puis de 11 ans, avec de **vrais touchers** (pas en appelant les fonctions) : nouvelle partie et tutoriel entier, poser, déplacer, améliorer, jouer 3 jeux au hasard, entrer dans la maison, décorer, trouver un Lumi, sortir de chaque écran, recharger la page.
2. Formats : téléphone debout 390×700 et petit 360×600, téléphone couché 740×360, tablette 1024×700.
3. À chaque écran : que fait l'enfant ensuite, est-ce évident sans lire ? Rien de coupé ou caché ? Touchers d'au moins 44 px ? Une sortie visible ? Moins de 3 touchers pour arriver au jeu ?
4. Noter les problèmes par gravité (bloquant, gênant, joli) dans « Problèmes connus », corriger les plus graves, retester, publier. Vérifier aussi la fluidité (images par seconde, poids).

**Règles du téléphone** : l'île d'abord, un seul gros bouton d'action à la fois, un panneau ne s'ouvre que si on le demande et se referme seul, consignes de 6 mots au plus, toucher = y aller, glisser = regarder, deux doigts = zoomer. Toute nouveauté doit d'abord être pensée pour le téléphone.

**Images** : si de nouvelles images arrivent dans le dépôt (dossier `art/` ou autre), les intégrer en priorité à la place des dessins faits par le code.

### Problèmes connus
- [ ] (gênant) Les jeux éducatifs laissent beaucoup de vide sur téléphone debout : agrandir questions et réponses, les mettre à portée du pouce.
- [ ] (gênant) Trois boutons bleus à gauche (carnet, maison, carte) se ressemblent et n'ont pas de nom : à clarifier ou regrouper.
- [ ] (gênant) Création du personnage longue sur téléphone avant de pouvoir jouer : vérifier qu'on peut passer tout de suite.
- [ ] (à vérifier) Jeux d'arcade au doigt sur téléphone : commandes, taille, le bouton Sortir qui couvre la barre du haut.

## Plan des étapes

Coche ce qui est fait. Si une étape déborde, termine-la proprement (testée, publiée) avant de passer à la suivante ; mieux vaut moins mais solide.

- [x] **A. Jouer ou Améliorer** (26 déc. matin) — Toucher un bâtiment ouvre une fenêtre avec deux gros boutons : *Jouer* (ce qui se passait avant) et *Améliorer* (niveau suivant, coût croissant affiché en ressources). Niveaux 1 à 5 pour tous les bâtiments (`G.niv = {k: niveau}`), sauvegarde migrée. Petites étoiles de niveau sous le bâtiment sur l'île. Chaque niveau donne un petit plus (ex. +1 ressource gagnée dans les jeux de ce bâtiment).
- [ ] **B. Écart et emprise** (26 déc. soir) — Chaque bâtiment réserve un **terrain** autour de lui (marge d'au moins 2 cases) pour pouvoir grandir. `canBuild`/`suggest` respectent ces terrains ; dessin léger du terrain (pointillés) en mode construction. Les bâtiments existants trop proches : proposer de les déplacer (pas de destruction).
- [ ] **C. Le palais** (27 déc.) — La maison monte jusqu'au niveau 8 : 1-2 dessins `xm3`/`xm4`, puis annexes dessinées au canvas dans le style du jeu (contour encre `LN`, couleurs du kit) : aile, tour ronde au toit conique, deuxième tour, remparts, portail, drapeaux. L'emprise grandit (2×2 → 3×3 → 4×4 → 5×5). Si pas la place, on le dit et on propose « Déplacer ».
- [ ] **D. L'enclos** (28 déc.) — Palais niveau 6+ : bouton *Ajouter un enclos* (clôture `cloture`, herbe). Il compte les lapins capturés et les montre qui sautillent.
- [ ] **E. Les pièges à lapins** (28-29 déc.) — Palais niveau 8 : construire des pièces-pièges (petite cabane ouverte, carotte mauve visible, corde qui tient une cage). La nuit des lapins (ou au hasard la nuit sur l'île), un lapin entre, mange la carotte, la corde se coupe, la cage tombe (animation). Le héros va chercher le lapin : il apparaît dans un **sac scellé** à porter (icône au-dessus du héros) jusqu'à l'enclos. Recharger = acheter des carottes mauves avec des ressources. Les lapins de l'enclos rapportent un peu de ressources chaque jour de jeu.
- [ ] **F. Les ressources qui poussent** (30 déc.) — Potager niv. 2+ : des vrais arbres poussent autour (petit, moyen, grand — en *parties jouées*). Toucher un grand arbre → le couper → bois. Moulin : blé → farine ; boulangerie : farine → pain qui se vend au marché contre des pièces. Garder 1 toucher par action, icônes au-dessus des bâtiments quand c'est prêt (comme Hay Day).
- [ ] **G. Îles plus grandes** (31 déc.) — Nouvelles îles sur une grille plus grande (environ 44×34) ; adapter `formeIle`, brume (`FOG`), cachettes (`ZH`), caméra et zoom. Zoom de départ moins éloigné sur téléphone.
- [ ] **H. Agrandir une île** (1er janv.) — Acheter des agrandissements : la mer recule en anneaux (bande de terre ajoutée sur un côté), nouvelles places pour bâtir, nouveaux bâtiments disponibles (scierie, étable, serre, quai… dessinés au canvas ou avec les images du kit).
- [ ] **I. La carte de l'archipel** (2 janv.) — Vue « mer » avec toutes les îles découvertes en miniature (dessinées depuis leur forme et leurs couleurs d'univers), un bateau à quai sur chaque île, toucher une île = traversée animée. Accessible depuis le bateau et le bouton carte.
- [ ] **J. Surprises et finition** (3 janv.) — Effets (particules, rebonds), sons, petites fêtes quand un niveau monte, saisons ou météo, idées de studios. Vérifier téléphone debout/couché et tablette.
- [ ] **K. Version finale** (4 janv.) — Tests complets, ancienne sauvegarde, résumé clair dans le Journal (ce qui a été fait, ce qui reste), publication.

## Comment travailler (à chaque séance)

1. **Récupérer le code** : appelle l'outil `add_repo` (owner `giantwo`, repo `archipel-des-brumes`, access `push`), clone dans `/home/claude/archipel-des-brumes`.
2. **Vérifier la version en ligne** : l'artifact `4c567f58-d8f9-48e0-8240-37651b0eca6e` (titre « L'Archipel des Lumis », public). `get_artifact` donne la version. Compare `index.html` de l'artifact (`read_file` avec `paths`) avec celui du dépôt (sha256) : si l'artifact est plus récent (une autre conversation a pu le changer), repars de lui et garde ses changements.
3. **Coder** dans `index.html` (tout le jeu est dans un seul `<script>` en bloc `{…}` ; les sections commencent par `/* ---------- nom ---------- */`). Images : `kit2.js` (`KIT`, `KM` tailles), `maison2.js`, `arcade2.js`, `lumis3.js`, dossiers `cartes/`, `ui/`.
4. **Ne jamais casser une sauvegarde** : `fresh()` donne les valeurs par défaut, `G=Object.assign(fresh(),s)` au chargement ; ajouter des champs avec une valeur par défaut, migrer dans `load`/démarrage.
5. **Tester** dans un navigateur sans écran (Chrome est installé : `/usr/bin/google-chrome`, Python `playwright`). Fais une **copie de test** du dossier et ajoute-y seulement `window.__d=c=>eval(c);` juste après `let REAL=null,G=fresh(),son=true;` pour piloter le jeu (ex. `__d('setTool(104)')`). L'adresse `index.html#test` expose aussi `window.__t`. Teste au format téléphone (390×760, `has_touch`) et tablette (1024×700). Regarde les captures. Vérifie la console (aucune erreur).
6. **Publier** : `publish_files` sur le slug ci-dessus, `base_version` = version lue, `shared_live: "public"`, `artifact_title: "L'Archipel des Lumis"`, seulement les fichiers changés. En cas de conflit (409), relis la version en ligne, refais tes changements par-dessus.
7. **Envoyer sur GitHub** : commit clair en français sur `main`, `git -c push.negotiate=true push origin main`, avec la ligne `Co-Authored-By: Claude <noreply@anthropic.com>`.
8. **Journal** : ajoute une entrée datée ci-dessous (ce qui est fait, testé, ce qui reste), coche le plan, commit.
9. Envoie un court message de fin (SendUserMessage) : ce qui a changé aujourd'hui, en français simple, 3 à 6 lignes.

## Repères dans le code

- État et sauvegarde : section `état et sauvegarde` (`fresh`, `save`, clé `brumes3`).
- Carte de l'île : section `carte` (`W,H,M`, `formeIle`, `peuple`, `ileData`, `FOG`, `ZH`, `HID`, `NPC`) ; dessin du sol `paintGround` ; moteur `draw`, objets `paint`.
- Bâtiments : `BAT` (nom, taille `w,h`, coût, image), `batD`, `lv`, `canBuild`, `suggest`, `place`, `finish`, `conf`, `cards`, `setTool`, `porte`, `relier`, urbanisme `urbanise`.
- Toucher un bâtiment : objet `TALK` (`bat:` → `borne`, `jeu`, `eduB`, `maison`).
- Maison : `chambre(rid)` (pièce 7×6, `MEU` meubles, `deco` mode décorer), `planM`, refuges des Lumis.
- Lumis : `LUM` (104), `G.lum`, visiteurs `visiteur`/`visTemps`, album.
- Nuit et lapins : `tempsNuit`, `defense` (jeu d'arcade), `abimer`.
- Archipel : `nIles`, `partir`, `traversee`, `voyage` (bateau de Gust, objet `voile`).
- Jeux éducatifs : `PB.*`, `question`, `ordre`, `filets`, `prochain` ; module « plus de variété » (conjugaison `conj`, `calcPlus`, `PB.probleme`, `PB.nombres`).
- Arcade : `scene(titre,aide,o)` (base commune), `JEU`, `borne`.
- Dessins au canvas : `pl` (polygone), `ln` (ligne), `el` (ellipse), `rr` (rectangle arrondi), `box` (boîte iso), `kimg(c,clé,x,y,échelle)`, `I(x,y,z)` (projection iso : `[(x-y)*48,(x+y)*24-z]`), encre `LN`.

## Journal

### 26 décembre 2026 (9 h 30) — jeu simplifié sur téléphone
- Constat : sur téléphone, la barre de construction et les boutons couvraient plus de la moitié de l'île ; en mode couché, « Jouer » sortait de l'écran et les panneaux se chevauchaient.
- Fait (`TEL` = largeur ≤ 600 ou hauteur ≤ 500, fonction `plie()`, état `barO`) : barre fermée par défaut, un gros bouton **Construire** (`bCons`) l'ouvre ; elle disparaît pendant la pose (seuls Annuler / Retourner / Construire restent) ; **✓ Fini** pour décorer ; toucher la carte ferme la barre. Zoom + et − et son retirés de l'écran (pincer pour zoomer ; le son est dans Réglages). Fenêtre d'un bâtiment sur deux colonnes en mode couché. Au doigt : toucher = y aller, glisser = regarder (le « suivre le doigt » ne reste qu'à la souris).
- Testé : pose de la maison du tutoriel au doigt, construction, annulation, décor, réglages, sur téléphone debout, couché et tablette, sans erreur. Prochaine séance : étape B.

### 26 décembre 2026 (matin) — étape A
- Fait : toucher un bâtiment (après le tutoriel, `G.m>=8`, et s'il n'est pas abîmé) ouvre `menuBat(k)` : étoiles du niveau, « Niveau N sur 5 », ce que le niveau apporte, gros boutons **Jouer** (ou **Entrer** pour la maison), **Améliorer** (bouton doré avec le coût) et Sortir. Pendant le tutoriel et pour un bâtiment abîmé : comportement d'avant (`bat0`).
- Le niveau est rangé **dans le bâtiment** (`G.bat[i].nv`, absent = 1) : chaque île garde ses niveaux, les anciennes sauvegardes chargent sans migration. Fonctions : `nivB(k)`, `nivMax(k)` (5 pour tous ; l'étape C la passera à 8 pour la maison), `coutNiv(k)` (monte à chaque niveau, ressources à 0 ajoutées à partir du niveau 3), `peutNiv`, `plusNiv`, `ameliorer(k)` (passe par `achat`, donc « Il te manque… Gagner du bois » si pas assez).
- Petits plus : jeux pour apprendre (potager, boulangerie, école, livres) +1 ressource par niveau au-dessus de 1 (`CB` = bâtiment en cours, lu dans `gagneF`) ; jeux d'arcade (marché, friterie, moulin, phare, beffroi) bonus de +1 par niveau dans la ressource payée (`PAYI`, lu dans `finJeu`, ligne « Bonus du niveau ») ; maison : le coffre donne 1+niveau au lieu de 2. `jeu()` remet `CB` à zéro pour ne pas donner un bonus par erreur.
- Sur l'île : pastille d'étoiles sous chaque bâtiment (dessinée après tous les objets, liste `BADG`) et flèche verte qui bouge quand on peut l'améliorer (comme Clash of Clans). Amélioration = petite animation de chantier (`born`), fanfare, Basile annonce le niveau.
- Testé (Chrome sans écran, téléphone 390×760 tactile et tablette 1024×700) : ancienne sauvegarde sans `nv`, menu, amélioration payée, manque de ressources, niveau max, bonus potager (+1 à niv. 2) et beffroi (+2 à niv. 3), vrai toucher au doigt sur le potager, aucune erreur console. Corrigé pendant le test : la classe `or` existait déjà sur la carte « Jouer » du menu (renommée `amel`), titre trop long sous la croix.
- Reste à faire : étape B (terrain autour des bâtiments). Idée : les dessins des bâtiments ne changent pas encore avec le niveau (seulement les étoiles) ; à faire avec le palais (C) et pourquoi pas une petite variante pour les autres en J.

### 25 décembre 2026
- Corrigé : pose des bâtiments (on peut **glisser** le bâtiment fantôme, bouton **✕ Annuler** toujours visible, les messages ne cachent plus les boutons), bouton **↔ Retourner** (les dessins n'existent que d'un côté : on les retourne en miroir).
- Corrigé : meubles de la maison (le dessin de la pièce ne se mettait pas à la bonne taille quand la barre du bas changeait : les touchers tombaient à côté). Objets plus faciles à attraper. Boutons Retourner/Ranger/OK en haut, ils ne cachent plus les objets.
- Corrigé : les rangées d'objets se font glisser au doigt partout (maison, cartes de construction).
- Marché : tous les billets sont toujours proposés.
- Fonds des jeux redessinés plus nets (agrandis et accentués).
- On peut **glisser la carte pour regarder** sans que le personnage bouge (garder le doigt posé sans bouger = le personnage suit le doigt, comme avant).
- Nuit des lapins : de la place au-dessus du plateau, le héros ne sort plus du cadre. Livres : idem.
- Frites : ombres et bords de chemin pour mieux sentir la profondeur.
- Lumis visiteurs : plus rares, un minuteur rond au-dessus d'eux ; s'ils ne sont pas récupérés en 2 minutes de jeu, ils repartent.
- Fenêtres : une croix ✕ pour fermer.
