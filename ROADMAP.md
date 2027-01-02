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

**Images** : l'auteur a livré 325 images le 26 décembre, dans `art/` (WebP, 27 Mo). **Les utiliser partout à la place des dessins faits par le code.** Voir « Les images » ci-dessous.

### Tout doit être progressif et accompagné (demande du 26 décembre, 14 h 41, PRIORITAIRE)
Mots de l'auteur : « toutes les informations doivent être progressives. Chaque fois qu'il y a quelque chose de nouveau dans le jeu, ça doit être expliqué. Les premières fois, l'enfant doit être accompagné et après, il sait comment ça marche et il le fait tout seul. Au début, c'est très simple et la complexité évolue au fur et à mesure. »
- Une seule nouveauté à la fois. Rien n'apparaît (bouton, flèche, compteur) avant sa leçon.
- 1re fois : fenêtre « Nouveau ! » courte et lue à voix haute, caméra sur l'objet, flèche jaune jusqu'au bout du geste. 2e fois : flèche et but seulement. Ensuite : plus rien.
- **Toute nouvelle fonction doit venir avec sa leçon.** Une ancienne partie ne reçoit pas les leçons de ce qu'elle utilise déjà.
- **Fait le 26 décembre à 15 h** (`LECONS`, `lecFini`, `calme`, `lecMontre`, `lecDeja`, `connu`) : voir le Journal. Les séances peuvent de nouveau y toucher. **Jeux d'arcade : fait le 26 déc. à 15 h 45** (`guideN`, `flecheG`, options `gk`, `gd`, `gt`, `guide` de `scene`). Fait aussi pour les jeux d'arcade, la maison, les filets, les lettres et les phrases.

### Les images (`art/`)
- `art/index.json` : `images[id]` = `f` (chemin), `w`,`h`, `p` (point d'appui au sol, en px), `c` (cadre utile x,y,l,h), `e` (emprise en cases proposée), `fr` (nombre d'images d'une animation), plus `nom` et `role` pour les mondes. `mondes[]` = les six mondes dans l'ordre du jeu (`famIle` 0 à 5 : lagon, glaces, ciel, bois, feu, brumes) avec nom, couleurs, description, monument, position sur la carte.
- Dossiers : `corrections` (vues arrière du niveau 1, fonds, jeu des frites, sols), `palais` (maison niveaux 3 à 8, enclos, pièges, lapins), `niveaux` (niveaux des 9 autres bâtiments, chantiers), `ressources`, `interface` (icônes, étoiles, ruban, 9 animations), `iles` (sols, décors et bords par univers, carte, bateaux), `personnages` (outils, lapins, portraits), `arcade`, `batiments` (10 nouveaux, niveau 1), `mondes` (12 images par monde, 6 grands paysages `scene_*`, `carte_mondes`).
- Poser une image : aligner `p` sur le sol au centre de l'emprise ; régler l'échelle pour que la largeur utile `c[2]` couvre l'emprise ; tous les niveaux d'un même bâtiment gardent la même échelle par case, sinon il semble rétrécir. Les vues arrière sont des illustrations, pas des rotations exactes.
- **Ne jamais tout charger au démarrage** : charger à la demande (île visible, écran ouvert), libérer les paysages quittés, garder l'ancien dessin tant que l'image n'est pas prête ou si elle manque. Viser moins de 4 Mo de plus au premier écran sur téléphone.
- Publier : ajouter les fichiers de `art/` utilisés avec `as` = le même chemin `art/...` (256 fichiers et 64 Mo au plus par appel, donc en deux appels si besoin). `art/index.js` (même contenu que `index.json`, chargé par la page) et 124 images sont en ligne depuis le 26 décembre 10 h 25. **Toute nouvelle image utilisée doit être publiée avec le code**, sinon elle manque en ligne alors qu'elle marche en test : vérifier avec `list_files`.
- Outils dans le code (section « les images du dossier art/ ») : `aim(id)` rend la clé `'@'+id` utilisable avec `kimg`, `fit`, `pic`, `pied`, `mid`, `plein` quand l'image est prête, sinon `null` et la charge (toujours prévoir l'ancien dessin en secours) ; `aimP(id)` = promesse ; `avecArt([ids],f)` attend puis lance un écran ; `imgB(k,niveau,dos)`, `taiB`, `desB` = bâtiments ; `fxA(id,x,y,taille,durée)` = animations ; `motU` = sol d'univers en motif ; `UNI` = les six univers ; `portD` = portraits ; `JART` = images de chaque jeu d'arcade.

### Les six mondes (demande du 26 décembre)
Mots de l'auteur : « chaque monde doit nécessiter un voyage lointain, mais chaque monde doit pouvoir aussi s'agrandir et évoluer ».

- **Un monde n'est pas un niveau qu'on finit et qu'on quitte** : c'est un village complet, qui garde tout et continue de grandir quand on y revient.
- **Le voyage lointain** : depuis le port, avec un véhicule propre à chaque monde. Première fois : (1) préparer le véhicule avec des ressources, dont une venue du monde précédent ; (2) une vraie traversée en 3 étapes courtes, avec un petit jeu ou une question à chacune, sans échec possible (on réessaie) ; (3) une arrivée en grand, avec le paysage `scene_<monde>`. Ensuite, l'aller-retour est rapide et gratuit : jamais de corvée pour l'enfant.
- **S'agrandir** : chaque monde commence petit (une clairière) et s'ouvre par zones : 1 au départ, 4 à acheter, avec ponts (`world_*_pont`), nouvelles places, cachettes de Lumis et décors.
- **Évoluer** : bâtiments propres au monde (maison, atelier, académie, producteur), chacun à améliorer ; un **monument** qu'on construit par étapes et qui donne le niveau du monde (1 à 5). Le monde change à vue d'œil : plus de lumières, d'habitants, de Lumis et de décors.
- **Des ressources propres** : un matériau et une énergie par monde (`world_*_materiau`, `world_*_energie`), produits sur place, utiles ailleurs (palais, monuments, véhicules suivants). Garder l'affichage simple : seulement les ressources du monde où l'on est, plus les pièces.
- **Un jeu pour apprendre par académie**, avec un thème dominant par monde (à choisir), toujours dans l'année de l'enfant.
- **Toujours quelque chose à faire** : après les six mondes, les zones, niveaux et monuments continuent ; pas de fin sèche.
- **Sauvegardes** : les îles 1 à 6 déjà commencées (`G.iles`, `G.ile`) deviennent les six mondes avec leurs bâtiments ; les îles 7 et plus restent visitables. Ne rien effacer.

