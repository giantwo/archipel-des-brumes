/* Les notions que le jeu enregistre, rangées par matière, avec un conseil simple pour chaque matière. */
window.MATIERES={
 calcul:{n:'Calcul',c:'#2f7de1',l:['Compléments','Calcul mental','Additionner','Soustraire','Calcul','Compter','Partager','Doubles et moitiés']},
 nombres:{n:'Nombres et fractions',c:'#7a56d8',l:['Les nombres','Fractions']},
 mesures:{n:'Mesures, heure, argent',c:'#0e9aa7',l:['Monnaie','Lire l’heure','Cuisine','Recettes']},
 geometrie:{n:'Géométrie',c:'#c2571a',l:['Aires','Aires et plans']},
 problemes:{n:'Problèmes',c:'#b83280',l:['Problèmes']},
 lecture:{n:'Lecture',c:'#2e8b3d',l:['Lire des mots','Lire et comprendre']},
 mots:{n:'Mots et orthographe',c:'#a87400',l:['Choisir le bon mot','Familles de mots','Les contraires','Les synonymes','Le féminin','Le pluriel','Écrire des mots','Classer des mots']},
 grammaire:{n:'Phrases et conjugaison',c:'#c0392b',l:['Conjuguer','Faire des phrases']}};
window.matiereDe=n=>Object.keys(MATIERES).find(k=>MATIERES[k].l.includes(n))||null;
window.CONSEILS={
 'Compléments':'Cachez quelques objets d’un groupe de 10 : combien en manque-t-il ?','Calcul mental':'Trois ou quatre calculs à l’oral, sur le trajet de l’école. Court et souvent.','Additionner':'Additionnez les points de deux dés, puis de trois.','Soustraire':'Partez d’un nombre et reculez ensemble : 15, 14, 13…','Calcul':'Trois ou quatre calculs à l’oral par jour valent mieux qu’une longue séance.','Compter':'Comptez les marches, les voitures, les couverts à mettre.','Partager':'Faites partager des biscuits en parts égales, puis demandez ce qui reste.','Doubles et moitiés':'Jouez aux doubles : je dis 6, tu dis 12.',
 'Les nombres':'Demandez quel prix est le plus grand au magasin.','Fractions':'Coupez une pizza ou une feuille en parts égales et nommez-les.',
 'Monnaie':'Laissez payer un petit achat avec des pièces.','Lire l’heure':'Demandez l’heure sur une horloge à aiguilles, deux fois par jour.','Cuisine':'Cuisinez ensemble : c’est l’enfant qui pèse et qui mesure.','Recettes':'Doublez une recette ensemble.',
 'Aires':'Comptez les carreaux d’un rectangle sur du papier quadrillé.','Aires et plans':'Dessinez le plan de la chambre sur du papier quadrillé.','Problèmes':'Demandez de raconter le problème avec ses mots avant de calculer.',
 'Lire des mots':'Lisez une page chacun, tous les soirs.','Lire et comprendre':'Après une histoire, demandez : qui, où, et pourquoi ?',
 'Choisir le bon mot':'Faites inventer une phrase avec chaque mot confondu.','Familles de mots':'Cherchez ensemble des mots de la famille de « dent » ou de « fleur ».','Les contraires':'Jouez aux contraires en voiture.','Les synonymes':'Cherchez un autre mot pour dire « content ».','Le féminin':'Transformez : un voisin, une… ; un acteur, une…','Le pluriel':'Transformez : un cheval, des… ; un bateau, des…','Écrire des mots':'Trois mots à écrire par jour, choisis dans une histoire lue ensemble.','Classer des mots':'Triez des étiquettes : noms, verbes, adjectifs.',
 'Conjuguer':'Racontez la journée d’hier, puis celle de demain.','Faire des phrases':'Mélangez les mots d’une phrase découpée et remettez-les en ordre.'};