### Problèmes connus
- [ ] (gênant, signalé par l'auteur le 30 déc.) **Jeu lourd sur téléphone** (« ça buggait en 5G »). Mesuré (téléphone moyen simulé : 15 Mbit/s, processeur 4× plus lent, partie de visite) : 28,7 Mo et 28 s avant de jouer. Allégé le 30 déc. : 22,7 Mo et 23 s ; 14,4 → 10,6 Mo à l'écran titre. Reste lourd : `kit2.js` (4,9 Mo) et `lumis3.js` (2,8 Mo) sont des images en base64 toutes décodées au démarrage (environ 100 Mo de mémoire), et le sol de l'île est un dessin de 10 millions de points repeint à chaque lot d'images. Le 30 déc. midi : les dessins des 100 Lumis (`lumis3.js`, 2,8 Mo) ne bloquent plus l'écran titre, ils arrivent pendant le titre (`luB`, `LUOK`) ; « Un instant… » seulement si l'enfant touche Jouer avant (`go2` dans `start`). Mesuré : titre 7,0 → 5,4 s et 9,8 → 6,9 Mo. Le 30 déc. 18 h : les anciens dessins des bâtiments du village dans `kit2.js` (`bpot`, `bbou`, `bliv`, `beco`, `bpha`, `bmar`, `bfri`, `xw4`, `xf3`), qui ne servent plus qu'en secours pendant que les images de `art/` arrivent (mesuré : jamais dessinés après les 10 premières secondes en quatre parties), réduits à 1,6 fois leur taille d'affichage (`outils/alleger_kits.py`) : `kit2.js` 4,9 → 4,4 Mo, mémoire des images du kit 78 → 67 Mo. Pas touché aux images des jeux pour apprendre (`xm3`, `xw3`, caisse, bouée…), aux habitants ni au paysage du titre. Reste `kit2.js` ; prochaine étape possible : sortir ses images en fichiers chargés à la demande (à décider avec l'auteur, limite de 512 fichiers).
- [ ] (gênant, prioritaire pour l'auteur) « pas aussi fantastique que dans les art kits » : à chaque étape, comparer la capture du jeu avec les `scene_*` et réduire l'écart (décors riches, lumière, profondeur, monuments visibles). Dans les mondes, les bâtiments du village jurent encore avec le décor : à remplacer avec M3 et M4.
- [ ] (à vérifier) Tablette en double résolution avec les quatre terres achetées : 43 images par seconde en test, contre 60 sur téléphone.
- [x] (gênant) Jeux éducatifs sur téléphone : corrigé le 26 déc. 12 h (classe `qz` : tout tient sur l'écran, réponses en bas, mode couché en deux colonnes).
- [x] (joli) Ponton : texte plus petit sur les planches très courtes (27 déc. 0 h).
- [x] (joli) Bouton flottant : Entrer, Jouer, Voir, Prendre ou Réparer selon le cas (26 déc. 16 h).
- [x] (gênant) Jeux d'arcade : choisir la ressource. Corrigé le 26 déc. 15 h 30 : un seul gros bouton « Jouer » qui paie avec la ressource la plus abondante, les autres en petit dessous. Il reste 3 touchers (bâtiment, Jouer du menu, Jouer) : pour en gagner un, le bouton Jouer de `menuBat` pourrait payer directement.
- [x] (gênant) Bâtiments collés : Réglages, « Espacer les bâtiments », avec retour en arrière (26 déc.).
- [x] (joli) Étoiles de niveau plus grandes quand on dézoome (26 déc.).
- [ ] (à décider avec l'auteur) Quatre jeux d'arcade ont reçu de beaux décors mais ne sont plus jouables (récolte, pains sauteurs, cubes, livres), remplacés par des jeux pour apprendre. Ne pas les remettre sans son accord.
- [x] (gênant) Trois boutons bleus à gauche : ils portent maintenant un nom (Lumis, Menu, Jeux). Le bouton Menu garde une icône de maison, à changer si une icône de menu arrive.
- [x] (joli) Création du personnage : bouton « Jouer tout de suite ▶ » dès l'onglet Tête (sous les couleurs ; en téléphone couché, sous le prénom). Fait le 27 déc. 9 h.
- [x] (gênant) Création du personnage : couleurs de peau, pantalons et chaussures cachés sous les boutons sur petit téléphone ; en couché, cases énormes et onglet Ami écrasé. Corrigé le 27 déc. 0 h : tout tient sans défiler en 360×600, 390×700, 740×360 et 640×360 (tablette : 13 px de trop sur Habits, sans gêne).
- [x] (à vérifier) Jeux d'arcade au doigt sur téléphone : vérifié le 26 déc. 15 h 30 (les six jeux, quatre formats). Bouton Sortir réduit dans la barre ; minuteur des fantômes et jauge des frites qui ne passent plus dessous ; fenêtres de paiement et de fin qui tiennent en mode couché.
- [x] (gênant) Nuit des lapins : « Sortir » demande confirmation et n'abîme plus rien (26 déc. 16 h).
- [x] (gênant) Caisses en 1re et 2e : 5 colonnes, 3 ou 4 rangées, plus lent, et Basile fait de la place deux fois (26 déc. 16 h).
- [x] (gênant) Palais qui cache un bâtiment : `cacheP`, `caches` ; évité à l'agrandissement et à la pose, réparé par « Espacer les bâtiments » (26 déc. 16 h).
- [x] (joli) Fantômes : au doigt, la lanterne flotte 52 px au-dessus du doigt (`OD`), la flèche guide montre où poser le doigt (27 déc. 0 h).
- [x] (gênant) Maison, 1re visite : après avoir posé le nid du Lumi, la flèche courait vers une autre place et rien ne montrait « OK ». Corrigé le 26 déc. 17 h 54 : « Bien ! Touche OK. » et flèche sur OK (`pose0`).
- [x] (gênant) Lapin dans le sac perdu au rechargement (une vieille migration effaçait `G.sac`). Corrigé le 26 déc. 17 h 54.
- [x] (joli) Tas de bois dessiné sur le palais (bois à ramasser resté sous un bâtiment). Corrigé : ramassé tout seul dans `restat` (+1 bois chacun).
- [x] (joli) Ancienne partie avancée sans `G.br` : fenêtre « La brume cache l'île » à chaque chargement. Corrigé (rien si `G.m>=8`).
- [x] (gênant) Maison en téléphone couché : pièce petite (210 px) et, en mode Décorer, presque invisible sous le catalogue. Corrigé le 27 déc. 0 h : Plan et Décorer à droite, pièce sur toute la hauteur (environ 320 px) ; en Décorer, pièce à gauche et catalogue en colonne à droite ; plan de la maison avec les sept pièces sur une ligne.
- [x] (joli) Tablette : la barre de construction ouverte au départ cachait le bas de l'île. Corrigé le 26 déc. 21 h : fermée au départ sur tout écran tactile (`PLI`), bouton Construire.
- [x] (gênant) Marché, essai guidé : la pièce de 2 € brillait encore après l'avoir donnée (l'enfant retouchait 2 € : « Trop ! »). Corrigé le 26 déc. 21 h (`mh`).
- [x] (bloquant en couché) Flèche vers un but hors écran : en téléphone couché, elle montrait la mauvaise direction. Corrigé le 26 déc. 21 h ; elle ne se met plus sous les boutons de gauche.
- [x] (gênant) Tutoriel : rien ne montrait Construire pendant la pose, ni l'herbe pour les fleurs ; le Lumi caché était hors de l'écran. Corrigé le 26 déc. 21 h (flèches, `montreT`).
- [x] (gênant) Après le tutoriel, « Choisis un bâtiment ! » sans aide ; puis « Le plan » sans essai guidé. Corrigé le 26 déc. 21 h : flèche pour les deux premiers bâtiments, plan en pointillés les deux premières fois (`G.qa.plan`).
- [x] (gênant en couché) Fenêtre « Il te manque » : bouton coupé en bas en 740×360 ; compteurs cachés par la consigne. Corrigé le 26 déc. 21 h.
- [ ] (joli) Téléphone couché très étroit (640×360) : consigne un peu plus petite (27 déc.), elle passe encore sur deux lignes ; les boutons de gauche restent sous la barre (tout est visible).
- [x] (gênant en couché) Bulle de Basile : elle cachait une large bande au milieu de l'île. Plus petite en couché depuis le 27 déc. 0 h (68 px de haut au lieu de 86, portrait réduit).
- [x] (joli) Jeux pour apprendre dans les mondes : leurs fonds étaient ceux du Port. Corrigé le 31 déc. 18 h : paysage du monde (`scene_<monde>`, déjà en ligne) sous un voile bleu (dans `screen`, `sm`) ; le ponton (`d0`, planches sur l'eau) et les jeux d'arcade gardent leur décor ; îles lointaines : Port. La question 1 (jeux propres aux mondes) reste ouverte.
- [x] (joli) Bouton flottant « Entrer » parfois posé sur la barre de construction ouverte (tablette). Corrigé le 27 déc. 9 h : jamais plus bas que le haut de la barre (`actB`).
- [x] (gênant) Tutoriel : après la pose de la maison, la caméra part montrer la brume ; un toucher sur Maïté ou le marché pendant ce vol ouvrait la maison. Corrigé le 27 déc. 9 h : un toucher pendant ce vol (`vol.z`) ramène la caméra, sans rien ouvrir ; et le but de la flèche (personnage, Lumi) passe avant un bâtiment dessiné devant lui (pas pour un bâtiment, sinon le palais prendrait les touchers des voisins).
- [ ] (joli) Les couleurs de cheveux et de peau de la création font 36 px sur téléphone (moins que 44) ; elles restent faciles à toucher, à surveiller Essayé le 1er janv. 18 h : agrandir la zone de toucher par un `::after` ne marche pas (Chrome ne touche pas ce qui dépasse d'un `<button>`) ; les grossir ferait passer une rangée de 7 à la ligne en 360 px. Laissé ainsi.
- [x] (joli) Un bâtiment caché derrière la jauge de brume (haut de l'écran) : le toucher ouvrait l'explication de la brume. Corrigé le 2 janv. 0 h : si un bâtiment est sous le doigt, le toucher de la jauge lui est passé (même règle que `hitO`, dans `$('jbr').onclick`) ; sinon l'explication comme avant. Vérifié : palais sous la jauge en 390×700, 360×600, 1024×700 → fenêtre de la maison ; jauge sur l'herbe → « La brume cache l'île ! » (la jauge est cachée en couché).
- [ ] (joli) La barque : les couloirs n'ont pas d'indice qui brille à l'essai (la consigne « Touche le 5 ! » suffit, à surveiller).
- [ ] (à décider avec l'auteur) Jouer depuis un bâtiment = 3 touchers (bâtiment, Jouer, Jouer avec le prix) ; l'écran du milieu montre le jeu et son prix.
- [x] (bloquant) Tutoriel, pose de la maison : un toucher à côté posait la maison au bord de l'eau (« Pas de place ici ») et la flèche restait sur Construire, éteint. Corrigé le 27 déc. 12 h : la flèche montre une bonne place sur l'herbe (`suggest`), puis Construire ; aussi pour les deux premiers bâtiments après le tutoriel.
- [x] (gênant) Après le tutoriel, rien à payer : « Choisis un bâtiment ! » sans issue. Corrigé : « Gagne des trésors ! Touche Jouer. » et flèche sur Jouer.
- [x] (gênant) Deux consignes en même temps : « Entre dans ta maison ! » et Basile « Touche Construire… ». Construire n'arrive qu'après la première visite de la maison (`NAVQ.bCons`).
- [x] (gênant) Grotte aux cristaux cachée sous un bâtiment (étable dans la partie de visite) et qui prenait ses touchers. Corrigé : elle change de rive (`GROC`, `groP`), cachée seulement si toutes ses places sont prises.
- [x] (gênant) Kiosque collé au palais : le toucher ouvrait la maison. Corrigé : champ et kiosque jamais derrière un bâtiment (`cach`), l'objet touché passe avant son voisin (`vise`). Blé pas mûr : Basile le dit tout de suite.
- [x] (gênant) Plan de la maison sur téléphone debout : la 3e rangée (Brumes) hors de l'écran. Corrigé : quatre colonnes, tout tient en 360×600.
- [x] (joli) Bouton flottant « Jouer » sur le bateau : devient « Voyager ».
- [x] (joli) « On joue où ? » (bouton Jouer) : fond uni, sans décor. Corrigé le 28 déc. 9 h : paysage de l'île où l'on est (`port_paysage` au Port, `scene_<monde>` dans les mondes, déjà en ligne).
- [ ] (joli) Le kiosque est à côté du grand bateau : toucher l'un ou l'autre ouvre la même carte (le bateau, devant, prend le toucher).
- [x] (gênant, tablette basse) Jeux pour apprendre en 1024×600 et 1180×640 : planches du ponton et pièces du marché coupées en bas (jusqu'à 105 px). Corrigé le 27 déc. 15 h : si un écran pour apprendre dépasse, il est réduit juste ce qu'il faut (`#in` `zoom`, 80 % au plus sur téléphone, 72 % ailleurs) ; aussi le 5 c du marché en 360×600.
- [x] (gênant, tablette basse) Fenêtre d'un bâtiment en 1024×600 : Améliorer à moitié caché, Sortir hors du cadre. Corrigé : dessin à gauche, boutons sur une ligne (hauteur 501 à 660 px, ✕ pour fermer).
- [x] (gênant) Anciennes parties rangées : la fenêtre « Île agrandie ! » attendait que tous les Lumis soient logés (jamais dans la partie de visite). Elle vient maintenant dès que l'île est calme.
- [x] (joli) « Le plan » : « Périmètre » et « : 16 m » coupés sur deux lignes (espaces insécables).
- [ ] (à vérifier sur un vrai téléphone) Ouvrir la pose d'un bâtiment repeint tout le sol (la caméra recule) : 0,25 s en test sur téléphone simulé, 0,5 s en tablette. Peut se sentir sur un vieux téléphone.
- [x] (joli) Pose : si l'enfant glisse le bâtiment sous la brume, il disparaissait sous les nuages. Corrigé le 2 janv. midi : s'il touche une zone de brume encore là (sur terre ou sur la mer), il est redessiné par-dessus les nuages, un peu transparent (dans `draw`, juste après la brume) ; la flèche et « Touche sous la flèche » le ramènent comme avant. Vérifié au doigt en 390×700, 740×360, 1024×700.
- [x] (gênant) Flèche au bord de l'écran (but hors de vue) : la toucher ne faisait rien, et toucher la brume dans sa direction non plus (« Construis pour chasser la brume ! ») ; le robot restait bloqué sur « Entre dans ta maison ! » après le tutoriel. Corrigé le 27 déc. 18 h : toucher la flèche du bord = y aller (`flB`).
- [x] (gênant en couché) Cette flèche du bord passait sous la consigne du haut (« Kartié cherche un lit ! »). Corrigé : jamais plus haut que le bas de `#goal` (`goalB`).
- [x] (gênant) « Kartié n'a pas encore de lit » : un visiteur arrivait juste après, la caméra et la flèche partaient vers lui. Corrigé : pas de visiteur pendant 2 minutes après cette fenêtre tant qu'un Lumi n'a pas de lit (`litT`).
- [x] (gênant) Tutoriel, « Qui se cache là ? » : le bouton Jouer apparaissait avec Basile « Touche Jouer pour gagner des trésors ! » et brillait ; deux consignes, et l'enfant (le robot aussi) partait au marché. Corrigé le 27 déc. 18 h : Jouer n'arrive qu'à la fin du tutoriel (`NAVQ.bJeu`), avec sa présentation, en même temps que « Gagne des trésors ! Touche Jouer. ».
- [x] (joli) Ponton (6e, couché) et marché (couché) : « 0,05 m », « 100 m », « 1 € » débordaient des planches et des pièces courtes. Corrigé : texte réduit jusqu'à 11 px, puis sans l'unité (`fitT`) ; la largeur ne change pas.
- [ ] (joli) Déplacer un bâtiment sur téléphone : la caméra recule beaucoup (zoom 0,31), le bâtiment déplacé est petit. Voulu (zones jaunes visibles), à surveiller.
- [x] (joli) Préparer le bateau : rien ne brillait pour dire quoi toucher ; « Un cadeau ✓ » avait sa coche sur la même ligne. Corrigé le 27 déc. 21 h : la première chose qu'on peut payer brille (sinon la première qui manque) ; une case faite est crème avec une grande coche verte (avant : grise, comme interdite) ; en téléphone couché, cases moins hautes, « Plus tard » n'est plus coupé en bas.
- [x] (gênant) Lettres, phrases, filets : sortir d'un jeu puis en rouvrir un dans les 8 secondes faisait briller une **mauvaise** réponse (l'aide de l'ancien écran tombait sur le nouveau) ; l'enfant touchait ce qui brille et entendait « Pas celui-là ». Corrigé le 27 déc. 21 h : l'aide ne vise que son propre écran.
- [ ] (joli) Toucher la brume ne fait pas marcher le héros (Basile dit « Construis pour chasser la brume ! »). Depuis le 27 déc. 18 h, la flèche du bord suffit pour aller au but.
- [x] (joli) Boutons des fenêtres : « Montre-moi ! » coupé en deux (« ! » seul en dessous) en 360 px ; en couché, « Gagner des coquillages » coupé au bord. Corrigé le 28 déc. 0 h (`boite`) : espace insécable avant « ! » et « ? », un bouton court reste sur une ligne si la place suffit, un mot trop long rapetisse (13 px au plus petit).
- [x] (joli) La fenêtre « … n'a pas encore de lit » pouvait s'ouvrir pendant le chargement de la maison (« Entre dans ta maison » alors qu'on y entre). Corrigé : rien pendant `#charge` (aussi pour les leçons, `calme`).
- [x] (joli) En couché, les icônes des boutons « Gagner du bois… » (fenêtre « Il te manque ») écrasées. Revu le 1er janv. midi : elles font 30 px en 740×360 et 640×360 (corrigé entre-temps).
- [x] (joli) En couché, la consigne du haut (deux lignes) cache le haut du bâtiment qui est juste au-dessus du héros : le toucher à cet endroit ne l'ouvre pas. Corrigé le 29 déc. midi : la consigne n'a pas d'action, elle laisse passer les touchers (`#goal` `pointer-events:none`).
- [x] (joli) Refuges des mondes : derrière la pièce, le fond était celui du Port. Corrigé le 31 déc. 0 h : chaque refuge montre le paysage de son monde (`scene_<monde>`, déjà en ligne) sous un voile bleu plus léger (dans `chambre`, après `screen`) ; la maison du Port garde `port_paysage`.
- [x] (gênant) Partie chargée avec un Lumi sans lit : un visiteur arrivait avant la fenêtre « … n'a pas encore de lit » (Basile « Va vite le chercher ! » sous la consigne « Entre dans ta maison »). Corrigé le 28 déc. 9 h : pas de visiteur tant que cette fenêtre n'a pas été montrée (`visiteur`).
- [x] (gênant) Dans un monde, le voilier du ponton (13,21) cachait la moitié d'un bâtiment posé juste derrière (champignon des Bois Clairs dans la partie de visite) : toucher le milieu du bâtiment ouvrait la carte, surtout quand le but était le bateau. Corrigé le 28 déc. midi : le voilier ne prend que les touchers sur sa coque (70 px au-dessus de son pied) quand un bâtiment est touché derrière lui.
- [x] (gênant) Lumi sans lit : après « Montre-moi ! », la fenêtre de la maison s'ouvrait sans rien montrer. Corrigé le 28 déc. midi : la flèche montre « Entrer » (`lA`).
- [x] (joli) Marché en téléphone couché : si l'enfant met beaucoup de petites pièces dans la barre, leurs textes se serraient (« 1 50 c »). Corrigé le 1er janv. 18 h : une pièce trop étroite pour son texte entier (même réduit à 11 px) reste une case jaune sans texte, au lieu d'un nombre sans unité collé au voisin (dans `bar` de `marche`) ; le prix et « ? » gardent leur texte.
- [ ] (joli) Une leçon (« Nouveau ! ») peut s'ouvrir par-dessus l'écran d'une maison si elle a été décidée juste avant d'entrer (vu une fois en test, en ouvrant un refuge par le code). Fenêtre normale, sans blocage.
- [x] (gênant en couché) La « flèche du bord » se dessinait presque au milieu de l'écran (peu de hauteur entre la consigne et les boutons), sur un bâtiment : en 568×320, toucher le potager menait à la maison. Corrigé le 1er janv. midi : en téléphone couché (moins de 500 px de haut), la flèche se pose au bord le plus proche du but (dans `draw`, avant le calcul sur le rayon) ; debout et tablette inchangés.
- [x] (joli) Potager, « 9 tomates et encore 9 » : chaque groupe passait à la ligne (8 + 1). Corrigé le 1er janv. midi : rangées égales (9 = 5 + 4, 10 = 5 + 5, 18 = 6 + 6 + 6 ; `tas`).
- [x] (gênant, 568×320 et 640×360) Questions avec dessin : la question était cachée sous le dessin, il fallait faire défiler la carte (« Quelle heure dans 30 min ? » sous l'horloge, « Combien en tout ? » sous deux tas de 9, texte à lire trop long). Corrigé le 1er janv. midi : si la carte défile, dessins (`canvas`, horloges et parts `svg.pic`) puis texte à lire rapetissent juste ce qu'il faut (texte jusqu'à 14 px ; dans `question`). Vérifié : tous les `PB` à dessin, six années, trois fois chacun, en 740×360, 640×360, 568×320, 360×600 : plus aucune carte qui défile (reste 2 px une fois en 568×320).
- [x] (joli) En couché, le héros est vers le haut de l'écran : un bâtiment juste derrière lui passe sous la consigne et son toucher prend la consigne (vu avec la scierie). Corrigé avec le cas plus haut (29 déc. midi).
- [x] (gênant, en ligne seulement) Bulles du potager (pommes, carottes, citrouille), blé porté et bulle du champ : leurs images n'étaient pas en ligne (limite de 512 fichiers). Corrigé le 28 déc. 21 h : rangées avec les planches dans la planche `art/ressources/prod_sac_farine.webp` (agrandie, la farine garde sa place). Restent hors ligne : les éléments des quatre jeux d'arcade retirés.
- [x] (bloquant en couché) Tutoriel, « Qui se cache là ? » : en 740×360 et 640×360, la flèche du bord se dessinait sur le marché ; la toucher ouvrait le marché au lieu d'aller au Lumi (les robots restaient bloqués à chaque fois). Corrigé le 29 déc. 0 h : la flèche du bord passe avant tout ce qui est dessous.
- [x] (gênant) Leçon « Coupe un arbre » proposée avec 40 bois ou plus (ou sans coupe disponible) : l'enfant touchait l'arbre et Basile disait « réserve pleine », la flèche restait. Corrigé le 29 déc. 0 h : la leçon attend qu'on puisse vraiment couper.
- [x] (joli) Maison, nid du Lumi : la flèche au-dessus de « OK » cachait le compteur de bois. Corrigé le 29 déc. 9 h : une flèche qui tomberait sur un compteur (`.rs`, `#res`) se met sous le bouton, pointe vers le haut.
- [ ] (joli) La bulle de Basile (en bas, quelques secondes) peut couvrir un bâtiment : le toucher à cet endroit ne l'ouvre pas, il ferme la bulle (`$('toast').onclick`), un 2e toucher ouvre le bâtiment. Laissé ainsi (essayé le 1er janv. : la laisser traverser ferait perdre « toucher pour passer »).
- [x] (bloquant en couché) « Le plan » en téléphone couché (740×360, 640×360) : Effacer et **Valider** étaient sous le bord de l'écran, impossible de finir le jeu. Corrigé le 29 déc. midi : en couché, consigne, message et boutons à gauche, quadrillage à droite à la hauteur de l'écran. Vérifié pour tous les jeux pour apprendre (22 écrans × 6 années) en 740×360, 640×360, 360×600, 390×700, 1024×600 : plus aucun bouton hors de l'écran.
- [x] (gênant) Fiche d'un Lumi (album « Mes Lumis ») : la carte était si grande que « Viens avec moi ! », « Dans l'équipe ! » et « Fermer » sortaient de la fenêtre en téléphone couché (et « Fermer » en debout et sur tablette). Corrigé le 29 déc. midi : carte à gauche et boutons à droite en couché et sur tablette couchée, carte plus petite sur petit téléphone debout.
- [x] (joli) Maison en téléphone couché : la bulle « Merci ! Maintenant, j'habite ici. » cachait « Retour à l'île ». Corrigé le 29 déc. midi : bulle à gauche, sous la pièce.
- [x] (gênant) Images rangées en planche montrées dans une page (`imA`) : au premier voyage lointain, **toute la planche** (farine, pommes, véhicules…) s'affichait à la place du véhicule ; pareil dans les fenêtres « Nouveau ! » des récoltes, des planches et des bâtiments du Port (cinq niveaux côte à côte). Corrigé le 29 déc. 15 h : `imA` ne montre que le morceau (`c`) quand le fichier est partagé (`PLF`).
- [x] (joli) Trajet rapide vers un monde : le voilier pour tous. Maintenant le véhicule du monde (ballon des Célestes, barque de feu…), voilier pour le Port et les îles lointaines.
- [x] (gênant) Maison, téléphone debout : pendant la pose d'un meuble, « Retourner », « Ranger », « OK » étaient serrés (mots coupés : « Retourne », « Range ») et « Retourner » passait sur « Sortir ». Corrigé le 29 déc. 15 h : rangée sur toute la largeur, « Sortir » caché pendant la pose (OK la termine).
- [ ] (joli) Maison : un objet de mur (tableau, horloge) arrive par-dessus un vitrail peint du kit ; l'enfant peut le glisser ailleurs.
- [x] (version Claude seulement) Images du lot Finitions pas en ligne (limite de 512 fichiers), erreurs 404 dans la console. Corrigé le 29 déc. 18 h : `outils/regrouper_enligne.py` colle chaque planche sous une image déjà en ligne (hôte : vieux `bat_*_n1_avant` des dix grands bâtiments, `port3/port_potager_n1`, `port3/port_bateau_peche`, anciennes pièces `pieces/piece_*` pour les niveaux des quatre mondes et les deux paysages du titre). Champ `hote` dans l'index ; le titre lit ces paysages par `aimP` (`toBlob`). Restent hors ligne seulement des images que le jeu ne demande pas (vues arrière, éléments des jeux d'arcade retirés, quelques décors du kit Port). Pour un prochain lot : même méthode, jamais de fichier nouveau.
- [x] (joli) En arrivant dans un monde fini, un visiteur pouvait arriver tout de suite (« Un Lumi est arrivé » en même temps que « Une nouvelle île t'attend ! »). Corrigé le 29 déc. 9 h : aucun visiteur pendant la minute qui suit un voyage (`arrT`).
- [x] (gênant) Fenêtre d'un bâtiment (Jouer / Améliorer) en petit téléphone debout 360×600 : le bouton Améliorer était coupé en bas, **le prix ne se voyait pas** (bouton de 160 px de haut, texte sur trois lignes). En tablette 1024×700, « Sortir » coupé. Corrigé le 29 déc. 21 h : fenêtre plus compacte (dessin plus petit, boutons moins épais, « Améliorer » sur une ligne et le prix dessous) pour les écrans debout de 660 px de haut au plus et les tablettes de 661 à 760 px de haut.
- [x] (joli) Piège et enclos : la 1re fois, la fenêtre « Carottes mauves » s'ouvrait sans la botte de carottes (image pas encore chargée). Corrigé le 29 déc. 21 h : `menuBat` attend les images (`avecArt`) avant d'ouvrir le piège et l'enclos.
- [x] (joli) Pendant que la caméra montre un but (après « Montre-moi ! », environ 4 s), glisser la carte ne servait à rien : elle revenait vers le but puis vers le héros. Corrigé le 30 déc. 0 h : glisser arrête ce vol (`vol=null` au début du glissé), la vue reste où l'enfant l'a mise ; pareil après « Une nouvelle terre sort de l'eau » (`v0`).
- [x] (joli) Jeu des frites : les clients « contents » du lot Finitions n'étaient pas montrés. Fait le 30 déc. 0 h : le client servi sautille, content, 1,2 s (`heu`, `q_kc1..3`), puis le suivant arrive. Images rangées sous `art/corrections/frites_client_<n>.webp` (déjà en ligne) par `outils/regrouper_frites.py` : aucun fichier nouveau.
- [x] (joli) Flèche jaune sur un bouton de fenêtre (ex. « Entrer » de la maison pour le nid d'un Lumi) : elle se posait au-dessus du bouton et cachait le texte (« Niveau max⬇um ! »). Corrigé le 30 déc. 9 h : dessous, pointe vers le haut, s'il n'y a pas d'autre bouton dessous ; sinon (tablette, « Sortir » dessous) à gauche, pointe vers la droite (classe `cote`).
- [x] (joli) Tablette basse 1024×600 : « Le coffre de ta maison donne 9 au lieu de / 2. » (le « 2. » seul sur la 2e ligne). Corrigé le 30 déc. 15 h (espace insécable).
- [x] (gênant) La flèche du bord (but hors de vue) prenait les touchers dans un rayon de 46 px, même sur un bâtiment dessous : en couché, toucher le beffroi juste à côté de la flèche emmenait à la maison. Corrigé le 30 déc. 15 h : priorité seulement sur la flèche elle-même (`Math.max(30,24/z)`, environ 25 px) ; à côté, le bâtiment dessous garde son toucher ; sans rien dessous, 60 px comme avant.
- [x] (joli) À l'ouverture d'une partie, un visiteur pouvait arriver tout de suite (Basile « Un Lumi est arrivé sur l'île ! » par-dessus « Une nouvelle île t'attend ! »). Corrigé le 30 déc. 18 h : pas de visiteur la première minute après l'ouverture du jeu (`arrT=0`), comme après un voyage.
- [ ] (joli) Maison en Décorer sur petit téléphone 360×600 : la pièce fait environ 190 px de haut au-dessus du catalogue ; utilisable, objet posé et glissé sans peine.
- [x] (gênant sur téléphone lent) Carte des mondes, 1re ouverture : fond turquoise vide avec seulement les noms, les images (1 Mo) arrivaient ensuite (vu en tablette). Corrigé le 30 déc. 21 h : ses 16 images sont chargées quand l'île est calme, après la maison et les jeux (`carteP`, dans `pre`) ; si l'enfant ouvre la carte avant, « Un instant… » (4 s au plus) puis la carte entière (`carteOK`). Mesuré en réseau lent (400 Ko/s) : 2 s d'attente, puis les 16 images d'un coup.

- [x] (gênant) Préparer le véhicule d'un voyage lointain : « Non » dans la fenêtre « Ça coûte » fermait tout, retour sur l'île sans la liste (l'enfant devait repasser par Voyager → carte → monde). Corrigé le 31 déc. 9 h : « Non » revient à la liste (`achat` reçoit `non`). Pareil pour Améliorer : « Non » revient à la fenêtre du bâtiment (Jouer / Améliorer).
- [x] (joli) Améliorer le monument (et les bâtiments qui demandent la matière du monde) : la fenêtre « Ça coûte » ne montrait que bois, coquillages, pièces, pas la matière (8 verres marins) pourtant payée ; dans le bouton Améliorer, l'image de la matière était écrasée à 16 px. Corrigé le 31 déc. 9 h : matière dans le prix (`plus`), image à sa taille ; quatre prix sur une ligne en 360×600 (texte un peu plus petit, passe à la ligne si besoin).
- [x] (joli) Nouveau monde, premier bâtiment : pendant que la caméra montre la brume qui s'en va, la flèche jaune se posait sur la bulle de Basile (« Regarde : la brume s'en va ! »), et la toucher ne faisait rien. Corrigé le 31 déc. 9 h : pas de flèche pendant ce vol (`vol`) ni quand la bulle est sur la place ; elle revient sur le « + » ensuite.
- [x] (joli) Traversée d'un voyage lointain : les questions s'affichaient sur le décor du Port (quai, phare) ; « Prépare le bateau » aussi pour le ballon ou la barque de feu. Corrigé le 31 déc. 12 h : questions sur la mer de la carte (`fond_carte_archipel`, déjà en ligne), voile clair pour la brume, plus sombre pour les rochers (dans `screen`, quand `#mer` est caché) ; chaque monde nomme son véhicule et ses pièces (`VEH`, `vehN`, `vehPr`, `vehI` : bateau, traîneau, ballon, radeau, barque de feu, barque des brumes ; « la barque » sous 400 px de large pour tenir sur une ligne), image du véhicule dans « Ça coûte » ; pour le ballon : vent, nuages, oiseaux (`EVC`).
- [x] (joli) Liste des bâtiments : la flèche jaune au-dessus de la première carte cache le milieu de l'onglet « Bâtiments ». Corrigé le 1er janv. 0 h : la flèche glisse le long de la carte jusqu'à un endroit sans texte d'onglet (entre « Bâtiments » et « Décorer »), toujours sur la carte (390×700, 360×600, 740×360, 1024×700).
- [x] (gênant) Voyage lointain, dernière étape : après la 2e bonne réponse, le bouton « Éviter les rochers » (ou « Éviter les oiseaux ») restait 1,8 s avant l'arrivée ; le toucher ouvrait une question titrée « undefined ». Corrigé le 31 déc. 15 h : « Terre en vue ! » sans bouton pendant cette attente (`etape`).
- [x] (gênant) Debout à côté du bateau (après avoir fermé la carte avec ✕), toucher le bateau ouvrait la carte et le même toucher choisissait aussitôt le monde sous le doigt : la carte se refermait (monde où l'on est) ou partait vers un autre monde sans que l'enfant l'ait choisi. Corrigé le 31 déc. 15 h : la carte des mondes et la liste des îles lointaines ignorent les touchers pendant 0,45 s après leur ouverture (même garde que `#ask`, `dataset.t`).
- [x] (joli) Voyage vers les Hautes Glaces : le traîneau passait « de grosses vagues » sur la mer. Corrigé le 31 déc. 15 h : banquise blanche et bleue, ciel d'hiver (`#mer[data-w=glaces]`), étapes « tempête de neige », « brouillard », « la glace craque » (`EVG`), questions titrées La tempête, Le brouillard, Les crevasses.
- [x] (joli) « ! » ou « ? » seul sur sa ligne dans la bulle du voyage (« En route vers l'île du Lagon Lumineux / ! ») et dans les questions (« Continue : 0, 250, 500, … / ? »). Corrigé : espace insécable (`txt` du voyage, `#qt` de `question`).
- [x] (joli) Carte des mondes en couché 740×360 : « Brumes Anciennes » sur deux lignes. Corrigé le 31 déc. 18 h : en couché, noms sur une ligne (texte jusqu'à 13 px).
- [x] (gênant en couché) La barque, téléphone couché (740×360, 640×360) : la bouée qui attend s'arrêtait derrière le héros dans sa barque, la réponse du couloir de la barque (au départ celui du milieu) était cachée. Corrigé le 31 déc. 21 h : barque plus petite en couché, la bouée attend juste au-dessus d'elle (`sY` dans `barque`) ; debout et tablette inchangés (mesuré).
- [x] (joli) Carte des mondes en 640×360 : « Lagon Lumineux » et « Brumes Anciennes » débordaient (« Brumes Ancienne » collé à « Îles lointaines ») : la règle de 18 h était écrasée par une règle plus bas. Corrigé le 31 déc. 21 h (`body #mond .g b`, 13 px en 640, 15 px en 740).
- [x] (joli) La barque : « = ? » seul sur la 2e ligne (« la moitié de 220 / = ? »). Corrigé : espaces insécables.
- [x] (gênant, petit téléphone couché 568×320) Écran titre : « Continuer » sous le bord de l'écran. Corrigé le 31 déc. 21 h : sous 340 px de haut, boutons d'année plus fins ; sous 330 px, sans le logo. 667×320 et 740×340 : tout tient aussi.
- [x] (joli) Changer de tenue (menu) en 360×600 : « Au hasard » et « C'est bon ! » l'un sous l'autre, la rangée des bottes cachée dessous. Corrigé : sur une ligne (`.pn .row`).
- [x] (joli, 568×320 seulement) Missions du jour : la fenêtre défile, « Retour » est en bas. Corrigé le 1er janv. 0 h : en couché de 380 px de haut au plus, missions plus serrées (texte 15 px, boutons plus fins) ; tout tient sans défiler en 568×320, 640×360, 740×360.
- [x] (gênant) Après la première visite de la maison, sans rien pour payer un bâtiment : la leçon « Le marché est à toi ! » (consigne « Viens jouer ! Touche le marché. », flèche sur le marché) et, en même temps, Basile « Un nouveau bouton ! Touche Construire… » : deux consignes différentes (vu en 740×360, 4e). Corrigé le 1er janv. 9 h : la présentation d'un nouveau bouton attend la fin de la leçon et la fin d'un vol de caméra (`navM` : `LEC`, `vol`), puis vient toute seule.
- [x] (joli) Dans un monde, « Va au bateau, au bout du ponton » : la flèche flottait très haut au-dessus du voilier (hauteur 226), sur le bâtiment juste derrière (forge des Terres de Feu en 360×600) ; toucher sous la flèche ouvrait la forge. Corrigé le 1er janv. 9 h : pour le voilier, la flèche montre la coque (dans `draw`, `tg.t=='voile'`), là où le toucher prend le bateau. Port : inchangé en pratique (le héros y arrive avec « Voyager »).
- [x] (gênant, 568×320) Fenêtres (« Kartié veut habiter chez toi », etc.) : le bouton principal (« Montre-moi ! ») était presque entièrement sous le bas de la fenêtre. Corrigé le 1er janv. 0 h : la règle des fenêtres compactes en couché (`max-height:420px`) vaut dès 520 px de large au lieu de 600. Vérifié : Kartié, fenêtres de six bâtiments, « Ça coûte », missions ; deux tutoriels complets en 568×320 et 667×375 sans fenêtre qui déborde (seule la liste « Au large » défile, voulu : ✕ et premier bouton visibles).
- [x] (gênant) Liste des bâtiments avec beaucoup de bâtiments (22 au Port) : la carte « Déplacer » était tout au bout, après toutes les cartes « Construit » ; 8 glissés ne suffisaient pas à l'atteindre en 390×700. Corrigé le 1er janv. 15 h : « Déplacer » se place juste avant les bâtiments déjà construits (en premier quand tout est construit) ; dans Décorer, « Ranger » vient en premier quand la liste a plus de 8 cartes (dans `cards`).
- [x] (joli, 568×320) Ponton : « … = 100 » puis « m » seul sur la ligne suivante. Corrigé le 1er janv. 15 h : espace insécable dans le total (`q.tot`).
- [x] (gênant) Fenêtre d'un bâtiment (Jouer / Améliorer, « La livraison »…) ouverte **par-dessus la carte des mondes** : le héros qui marchait vers un bâtiment y arrivait pendant que la carte était ouverte (ou la carte, en chargement « Un instant… », s'ouvrait après la fenêtre). Vu 2 fois sur 4 parties de visite au hasard. Corrigé le 1er janv. 21 h : à l'arrivée (`arrive`), rien ne s'ouvre si la carte ou une fenêtre est ouverte ; ouvrir la carte arrête la marche (`goal=null`, aussi pendant « Un instant… ») ; la carte en attente ne s'ouvre plus si une fenêtre est venue entre-temps. Revérifié : 11 parties de visite au hasard sans ce cas.
- [x] (joli) Titre d'un jeu sur petit téléphone debout (360 et 390 px) : « Les filets », « Les lettres », « Le marché »… passaient sur deux lignes ; « L’observatoire », « La bibliothèque » débordaient sur les points de progression (6 points). Corrigé le 2 janv. 9 h : sous 420 px de large, points plus petits (12 px, écart 3 px) ; le titre reste sur une ligne en rapetissant jusqu'à 15 px (`fitH`, appelé par `screen` et à la rotation), sinon deux lignes (seul « La grotte aux cristaux » en 360 px). Couché et tablette inchangés.
- [x] (gênant, petit téléphone debout) Bouton flottant « Entrer » (ou Jouer, Voyager…) à moitié hors de l'écran quand le bâtiment est près du bord (vu en 360×600 avec le palais : bord droit à 414 px). Corrigé le 2 janv. 15 h : gardé dans l'écran à 6 px du bord (dans `actB`). Vérifié en glissant la carte en 360×600, 390×700, 740×360, 1024×700.
- [ ] (joli) Déplacer un bâtiment sur un Port plein (partie de visite, 22 bâtiments, quatre terres) : aucune autre place libre près du potager ; « Trop près ! … » et Poser grisé, comme voulu. À surveiller si un enfant veut réorganiser une île pleine (« Ranger les bâtiments » dans Réglages reste possible).



### Retours du bêta-test de l'auteur (28 déc., 12 h à 14 h) — à traiter dans cet ordre
**Paiement : en place et vérifié en réel le 28 déc. (clé live dans Supabase, paiement live remboursé). Ne plus y toucher sans l'auteur.**
1. Vrais bugs :
- [x] Question « 60 − 70 = ? » (réponse 10) : aucun résultat négatif au primaire. Corrigé le 28 déc. 15 h (`calcPlus`, 2e : le plus grand devant ; tous les `PB` vérifiés 200 fois par année, aucun autre).
- [x] Mots qui dépassent des boutons et des cases sur téléphone. Corrigé le 28 déc. 15 h (`ajuB`) : sur téléphone, réponses trop longues l'une sous l'autre, sinon texte réduit (13 px au plus petit), pour toutes les fenêtres ; l'image de « Quel est ce mot ? » était cachée en 360×600 (revenue). Filets : mots à double sens retirés (calme, rouge, rire, pêcher, lire, voisin, marché, méchant). Pas reproduit en test : phrases et maison tiennent ; à revérifier sur le téléphone de l'auteur.
- [x] Le « + » de construction : ouvre la liste des bâtiments (dessin, nom, rôle `rolB`, prix, étiquette « Conseillé ») ; il répond aussi quand un arbre, du bois ou une déco est dessous (28 déc. 15 h).
- [x] Bouton flottant « Jouer » retiré (les autres : Entrer, Voyager, Prendre… restent). Une fenêtre qui s'ouvre ignore les touchers pendant 0,6 s (0,35 s pour un écran de jeu), pas quand elle se redessine (28 déc. 15 h).
- [x] Frites : crabe compté même en passant vite (`heurte` aussi au départ d'un pas), tête du héros dessinée hors du cadre en haut (28 déc. 15 h). Reste : client vu de haut / héros de profil = images du kit, à refaire par l'auteur.
- [x] Poser une fontaine : quand il n'y a plus assez, la pose s'arrête avant la fenêtre « Il te manque » (dont un bouton ouvrait un jeu), et la fenêtre ignore les touchers 0,6 s (28 déc. 15 h).
- [x] Noms : Bibliothèque, Observatoire, Atelier, Tour de guet, Chantier naval au Port ; dans les mondes Bibliothèque, Atelier, Tour du savoir, Jardin, Cristaux (28 déc. 15 h).
- [x] Le héros tournait en rond autour des habitants : il ne bute plus sur eux, ils s'écartent (`gene0`, `fuit`) (28 déc. 15 h). Obstacles fixes : contour inchangé, à surveiller.
- [x] Glisser la carte : la vue ne revient plus vers le héros qui marche tant que le doigt glisse, et va jusqu'aux bords de l'île (`panB`) (28 déc. 15 h).
2. Clarté :
- [x] Une seule suggestion à la fois (ex. « agrandir l'île » et « construire une maison » ensemble).
- [x] Lits des Lumis : « … cherche un lit » laisse croire qu'il faut acheter un nid par Lumi ; montrer la place libre, rien à acheter s'il y en a une.
- [x] Maison : bouton principal selon ce qu'il y a à faire (installer, nourrir, coffre, sinon « Retour à l'île ») ; « Décorer » en secondaire ; sortir aussi en touchant la porte. Fait le 28 déc. 18 h (`rS` + `prin` : « Nourrir », « Donner à boire », « Jouer avec eux » dans les refuges, « Ouvrir le coffre » une fois par jour, sinon « Retour à l'île » ; libellé sur une ligne ; porte à gauche **et** marche du coin avant du kit). Reste : perspective des meubles (lit) différente des murs (à mesurer, peut-être à refaire dans l'art kit).
- [x] Phrases « Viens me voir là-bas » : qui parle (portrait, nom) et où (caméra + flèche).
- [x] Premier Lumi : apparaître dans un endroit dégagé, facile à toucher.
- [x] Missions du jour : récompense « +3 » sur fond crème (avant : bouton gris), coffre « +5 » avec les trois icônes (28 déc. 15 h).
- [x] Fantômes : la flèche fait le geste, elle glisse de la lanterne jusqu'au fantôme (28 déc. 15 h).
3. Faire comprendre que construire fait avancer :
- [x] Progression visible de l'île et des niveaux ; suggestions de construction au bon moment ; « + » de la brume qui explique et ouvre la construction ; écran « il te manque » clair avec le bon jeu (cas de l'école). Fait le 28 déc. 21 h : pastille verte « 4/10 » sur Mon île (`.pg`, cachée pendant le tutoriel et quand l'île est finie, aussi dans les mondes ; « N bâtiments sur 10 » aussi dans le menu des mondes) ; « Il te manque » : **un seul gros bouton vert** (ce qui manque le plus), les autres ressources en petits boutons-icônes (`autre ga2`), « Touche le bouton vert ! », « Plus tard » remplacé par ✕ sur téléphone. Suggestions : le « + » (`PLOT`) et les habitants (`conseil`) suffisent.
- [x] Habitants : un toucher = l'habitant s'arrête et dit la chose utile à faire maintenant (`conseil` : Lumi à installer, « + », ce qui manque et quel jeu, bâtiment à améliorer, bateau). Toucher la brume ouvre la construction (28 déc. 17 h 30).
- [x] Phare seulement au bord de l'eau (Port : 2 cases au plus de l'eau, dans `canB0` ; un phare déjà posé ne bouge pas). 28 déc. 17 h 45.
4. Ressources :
- [x] Chaîne du bois (28 déc. 21 h, `G.pl`, `plOK`, `plK`, `plPret`, `plPrend`, leçon `planches`) : au Port, avec scierie et marché, une fois tous les deux jeux pour apprendre et si l'on a 3 bois : bulle de planches sur la scierie (−3 bois) → le héros porte les planches → atelier (s'il existe : petit voilier `h_voilier_miniature`) → marché : pièces (planches 3 + niveau scierie ; voilier 4 + niveaux scierie et atelier). Les habitants le disent. Ce qu'on porte a un halo clair au-dessus de la tête.
- [x] Trop de bois gratuit (tout fait au 28 déc. 21 h ; fait le 28 déc. 17 h 45 : 2 coupes par jeu pour apprendre, 4 d'avance au plus, plus de coupe au-delà de 40 bois, hache cachée quand on ne peut pas couper ; `coupes`, `BOISMAX`, `G.ct`. Reste : bois éparpillé après le tutoriel, coquillages et pièces, chaîne du bois) (72 bois, 3 coquillages, 2 pièces) : limiter les coupes, repousse plus lente, plafond ; plus de bois éparpillé après le tutoriel ; source limitée pour coquillages et pièces ; chaîne arbre → scierie → atelier → marché (comme blé → moulin → boulangerie).
5. Plus tard : vélo sur les grandes îles (gagné en construisant, rapide sur les chemins).

## Plan des étapes

### Ordre à suivre et calendrier
**Mot de l'auteur (26 déc.) : « N'attends pas forcément les dates. Avance. Si on a fini plus tôt, pose-moi des questions et on ira plus loin. »** Donc : dès qu'une étape est finie, testée et publiée, commencer la suivante, plusieurs par séance si possible. Le tableau donne l'ordre, pas les jours. Quand tout est fini (K compris) avant le 4 janvier : ne rien inventer de gros, envoyer à l'auteur 3 ou 4 questions courtes, avec des choix, sur la suite.

L'ordre des cases ci-dessous ne compte pas : c'est ce tableau qui commande. Il compte environ 59 séances du 26 décembre (11 h 54) au 4 janvier (23 h 54), une sur deux en construction. Les séances TEST s'intercalent. En retard : garder l'ordre, réduire les finitions, jamais les tests.

| Quand | Étapes de construction |
| --- | --- |
| 26 déc. | **B** écart et emprise, puis **C** le palais (niveaux 3 à 8, emprise qui grandit) |
| 27 déc. | fin de **C**, puis **M1** la carte des mondes |
| 28 déc. | **M2** le voyage lointain |
| 29 et 30 déc. | **M3** le Lagon, premier monde complet : bâtiments propres, zones à acheter, monument, ressources |
| 31 déc. | **D** l'enclos et **E** les pièges à lapins |
| 1er janv. | **F** les ressources qui poussent, début de **M4** |
| 2 janv. | **M4** les cinq autres mondes |
| 3 janv. | **M5** l'île du Port plus grande et ses dix nouveaux bâtiments, **J** surprises et finition |
| 4 janv. | **K** : seulement des tests, des corrections et la version finale. Aucune nouveauté |

Tant que les images des niveaux 2 et 3 des bâtiments des mondes manquent (liste de l'art kit, lots 10 à 18), montrer la progression autrement : taille un peu plus grande, étoiles, décors, lanternes et habitants autour. Prévoir les noms `world_<monde>_<batiment>_n2` et `_n3` pour les brancher dès leur arrivée.

Coche ce qui est fait. Si une étape déborde, termine-la proprement (testée, publiée) avant de passer à la suivante ; mieux vaut moins mais solide.

- [x] **A. Jouer ou Améliorer** (26 déc. matin) — Toucher un bâtiment ouvre une fenêtre avec deux gros boutons : *Jouer* (ce qui se passait avant) et *Améliorer* (niveau suivant, coût croissant affiché en ressources). Niveaux 1 à 5 pour tous les bâtiments (`G.niv = {k: niveau}`), sauvegarde migrée. Petites étoiles de niveau sous le bâtiment sur l'île. Chaque niveau donne un petit plus (ex. +1 ressource gagnée dans les jeux de ce bâtiment).
- [x] **A2. Brancher les images du village** (26 déc. 10 h 25)
- [x] **B. Écart et emprise** (en partie : la place proposée laisse 3 cases d'écart quand c'est possible ; reste le terrain en pointillés et la proposition d'écarter les bâtiments déjà collés) — Chaque bâtiment réserve un **terrain** autour de lui (marge d'au moins 2 cases) pour pouvoir grandir. `canBuild`/`suggest` respectent ces terrains ; dessin léger du terrain (pointillés) en mode construction. Les bâtiments existants trop proches : proposer de les déplacer (pas de destruction).
- [x] **C. Le palais** (26 déc. 11 h) — La maison monte jusqu'au niveau 8 : niveaux 1-2 = `xm3`/`xm4`, niveaux 3 à 8 = `art/palais/bat_maison_n3_avant` à `n8`. L'emprise grandit (2×2 → 3×3 → 4×4 → 5×5). Si pas la place, on le dit et on propose « Déplacer ».
- [x] **D. L'enclos** (28 déc.) — Palais niveau 6+ : bouton *Ajouter un enclos* (clôture `cloture`, herbe). Il compte les lapins capturés et les montre qui sautillent.
- [x] **E. Les pièges à lapins** (28-29 déc.) — Palais niveau 8 : construire des pièces-pièges (petite cabane ouverte, carotte mauve visible, corde qui tient une cage). La nuit des lapins (ou au hasard la nuit sur l'île), un lapin entre, mange la carotte, la corde se coupe, la cage tombe (animation). Le héros va chercher le lapin : il apparaît dans un **sac scellé** à porter (icône au-dessus du héros) jusqu'à l'enclos. Recharger = acheter des carottes mauves avec des ressources. Les lapins de l'enclos rapportent un peu de ressources chaque jour de jeu.
- [x] **F. Les ressources qui poussent** (30 déc.) — Potager niv. 2+ : des vrais arbres poussent autour (petit, moyen, grand — en *parties jouées*). Toucher un grand arbre → le couper → bois. Moulin : blé → farine ; boulangerie : farine → pain qui se vend au marché contre des pièces. Garder 1 toucher par action, icônes au-dessus des bâtiments quand c'est prêt (comme Hay Day).
- [x] **M1. La carte des mondes** — Écran carte avec `carte_mondes` et les îles-miniatures : l'île du Port et les six mondes visibles tous ensemble, ceux à découvrir dans la brume, le bateau à l'endroit où l'on est. Toucher un monde = y aller. Remplace la liste du bateau de Gust.
- [x] **M2. Le voyage lointain** — Préparation du véhicule, traversée en 3 étapes, arrivée en grand ; retour rapide ensuite.
- [x] **M3. Un premier monde complet : le Lagon** — Sol, décors, ponts, bâtiments et ressources du Lagon à la place des bâtiments du village ; terrain plus grand, zones à acheter, monument et niveau du monde. Migration des sauvegardes.
- [x] **M4. Les cinq autres mondes** — Glaces, Célestes, Bois Clairs, Feu, Brumes, avec le même moteur et leurs données.
- [x] **M5. L'île du Port plus grande** (les quatre terres à acheter sont faites, sur toutes les îles ; restent les dix bâtiments) — Terrain plus grand, agrandissements à acheter (`ile_panneau_a_vendre`, `ile_agrandissement_terre`), dix nouveaux bâtiments (`art/batiments`) : scierie, ferme aux carottes mauves, étable, serre, chantier naval, tour de guet, musée, observatoire, atelier, kiosque.
- [x] **J. Surprises et finition** (3 janv.) — Effets (particules, rebonds), sons, petites fêtes quand un niveau monte, saisons ou météo, idées de studios. Vérifier téléphone debout/couché et tablette.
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

### 2 janvier 2027 (15 h, séance de 14 h 54) — séance TEST : parties de visite au hasard, nouvelles parties, bouton flottant
- Dernière entrée = construction (midi) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 dans `list_files`, 1798887898-a2c4 ; seuls `compte/compte.js` et `compte/config.js` diffèrent, comme avant). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`checkout main` + `pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `GUIDE` = `#fleche` (`bas`, `cote`), `.hint`, bouton vert de `#ask` ; `ISLE` = flèche du bord `flB` ou but de `target()` en coordonnées d'écran `(x+view[0])*z` ; `OFF` note les boutons hors de l'écran hors zones qui défilent ; `v1.py` partie de visite ou nouvelle partie au hasard avec rechargements et comparaison îles, bâtiments et niveaux par île, décorations par île, Lumis, lapins, terres ; copie de test servie en `http://localhost` pour éviter la redirection vers l'accueil). Attention : après « Montre-moi ! », le héros ne marche pas, il faut toucher la flèche ; `#ask` garde ses anciens boutons dans le DOM quand il est caché.
- Au doigt : parties de visite (7 îles) au hasard, 200 à 210 touchers, en 390×700, 360×600 (×2), 740×360, 1024×700, 640×360 : voyages vers les mondes, jeux (caisses, potager, barque), maison et Décorer, missions, album, Réglages, création du personnage ; 14 rechargements, sauvegarde identique à chaque fois. Nouvelles parties 180 touchers en 390×700, 740×360 (tutoriel fini), 360×600, 1024×700, rechargées aux tiers sans perte (le robot reste à la barque ou au ponton, pas un défaut du jeu). Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : bouton flottant « Entrer » à moitié hors de l'écran en 360×600 (gênant, voir « Problèmes connus »).
- Publié : `index.html` (version 1798899585-6047). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 2 janvier 2027 (midi, séance de 11 h 54) — construction : finition sûre (pose sous la brume)
- Dernière entrée = TEST (9 h) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; consigne du 27 déc. 12 h 30 respectée (finitions seulement). Questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798879043-2956). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `reset` sur `origin/main`).
- Fait : pendant la pose, un bâtiment glissé sous la brume reste visible par-dessus les nuages, un peu transparent (voir « Problèmes connus »).
- Testé au doigt (bloc-notes : `p1.py` partie de visite réduite à 3 bâtiments au Port → Continuer → Construire → potager → glisser dans la brume de gauche → glisser en arrière → Construire ; `p2.py` partie de visite complète → Continuer → rechargement) : 390×700, 740×360, 1024×700, captures regardées (potager visible dans la brume, revenu sur l'herbe, Construire ouvre « Le plan » comme prévu) ; partie de visite (7 îles, 22 bâtiments au Port, 10 par monde, 40 Lumis, 133 décorations, 6 lapins) rechargée identique en 390×700, 360×600, 740×360, 1024×700. Aucune erreur dans la console (avec `--allow-file-access-from-files` ; sans, le titre signale `toBlob` en `file://`, pas en ligne).
- Publié : `index.html` (version 1798887898-a2c4). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 2 janvier 2027 (9 h, séance de 8 h 54) — séance TEST : parties de visite au hasard, nouvelles parties, titres des jeux
- Dernière entrée = construction (0 h) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 de `index.html` dans `list_files`, 1798844929-7e15 ; seuls `compte/compte.js` et `compte/config.js` diffèrent, comme avant). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `rob.py` : `.hint`, `#fleche` (`bas`, `cote`), bouton vert de `#ask`, but de `target()` ou flèche du bord `flB`, boutons au hasard, note les boutons hors de l'écran ; `v1.py` partie de visite au hasard avec rechargement tous les 70 pas et comparaison bâtiments et niveaux de chaque île, décorations, Lumis, lapins ; `n1.py` nouvelle partie, rechargée aux tiers). Attention : `#ask` est en `position:fixed`, `offsetParent` est nul : tester la visibilité avec `getClientRects()`.
- Au doigt : parties de visite (7 îles) au hasard, 180 à 210 touchers chacune, en 390×700 (×2), 740×360 (×2), 1024×700 (×3), 360×600 (×2) : voyages vers les mondes, album, maison et Décorer, menu, missions, Réglages (« Ranger les bâtiments »), carte des mondes ; 17 rechargements, sauvegarde identique à chaque fois. Nouvelles parties : 1re (360×600, tutoriel fini), 2e (390×700, ×2), 3e (390×700), 4e (740×360), 5e (640×360, tutoriel fini), 6e (1024×700, tutoriel fini), rechargées aux tiers sans perte. Aucun bouton hors de l'écran, aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : titres des jeux sur deux lignes ou qui débordent sur les points en petit téléphone debout (joli, voir « Problèmes connus »). Regardé sans changer : la barque (la bouée touchée passe derrière la barque seulement après le choix, la bonne réponse reste visible) ; maison en téléphone couché (même échelle que debout, l'écran est juste petit).
- Publié : `index.html` (version 1798879043-2956). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 2 janvier 2027 (0 h, séance du 1er janv. 23 h 54) — construction : finition sûre (jauge de brume)
- Dernière entrée = TEST (21 h) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; consigne du 27 déc. 12 h 30 respectée (finitions seulement). Questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 de `index.html` dans `list_files`, 1798836179-aa07). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `reset` sur `origin/main`).
- Fait : un bâtiment caché derrière la jauge de brume (elle apparaît quelques secondes après chaque construction) s'ouvre maintenant quand on touche la jauge à cet endroit ; sans bâtiment dessous, l'explication de la brume comme avant (voir « Problèmes connus »). Regardé sans changer : leçon par-dessus une maison (le contrôle `calme` l'empêche déjà en jeu normal).
- Testé au doigt (bloc-notes : `j2.py` glisse la carte jusqu'à ce qu'un bâtiment soit sous la jauge puis la touche ; `r.py` partie de visite Continuer → sauvegarde → rechargement ; `n.py` nouvelle partie qui suit la flèche, rechargée au milieu ; copie de test avec `compte/config.js` vide, sinon elle part vers `accueil.html`) : palais sous la jauge en 390×700, 360×600, 1024×700 → fenêtre de la maison ; jauge sur l'herbe → explication ; partie de visite (7 îles, 22 bâtiments au Port, 10 par monde, 40 Lumis, 133 décorations) rechargée identique en 390×700, 740×360, 1024×700, 360×600 ; nouvelles parties en 390×700 et 740×360 (160 touchers, rechargées, le robot s'arrête à la barque comme d'habitude). Aucune erreur dans la console.
- Publié : `index.html` (version 1798844929-7e15). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 1er janvier 2027 (21 h, séance de 20 h 54) — séance TEST : parties de visite au hasard, nouvelles parties
- Dernière entrée = construction (18 h) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 de `index.html` dans `list_files`, 1798823307-e859). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `rob.py` suit `#fleche`, boutons de `#ask`, `.hint`, `flB`, `target()`, calcule les réponses de la barque et des calculs, évite « Sortir » au hasard ; `r1.py` nouvelle partie avec rechargement au milieu ; `v1.py` partie de visite au hasard : touche des bâtiments, boutons des fenêtres, la carte des mondes, la barre du bas, glisse la carte, recharge tous les 90 pas et compare îles, bâtiments, décorations par île, Lumis, lapins ; note les boutons hors de l'écran et une fenêtre ouverte sur la carte). Limite : le robot ne sait pas faire « Le plan », le marché ni les parts, il reste parfois à « Qui se cache là ? » (pas un problème du jeu).
- Au doigt : nouvelles parties 2e (390×700, tutoriel fini), 1re (360×600, fini), 4e (740×360), 6e (1024×700), 3e (390×700), 5e (640×360), rechargées au milieu sans perte. Parties de visite au hasard (200 à 230 touchers chacune) : 390×700 (×8), 740×360 (×2), 360×600, 1024×700 (×2) : voyages vers les six mondes et une île lointaine, jeux, améliorations ; à chaque rechargement, sauvegarde identique (7 îles, 22 bâtiments au Port, 10 par monde, décorations de chaque île, 40 Lumis, 6 lapins). Aucun bouton hors de l'écran, aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : fenêtre d'un bâtiment par-dessus la carte des mondes (gênant, voir « Problèmes connus »).
- Publié : `index.html` (version 1798836179-aa07). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 1er janvier 2027 (18 h, séance de 17 h 54) — construction : finitions sûres (marché)
- Dernière entrée = TEST (15 h) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; consigne du 27 déc. 12 h 30 respectée (finitions seulement). Questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 de `index.html` dans `list_files`, 1798814470-42a7). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Fait : marché, barre des pièces données : plus de « 1 50 c » illisible (voir « Problèmes connus »). Essayé sans garder : zone de toucher plus grande pour les pastilles de couleur de la création.
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `m1.py` marché avec beaucoup de petites pièces ; `tour.py` Continuer → Montre-moi → Voyager → carte → monde → sauvegarde → rechargement ; `rob.py` nouvelle partie qui suit la flèche, rechargement aux tiers).
- Testé au doigt : marché (rendre la monnaie, 12 petites pièces) en 740×360, 390×700, 1024×700, captures regardées ; partie de visite (7 îles) : voyages vers le Lagon (390×700), le Feu (740×360), les Brumes (1024×700), les Glaces (360×600), sauvée et rechargée identique (îles, bâtiments par île, niveaux, 40 Lumis) ; nouvelle partie 2e (390×700) rechargée deux fois sans perte ; création du personnage en 360×600, 740×360, 1024×700. Aucune erreur dans la console, aucune 404.
- Publié : `index.html` (version 1798823307-e859). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 1er janvier 2027 (15 h, séance de 14 h 54) — séance TEST : nouvelles parties, partie de visite, Déplacer
- Dernière entrée = construction (midi) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798803255-e1fa). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `rob.py` suit `#fleche` (classes `bas`, `cote`), `.hint`, bouton vert de `#ask`, `flB`, but de `target()`, choisit la bonne bouée dans la barque 9 fois sur 10, rechargement au tiers et aux deux tiers, note les boutons hors de l'écran sauf dans une zone qui défile ; `t2.py` parcours Kartié puis Construire → Déplacer → potager ; `t3.py` listes Bâtiments et Décorer). Attention : le robot boucle sur la carte des mondes (la carte « Îles lointaines » qui brille n'a pas la classe `.hint`) ; les Réglages défilent dans `#ov` (voulu).
- Au doigt : nouvelles parties 2e (390×700), 4e (740×360), 1re (360×600), 6e (1024×700), 3e (568×320, deux fois) : tutoriel fini dans cinq (la 1re en 360×600 s'arrête à la barque dans la première version du robot), rechargées aux tiers sans perte. Partie de visite (7 îles) au hasard en 1024×700, 360×600, 740×360, 640×360 (220 touchers) : voyages, île lointaine ouverte (8 îles), album, maison, décorations ; rechargée identique à chaque fois. Kartié → Montre-moi → Entrer → nid → Retour à l'île (390×700). Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : « Déplacer » introuvable au bout de la liste des bâtiments (gênant) ; « m » seul sur sa ligne au ponton (joli). Noté : Port plein, aucune autre place pour déplacer le potager (voulu).
- Publié : `index.html` (version 1798814470-42a7). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 1er janvier 2027 (midi, séance de 11 h 54) — construction : questions lisibles en téléphone couché, flèche du bord au bord
- Dernière entrée = TEST (9 h) : séance de construction. Tout le plan est fait sauf K (seulement des tests et la version finale, aucune nouveauté) ; la consigne du 27 déc. 12 h 30 (« améliorer, pas modifier ») reste respectée : finitions sûres. Questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 de `index.html`, 1798793096-87c8). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `reset` sur `origin/main`).
- Fait : (1) questions avec dessin en petit téléphone couché : la question n'est plus cachée sous l'horloge, les parts ou les légumes (gênant en 568×320 et 640×360) ; (2) flèche du bord en téléphone couché posée au bord de l'écran au lieu du milieu, où elle prenait le toucher d'un bâtiment (gênant) ; (3) potager : rangées égales (5 + 4 au lieu de 8 + 1). Revu sans correction : icônes de « Il te manque » en couché (déjà bonnes). Voir « Problèmes connus ».
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `rob.py` suit `#fleche` (classes `bas`, `cote`), `.hint`, bouton vert de `#ask`, `flB`, but de `target()`, sinon au hasard, rechargement au tiers et aux deux tiers ; `deb.py` ouvre chaque `PB` à dessin dans les six années et mesure si la carte défile ; `flow.py` glisse jusqu'à un bâtiment et le touche ; `sv.py` compare la sauvegarde avant et après rechargement). Attention : le mode sans GPU du test donne 4 images par seconde, inutilisable pour mesurer la fluidité.
- Testé au doigt : nouvelles parties 2e (390×700), 1re (360×600), 6e (1024×700), 3e (568×320), 5e (640×360), 4e (740×360, restée au ponton : réponses au hasard), puis après les corrections 2e (740×360), 6e (568×320), 1re (667×375), 4e (390×700) : tutoriel fini, rechargées sans perte. Partie de visite (7 îles) au hasard en 390×700, 740×360, 360×600, 1024×700 : voyages, île lointaine ouverte (8 îles), jeux, rechargée identique ; sauvegarde comparée champ par champ (seul le minuteur `nt` change). Potager → Jouer → question → Sortir en 568×320, 740×360, 1024×700 (captures regardées). Aucune erreur dans la console, aucune 404.
- Publié : `index.html` (version 1798803255-e1fa). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 1er janvier 2027 (9 h, séance de 8 h 54) — séance TEST : nouvelles parties, partie de visite, voyages
- Dernière entrée = construction (0 h) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798760165-9836). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `guide()` = flèche `#fleche` (classes `bas`, `cote`), bouton de `#ask`, `.hint` et bouton vert de `#ov` (« Retour à l'île »), flèche du bord `flB`, but de `target()` ; `voir(j,k)`/`ouvre(j,k)` ; `rob.py` nouvelle partie avec rechargement au tiers et à la fin, note une bulle de Basile pendant une leçon ; `visite.py`, `voy.py`, `voy2.py`, `probe.py`). Attention : une fenêtre ignore les touchers 0,6 s après son ouverture (attendre avant ✕) ; la fenêtre de Kartié n'a pas de ✕ (Montre-moi seulement).
- Au doigt : nouvelles parties 2e (390×700), 1re (360×600), 4e (740×360), 6e (1024×700), 3e (390×700), 5e (640×360), 3e (568×320), 130 à 260 touchers : tutoriel fini dans les sept, rechargées au milieu et à la fin sans perte. Partie de visite (7 îles, 22 bâtiments au Port, 10 par monde, 40 Lumis, 133 décorations) en 390×700, 740×360, 360×600, 1024×700 : potager et marché → Améliorer → Oui, marché → Jouer → caisses → Sortir, maison → Entrer → nid de Kartié → Décorer → Retour, rechargée identique ; Voyager → carte → Terres de Feu (360×600) et Lagon (740×360) → forge → Jouer → Sortir, rechargée identique ; douze bâtiments du Port ouverts un par un en 740×360. Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : deux consignes en même temps après la première visite de la maison (gênant) ; flèche du voilier sur le bâtiment derrière (joli). Revu sans correction : le phare caché par la bulle de Basile (déjà noté, toucher = fermer la bulle).
- Publié : `index.html` (version 1798793096-87c8). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 1er janvier 2027 (0 h, séance du 31 déc. 23 h 54) — construction : finitions sûres (flèche de la liste, petits téléphones couchés)
- Dernière entrée = TEST (21 h) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dépôt (sha256 de `index.html`, 1798749895-7ad3). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Fait : flèche de la liste des bâtiments qui ne cache plus le mot « Bâtiments » ; fenêtres compactes en 568×320 (le bouton « Montre-moi ! » de Kartié était presque caché) ; missions du jour sans défilement en couché. Voir « Problèmes connus ».
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `guide()` = flèche `#fleche` (classes `bas`, `cote`), `.hint`, bouton vert de `#ask`, but de `target()` avec `flB` ; `voir(j,k)` et `ouvre(j,k)` glissent la carte jusqu'au bâtiment k et le touchent ; `t10.py` robot qui note toute fenêtre `#ask` qui défile ou dont un bouton sort, rechargement au milieu).
- Testé au doigt : nouvelles parties 2e (390×700, deux fois), 3e (568×320), 5e (667×375) : tutoriel fini, rechargées au milieu sans perte ; liste des bâtiments en 390×700, 360×600, 740×360, 1024×700 (captures regardées) ; partie de visite au hasard en 568×320, 390×700, 740×360, 1024×700 avec rechargement (7 ou 8 îles, 40 Lumis, rien perdu) ; fenêtres de six bâtiments + Améliorer en 568×320 ; missions dans six formats. Aucune erreur dans la console, aucune 404.
- Publié : `index.html` (version 1798760165-9836). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 31 décembre 2026 (21 h, séance de 20 h 54) — séance TEST : barque, carte, petits téléphones couchés
- Dernière entrée = construction (18 h) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798736671-df73). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là, à jour avec `origin/main`.
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `guide()` = flèche `#fleche` (classes `bas`, `cote`), bouton vert de `#ask`, `.hint` ; `isle()` = flèche du bord `flB` ou but de `target()` ; `rob.py` au hasard avec rechargement au milieu et à la fin ; dans la barque, il choisit la bonne bouée 8 fois sur 10, sinon il y reste longtemps). Attention : la carte des mondes n'est pas dans `#ask` ; un toucher sur le bateau l'ouvre bien (vérifié trois fois de suite).
- Au doigt : partie de visite au hasard (160 à 250 touchers) en 390×700, 740×360, 360×600, 1024×700, 640×360, 568×320 : voyages, île lointaine ouverte (8 îles), jeux, missions ; sauvée et rechargée identique à chaque fois. Nouvelles parties : tutoriel fini en 360×600 (4e), 568×320 (3e), 740×360 (6e), 640×360 (1re) ; 390×700 (2e) jusqu'aux fleurs ; rechargées au milieu et à la fin sans perte. Barque jouée jusqu'au bout (essai « Touche le 5 » puis questions) en 740×360. Création du personnage (quatre onglets) en 360×600 et 390×700. Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : réponse cachée par la barque en couché (gênant) ; « Continuer » hors de l'écran en 568×320 (gênant sur ce petit format) ; noms de la carte en 640×360, « = ? » seul, boutons de la tenue (joli). Noté : missions du jour en 568×320 (joli).
- Publié : `index.html` (version 1798749895-7ad3). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 31 décembre 2026 (18 h, séance de 17 h 54) — construction : les jeux des mondes sur le paysage du monde
- Dernière entrée = TEST (15 h) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798728435-9d58, `index.html` identique au dépôt). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `reset` sur `origin/main`).
- Fait : les jeux pour apprendre lancés dans un monde montrent le paysage de ce monde (Lagon, Glaces, Célestes, Bois, Feu, Brumes) au lieu du Port, comme les refuges et « On joue où ? » ; carte des mondes en couché : noms sur une ligne. Aucune image nouvelle (`scene_*` déjà en ligne, vérifié avec `list_files`).
- Testé au doigt (bloc-notes : `lib.py` toucher par CDP ; `t3.py` = Continuer → Voyager → carte → monde → Jouer → chaque jeu → Sortir ; partie de visite avec `G.lv.litN` déjà vus) : Lagon (390×700), Feu (740×360), Brumes (1024×700), captures regardées, textes lisibles sur les paysages sombres. Partie de visite : voyage aux Glaces, sauvée, rechargée identique (7 îles, 22 bâtiments au Port, 40 Lumis). Nouvelle partie 2e en 360×600 (début du tutoriel). Aucune erreur dans la console, aucune 404.
- Publié : `index.html` (version 1798736671-df73).
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 31 décembre 2026 (15 h, séance de 14 h 54) — séance TEST : premiers voyages lointains, bateau, jeux, nouvelles parties
- Dernière entrée = construction (12 h) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798715557-7f07, `index.html` identique au dépôt). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `rob.py` = flèche `#fleche`, `.hint`, bouton `vert` de `#ask` (attention : les cases faites de la préparation ont aussi une classe « ok »), flèche du bord, but de `target()`, sinon au hasard sans les boutons grisés ; `t3.py` premier voyage lointain avec partie de visite réduite à 1, 2 ou 3 îles et `G.lv.litN` déjà vus ; `t4.py` bâtiment → Jouer → Jouer → jeu → Sortir ; `t7.py` toucher du bateau avec journal de `goTo`, `arrive`, `voyage`).
- Au doigt : premiers voyages vers le Lagon (390×700, 740×360), les Glaces (740×360, 390×700, 1024×700) et les Célestes (360×600) : préparation, trois étapes, arrivée, premiers bâtiments, rechargement identique. Friterie, beffroi, observatoire, serre (390×700), boulangerie, moulin, tour de guet, atelier (740×360) : Jouer → jeu → Sortir. Kartié → Montre-moi → nid → Retour → « On joue où ? ». Partie de visite au hasard (250 à 300 touchers) en 390×700, 360×600, 740×360, 1024×700 : voyages, île lointaine ouverte, un Lumi trouvé, réglages ; rechargée identique. Nouvelles parties 6e (390×700), 2e (740×360, 360×600), 1re (360×600), 4e (390×700, tutoriel fini), 5e (740×360). Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : bouton resté à la fin de la traversée (question « undefined », gênant) ; toucher du bateau qui choisissait un monde à la place de l'enfant (gênant) ; traîneau sur les vagues (joli) ; « ! » et « ? » seuls sur leur ligne (joli). Vérifié après : quatre traversées sans « undefined », dernière étape une seule fois ; bateau touché trois fois de suite = carte ouverte à chaque fois (360×600, 740×360).
- Publié : `index.html` (version 1798728435-9d58). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; jeux des mondes sur les fonds du Port (question 1) ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 31 décembre 2026 (12 h) — construction : le voyage lointain parle du bon véhicule et passe sur la mer
- Dernière entrée = TEST (9 h) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798706197-5d31, `index.html` identique au dépôt). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout main` + `pull`).
- Choisi : le « joli » noté ce matin (traversée sur le décor du Port, « Prépare le bateau » pour un ballon), finition sûre qui rapproche le voyage des art kits. Aucune image nouvelle : `fond_carte_archipel` et les six véhicules (planche `prod_sac_farine`) sont déjà en ligne.
- Testé au doigt (bloc-notes : `lib.py` toucher par CDP ; `t3.py` = Voyager → carte → monde → préparer chaque pièce → Oui → En route → trois étapes avec réponses au hasard, Sortir à la 2e puis reprise → Débarquer → rechargement ; sauvegarde = partie de visite réduite à 3 îles, lits déjà montrés) : Feu (390×700), Célestes (740×360), Bois Clairs (1024×700), Brumes (360×600, avant et après la version courte « la barque »). Captures regardées : noms et pièces justes, image du véhicule, questions sur la mer (vagues, brume claire, rochers), arrivée en grand. Partie de visite complète (7 îles) rechargée identique en 390×700 et 740×360. Aucune erreur dans la console, aucune 404.
- Trouvé en testant et corrigé : en 360×600, « Prépare la barque des brumes. » sur deux lignes poussait « Une autre île » sous le bord.
- Publié : `index.html` (version 1798715557-7f07).
- Reste : K (4 janv.) ; réponses de l'auteur ; jeux des mondes sur les fonds du Port (question 1) ; `kit2.js` (4,4 Mo) encore chargé avant le titre ; le traîneau glisse encore sur des vagues (animation commune). Prochaine séance : TEST.

### 31 décembre 2026 (9 h) — séance TEST : voyage lointain, nouveau monde, terres et monument
- Dernière entrée = construction (0 h) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798672317-9791). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `checkout -B main origin/main`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `JS_GUIDE` = flèche `#fleche`, `.hint`, bouton vert de `#ask`, flèche du bord, but de `target()` ; `voir(j,expr)` glisse la carte jusqu'à un objet ; `pas()` au hasard). Attention : `touche('Construire')` trouve d'abord la consigne du haut qui contient ce mot, viser `#cOk` ; un toucher sur un objet lointain fait d'abord marcher le héros, la fenêtre arrive plusieurs secondes après.
- Au doigt : premier voyage lointain (partie de visite réduite au Port, Lagon, Glaces) vers les Célestes (390×700) et le Feu (740×360) : préparation (coque, voile, goûter, cadeau), trois étapes avec questions et « Sortir », arrivée en grand, « Débarquer » ; puis trois premiers bâtiments du monde en suivant seulement la flèche (390×700, 740×360, 1024×700) ; « Le plan » s'ouvre bien. Lagon : panneau à vendre → « Agrandir l'île » → Oui (terre achetée) ; monument → Améliorer → Non → Améliorer → Oui (niveau 4). Glaces en 740×360 : monument au maximum. Rechargé après chaque parcours : îles, terres, niveaux, Lumis identiques. Trois nouvelles parties au robot (2e 390×700, 4e 740×360, 6e 1024×700, 150 touchers) rechargées au milieu et à la fin sans perte. Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : « Non » qui fermait la préparation du véhicule (gênant) ; matière absente du prix et écrasée (joli) ; flèche sur la bulle de Basile pendant le vol de caméra (joli). Notés : décor du Port pendant la traversée, flèche sur l'onglet « Bâtiments » (joli).
- Publié : `index.html` (version 1798706197-5d31). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; jeux des mondes sur les fonds du Port (question 1) ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres).

### 31 décembre 2026 (0 h, séance du 30 déc. 23 h 54) — construction : le paysage de chaque monde derrière son refuge
- Dernière entrée = TEST (20 h 54) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt (sha256 de `index.html`). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git fetch` + `reset` sur `origin/main`).
- Choisi : une finition sûre qui rapproche le jeu des art kits (demande prioritaire de l'auteur). Les refuges des six mondes montraient le port de nuit derrière la pièce ; maintenant le Lagon, les Glaces, les Célestes, les Bois, le Feu et les Brumes ont chacun leur grand paysage. Aucune image nouvelle (les six `scene_*` sont déjà en ligne, vérifié avec `list_files`).
- Testé au doigt (bloc-notes : `lib.py` toucher et glisser par CDP, `voir(t,k)` glisse la carte jusqu'à un bâtiment, `fermeAsk`, `robot`) : Voyager → carte → monde → glisser jusqu'à la maison du monde → toucher → Entrer → pièce avec le bon paysage → Décorer → Fini → Sortir, pour Lagon (390×700), Glaces (360×600), Feu (740×360), Célestes (640×360), Bois (390×700), Brumes (1024×700) ; maison du Port inchangée. Partie de visite (7 îles) sauvée dans un monde et rechargée identique (390×700, 740×360). Nouvelles parties (1re en 390×700, 3e en 1024×700) jusqu'à la pose de la maison, rechargées identiques. Aucune erreur dans la console, aucune 404. Note robot : la flèche jaune de l'île est dessinée sur le canvas (pas de `#fleche` sur l'île) ; pendant la pose, `target()` est nul, il faut toucher la place proposée.
- Publié : `index.html` (version 1798672317-9791).
- Reste : K (4 janv.) ; réponses de l'auteur ; jeux des mondes sur les fonds du Port (question 1) ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 30 décembre 2026 (20 h 54) — séance TEST : nouvelles parties, partie de visite, carte des mondes
- Dernière entrée = construction (17 h 54) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée = dernière publication (1798650876-f028). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; `rob.py` touche la flèche `#fleche`, l'aide qui brille, la flèche du bord `flB`, les boutons des fenêtres, le but de `target()` ; dans un jeu, presque jamais Sortir). Attention : `#ask` est en `position:fixed`, `offsetParent` est nul, tester la taille ; un toucher pendant que la caméra vole vers un but peut tomber à côté (pas un défaut du jeu).
- Nouvelles parties au doigt : 2e (390×700), 4e (740×360), 6e (640×360), 1re (1024×700) et quatre courtes (1re à 6e) : tutoriel fini dans les parties longues (m = 8, trois bâtiments), rechargées au milieu sans perte. Partie de visite au hasard (200 touchers) en 390×700, 360×600, 740×360, 1024×700 : un Lumi trouvé, voyages, sauvée et rechargée identique (22 bâtiments au Port, 10 par monde, 40 ou 41 Lumis, décorations). Parcours dirigé au doigt en 360×600 et 1024×700 : bâtiment → Jouer (paie et ouvre le jeu) → réponses → Sortir ; Améliorer → « Ça coûte » → Oui ; Voyager → carte ; maison → Entrer → Décorer → Fini. Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : carte des mondes vide à la 1re ouverture (gênant sur téléphone lent). Vérifié après : réseau lent (« Un instant… » 2 s puis carte complète), réseau normal (images déjà prêtes, carte immédiate), bateau du ponton en 740×360.
- Publié : `index.html` (version 1798662944-5832). Aucune image nouvelle (celles de la carte étaient déjà en ligne).
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : construction (finitions sûres ou allègement).

### 30 décembre 2026 (17 h 54) — construction : jeu plus léger (dessins de secours), pas de visiteur à l'ouverture
- Dernière entrée = TEST (14 h 54) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt avant de commencer (sauf `compte/`, voulu). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git pull`).
- Choisi : allègement du « jeu lourd » sans fichier nouveau. Mesuré d'abord quelles images de `kit2.js` le jeu dessine vraiment (copie de test qui note chaque lecture de `KIT` et `IM`, quatre parties au hasard de 150 touchers en 390×700, 740×360, 1024×700) : 95 images servent tout le temps (habitants, héros, décors, icônes) ; les vieux bâtiments du village ne servent que les 10 premières secondes. Ceux-là seulement sont réduits (voir « Problèmes connus ») : −0,5 Mo à télécharger, −11 Mo de mémoire.
- Trouvé en testant et corrigé : un visiteur juste après l'ouverture du jeu (joli).
- Testé : dessins de secours vus à l'écran (images de `art/` bloquées, 390×700 en double résolution : nets) ; partie de visite au hasard (110 à 200 touchers, voyages, une île lointaine ouverte) en 390×700, 360×600, 740×360, 1024×700, sauvée et rechargée identique (7 ou 8 îles, 22 bâtiments au Port, 40 Lumis, décorations) ; nouvelles parties en 390×700, 740×360, 1024×700 rechargées identiques ; après rechargement, plus de visiteur nouveau. Aucune erreur dans la console, aucune 404.
- Publié : `index.html`, `kit2.js` (version 1798650876-f028). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,4 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 30 décembre 2026 (14 h 54) — séance TEST : nouvelles parties jusqu'au bout du tutoriel, jeux, flèche du bord
- Dernière entrée = construction (11 h 54) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt avant de commencer (1798629263-a02f). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là.
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP ; attention, `#fleche` est en `position:fixed`, donc `offsetParent` est toujours nul : tester la taille ; `voir(k)` attend que la caméra soit arrêtée ; un toucher sur un bâtiment fait d'abord marcher le héros, la fenêtre arrive après : attendre `#ask`, puis 0,9 s avant de toucher dedans).
- Nouvelles parties au doigt, **tutoriel fini dans 8 sur 8** : 390×700 (6e, 3e, 2e), 360×600 (1re), 740×360 (6e, 2e, 4e), 640×360 (5e), 1024×700 (4e), rechargées au milieu sans perte ; deux continuées 170 touchers après le tutoriel (jeux, lettres, mots, plan, caisses). Partie de visite au hasard (100 à 120 touchers) en 390×700, 360×600, 740×360, 1024×700 : voyages (dont une île lointaine), réglages, jeux ; sauvée et rechargée identique. Jeux d'arcade au doigt (livraison, caisses, miroirs) en 390×700, 740×360, 1024×700. Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : flèche du bord qui prenait le toucher d'un bâtiment voisin (gênant) ; « 2. » seul sur sa ligne (joli). Vérifié après : beffroi ouvert depuis le phare en 740×360, flèche touchée = maison ; tutoriel fini en 740×360, 640×360, 390×700.
- Publié : `index.html` (version 1798642807-9a37). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,9 Mo) encore chargé avant le titre. Prochaine séance : construction (rien à construire : finitions sûres ou allègement).

### 30 décembre 2026 (11 h 54) — construction : écran titre plus rapide sur téléphone
- Dernière entrée = TEST (8 h 54) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt avant de commencer. L'outil `add_repo` n'était pas disponible, le dépôt était déjà là.
- Choisi : le problème « jeu lourd » signalé par l'auteur, sans rien changer à ce qu'on voit et sans fichier nouveau. Les noms et tailles des Lumis (`LUD`, `LUM_M`, 22 Ko) sont maintenant écrits dans `index.html` ; `lumis3.js` (leurs dessins) se charge après l'écran titre (`luB`). Si l'enfant touche Jouer avant la fin, « Un instant… » attend (`go2`, le jeu reste en mode titre pendant l'attente : aucun visiteur, rien dessiné). Les quatre premiers Lumis restent dans `kit2.js`.
- Mesuré (téléphone moyen simulé : 15 Mbit/s, processeur 4× plus lent) : écran titre en 5,4 s au lieu de 7,0 s, 6,9 Mo au lieu de 9,8 Mo.
- Testé au doigt avec `lumis3.js` retardé (3 à 12 s) : partie de visite (7 îles, compagnon Lumi n° 40) → Continuer → « Un instant… » → île ; Mon île → Mes Lumis → fiche (dessins présents) ; sauvée et rechargée identique (7 îles, 22 bâtiments au Port, 10 par monde, 40 Lumis) en 390×700, 360×600, 740×360, 1024×700. Nouvelle partie (année, « Jouer tout de suite », tutoriel) dans les quatre formats, rechargée. Voyage vers un monde et 60 touchers au hasard (compagnon n° 55) en 390×700, 740×360, 1024×700. Aucune erreur dans la console, aucune 404.
- Publié : `index.html` (version 1798629263-a02f). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; `kit2.js` (4,9 Mo) encore chargé avant le titre. Prochaine séance : TEST.

### 30 décembre 2026 (8 h 54) — séance TEST : partie de visite au doigt, maison, voyages, nouvelles parties
- Dernière entrée = construction (allègement du matin) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt avant de commencer (sauf `compte/`, voulu). L'outil `add_repo` n'était pas disponible, le dépôt était déjà là (`git pull`).
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `GUIDE` = flèche `#fleche` (classes `bas` et `cote`), bouton de `#ask`, flèche du bord `flB`, but de `target()` ; `t4.py` parcours, `t7.py` Décorer, `rob.py` au hasard). Attention : les textes des boutons ont des espaces insécables (« Retour à l'île »), les normaliser avant de chercher.
- Au doigt, partie de visite, en 390×700, 360×600, 740×360, 1024×700 : Kartié → Montre-moi → Entrer → nid → OK → Retour à l'île ; boulangerie ou potager → Jouer → question → Sortir ; carte des mondes → voyage (Feu, Glaces) ; Décorer → Table → Oui → glisser → OK → Fini (360×600 et 740×360) ; sauvée et rechargée identique (7 îles, 22 bâtiments au Port, 10 par monde, 40 Lumis). Robot au hasard 90 touchers (1024×700, 740×360) : un Lumi trouvé, rechargé. Nouvelles parties 1re, 2e, 4e, 6e (360×600, 390×700, 740×360, 1024×700) rechargées au milieu ; tutoriel fini en 1re (les autres arrêtées par le robot dans la barque et la création du personnage, pas par le jeu). Aucune erreur dans la console, aucune 404.
- Trouvé et corrigé : la flèche sur le bouton d'une fenêtre cachait le texte (joli). Notés : deux « joli » (voir « Problèmes connus »). Rien de bloquant ni de gênant trouvé.
- Publié : `index.html` (version 1798618801-dff6). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; problème connu « jeu lourd » (sortir les images de `kit2.js` et `lumis3.js`, à décider avec l'auteur). Prochaine séance : construction impossible → finitions sûres ou TEST (jeux des mondes, piège, nouvelle partie jusqu'au bout du tutoriel en 6e).

### 30 décembre 2026 (matin) — demande de l'auteur : le jeu est lourd sur téléphone
- Fait, sans rien changer à ce qu'on voit : (1) fonds des anciens jeux cachés dans `kit2.js` et `arcade2.js` réduits (le jeu montre ceux de `art/` ; ils restent en secours) : `outils/alleger_kits.py`, −1,5 Mo à télécharger, environ 60 Mo de mémoire en moins ; (2) maison et jeux (4 Mo) téléchargés seulement 6 s après que l'île est prête et calme, plus au démarrage (`pre`) ; chargés tout de suite si l'enfant y va avant ; (3) 1er jeu des frites : `remplF` attend le kit des jeux ; (4) sol de l'île : 10 millions de points sur téléphone au lieu de 15,5, ancien sol libéré tout de suite, fleurs dessinées une fois puis recopiées, un niveau de bâtiment ne repeint plus le sol, images du sol groupées (450 ms).
- Mesuré : 28,7 → 22,7 Mo et 28 → 23 s avant de jouer (téléphone moyen simulé) ; une peinture du sol −17 % ; île identique sur les captures (avant / après côte à côte).
- Testé : frites (1er jeu sans kit préchargé, images de l'auteur) en 390×700, 360×600, 740×360, 1024×700 ; maison ouverte sans préchargement ; Montre-moi + glisser ; partie de visite 70 touchers au hasard et rechargée identique (390×700, 740×360, 1024×700) ; copie « comme en ligne » sans 404 ; aucune erreur dans la console. Publié : `index.html`, `kit2.js`, `arcade2.js` (version 1798606489-e187).

### 30 décembre 2026 (0 h, séance de 29 déc. 23 h 54) — construction sans étape à construire : deux finitions sûres
- Dernière entrée = TEST (20 h 54) : séance de construction. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt avant de commencer (sauf `compte/`, voulu).
- Fait : (1) jeu des frites, le client servi devient « content » (image de l'auteur du lot Finitions, jusque-là inutilisée) et sautille avant que le suivant arrive ; (2) glisser la carte pendant que la caméra montre un but rend la main à l'enfant (« glisser = regarder »). Voir « Problèmes connus ».
- Testé au doigt (toucher et glisser par CDP, bloc-notes `lib.py`, `t2`–`t5`) en 390×700, 360×600, 740×360, 1024×700 : deux livraisons par format (client content vu sur les captures, bonne image), « Montre-moi ! » puis glissé (la vue reste 3,5 s après) ; partie de visite (7 îles, 22 bâtiments au Port, 10 par monde, 40 Lumis) jouée 70 touchers au hasard, sauvée et rechargée identique dans les quatre formats ; nouvelle partie (2e) jusqu'au ponton avec un glissé pendant le tutoriel. Copie « comme en ligne » (les 512 fichiers) : clients contents chargés, aucune 404 du jeu. Aucune erreur dans la console.
- Publié : `index.html`, `art/index.js`, `art/index.json`, `art/corrections/frites_client_1..3.webp` (version 1798585880-dbd8, toujours 512 fichiers).
- Reste : K (4 janv.) ; réponses de l'auteur ; portraits « content / surpris » des quatre premiers Lumis encore inutilisés. Prochaine séance : TEST (maison en Décorer en 360×600, jeux des mondes, nouvelle partie jusqu'à la fin du tutoriel).

### 29 décembre 2026 (20 h 54) — séance TEST : mondes au doigt, piège et enclos
- Dernière entrée = construction (17 h 54) : séance TEST. Tout le plan est fait sauf K (4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Version en ligne vérifiée identique au dépôt avant de commencer.
- Robot refait (bloc-notes : `lib.py` toucher et glisser par CDP, `voir(k)` glisse la carte jusqu'à un bâtiment, `JS_NEAR` = bâtiment le plus proche du centre ; la carte des mondes est `#mond`, la fenêtre d'un bâtiment est `#ask`).
- Au doigt, partie de visite, en 390×700, 360×600, 740×360, 1024×700 : piège complet (toucher le piège → Carottes mauves → Oui → la cage tombe → « Un lapin ! » → Dans le sac → toucher l'enclos → 7 lapins) ; enclos ; voyages vers Célestes, Bois Clairs, Feu, Brumes avec leurs niveaux du lot Finitions ; fenêtre d'un bâtiment de chaque monde et Améliorer (prix, niveau suivant dessiné). Partie de visite sauvée et rechargée identique (7 îles, bâtiments par île, 40 Lumis). Robot au hasard 160 touchers dans les quatre formats (partie de visite) et deux nouvelles parties (360×600, 740×360) rechargées au milieu. Aucune erreur dans la console, aucune erreur 404.
- Trouvé et corrigé : Améliorer coupé en 360×600 (gênant), Sortir coupé en 1024×700, images du piège à la 1re ouverture (joli). Noté : caméra qui reprend la main après « Montre-moi ! » (joli).
- Publié : `index.html` (version 1798576056-52ce). Aucune image nouvelle (celles du piège et de l'enclos étaient déjà en ligne).
- Reste : K (4 janv.) ; réponses de l'auteur. Prochaine séance : construction impossible → finitions « joli » sûres ou TEST (maison en Décorer en 360×600, jeux des mondes, nouvelle partie jusqu'à la fin du tutoriel).

### 29 décembre 2026 (17 h 54) — construction : les images du lot « Finitions » en ligne
- Dernière entrée = TEST (14 h 54) : séance de construction. Plus d'étape à construire (tout est fait sauf K, 4 janv.) ; questions du 29 déc. 0 h toujours sans réponse : pas reposées. Travail choisi : le problème connu « 106 fichiers pas en ligne », parce qu'en ligne le Port et quatre mondes montraient encore les anciens dessins au lieu des images de l'auteur, avec des erreurs 404.
- Mesuré d'abord sur une copie « comme en ligne » (les 512 fichiers de la version Claude) : 13 fichiers manquants au Port, un par monde pour Célestes, Bois, Feu, Brumes, et le paysage du titre deux jours sur trois.
- Fait : 18 planches collées sous 18 images déjà en ligne (voir « Problèmes connus »), `art/index.json` et `index.js` mis à jour, titre qui lit ses paysages dans la planche. Aucun fichier nouveau, aucun fichier retiré ; les fichiers d'origine restent dans le dépôt.
- Testé : 419 images comparées une à une entre l'ancien site et la copie en ligne (mêmes tailles et mêmes couleurs) ; Port et les six mondes de la partie de visite en 390×700, 360×600, 740×360, 1024×700 : **zéro erreur 404, zéro erreur dans la console** ; captures regardées (potager niveau 3, bûches, Astrolabe des Célestes niveau 5, paysage « horloge » du titre en debout et en couché) ; partie de visite (7 îles) sauvée et rechargée identique dans les quatre formats ; nouvelle partie (1re) jusqu'au début du tutoriel sans erreur.
- Publié : `index.html`, `art/index.js`, `art/index.json` et les 18 images hôtes (version 1798564430-d24a) ; vérifié après coup que les 512 fichiers en ligne sont ceux du dépôt (sauf `compte/`, voulu).
- Reste : K (4 janv.) ; réponses de l'auteur. Prochaine séance : TEST (mondes au doigt avec leurs nouveaux niveaux, enclos et pièges).

### 29 décembre 2026 (14 h 54) — séance TEST : le lot « Finitions » au doigt
- Dernière entrée = branchement du lot « Finitions » (construction) : séance TEST, centrée sur ce lot. Tout le plan est fait sauf K ; questions du 29 déc. 0 h toujours sans réponse : pas reposées.
- Robot refait (bloc-notes : `lib.py` toucher, glisser et pincer par CDP, `suit` = fenêtre, flèche `#fleche`, flèche du bord `flB` ; `robot.py`). 6 nouvelles parties (1re à 6e) en 390×700 (deux), 360×600, 740×360, 640×360, 1024×700 : tutoriel fini dans les six, rechargées au milieu sans perte. Partie de visite au hasard (360 touchers) en 390×700, 360×600, 740×360, 1024×700 : rechargée sans perte ; un robot a ouvert une île lointaine et y a construit. Aucune erreur dans la console.
- Vérifié au doigt : Kartié → Montre-moi → Entrer → nid → OK (quatre formats) ; Décorer, achat et pose de canapé, aquarium, tableau, horloge (meubles du lot : bonne perspective) ; fiches de Duplo, Kartié, Tiktak, Brumette ; Friterie → Jouer → livraison (clients du lot) → Sortir ; voyages vers Célestes et Feu ; coquillage ramassé (+1) ; Port dézoomé (niveaux du lot) ; partie de visite sauvée et rechargée identique (7 îles, 22 bâtiments au Port, niveaux, 40 Lumis, 514 objets).
- Trouvé et corrigé : planche entière montrée au premier voyage et dans les leçons (gênant), boutons de pose de la maison en téléphone debout (gênant), véhicule du trajet rapide (joli). Voir « Problèmes connus ».
- Copie « comme en ligne » (seulement les 512 fichiers de la version Claude) : le jeu marche, mais 13 erreurs 404 au Port (images du lot pas en ligne, limite de 512) : noté.
- Publié : `index.html` (version 1798555454-3858). Aucune image nouvelle (les véhicules sont déjà dans la planche en ligne).
- Reste : K (4 janv.) ; réponses de l'auteur ; place dans la version Claude pour les images du lot. Prochaine séance : construction impossible → finitions « joli » sûres ou TEST (mondes, enclos et pièges au doigt).

### 29 décembre 2026 (soir) — lot « Finitions » livré par l'auteur et branché
- Outil : `outils/kit_finitions.py <dossier des zips décompressés>` refait tout (planches, index, maison2.js, kit2.js, cartes).
- A meubles : 37 dessins dans `maison2.js` (mêmes noms `h_*`, + `h_balle`). `KM[k].a` (point d'appui) et `.e` (emprise) : `sprM` les pose à l'échelle de la grille, appui au centre de l'emprise (le facteur `s` d'avant ne compte plus, sauf la plante qui grandit). Objets de mur peints pour le mur de gauche (`.mur`) : `sprC` défait la pente de `murT` (`MURM`) et les retourne sur le mur du fond ; vignettes du catalogue à plat (`MURM=null`).
- B : Duplo, Kartié, Tiktak, Brumette redessinés (`L0`–`L3` dans `kit2.js`) ; cartes `cartes/duplo|kartie|tiktak|brumette.webp` (`LUM[i].ca`, retour au dessin d'avant si le fichier manque). Portraits « content / surpris » livrés mais pas encore utilisés. À revoir par l'auteur : le monde écrit sur les cartes (Duplo « Lagon », Kartié « Bois », Tiktak « Brumes », Brumette « Célestes ») ne suit pas leur famille dans le jeu.
- C : frites (clients de trois quarts, chariot, crabe, mouton, tronc, friterie) aux mêmes chemins `art/corrections/frites_*` ; versions « content » dans `art/finitions/` (pas encore montrées).
- D : niveaux 2 à 8 de Célestes, Feu, Bois, Brumes en planches `art/mondes/niveaux_<monde>.webp` (même règle `r` que le lot 2).
- E : Port, une planche par bâtiment (`art/finitions/port_*.webp` ; friterie et beffroi à la place de `art/port3/port_*_n1.webp`). Cinq niveaux pour friterie, potager, beffroi et les dix grands bâtiments (`PNV`, `pNom`, `portB` jusqu'à k=19). `taiB` : même échelle à tous les niveaux, socle qui grandit au plus de 8 % par niveau (`s`, `b` dans l'index). Pièges, enclos et bateau de pêche du lot : pas encore branchés (le piège est animé en pièces). `port_tas_buches` remplace `bois_tas_buches`.
- F + G : véhicules des six mondes, coquillages (3 dessins sur la plage), planches, jouet en bois (produit de l'atelier à la place du voilier), icônes, dans la planche `art/ressources/prod_sac_farine.webp`.
- Artifact plein (512 fichiers) : il reçoit A, B (sans les cartes), C, E friterie/beffroi, F, G ; les autres niveaux restent sur le site seulement (le jeu retombe sur le niveau 1 sans erreur).
- Vérifié : Port niveaux 1 et 5, Feu et Célestes niveaux 1 et 5, maison avec tous les meubles (390 et 430 de large), fiche de Duplo, carte des mondes, jeu des frites, partie ancienne sans perte (22/60/40/133), deux robots (téléphone et tablette couchée) sans erreur.

### 29 décembre 2026 — demande d'art kit « lot Finitions » envoyée à l'auteur
- Document : https://claude.ai/artifact/DtZKZiCGYU2zhBe4zJNxMu (Claude Docs). Lots, dans l'ordre : A meubles de la maison dans la perspective 2:1 des intérieurs (37 images, noms `h_*` actuels), B les quatre premiers Lumis (Duplo, Kartié, Tiktak, Brumette) dans le style des 100 autres (`lumi_<nom>`, `_carte`, `_content`, `_surpris`), C clients des frites vus de 3/4 (`frites_client_<n>_attend|_content`), D niveaux 2-5 de Célestes, Bois, Feu, Brumes (format du lot 2), E Port ancien style (friterie, beffroi, potager, 10 bâtiments, enclos, piège, bateau de pêche, bûches), F véhicules `world_<monde>_vehicule`, G coquillages de plage, planches, jouet en bois.
- À l'arrivée d'un lot : le ranger en planches (limite de 512 fichiers dans la version Claude), le brancher, vérifier comme le dit la dernière section du document.

### 29 décembre 2026 (11 h 54) — séance de construction sans étape à construire → TEST et corrections
- Dernière entrée = TEST (8 h 54), donc construction ; mais tout est fait sauf K (4 janv.), et le vélo et la suite attendent les réponses de l'auteur aux questions du 29 déc. 0 h (**pas reposées**). Séance TEST, corrections seulement.
- Robot refait (bloc-notes : `robot.py` toucher par CDP, `visite.py`, `box.py`, `plan.py`, `debord.py` qui ouvre les 22 écrans pour apprendre dans les six années et cherche les boutons hors de l'écran). 9 nouvelles parties en 390×700, 360×600, 740×360, 640×360, 1024×700 (120 à 450 touchers), rechargées au milieu sans perte ; tutoriel fini dans 7. Partie de visite (7 îles) au hasard en 390×700, 740×360, 1024×700 : voyage dans un monde, Lumi trouvé, rechargée sans perte. Aucune erreur dans la console.
- Trouvé et corrigé : (bloquant en couché) Valider du « Plan » hors de l'écran ; (gênant) boutons de la fiche d'un Lumi hors de la fenêtre ; (joli) bulle de la maison sur « Retour à l'île » en couché ; (joli) consigne du haut qui prenait les touchers des bâtiments dessous. Voir « Problèmes connus ».
- Vérifié au doigt : Kartié → Montre-moi → Entrer → nid → OK → Retour à l'île (740×360, 390×700, 1024×700) ; Mon île → Mes Lumis → Solaro → Viens avec moi (740×360, 390×700) ; 2 nouvelles parties après correction (740×360 et 390×700) jusqu'à la fin du tutoriel.
- Publié : `index.html` (version 1798544513-382a). Aucune image nouvelle.
- Reste : K (4 janv.) ; réponses de l'auteur ; « joli » encore ouverts. Prochaine séance : TEST (couvrir les mondes, la maison en Décorer, les pièges et l'enclos au doigt).


### 29 décembre 2026 (8 h 54) — séance TEST : nouvelles parties, partie de visite, deux finitions
- Dernière entrée = TEST (0 h), mais il n'y a plus rien à construire (tout est fait sauf K ; vélo et suite en attente des réponses de l'auteur aux questions du 29 déc. 0 h, **pas reposées**) : séance TEST et finitions « joli » sûres, comme prévu.
- Robot refait (bloc-notes : `lib.py` avec toucher par CDP, `robot.py`, `visite.py`) : 7 nouvelles parties en 390×700 (deux), 360×600, 740×360, 640×360 et 1024×700, de 240 à 480 touchers, rechargées au milieu sans rien perdre ; tutoriel fini dans 5 (les deux autres encore à la barque, réponses au hasard). Aucune erreur dans la console.
- Partie de visite (7 îles : 22 bâtiments au Port, 60 dans les mondes, 40 Lumis, 133 décorations) en 390×700, 740×360 et 1024×700 : Kartié → Montre-moi → Entrer → nid → OK → Retour à l'île, jeux, carte, voyages (Lagon, Glaces, Feu) ; sauvée et rechargée identique.
- Corrigé (joli) : flèche sur le compteur de bois dans la maison ; visiteur juste à l'arrivée dans un monde (vérifié : aucun visiteur juste après le voyage, un visiteur possible ensuite).
- Publié : `index.html` (version 1798532209-43b1). Aucune image nouvelle.
- Reste : K (4 janv.) ; jeux et refuges des mondes sur le fond du Port (question à l'auteur) ; autres « joli » ouverts. Prochaine séance : construction impossible → finitions « joli » sûres ou TEST.

### 29 décembre 2026 (0 h) — séance TEST : tutoriel en couché, chaîne du bois, « Il te manque »
- Dernière entrée = construction (20 h 54) : séance TEST. Toutes les étapes sont faites sauf K (4 janv.) ; les retours du bêta-test sont tous traités, sauf le vélo (« plus tard »).
- Robot refait (bloc-notes : `robot.py`, `lib.py` avec `swipe` par CDP et `montre`, `settle`). 9 nouvelles parties de la 1re à la 6e en 390×700, 360×600, 740×360, 640×360 et 1024×700, rechargées au milieu, aucune erreur dans la console.
- Trouvé et corrigé : (bloquant en couché) la flèche du bord tombait sur le marché pendant « Qui se cache là ? » : 0 partie sur 3 finissait le tutoriel en couché, **5 sur 5 après correction** ; (gênant) leçon « Coupe un arbre » impossible avec 40 bois ou plus.
- Vérifié au doigt : partie de visite (Kartié → Montre-moi → Entrer → nid → OK → Retour à l'île) ; chaîne du bois scierie → atelier → marché (+8 pièces) en 390×700, 740×360, 1024×700 ; « Il te manque » (un seul bouton vert → jeu → Sortir) en 390×700 et 740×360 ; pastille « 3/10 » ; carte et voyage vers le Lagon et les Glaces ; partie de visite rechargée sans rien perdre (7 îles, 22 bâtiments au Port, 40 Lumis, 133 décorations, `G.pl`).
- Publié : `index.html` (version 1798500228-44e8). Aucune image nouvelle.
- Questions sur la suite envoyées à l'auteur (vélo, chaînes dans les mondes, priorité des prochains jours, test sur vrai téléphone) : **attendre ses réponses, ne pas les reposer**. Prochaine séance : construction impossible (tout est fait sauf K et le vélo, en attente) → finitions « joli » sûres ou TEST.

### 28 décembre 2026 (20 h 54) — construction : « construire fait avancer » et chaîne du bois
- Dernière entrée = TEST (17 h 54) : séance de construction, suite des retours du bêta-test dans l'ordre (point 3, puis point 4).
- Fait : pastille « 4/10 » sur Mon île ; « Il te manque » avec un seul gros bouton vert ; chaîne du bois scierie → atelier → marché (source de pièces limitée, un tour tous les deux jeux) avec sa leçon et le conseil des habitants (détails dans les cases cochées).
- Images : la version Claude est pleine (512 fichiers). `ico_planche`, `bois_pile_planches`, `prod_gerbe_ble`, `prod_panier_pommes`, `prod_caisse_carottes`, `prod_citrouille` (réduites à 200 px de haut) sont ajoutées à droite de `prod_sac_farine.webp` ; `index.json` et `index.js` pointent dessus (`c`). Les fichiers d'origine restent dans le dépôt. Pour d'autres images : même méthode.
- Testé : chaîne complète au doigt (scierie, atelier, marché) en 390×700, 360×600, 740×360, 1024×700 ; leçon « Nouveau ! » ; « Il te manque » dans quatre formats ; pastille et menu ; bulles servies par la planche (fichiers séparés retirés dans la copie de test) ; partie de visite (7 îles, 22 bâtiments au Port, niveaux, 40 Lumis, 133 décorations) rechargée identique avec `G.pl` ; nouvelle partie jusqu'au tutoriel ; aucune erreur dans la console. Publié : `index.html`, `art/index.js`, `art/index.json`, `art/ressources/prod_sac_farine.webp` (version 1798488703-1622).
- Reste : « Trop de bois » (coquillages déjà limités ; le bois éparpillé est réglé), vélo plus tard, puis K. Prochaine séance : TEST.

### 28 décembre 2026 (17 h 54) — séance TEST : partie neuve, partie de visite, maison
- Dernière entrée programmée = construction (14 h 54) : séance TEST. Pendant ce test, une autre séance (17 h à 18 h 15) a poussé la partie « Clarté » : mes propres essais sur les mêmes points (une suggestion à la fois, lits, qui parle) ont été **abandonnés** au profit des siens ; je suis reparti de sa version (780ef1c) et je n'y ai ajouté que ce qui manquait à la case « Maison ».
- Robot refait (bloc-notes) : flèche `#fleche`, fenêtre (bouton vert surtout), indice, flèche du bord seulement sur l'île (`flB` reste vrai pendant un jeu : à ne pas toucher alors), but de `target()`, Sortir de temps en temps, sinon au hasard ; rechargement au milieu ; option partie de visite.
- Joué : 16 nouvelles parties (1re à 6e) en 390×700, 360×600, 740×360, 1024×700, et 10 parcours de la partie de visite (7 îles) : rechargées sans rien perdre (bâtiments par île, niveaux, Lumis, 133 décorations), aucune erreur dans la console. Le robot va jusqu'au voyage dans les mondes.
- Vérifié au doigt sur la version finale : Kartié → Montre-moi → Entrer → nid → OK → « Retour à l'île » ; coffre (+9) ; refuge du Lagon (« Donner à boire » → besoin rempli) ; porte (coin avant) qui ramène sur l'île ; quatre formats.
- Ajouté (case Maison) : bouton principal selon ce qu'il y a à faire, marche du coin avant = sortir, « Retour à l'île » sur une ligne en 360-390 px. Publié : `index.html` (version 1798480134-2d12). Aucune image nouvelle.
- Reste (ordre de l'auteur) : « construire fait avancer » (progression visible, écran « il te manque »), puis ressources (pièces, chaîne du bois). Prochaine séance : construction.

### 28 décembre 2026 (17 h) — demande de l'auteur : partie « Clarté » des retours du bêta-test
- Une seule suggestion à la fois : pas d'emplacement « + » pendant une leçon, pas de nouvelle leçon tant que le « + » attend (`PLOT`, `LEC`).
- Lits : plus le mot « lit » (confondu avec le meuble Lit à acheter) : « Kartié arrive chez toi ! », fenêtre « veut habiter chez toi ! Son nid est déjà prêt… Rien à acheter », dans la maison « Voici le nid de Kartié. Touche où le mettre. ».
- Lumi d'un autre monde : Basile dit son nom et où le retrouver (plus de « Viens me voir là-bas » sans visage).
- Visiteurs : apparaissent dans une cachette dégagée et proche du héros (3 meilleures).
- Maison : gros bouton « Retour à l'île » (`rS`), « Décorer » en second ; caché pendant qu'on place un nid. Toucher la porte (bord avant gauche, là où le héros entre) = sortir.
- Testé : partie de visite (Kartié) en 390×700 et 740×360, maison, porte, retour ; monde du Lagon ; deux nouvelles parties au robot ; anciennes parties rechargées sans perte ; aucune erreur.
- 17 h 30 : habitants qui guident (`conseil`), toucher la brume ouvre la construction.
- 17 h 45 : phare au bord de l'eau ; coupes d'arbres limitées.
- 18 h 15 : après chaque bâtiment, Basile dit « N bâtiments sur 10, encore X pour chasser la brume » ; « Il te manque » dit que le bouton lance le bon jeu ; plus de bois éparpillé dans les zones qui se découvrent (seulement les 4 du tutoriel) ; coquillages sur la plage du Port (`coqs`, `coqD`, `G.cq` : un par jeu pour apprendre, 3 au plus, un toucher = +1).
- Reste : pièces (source limitée), chaîne du bois (arbre → scierie → atelier → marché), vélo plus tard.

### 28 décembre 2026 (14 h 54) — construction : retours du bêta-test, partie « Vrais bugs »
- Dernière entrée programmée = TEST (11 h 54) : séance de construction. Toutes les étapes du plan sont faites sauf K ; le travail est la liste « Retours du bêta-test » de l'auteur, dans l'ordre. Rien touché dans `compte/`, `supabase/`, `parents.html`, pages légales, paiement.
- Fait : les 9 « vrais bugs » (cochés ci-dessus, détail dans chaque case), plus deux points de « Clarté » (missions, fantômes).
- Testé : générateurs de calcul (200 tirages par jeu et par année, aucun négatif) ; jeux pour apprendre (Lire, mots, lecture, problèmes, filets, phrases) en 360×600, 390×700, 740×360 ; « + » → liste → pose → Construire au doigt en 390×700, 740×360, 1024×700 ; frites (crabe, héros en haut) ; glissé de carte pendant la marche ; missions ; partie de visite (7 îles) rechargée sans rien perdre ; monde des Bois Clairs (liste, noms) ; 5 nouvelles parties au robot (1re, 2e, 3e, 5e, 6e ; quatre formats, 300 touchers) : tutoriel fini dans 4, rechargées identiques ; aucune erreur dans la console. Aucune image nouvelle. Publié : `index.html` (version 1798468034-9a49).
- Robot : ajouter `#in button:not(#quit),.pl,.coin,.tray>*` à ce qu'il touche dans les jeux (sinon il reste au ponton). Attendre 0,7 s après l'ouverture d'une fenêtre (touchers ignorés 0,6 s).
- Reste (dans l'ordre de l'auteur) : « Clarté » (une seule suggestion à la fois, lits des Lumis, bouton principal de la maison et sortie par la porte, qui parle et où, premier Lumi dégagé), puis « construire fait avancer », puis les ressources (trop de bois gratuit). Prochaine séance : TEST.

### 28 décembre 2026 (14 h) — demandes de l'auteur : accès payant ou offre des 30, accueil refait
- Base installée par l'auteur (`compte/schema.sql`, fin) : plus de place offerte automatique ; `prendre_offre(facebook, tel)` ; `acces()` sans essai (offre 1 an ou abonnement payé) ; `admin_inscrits` montre Facebook, téléphone, abonnement. La famille bêta (place n° 1) garde son année.
- Inscription en **4 étapes** : compte, email, enfant, **accès** (offre des 30 : « je suis dans le groupe Facebook » ou numéro pour WhatsApp ; ou abonnement payé tout de suite chez Mollie). Une famille sans accès qui revient retombe sur l'étape 4.
- Fonctions Mollie **pas encore installées** (`supabase/functions/`, versions en un fichier pour l'éditeur de Supabase) ni la clé `MOLLIE_KEY` : en attendant, « Payer » dit que le paiement n'est pas ouvert.
- `accueil.html` refait sur la structure de Mollie : promesse qui tourne (« Le jeu où ton enfant… »), petites notifications d'exemple, année puis essai, onglets « ce qu'il apprend », espace parents en trois points, collection, « prêt en 2 minutes » et confiance, deux cartes de prix (offre / abonnement), questions, grand pied de page. Plus de « 3 jours d'essai » nulle part.
- Retours du bêta-test de l'auteur (34 points) : liste dans la conversation, à reprendre dans « Problèmes connus » à la prochaine séance de construction.

### 28 décembre 2026 (11 h 54) — séance TEST : lit des Lumis, voilier devant un bâtiment, partie de visite
- Dernière séance programmée = TEST (8 h 54), mais les entrées suivantes sont des constructions de l'auteur (comptes, tunnel, polices) : séance TEST. Toutes les étapes sont faites sauf K (4 janv.) ; consigne du 27 déc. 12 h 30 respectée (corriger, pas de nouveauté). Questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées. Aucune image nouvelle dans `art/`.
- Vérifié d'abord : `index.html` en ligne = celui du dépôt ; `polices.css` en ligne, polices bien chargées (Baloo 2, Nunito) sans Google. La version Claude reste à 512 fichiers.
- Joué avec le robot (flèche, indice, fenêtre, flèche du bord, but de `target()`, sinon au hasard) : 8 nouvelles parties de la 1re à la 6e en 390×700, 360×600, 740×360 et 1024×700, rechargées deux fois en route (après « Continuer ») et à la fin : rien de perdu, aucune erreur. Partie de visite (7 îles) jouée au hasard en 390×700, 360×600, 740×360 et 1024×700 : rechargée identique.
- Parcours au doigt dans les quatre formats : fenêtre du lit de Kartié → Montre-moi → marche → Entrer → nid → merci ; leçon « Coupe un arbre » ; Voyager → Bois Clairs ; un bâtiment du monde ; Friterie (Jouer, payer, jouer, Sortir) ; rechargement : les 7 îles, niveaux, Lumis et île courante gardés.
- Corrigé : voilier qui prenait les touchers du bâtiment derrière lui (gênant), flèche sur « Entrer » pour le lit (gênant). Noté : pièces serrées au marché en couché (joli). Publié : `index.html` (version 1798456694-e00b).
- Prochaine séance : construction impossible (tout est fait, sauf K) → brancher les prochains lots d'images s'ils arrivent, sinon finitions « joli » sûres.

### 28 décembre 2026 (12 h 30) — demande de l'auteur : aucune porte vers le jeu sans compte
- `index.html` (sur le site) : sans session de parent (`sb-…-auth-token`), on arrive **toujours** sur `accueil.html`, même avec une ancienne partie sur l'appareil ; l'ancien passe-droit `?jeu` est retiré (seul `?compte` reste, pour les essais). L'ancienne partie n'est pas perdue : elle est proposée à l'étape 3 de l'inscription.
- `parents.html` : plus de lien « Retour au jeu » ; connecté : « Jouer ▶ » ou « Aller jouer ».

### 28 décembre 2026 (12 h) — demande de l'auteur : tout le tunnel revu (inspiré de Duolingo, Netflix, Prodigy)
- Deux chemins séparés. **Nouveau** : accueil → année → essai de 3 questions → « Garder son palais : créer son compte » → `parents.html?neuf` en 3 étapes avec barre de progression (1. email + mot de passe, 2. adresse confirmée, 3. prénom + année + accord) → le jeu s'ouvre sur la création du personnage. **Qui revient** : « Se connecter » → `parents.html?connexion` → « Qui joue ? » dans le jeu (bouton « Espace parents » en haut).
- Tous les boutons de l'accueil mènent directement au tunnel (plus de formulaire e-mail sur l'accueil, l'année choisie est gardée dans `localStorage.inscription`). Bouton du bas : « Essayer gratuitement ».
- Étape 2 : si le lien de l'email s'ouvre dans une autre appli (Gmail…), la page d'origine se connecte seule toutes les 15 s et au retour sur l'onglet (`attente`), ou avec « C'est fait, continuer ». Renvoyer l'email, changer d'adresse.
- Le code à 4 chiffres n'est plus demandé à l'inscription : proposé dans l'espace parents (« Choisir un code »). Plus de bouton « Retour au jeu » sur les écrans de connexion : « ← Accueil ». Dans l'espace parents connecté : « Jouer ▶ ».

### 28 décembre 2026 (11 h 30) — demande de l'auteur : le parcours d'inscription sur téléphone
- `accueil.html` (téléphone, ≤ 560 px) : barre du haut sur une ligne (nom + « Se connecter »), logo et enfants plus petits, les six années visibles dès le premier écran ; l'essai (maison, question, trois réponses) tient sur un écran ; le bouton du bas se cache pendant l'essai ; formulaire sans l'image des enfants, lien Facebook lisible. Ordinateur inchangé.
- `parents.html` : mot de passe de 8 caractères avec « Voir » ; écran « Confirme ton adresse » en trois étapes ; après la confirmation, **un seul écran** (prénom, année déjà choisie sur l'accueil, code à 4 chiffres, accord) puis le jeu s'ouvre directement sur la création du personnage, avec le prénom déjà écrit. Durée de jeu et matières : plus tard dans Réglages.
- Avant : accueil → formulaire → mot de passe → email → code et accord → liste vide → formulaire de l'enfant → durée → jeu. Après : accueil → formulaire → mot de passe → email → un écran → jeu.

### 28 décembre 2026 (11 h) — demande de l'auteur : abonnements Mollie, pages légales, polices sans Google
- Choix de l'auteur : abonnement automatique (11,95 € par mois ou 93 € par an), **un par famille**, essai de **3 jours** puis blocage doux, renonciation au droit de rétractation cochée au paiement. Vendeur : GNST SRL (BE 1038.440.329), contact yo@leebr.be.
- Base (`compte/schema.sql`, fin) : tables `abonnements`, `paiements`, fonction `acces()` (offre 1 an, essai 3 jours, abonnement payé + 7 jours de marge si actif), `effacer_compte` refuse tant qu'un abonnement tourne.
- Fonctions serveur (`supabase/functions/`) : `abonnement` (commencer, arrêter ; vérifie la session elle-même) et `mollie-webhook` (relit chaque paiement chez Mollie, n'allonge qu'une fois, crée l'abonnement Mollie après le premier paiement). Clé `MOLLIE_KEY` mise par l'auteur dans Supabase, jamais dans le dépôt. Test sans réseau : `deno run -A supabase/functions/test-paiement.ts` (19 vérifications).
- Espace parents : encadré d'état, page « Abonnement », retour de Mollie, « Mon abonnement » dans Mon compte, arrêt avant d'effacer le compte. Jeu (`compte.js`) : si `acces()` dit non, « Ton île t'attend ! Demande à un adulte. », partie sauvée.
- Pages `mentions-legales.html`, `conditions.html`, `confidentialite.html` (cookies : aucun cookie de suivi). Polices servies par le site (`polices.css`, en base64 : un seul fichier) : plus aucun appel à Google.
- **Séances programmées : ne pas toucher à `compte/`, `supabase/`, `parents.html`, aux pages légales ni au paiement.** La version Claude a maintenant 512 fichiers sur 512 : plus aucun fichier nouveau possible, seulement des remplacements.

### 28 décembre 2026 (8 h 54) — séance TEST : parties chargées, mondes, choix du jeu
- Dernière entrée = TEST, mais toutes les étapes sont faites sauf K (4 janv.) et la consigne du 27 déc. 12 h 30 interdit les nouveautés : séance TEST et finitions « joli ». Questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées. Aucune image nouvelle dans `art/`. L'auteur a ajouté `CNAME` (domaine archipeldeslumis.leebr.be) : pas touché.
- Robot refait (bloc-notes) : flèche `#fleche`, indices, fenêtres, **flèche du bord dessinée sur le canvas** (`flB`, à convertir avec `view` et `z`), but de `target()`, sinon au hasard en évitant Sortir. 8 nouvelles parties de la 1re à la 6e en 390×700, 360×600, 740×360, 1024×700 (300 à 600 touchers) : tutoriel fini dans 4, les autres arrêtées par les réponses au hasard (rencontre du Lumi, barque) ; rechargées sans perte, aucune erreur.
- Partie de visite (7 îles : 22 bâtiments au Port, 60 dans les mondes, 40 Lumis, 133 décorations) en 390×700, 360×600, 740×360, 1024×700 : fenêtre du lit, Montre-moi, marche, maison, nid de Kartié, Décorer (achats), Fini ; carte, voyage au Lagon, aux Bois Clairs, au Feu et aux Brumes ; fenêtre de l'Atelier et de l'Alchimie ; « On joue où ? » ; sauvé et rechargé sans rien perdre (82 bâtiments, niveaux gardés, île courante gardée).
- Corrigé : visiteur avant la fenêtre du lit (gênant), fond de « On joue où ? » (joli). Notés : voilier qui cache un bâtiment, visiteur à l'arrivée dans un monde (joli). Publié : `index.html` (version 1798445722-3069).
- Prochaine séance : construction impossible (tout est fait, sauf K) → brancher les prochains lots d'images s'ils arrivent, sinon finitions « joli » sûres (voilier devant un bâtiment).

### 28 décembre 2026 (0 h) — séance TEST : nouvelles parties, partie de visite, fenêtres en petit écran
- Dernière entrée = TEST (20 h 54), mais toutes les étapes sont faites sauf K (4 janv.) et la consigne du 27 déc. 12 h 30 interdit les nouveautés : séance TEST et finitions « joli ». Questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées. Aucune image nouvelle dans `art/` (rien à brancher ni à publier).
- Joué avec un robot qui touche ce que le jeu montre (flèche, indice, fenêtre, but de `target()`), sinon au hasard : 13 nouvelles parties de la 1re à la 6e en 390×700, 360×600, 740×360, 640×360, 1024×700 et 1024×600, rechargées à la fin (aucune perte, aucune erreur). Partie de visite jouée au hasard 250 touchers en 390×700 et 740×360 (maison, Décorer, achats, jeux), rechargée identique.
- Partie de visite (7 îles : 22 bâtiments au Port, 60 dans les mondes, 40 Lumis, 133 décorations) chargée, maison du Port et refuges du Lagon, des Glaces et des Brumes ouverts et quittés, sauvée, rechargée sans rien perdre en 390×700, 360×600, 740×360 et 1024×700. Améliorer au doigt dans le Lagon (Atelier 3 → 4 en 360×600), niveaux gardés au rechargement. 60 images par seconde (téléphone debout et couché).
- Vérifié au doigt : flèche du bord pendant « Qui se cache là ? » → le héros marche jusqu'au Lumi et la rencontre s'ouvre. La bulle « maison + » au-dessus de la brume est le panneau « encore un bâtiment pour chasser ce morceau » (voulu).
- Corrigé : voir les deux cases du 28 déc. 0 h dans « Problèmes connus ». Publié : `index.html` (version 1798414135-b2ed).
- Outils de test : robot simple (`robot.py` refait dans le bloc-notes : flèche `#fleche` → pointe, `.hint`, boutons de `#ask` verts, boutons de `#ov` au hasard, but de `target()` converti avec `I`, `view`, `z`). Attention : l'outil de lecture d'images peut garder en cache une capture réécrite au même nom, changer le nom à chaque fois.
- Prochaine séance : construction impossible (tout est fait, sauf K) → brancher les prochains lots d'images de l'auteur s'ils arrivent, sinon finitions « joli » sûres.

### 27 décembre 2026 (20 h 54) — séance TEST : aides qui brillent au mauvais endroit, préparation du bateau
- Dernière entrée programmée = TEST (17 h 54) mais toutes les étapes sont faites sauf K (4 janv.) et la consigne du 27 déc. 12 h 30 interdit les nouveautés : séance TEST et finitions « joli ». Questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées.
- Joué avec un robot qui touche ce que le jeu montre (flèche, indice qui brille **et qui n'est pas caché**, fenêtre, but de `target()`), sinon au hasard : 12 nouvelles parties de la 1re à la 6e en 390×700, 360×600, 740×360 et 1024×700, rechargées à la fin. Partie de visite : lit de Kartié, carte, voyage vers le Lagon, Atelier (Jouer, Améliorer, prix), préparation du bateau.
- Trouvé et corrigé : aide fausse dans les lettres, les phrases et les filets (gênant), préparation du bateau (voir « Problèmes connus », 27 déc. 21 h).
- Vérifié : partie de visite (7 îles : 22 bâtiments au Port, 60 dans les mondes, 40 Lumis, 133 décorations) chargée, sauvée, rechargée sans rien perdre dans les quatre formats ; aucune erreur dans la console (seule la police Google est bloquée) ; aucune image nouvelle (rien à publier dans `art/`). La séance « Les îles grandissent » publiée pendant ce test a été reprise : mes changements sont passés par-dessus et retestés ensemble. Publié : `index.html` (version 1798403570-a56a).
- Remarqué, pas changé : en couché, un bouton flottant vert « Jouer » près d'un bâtiment et le gros Jouer du bas en même temps (la flèche montre le bon) ; « On joue où ? » toujours sur fond uni.
- Prochaine séance : construction impossible (tout est fait, sauf K) → brancher les prochains lots d'images de l'auteur s'ils arrivent, sinon finitions « joli ».

### 27 décembre 2026 (21 h) — kits « Les îles grandissent » de l'auteur (lot 1 intérieurs, lot 2 Lagon et Glaces)
- **Limite de la version Claude : 512 fichiers, 511 utilisés.** Les images sont donc rangées en planches (atlas) : une entrée d'`art/index.json` = `f` (la planche) + `c` (le rectangle). Le chargeur `aim` découpe déjà selon `c`. Prochains lots : **une planche par monde**, jamais une image par fichier.
- **Lot 2** (`art/mondes/niveaux_lagon.webp`, `niveaux_glaces.webp`, réduites à 75 %) : niveaux 2 à 5 des dix bâtiments, maison 2 à 8. Pris tout seuls par `mondB`. Échelle : champ `r` (taille d'un pixel par rapport au niveau 1, d'après le manifest de l'auteur) lu par `taiB` ; même échelle par case que le niveau 1, plus de grossissement artificiel pour ces images. Vérifié niveau par niveau : les socles gardent la même largeur.
- **Lot 1** (`art/interieurs/interieur_<île>.webp`, réduits à 80 %, et `textures.webp`) : une pièce par île (Port, puis les six mondes), quatre étapes selon le niveau de la maison de l'île (1-2, 3-4, 5-6, 7-8 : `KTE`, `KTI`). Calques `int_<île>_e<n>_fond` (cadre + déco, derrière les meubles) et `_avant` (devant, après les meubles et le héros), champ `o` = place dans le gabarit 1240 du kit, échelle `KS` = 0,6556 (sol du kit = 7,84 cases), murs de 239. Murs et sol peints par le moteur avec les textures du kit (`tex_mur_<île>_1/2`, `tex_sol_…`, 1 aux étapes 1-2, 2 ensuite) tant que l'enfant n'a pas choisi les siens dans Murs / Sol.
- Les refuges des mondes utilisent maintenant ces pièces (avant : les pièces peintes `piece_*` avec coussins). Les nids reprennent leurs places de base (coins) ; les onglets Murs et Sol sont proposés aussi dans les refuges. Anciens `cadre_*` et `piece_*` gardés en secours si une planche manque.
- Testé : les 28 pièces (7 îles × 4 étapes), Port en 390×700, 360×600, 740×360, 1024×700, nid du Lumi et Décorer ; Lagon et Glaces niveaux 1 à 5 (maison 1 à 8) côte à côte et sur l'île ; anciennes parties à 7 îles rechargées sans perte ; nouvelle partie ; aucune erreur.
- Reste pour l'auteur : niveaux 2 à 5 des Îles Célestes, Bois Clairs, Feu et Brumes (même format que le lot 2) ; vues de dos.

### 27 décembre 2026 (17 h 54) — séance TEST : flèche du bord, lit des Lumis, choix de l'île, planches
- Dernière entrée = demandes de l'auteur (construction) → séance TEST, sans nouveauté (consigne du 27 déc. 12 h 30). Toutes les étapes sont faites sauf K (4 janv.) ; questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées.
- Joué avec un robot qui touche ce que le jeu montre (flèche, indice, bouton vert, but de `target()`, flèche du bord), sinon au hasard : nouvelles parties en 1re, 2e, 3e, 4e, 5e, 6e, en 390×700, 360×600, 740×360 et 1024×700 (le robot au hasard reste longtemps dans le ponton, la barque et le marché : normal). Une partie de 1re a fini le tutoriel, mais restait bloquée sur « Entre dans ta maison ! » : corrigé (flèche du bord).
- Testé au doigt sur les ajouts de l'après-midi : Lumi sans lit (fenêtre, Montre-moi, marcher jusqu'au palais, Entrer, nid, OK, merci) en 390×700, 740×360, 640×360, 1024×700 ; choix de la prochaine île (partie Port + Lagon finis : cinq mondes qui brillent, bateau préparé, « Une autre île », il reste prêt, départ vers les Bois Clairs) ; Retourner un bâtiment déplacé (le marché tourne sur place) ; voyage vers le Lagon et les Bois Clairs.
- Corrigé : voir les cinq cases du 27 déc. 18 h dans « Problèmes connus ». Les robots restaient tous bloqués à « Qui se cache là ? » (ils partaient au marché) : c'était la 2e consigne.
- Vérifié : partie de visite (7 îles) et ancienne partie d'avant les terrains chargées, sauvées, rechargées sans rien perdre (22 bâtiments au Port, 60 dans les mondes, 40 Lumis) dans les quatre formats ; aucune erreur dans la console (seule la police Google est bloquée) ; 60 images par seconde ; aucune image nouvelle (rien à publier dans `art/`). Publié : `index.html` (version 1798393852-4629).
- Prochaine séance : construction impossible (tout est fait, sauf K) → petites finitions sûres de la liste « joli », sans changer le jeu.

### 27 décembre 2026 (17 h) — les 30 places de l'offre sont comptées (demandé par l'auteur)
- Table `offre` (30 places) et déclencheur `t_prendre_place` : une place est prise quand un compte parent est terminé (email confirmé, accord donné), dans l'ordre. Une place prise le reste, même si le compte est effacé. Les responsables du jeu n'en prennent pas.
- `places_offre()` rend le nombre de places restantes, sans compte : lu par `accueil.html`. Sans réponse de la base, aucun chiffre n'est affiché ; à zéro, la page dit que les places sont prises.
- `parents.html` : le parent voit sa place et la date de fin ; « Tous les inscrits » montre le total et la place de chaque famille.
- Toujours aucun paiement : rien ne se ferme après l'année offerte.

### 27 décembre 2026 (16 h 30) — murs et sol derrière les décos (signalé par l'auteur)
- Les trois cadres du salon (`cadre_1..3`) sont redécoupés le long du dessin : glycines, fleurs, poutres et lanterne entières, devant les murs. Le mur monte jusque sous le toit et ne dépasse plus des piliers.
- « Chut… Touche pour te réveiller » s'efface au réveil.
### 27 décembre 2026 (16 h 30) — page d'accueil pour les parents (demandé par l'auteur)
- `accueil.html` (images dans `accueil/`) : présentation, essai de trois questions par année, captures, prix, inscription. Site GitHub Pages seulement : **ne pas la publier dans la version Claude** (limite de 512 fichiers).
- `index.html` reste le jeu. Un petit script après `compte/config.js` envoie vers `accueil.html` les visiteurs jamais venus (aucune clé `brumes3`, `lumis-` ou `sb-`). Sans effet avec `?jouer`, `?jeu`, `?compte`, dans `demo.html`, sur localhost (ajouter `?accueil` pour tester) et dans la version Claude (config vide).
- L'e-mail et l'année donnés sur l'accueil passent par `localStorage.inscription` et préremplissent `parents.html?neuf` puis le premier enfant.
- À faire par l'auteur : la limite des 30 familles et les prix sont annoncés, mais rien ne les applique encore.

### 27 décembre 2026 (16 h) — l'enfant choisit sa prochaine île (demandé par l'auteur)
- Quand toutes les îles ouvertes sont finies (`choixOK`), les mondes pas encore ouverts brillent tous sur la carte : l'enfant touche celui qu'il veut. Une seule île en cours à la fois.
- `G.iles` peut avoir des trous : utiliser `ouvI(i)` (ouverte ?), `ilesO()` (liste) et `nIles()` (combien, Port compris) ; jamais « i < nIles() ».
- Le prix du bateau dépend du nombre d'îles ouvertes, pas du monde. Le bateau préparé reste prêt si l'enfant change d'avis (« Une autre île »). Le cadeau est le matériau dont il a le plus.
- Les îles lointaines restent après les six mondes, dans l'ordre.

### 27 décembre 2026 (15 h 30) — demandes de l'auteur : accompagner, tourner, une maison par île
- Première fois qu'on a un bâtiment du Port : une fenêtre dit à quoi il sert, puis « Montre-moi ! » et la flèche (`LECB`, une fois ; les bâtiments déjà là sont passés).
- Un Lumi sans lit : fenêtre « … n'a pas encore de lit », la caméra montre la maison, puis le Lumi dit merci. Il passe avant les autres leçons.
- « Retourner » : le bâtiment tourne sur place (4 cases au plus). Vues de dos : le jeu les prend seul dès qu'elles existent (`port_<nom>_n<niveau>_dos`, `world_<monde>_<rôle>_n<niveau>_dos`).
- Une maison par île : au Port le salon et les quatre premiers Lumis ; dans un monde, son refuge et ses Lumis. Le plan de la maison n'est plus proposé. Les rencontres d'un monde donnent des Lumis de ce monde.
- La maison des mondes monte jusqu'au niveau 8, comme au Port (même dessin en attendant le kit).
- En attente du nouveau kit : intérieurs vides en deux couches (les murs et le sol coupent les plantes), intérieur qui change à quatre étapes, niveaux 2 à 5 des mondes, vues de dos.
### 27 décembre 2026 (14 h 54) — séance TEST : terrains, anciennes îles, tablettes basses
- Dernière entrée = construction (terrains, demandée par l'auteur) → séance TEST, sans nouveauté (consigne du 27 déc. 12 h 30). Questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées.
- Joué avec un robot qui touche ce que le jeu montre (flèche, indice, fenêtre, Continuer), sinon au hasard : 11 nouvelles parties de la 1re à la 6e en 390×700, 360×600, 740×360, 1024×700 et 1024×600, avec rechargement. Aucune erreur. Le robot au hasard bloque dans le ponton et la barque (normal), il pose la maison et le marché.
- Pose au doigt après le tutoriel (390×700, 740×360, 1024×700) : place proposée valide, flèche « Touche sous la flèche » si la place ne va pas, plan en pointillés colorié puis validé, bâtiments posés et gardés au rechargement.
- Ancienne partie à 7 îles d'avant les terrains (`demo-partie.json` d'avant 979b231) : les 82 bâtiments gardés, aucun chevauchement, aucun dans l'eau, 40 Lumis, copies `-avant-terrains-0` à `-6`, rechargement identique (390×700 et 740×360). Petite partie en cours (2 bâtiments, tutoriel) sans `trn` : rangée sans perte.
- Tous les jeux pour apprendre (ponton, barque, marché, cuisine, filets, 9 jeux des bâtiments), six années, 9 formats dont 768×950, 1024×600 et 1180×640 : plus rien ne sort de l'écran après correction.
- Corrigé : voir les quatre cases du 27 déc. 15 h dans « Problèmes connus ». 60 images par seconde (jeu et pose). Aucune image nouvelle (rien à publier dans `art/`). Publié : `index.html`.
- Prochaine séance : construction impossible (tout est fait, sauf K le 4 janv.) → petites finitions sûres de la liste « joli », ou TEST des mondes (zones, monument) après les terrains.

### 27 décembre 2026 (après-midi) — des terrains prévus pour grandir (demandé par l'auteur)
- Choix de l'auteur : placement **libre**, grand espace réservé autour de chaque bâtiment, îles en cours **rangées automatiquement**, île de base plus grande qui **s'ouvre peu à peu** (brume).
- `finF` / `finB` : place au sol et dessin au dernier niveau. La maison réserve 5 × 5 dès le départ et grandit au centre (`decT`), sans rien bouger. `NIVP` : règles de la plus confortable à la plus serrée ; `places(k)` prend la première qui laisse du choix. Ne pas remettre d'ancien contrôle de taille actuelle.
- `canB0` : terrain possible (les arbres et les chemins s'effacent) ; `canBuild` ajoute 5 = trop près, 6 = l'un cacherait l'autre.
- Grille 59 × 41, île de base `WI` × `HI` = 45 × 26, ponton toujours en (14,19). Brumes, cachettes, agrandissements, grotte et bouées déplacés.
- Pose : zones possibles en jaune, terrains pris en pointillé, terrain clôturé sous le bâtiment, voisins de devant transparents, caméra qui recule.
- Vieilles parties : `rangeUneFois()` une fois par île (`G.trn`), copie dans `brumes3…-avant-terrains-<île>`.

### 27 décembre 2026 (11 h 54) — séance TEST : nouvelle interface et éléments du kit au doigt
- Dernière entrée programmée : construction (interface simple, refuges, éléments du kit) → séance TEST. Toutes les étapes sont faites ; consigne de l'auteur du 27 déc. 12 h 30 respectée (corriger, ne pas modifier le jeu). Questions 1, 2 et 4 du 26 déc. toujours sans réponse : pas reposées.
- Joué avec un robot qui touche seulement ce que le jeu montre (flèche, indice, fenêtre, bouton flottant, but), sinon au hasard : 14 nouvelles parties de la 1re à la 6e, en 390×700, 360×600, 740×360, 640×360 et 1024×700, avec rechargements ; tutoriel entier, maison, puis premiers bâtiments après le tutoriel. Partie de visite (7 îles) dans quatre formats : Jouer, Mon île, badges, Voyager, champ, kiosque, grotte, moulin, maison et refuges, rechargement.
- Corrigé : voir les sept cases du 27 déc. 12 h dans « Problèmes connus » (pose de la maison bloquée, rien à payer, deux consignes, grotte cachée, kiosque, plan de la maison, bouton du bateau).
- Vérifié : partie de visite rechargée sans rien perdre (82 bâtiments sur les 7 îles, 40 Lumis, 133 décorations) ; aucune erreur dans la console (seule la police Google bloquée) ; 60 images par seconde ; aucune image nouvelle (rien à publier dans `art/`). Les deux séances de l'auteur poussées pendant le test (vérification complète, bâtiments cachés) ont été reprises avant de publier.
- Outils de test : robot `robot.py` (flèche `#fleche` est en `position:fixed`, donc `offsetParent` est nul : tester sa taille) ; pour glisser au doigt, `Input.dispatchTouchEvent` par CDP (le bouton flottant et la bulle de Basile prennent les glissés qui commencent dessus).
- Prochaine séance : construction impossible (tout est fait, sauf K le 4 janv.) → petites finitions sûres de la liste « joli », sans changer le jeu.

27 déc., 13 h : **bâtiments cachés**. Le jeu mesure avec la vraie forme des dessins si un bâtiment en cache un autre (plus de 30 %). Si oui, une fenêtre propose « Changer sa place » ou « Laisser comme ça », une seule fois par bâtiment caché ; rien ne bouge sans l'accord de l'enfant et on peut revenir en arrière. Les places proposées pour construire évitent aussi ce cas.

### 27 décembre 2026 (12 h 30) — vérification complète, et consigne de l'auteur
- **Consigne de l'auteur : « on va juste améliorer, mais pas modifier le jeu ».** Les séances programmées corrigent les défauts, la lisibilité, la fluidité et les textes. Pas de nouveau contenu, de nouvelle règle ni de changement d'aspect sans son accord.
- Vérifié : tous les jeux pour les six années, les six mondes, cinq tailles d'écran, quatre parties au hasard (900 actions), anciennes sauvegardes, comptes. Aucune erreur. Sur la vraie base : temps, réponses et partie bien enregistrés.
- Corrigé : fenêtres coupées en 320 px et en couché ; « Tout recommencer » demande le calcul des adultes et garde une copie (`…-avant`).

### 27 décembre 2026 (12 h) — demande de l'auteur : utiliser les éléments oubliés des kits
- **Récoltes** : champ de blé (`champ`, quatre dessins) qui mûrit en deux jeux pour apprendre ; le héros porte le blé, la farine puis le pain (`porteD`). Potager : une récolte tous les trois jeux (`potM`, `G.rp`).
- **Port** : observatoire-coquillage, kiosque de voyage près du quai, grotte aux cristaux (trois énigmes par jour, `G.gro`). Champ et kiosque : objets `VIF`, placés seuls (`G.vp`), ils se poussent si on construit dessus.
- **Douze** décorations du kit au total, par paliers. Paysage du titre différent selon le jour.
- **Badges** par matière (`G.bd`, 20 / 60 / 150 bonnes réponses du premier coup, 70 % de réussite), dans Mon île et dans l'espace parents. Effet magique au changement de niveau.
- Écarté : cadre d'arcade (trop étroit sur téléphone), lapin endormi (déjà un dessin dans l'enclos), étapes du piège (animation existante plus claire), anciens niveaux flous.
- Anciennes images des niveaux 2 et plus : plus jamais chargées, retirées de la version Claude (limite de 512 fichiers), gardées ici.

### 27 décembre 2026 (11 h) — demande de l'auteur : l'intérieur des maisons avec ses dessins
- Les six refuges sont les pièces peintes du kit maison (`art/pieces/piece_*.webp`, avant réduites à des vignettes) ; les Lumis dorment sur les quatre coussins (`COU`, `coussins`). Les anciens objets sont replacés une fois (`range`, `ch.p3`), remboursés s'ils ne tiennent plus. La cabane des refuges devient une balle.
- Salon : 7 × 7 cases, murs et sol toujours au choix, sous un cadre tiré du kit (`cadre_1` niveaux 1-2, `cadre_2` niveaux 3-4, `cadre_3` à partir du niveau 5).
- Originaux du kit maison absents de l'espace de travail : images agrandies depuis les vignettes de 360 px.
- La version publiée dans Claude est limitée à 512 fichiers (506 utilisés).

### 27 décembre 2026 (10 h) — construction : interface simple pour les 6-7 ans et Port v3
- Demande de l'auteur : interface intuitive qui s'ouvre petit à petit, Port proche des maquettes, sans rien retirer au jeu ni refaire le moteur.
- **Interface** : en haut « Mon île », les trésors, les réglages ; en bas `#nav` : Construire, Jouer, Voyager. Chaque bouton arrive à son moment (`NAVQ`, `navM`, `G.bv` = déjà présentés). Un trésor s'affiche quand on en a gagné. Plus de menu au démarrage. Choix de 3, puis 5, puis tous les bâtiments ; décorations par paliers.
- **Emplacement « + »** (`PLOT`) : quand un bâtiment peut être payé, sa place apparaît sur l'île ; la toucher ouvre la pose. Une seule bulle marteau (`amB`) remplace les flèches vertes. Étoiles de niveau visibles seulement près du bâtiment.
- **Port** : kit v3 de l'auteur dans `art/port3/` (74 images, affinées à partir des originaux). Un dessin par niveau pour maison, marché, boulangerie, école, moulin, bibliothèque, phare. Friterie et beffroi : ancien kit, toits passés au bleu. Allées en dalles, rochers, cascades, quai, bateaux. Cinq décorations de plus.
- Pas dans le kit : friterie, beffroi, niveaux du potager, les dix bâtiments du grand port, les autres mondes.
- Tests à adapter : il n'y a plus de `#menu` au démarrage ; `#bCar` est caché (album dans Mon île).

### 27 décembre 2026 (8 h 54) — séance TEST : tutoriel au doigt, ancienne partie, création du personnage
- Toutes les étapes sont faites (K reste pour le 4 janv.) et les questions du 26 déc. 17 h 54 (1, 2 et 4) sont toujours sans réponse : séance TEST, sans nouveauté, sans reposer les questions.
- Joué avec un robot qui ne touche que ce que le jeu montre (flèche `#fleche`, indice qui brille `.hint`/`.hl`, fenêtre, bouton flottant, but de `target()`), et qui essaie au hasard quand rien n'est montré : nouvelle partie en 1re, 2e, 3e, 4e et 6e, tutoriel entier jusqu'à la maison et aux premiers bâtiments, rechargements au milieu ; formats 390×700, 360×600, 740×360, 640×360 (création) et 1024×700. Partie de visite (7 îles) et la même sans ses champs récents (`le`, `qa`, `ag`, `br`, `sac`, `urb`, `mat`…) : chargées sans perte dans quatre formats, bâtiment touché, Jouer, jeu, Sortir, rechargement.
- Trouvé et corrigé (voir « Problèmes connus ») : la maison qui s'ouvrait à la place de Maïté ou du marché pendant le vol de la caméra (gênant, plusieurs fois par partie dans le robot), bouton « Jouer tout de suite » à la création, bouton flottant sur la barre.
- Vérifié : aucune erreur dans la console (seule la police Google est bloquée dans le bac à sable) ; aucune image nouvelle (rien à publier dans `art/`). Rien touché dans `compte/`, `parents.html`, `confidentialite.html` ; les changements de l'auteur poussés pendant la séance (partie minutée, inscrits) ont été repris avant de publier.
- Outil de test (pour les prochaines séances) : le robot est simple à refaire, voir ci-dessus ; attention, `.sc` est aussi la classe de l'écran entier de la création.
- Prochaine séance : construction impossible (tout est fait) → TEST des mondes (voyage, zones, monument) au doigt en couché, ou petites finitions « joli ».

### 27 décembre 2026 (9 h 30) — demande de l'auteur : voir tous les inscrits
- `parents.html` : bouton « Tous les inscrits » pour le seul compte inscrit dans la table `admins` (non modifiable depuis le site). Emails, année, temps et résultats ; les prénoms ne sont pas transmis. Droit vérifié par la base, testé avec un autre compte et sans compte.
- Accord du parent et `confidentialite.html` mis à jour en conséquence.

### 27 décembre 2026 (9 h 15) — demande de l'auteur : lancer une partie minutée depuis l'espace parents
- « Jouer » demande la durée (10 à 60 min ou sans minuteur), puis `index.html?jouer` ouvre l'île directement, sans titre ni menu, là où l'enfant s'était arrêté.
- La durée est dans `lumis-seance-<id>` et passe avant la limite du jour. Annonces à 5 et 1 minute ; la fin attend l'épreuve en cours, deux minutes au plus. Recharger la page ne la contourne pas.
- Corrigé : le temps passé dans la maison et les jeux d'arcade n'était pas compté dans le suivi.

### 27 décembre 2026 (9 h) — demande de l'auteur : un compte est obligatoire pour jouer
- Le titre propose « Créer un compte » et « Se connecter », puis « Qui joue ? » avec les enfants du compte. Sans enfant choisi, `start()` refuse (`COMPTE_VERROU`).
- Exceptions : `demo.html`, et **localhost** pour les tests (ajouter `?compte` pour voir l'accueil des comptes).
- L'ancienne partie `brumes3` n'est pas effacée : elle est proposée à la création du premier enfant, ou dans les réglages d'un enfant qui n'a pas encore joué.
- Le bouton Google reste caché tant que `google:false` dans `compte/config.js`.
- La version publiée dans Claude garde un `compte/config.js` **vide** et reste jouable sans compte : **ne pas y publier la config du site** tant que l'auteur n'a pas décidé.

### 27 décembre 2026 (0 h) — séance TEST : maison, personnage et mondes en téléphone couché
- Toutes les étapes de construction sont faites (K reste pour le 4 janv.) : séance TEST et finitions de la liste « joli », sans nouveauté.
- Joué au doigt (Chrome sans écran, tactile) en 390×700, 360×600, 740×360, 640×360 et 1024×700 : création du personnage (quatre onglets), maison (plan, salon, nid du Lumi guidé jusqu'à OK, Décorer, acheter une table, la poser, Fini), refuge du Lagon, carte, voyage vers le Lagon, les Glaces et le Feu, les neuf jeux de chaque monde ouverts depuis leur bâtiment, Friterie au Port (toucher, Jouer, jeu, Sortir), fantômes avec un vrai glissé du doigt (8 attrapés).
- Corrigé : maison et plan en couché, création du personnage (petit téléphone et couché), lanterne des fantômes au-dessus du doigt, planches courtes du ponton, bulle de Basile plus petite en couché, consigne plus petite en 640×360 (voir « Problèmes connus »).
- Vérifié : partie de visite à 7 îles chargée, sauvée et rechargée sans rien perdre dans les quatre formats ; nouvelle partie jusqu'au tutoriel ; aucune erreur dans la console ; 60 images par seconde sur téléphone simulé (la mesure tablette en double résolution n'est pas fiable sans carte graphique : à vérifier sur un vrai appareil) ; aucune image nouvelle (rien à publier dans `art/`).
- Remarque : `compte/config.js` du dépôt (adresse Supabase remplie) n'est pas en ligne ; en ligne, il est encore vide. Pas touché (réservé à l'auteur).
- Questions du 26 déc. 17 h 54 (1, 2 et 4) toujours sans réponse : ne pas les reposer. Prochaine séance : construction impossible (tout est fait) → petites finitions sûres (« Jouer tout de suite » à la création, bouton Entrer sur la barre en tablette) ou TEST du tutoriel entier au doigt.

### 26 décembre 2026 (20 h 54) — séance TEST : nouvelle partie au doigt dans les quatre formats
- Joué avec un robot qui ne touche que ce que montre le jeu (flèche, but, indice qui brille, gros bouton), en 390×700, 360×600, 740×360 et 1024×700 : année, personnage, tutoriel entier, maison guidée, puis début de partie (premiers bâtiments, plan, jeux pour apprendre). Partie de visite : carte, voyage au Lagon, fenêtres des bâtiments en couché.
- Corrigé (voir « Problèmes connus », cases du 26 déc. 21 h) : indice du marché, flèche hors écran en couché, flèches du tutoriel (Construire, herbe des fleurs, caméra vers le Lumi caché), aide aux deux premiers bâtiments et aux deux premiers plans, fenêtres et compteurs en couché, barre fermée sur tablette.
- Une autre séance a poussé les comptes des parents pendant ce test : mes changements sont passés par-dessus et ont été retestés ensemble (rien touché dans `compte/`, `parents.html`, `confidentialite.html` ; aucune notion nouvelle pour `matieres.js`).
- Vérifié : partie à 7 îles chargée sans perte dans les quatre formats, 60 images par seconde, aucune erreur dans la console, aucune image nouvelle (rien à publier dans `art/`).
- Questions du 26 déc. 17 h 54 toujours sans réponse (sauf la 3) : ne pas les reposer. Prochaine séance : TEST des jeux des mondes et de la maison en couché, ou finitions de la liste « joli ».

### 26 décembre 2026 (22 h) — construction : comptes des parents et tableau de bord
- Demande de l'auteur : compte adulte (email ou Google), un univers par enfant, statistiques. Choix : Supabase, un groupe de familles test, jeu toujours libre sans compte.
- `parents.html` (espace parents ; `?exemple` = enfants inventés), `confidentialite.html` (brouillon), dossier `compte/` (`schema.sql`, `config.js`, `compte.js`, `matieres.js`, `supabase.js`).
- Tant que `compte/config.js` est vide, le bouton du titre est caché et le jeu est inchangé. L'enfant choisi est dans `lumis-enfant`, sa partie dans `brumes3-e-<id>` ; `brumes3` n'est jamais touchée.
- Testé avec un faux serveur, pas encore avec un vrai Supabase. Règles de sécurité de la base testées à part.
- **Séances programmées : ne pas modifier `compte/`, `parents.html`, `confidentialite.html`.** Toute nouvelle notion ajoutée au jeu doit aussi être rangée dans `compte/matieres.js`.
- Reste : projet Supabase de l'auteur, connexion Google, service d'envoi d'emails, nom et contact du responsable, puis résumé de la semaine par email.

### 26 décembre 2026 (19 h) — construction : le kit « Port des Marées Lumineuses » de l'auteur
- Nouveau kit reçu (105 images) dans `art/port/`, converti en images légères (3,7 Mo), identifiants `port_*`. Histoire : une boussole magique transforme les découvertes des enfants en courants de lumière.
- Branché : les dix bâtiments (`portB`, `MTP`), le palais aux niveaux 6 à 8, la Boussole des Marées au centre du cercle des six cristaux (`MOP`, `dessMon`), le grand bateau, l'arche, les arbres, fleurs, rochers, lanternes, les sols peints (`motC`), montgolfières et îlots (`dessBal`), l'île sur la carte, le paysage à l'écran-titre.
- **Niveaux 2 à 5 du kit non utilisés** (flous et moins beaux que le niveau 1, l'auteur du kit les appelle « prototypes ») : le bâtiment de niveau 1 grandit et reçoit lanterne, fleurs, étendard, lueur d'or (`NIP`, `ajN`). Aussi non utilisés car flous : ancre, abri, bouée, lanterne_poteau, pierres runiques.
- Images nettes encore libres : `port_pont`, `port_barque`, `port_ponton`, `port_portail`, `port_guirlande`, `port_panneau`, `port_falaise`, `port_palmier`, `port_miniature`, `port_paysage_horloge`, `port_paysage_voiles`.
- **Encore dans l'ancien style au Port** : les dix bâtiments en plus (scierie… kiosque), le bateau de pêche, les bûches, l'enclos et le piège. Prochain prompt à proposer à l'auteur.
- Réponse à la question 3 du 26 déc. 17 h 54 : nouvelles images de l'auteur, faites.
- Testé : titre, début, dix bâtiments à tous les niveaux, menu, carte, partie de visite ; tests précédents repassés, 60 images par seconde sur téléphone simulé, aucune erreur.

### 26 décembre 2026 (17 h 54) — séance TEST : nouvelle partie au doigt et parties avancées
- Joué au doigt (Chrome sans écran, tactile) comme un enfant de 1re : année, personnage, tout le tutoriel (bois, maison, Maïté et le ponton, Gust et la barque, marché d'Odile, Lumi caché et Kartié, fleurs, entrer dans la maison, nid, lit, décorer), avec un robot qui ne touche que là où la flèche ou la consigne montre. Rechargements entre chaque étape. Formats 390×700, 360×600, 740×360, 1024×700. Partie de visite : Port enchanté, menu d'un bâtiment, livraison, carte des mondes, voyage au Lagon en couché.
- Corrigé : nid du Lumi guidé jusqu'à OK (gênant), lapin du sac gardé au rechargement (gênant), bois sous le palais, fenêtre de la brume dans les anciennes parties (voir « Problèmes connus »).
- Vérifié : ancienne partie à 7 îles sans les champs récents (`le`, `qa`, `ag`, `br`, `sac`…) chargée sans perte ; ancienne forme du sac (objet) toujours convertie en pièces ; aucune erreur dans la console ; aucune image nouvelle (rien à publier dans `art/`).
- Toutes les étapes de construction sont faites ; reste **K** (4 janv.). Quatre questions envoyées à l'auteur (voir ci-dessous). **En attendant ses réponses : séances TEST et petites finitions seulement, ne pas les reposer.**
  1. Jeux propres aux six mondes : tous les six, le Lagon d'abord pour essayer, ou attendre ses visuels ?
  2. Les quatre jeux d'arcade retirés : les laisser, les remettre au Port, ou dans les mondes ?
  3. Bâtiments du Port au niveau 1 (anciens dessins) : garder, nouvelles images de l'auteur, ou embellir par le code ?
  4. Jouer depuis un bâtiment : garder l'écran qui montre le jeu et le prix, ou payer dès le 2e toucher ?

### 26 décembre 2026 (16 h 25) — construction : le Port enchanté
- Remarque de l'auteur : la première île n'était pas assez fantastique à côté des mondes. Au Port seulement (`!ILE`) : falaises et cascades (`falaise`, `CASC`, `dessCasc`), six mondes qui flottent à l'horizon (`HOR`), cercle de six cristaux dans la mer, chacun s'allume avec un rayon quand son monde est atteint (`CRI`), cerisiers (`rose(id)` recolore les verts d'une image), champignons et fleurs lumineuses, lampadaires, lanternes volantes, éclats sur l'eau, chemins pavés. Toucher un monde ou un cristal : Basile en parle, ou la carte s'ouvre.
- Tout est décor peint ou animé : aucune case ne change. Halos en cache (`haloC`), rien n'est dessiné hors de l'écran (`vuE`).
- Vitesse mesurée sur la même scène avant et après : proche (île maximale sur tablette, un peu plus lente au début ; le jeu baisse seul sa finesse). Téléphone : 60 images par seconde.
- Pas utilisé ici : `sol_chemin` au Port (pavés à la place), à redonner si l'auteur le préfère.
- Bâtiments du Port au niveau 1 : toujours les anciens dessins, à demander à l'auteur en version plus magique si besoin.

### 26 décembre 2026 (16 h 10) — corrections demandées par l'auteur (« point 2 »)
- Voir les cases cochées dans « Problèmes connus » : nuit des lapins, caisses, palais, bouton flottant.
- Maison guidée : flèche `GUI()` (fonction qui rend un élément ou un point `[x,y]` à montrer ; remise à zéro par `leave0`). Boutons Retourner / Ranger / OK qui ne recouvrent plus Sortir sur téléphone.
- Filets, lettres, phrases : aide si l'enfant attend, les deux premières fois (`G.qa`).
- Testé au doigt sur téléphone debout, plus les tests précédents ; aucune erreur.
- L'auteur ne veut pas de document d'exemples de questions : se baser sur le programme scolaire. Quand il a fait jouer des enfants, « généralement, ça marchait bien ».
- **Demande suivante : un jeu propre à chacun des six mondes**, sur les mêmes principes mais dans des univers différents ; il fera les visuels après. Proposition envoyée à l'auteur, **attendre son accord avant de construire**.
- Séance automatique suivante : TEST et finition seulement (étape K).

### 26 décembre 2026 (15 h 45) — construction (suite de la séance TEST) : premier essai guidé des jeux d'arcade
- Chaque jeu d'arcade (caisses, livraison, cloches, miroirs, fantômes, nuit des lapins) : 1re partie = consigne de 6 mots au plus, lue à voix haute, et flèche jaune sur l'endroit à toucher ; 2e partie = flèche seule ; ensuite plus rien. Compté dans `G.ag` ; une ancienne partie qui a déjà un record (`G.rec`, ou une nuit jouée `G.nu`) n'a rien.
- Où va la flèche : bouton → puis ⬇ (caisses) ; case devant le héros, **seulement quand avancer est sans danger**, pendant 4 pas (livraison) ; anneau de la prochaine note (cloches, 4 notes puis 2) ; un miroir de la solution (miroirs, jusqu'au 1er phare allumé) ; le fantôme le plus proche (fantômes) ; la lanterne la plus proche (nuit).
- **Pour un nouveau jeu d'arcade** : passer `gk` (clé), `gd` (déjà connu ?), `gt` (consigne) et `guide(S)` (rend `[x,y]` = pointe de la flèche, `[-99,-99]` = attendre, rien = fini) à `scene`.
- Testé au doigt : un enfant qui ne touche que quand la flèche est là fait 4 pas sans perdre de vie (3 essais) ; flèche qui disparaît au bon moment ; 1re, 2e, 3e partie ; ancienne partie sans flèche ; 390×700, 360×600, 740×360, 1024×700 ; aucune erreur.

### 26 décembre 2026 (15 h 30) — séance TEST : les jeux d'arcade sur téléphone
- Joué au doigt (Chrome sans écran, tactile), partie de visite chargée : livraison (frites), caisses, fantômes, miroirs, cloches, nuit des lapins, en 390×700, 360×600, 740×360 et 1024×700. Toucher un bâtiment sur l'île, Jouer, payer, jouer, Sortir, écran de fin. Les jeux se gagnent tous au doigt (livraison vérifiée en 1re : 4 clients).
- Corrigé :
  - (gênant) Paiement : un seul gros bouton « Jouer » avec l'icône de la ressource la plus abondante ; « Ça coûte 6 bois. » ; les autres ressources en petits boutons dessous (56 px). En couché, tout sur une ligne.
  - (gênant en couché) Fenêtres de paiement et de fin de jeu coupées en bas en 740×360 : image plus petite et boutons moins hauts quand l'écran fait moins de 420 px de haut (toutes les fenêtres en profitent : réparer, etc.).
  - (gênant) Bouton Sortir des jeux d'arcade : 120×66, il dépassait de la barre et cachait la jauge des frites, le titre de l'air des cloches, le minuteur des fantômes en couché. Maintenant 96×50 dans la barre ; minuteur et jauge déplacés.
- Vérifié : ancienne partie à 7 îles (et sans les champs récents) chargée sans perte ; nouvelle partie ; aucune erreur dans la console ; aucune image nouvelle.
- Une conversation avec l'auteur a publié « Une nouveauté à la fois » pendant ce test : mes changements sont passés par-dessus et ont été retestés ensemble.
- Problèmes notés, pas corrigés : Sortir pendant la nuit des lapins = bâtiment abîmé ; caisses dures pour les petits ; marché caché derrière le palais dans la partie de visite.
- Prochaine séance : **construction**, la suite de « tout est progressif » (maison, jeux pour apprendre autres que `question`), puis K.

### 26 décembre 2026 (15 h) — construction : tout est progressif et accompagné
- `LECONS` : 14 leçons, une seule à la fois et seulement au calme : améliorer (4 bâtiments), missions (5), agrandir l'île (6), potager puis couper un arbre (6), palais (7), pain (8), voyage (île finie), matériau et monument (dans un monde), nouveaux bâtiments du Port (au retour), enclos, piège, carotte. 1re fois : fenêtre « Nouveau ! » lue à voix haute, caméra et flèche ; 2e fois : flèche ; puis plus rien. `G.le` compte, `G.lv` retient les fenêtres vues.
- **Ajouter une fonction = ajouter sa leçon dans `LECONS`** (c, o, d, t, m) et appeler `lecFini('id')` quand l'enfant l'a faite.
- Caché avant l'heure : bouton Améliorer et flèches vertes, panneau à vendre, Missions, Carte, bulles du pain, bâtiments du Port (deux nouveaux à la fois), surprises (5 bâtiments), nuit des lapins (6).
- Hache au-dessus des trois arbres à couper les plus proches. `question` : les deux premières parties d'un jeu, consigne affichée et bonne réponse qui s'allume après 9 secondes sans réponse.
- Une ancienne partie ne reçoit que les leçons de ce qu'elle n'utilise pas encore (`lecDeja`).
- Testé : un robot qui suit seulement les flèches fait tout le parcours jusqu'au retour au Port ; enclos vérifié à part ; tous les tests précédents repassés ; aucune erreur. Carotte et piège : ordre vérifié en partie seulement (une mission passait avant).

### 26 décembre 2026 (14 h 20) — construction, B et J : espacement, musique, sons, surprises
- Réglages, « Espacer les bâtiments » (`colles`, `espacer`) : au moins 2 cases entre voisins, avec « Remettre comme avant ».
- Musique inventée au fur et à mesure (`MUZ`), différente au Port et dans chaque monde, avec un fond de mer ou de vent ; bouton « Couper la musique » (`G.mus`). Bruits de hache, marteau, eau, pièces, cage (`bruit`, `BR`).
- L'air de chaque monde (`AIR`) : pétales, bulles, neige, étoiles, braises, lucioles. Mouettes au-dessus de la mer.
- Surprises (`surprise`, `SUR`) toutes les 2 à 3 minutes : lapin farceur à toucher, coffre rejeté par la mer. À 10 lapins, leur roi s'installe dans l'enclos. Ruban quand un niveau monte.
- Parcours complet simulé (sans jouer les épreuves) : Port fini en 20 jeux, 1er monde en 48, les six mondes en 252, tout en 384 environ. Toujours une place pour construire, tout reste joignable. Prix inchangés.
- Reste : **K** (tests longs au doigt, vrai téléphone si possible, version finale). Pas écouté à l'oreille : la musique est vérifiée seulement par le code.
- Quatre jeux d'arcade retirés : l'auteur n'a pas encore répondu, ne pas les remettre.

### 26 décembre 2026 (13 h 30) — page de visite pour l'auteur
- `demo.html` (GitHub Pages seulement) charge le même `index.html` avec une partie avancée (`demo-partie.json` : Port complet, six mondes bâtis) et une sauvegarde à part (`brumes3-visite`). `demo.html#neuf` la remet à zéro. Garder la ligne `const KEY='brumes3'` dans `index.html` : la page la remplace.
- Visiter les mondes depuis les réglages : **abandonné** à la demande de l'auteur (la page de visite suffit).

### 26 décembre 2026 (13 h 15) — construction, F : les ressources qui poussent
- Arbres du Port (`TALK.arbre`, `G.co`) : avec un potager de niveau 2, toucher un grand arbre donne 3 bois ; souche, pousse, jeune, grand : un stade par jeu pour apprendre.
- Du blé au pain (`G.pr`, `prPrend`, `bulleP`) : après 2 jeux pour apprendre, une bulle sur le moulin (farine), puis la boulangerie (pain), puis le marché (pièces). Un toucher à chaque fois.
- Rose des vents sur la carte.
- Testé au doigt sur téléphone, plus tous les tests précédents ; aucune erreur.
- **Il ne reste que B (écarter les bâtiments déjà collés, terrain en pointillés), J (surprises, sons, finition) et K (tests, version finale).** Images sans usage : champs de blé, planches et autres produits, `lapin_fuite`, `lapin_endormi`, `lapin_roi`, outils, ruban, étoiles et icônes d'interface, `ponton_arrivee`, `bord_*`, `world_*_sol`, `carte_mondes`, `carte_cadre`.
- Prochaine séance : **TEST long**, jouer tout le parcours et régler les coûts (jamais fait depuis ces ajouts), puis B et J.

### 26 décembre 2026 (13 h) — construction, M5, D et E : dix bâtiments au Port, enclos et piège à lapins
- `BAT` 10 à 19 : les dix nouveaux bâtiments, au Port quand il est fini (`dispo`), chacun ouvre un jeu pour apprendre (`EDUB`). Niveaux 1 à 5 (même image, un peu plus grande ; `bat_<nom>_n2_avant` à `_n5` seront pris tout seuls).
- `BAT` 20 : l'enclos (palais niveau 6), composé avec les images du kit (`enclosD`). `BAT` 21 : le piège (palais niveau 8) : carottes à racheter (moins cher avec la ferme), le lapin arrive, mange, la cage tombe ; sac sur l'épaule du héros ; enclos. Tous les 2 jeux pour apprendre, les lapins rapportent des pièces. Sauvegarde : `G.lap`, `G.sac`, `G.pg`, `G.lc`.
- Testé : construction des 12, parcours complet du lapin, les dix jeux, téléphone debout et couché, ancienne partie ; 60 images par seconde, aucune erreur.
- **Images encore sans usage** : `ressources/` (arbres qui poussent, blé, pain, farine, planches : étape F), `lapin_fuite`, `lapin_endormi`, `lapin_roi`, `outil_*`, `anim_feuilles`, `anim_fumee`, `anim_pluie_pieces`, `ico_*` et étoiles d'interface, `ruban_niveau_superieur`, `ponton_arrivee`, `bord_*`, `carte_cadre`, `carte_rose_vents`, `carte_mondes`, `world_*_sol`, `arcade_cadre_borne`.
- Prochaine séance : TEST courte du parcours d'un enfant (coûts et rythme jusqu'au palais niveau 8), puis **F**.

### 26 décembre 2026 (13 h) — construction, M3 et M4 : les six mondes ont leurs bâtiments
- Les dix images de chaque monde remplacent les dix bâtiments du village (`MRO`, `MBN`, `mondB`) : mêmes cases, mêmes jeux, mêmes sauvegardes. Maison, atelier, pont, jardin, réserve, académie, producteur, arbre, source, monument. Noms propres à chaque monde. Une image `world_<monde>_<role>_n2` à `_n5` sera prise toute seule dès qu'elle existe.
- Matériau du monde (`G.mat`, `matN`, `matP`, `MMA`) : 1 par jeu pour apprendre joué sur place (2 si le producteur est au niveau 3), 4e compteur en haut. Il sert au monument (`matQ` : 3, 5, 8, 12) et au « cadeau » (5) du voyage suivant. Les mondes déjà finis reçoivent 6.
- Le niveau du monument est le niveau du monde (`nivM`) : bords plus fleuris, sources lumineuses, monument plus grand, feu d'artifice. Palais à 8 niveaux seulement au Port ; 5 niveaux ailleurs.
- Testé : les six mondes, menus et achats sur téléphone debout et couché, ancienne partie, voyage complet sur trois formats ; aucune erreur.
- Reste : une énergie propre à chaque monde (`world_*_energie` ne sert que de bâtiment et de décor), un thème de jeu dominant par monde.

### 26 décembre 2026 (12 h 40) — séance TEST
- Joué au doigt (Chrome sans écran, tactile) : nouvelle partie en 1re, création du personnage, tutoriel (bois, maison, Maïté et le ponton, Gust et la barque, marché), partie en cours (amélioration payée du marché, école, maison, décorer, carte des mondes), partie à trois îles avec voyage vers le Lagon et rechargement. Formats : 390×700, 360×600, 740×360, 1024×700. Les 20 jeux pour apprendre ouverts un par un dans chaque format, avec mesure de ce qui sort de l'écran.
- Problèmes trouvés et corrigés :
  - (bloquant) Marché : les pièces de 5 €, 2 €, 1 € sortaient de l'écran sur téléphone, même en 390×700 ; ponton, barque, heure, parts, filets, lettres débordaient en couché ou en 360×600. Nouvelle classe `qz` (écrans pour apprendre, posée par `screen`) : tailles adaptées ; téléphone debout = question en haut, réponses en bas sous le pouce, question et réponses plus grandes ; couché = question à gauche, réponses à droite (ponton : le trou à gauche aussi). Plus rien ne sort de l'écran.
  - (bloquant en couché) Fenêtre « La brume cache l'île » : bouton coupé en couché, texte coupé à droite en 360 px. Titres et dessins des fenêtres limités à la largeur.
  - (gênant) École, potager, boulangerie, livres : Jouer ouvrait une 2e fenêtre « Jouer ! ». `eduGo(k)` lance le jeu tout de suite depuis le menu du bâtiment.
  - (gênant) Boutons de gauche sans nom : Lumis, Menu, Jeux écrits dessous. Jauge de brume plus petite sur téléphone : elle cachait l'île et prenait les touchers.
  - (gênant) Bouton « Entrer » flottant qui passait sous la barre du haut en couché ; menu principal coupé en 360×600 ; aide du marché raccourcie (« Touche les pièces. ») ; texte « donne 2 au lieu de 2 » au niveau 1 de la maison.
- Vérifié : sauvegarde de l'ancienne version (partie à 3 îles, maison niveau 3 sur l'île 2) chargée par la nouvelle sans perte, voyage par la carte au doigt, rechargement ; 60 images par seconde ; aucune erreur dans la console (seule la police Google est bloquée dans le bac à sable de test) ; aucune image nouvelle, toutes celles demandées sont en ligne.
- Une autre séance a publié « Îles plus belles » à 12 h 06 pendant ce test : mes changements sont passés par-dessus, retestés ensemble.
- Pas commencé : M3 (trop gros pour le temps restant de la séance).
- Prochaine séance : **construction, M3 (le Lagon, premier monde complet)**.

### 26 décembre 2026 (12 h 10) — construction : le rendu des îles se rapproche de l'art kit
- Remarque de l'auteur : le jeu n'était pas « aussi fantastique que dans les art kits ». `paintGround` refait pour toutes les îles : côtes et chemins arrondis (`contour`, `trace`), tranche de terre, eau claire et écume, relief de l'herbe, ombres des bâtiments, touffes, galets, et vrais rochers, buissons et fleurs du kit le long des bords (décor peint, qui ne bloque pas la marche). Lumière douce sur l'écran (`#lumi`).
- La logique des cases n'a pas changé : seul le dessin change.
- Testé : les sept îles, téléphone debout et couché, tablette, ancienne partie, palais et rechargement ; aucune erreur.

### 26 décembre 2026 (11 h 50) — correction : le Port avait gardé ses anciens sols
- Remarque de l'auteur : le design de la première île n'avait pas changé. Les sols `sol_herbe`, `sol_sable`, `sol_chemin`, `sol_eau`, `sol_ponton` et les arbres `chene_*`, `pommier_grand`, `sapin_grand` étaient livrés mais pas branchés. C'est fait (`paintGround`, `draw`, `paint`). La mer, le chemin et le ponton changent aussi dans les autres îles.
- Les bâtiments du Port au niveau 1 sont toujours ceux du premier kit : le nouveau kit ne contient que leur dos au niveau 1, et les niveaux suivants.
- Pas encore branché sur le Port : `ponton_arrivee`, `bord_plage_*`, les dix nouveaux bâtiments (M5).

### 26 décembre 2026 (11 h 10) — construction, étapes M1 et M2 : carte des mondes et voyage lointain
- `voyage()` : carte plein écran avec le Port, les six mondes et les îles lointaines, tous visibles (2×4 debout, 4×2 couché). Mondes fermés en gris, monde suivant qui brille, drapeaux « ici » et « fini ». Aussi dans le menu (bouton Carte).
- `prepare(n)` : trois choses à réunir une par une (coque, voile, goûter), gardées dans `G.vp={n,p,e}`.
- `grandVoyage(n)` : trois étapes (vagues, brume, rochers), deux questions de l'année chacune, sans échec, arrêt et reprise possibles ; arrivée sur `scene_<monde>`. Ensuite, trajet rapide et gratuit (`traversee`).
- Un véhicule propre au monde s'affichera dès que `world_<monde>_vehicule` existe ; en attendant, le grand bateau.
- `voyageL()` : ancienne liste, pour les îles après la sixième.
- Testé : 390×700, 360×600, 740×360, 1024×700, voyage complet au doigt avec arrêt et reprise, partie à 8 îles, manque de ressources, retour au Port ; aucune erreur.
- Reste : une ressource du monde précédent dans la préparation (avec M3/M4).
- Prochaine étape : **séance TEST courte, puis M3 (le Lagon complet)**.

### 26 décembre 2026 (11 h) — construction, étapes C et début de M5 : îles à agrandir, maison qui devient palais
- Panneau « à vendre » au bord de l'île dès 4 bâtiments : quatre terres à acheter l'une après l'autre (`G.ext`, `ZEX`, `zoneTerre`, `aVendre`, `agrandir`), prix qui monte. La grille passe à 46×36 mais l'île de départ (`WI`×`HI` = 30×24) ne change pas d'une case : les anciennes parties gardent tout.
- La maison monte jusqu'au niveau 8 (`TPA` = emprise 2 à 5 cases, `COP` = prix). `placePalais` trouve la place la plus proche ; sinon une fenêtre propose d'agrandir l'île. Les décorations sous le palais sont remboursées.
- Le même moteur (`ZEX`, `G.ext`) servira pour les zones des mondes (M3).
- Testé : téléphone debout et couché, ordinateur, ancienne partie sans `ext` ni `nv`, aller-retour entre deux îles, rechargement avec palais niveau 8, 60 images par seconde, aucune erreur. Pas testé sur tablette ni sur un vrai téléphone.
- Reste : écarter les bâtiments déjà collés (B).

### 26 décembre 2026 (10 h 25) — construction, étape A2 : les images du kit dans le jeu
- Bâtiments dessinés selon leur niveau (1 à 5), chantier peint, poussière puis étincelles et confettis quand un niveau monte ; la fenêtre d'amélioration montre le niveau suivant.
- Retourner : quatre vues au niveau 1 (devant, miroir, dos, dos en miroir ; champ `dos` dans `G.bat`), deux vues ensuite car les dos des niveaux 2 à 5 n'existent pas.
- Six univers : vrais sols, plages, arbres et décors. Écran titre, fonds nets des jeux d'arcade et de toutes les questions (école, boulangerie, potager, bibliothèque ont le leur).
- Frites : mouton, chariot, crabe, troncs, clients et friterie vus du même angle. Fantômes : fantôme, lanterne et grenier peints. Le héros reste celui de l'enfant.
- Portraits de Basile, Maïté, Gust et Odile : contents, surpris ou inquiets selon la phrase.
- Testé : ancienne sauvegarde, amélioration au doigt, tous les jeux d'arcade, téléphone debout et couché, tablette, 60 images par seconde, environ 0,5 Mo d'images en plus à l'accueil, aucune erreur.
- Pas encore branché : palais niveaux 6 à 8, enclos, pièges, ressources, carte, bâtiments des mondes, dix nouveaux bâtiments, le reste des icônes et animations.
- Prochaine séance : **TEST** courte sur ces images, puis construction de **B** dans la même séance s'il reste du temps.

### 26 décembre 2026 (10 h) — images reçues, mondes ajoutés au plan (préparation, pas une séance)
- 325 images rangées dans `art/` avec leur index ; rien n'est encore branché dans le jeu ni publié. Plan complété : étape A2 et étapes M1 à M5 (elles remplacent G, H et I).
- Prochaine séance : voir l'entrée du dessus.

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
