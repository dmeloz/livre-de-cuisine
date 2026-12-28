# Modèle de fiche définitif : proposition

Écrit le 28 décembre 2026. Statut : **validé par D. le 28 décembre 2026 et construit dans la bêta 1.4**, avec ses cinq recommandations. Restent à faire : le tri par durée, la photo d'un geste sur une étape, le rendement de parage chiffré, les recettes liées.

Les exemples viennent de la focaccia déjà dans l'app (`index.html`, `var SEED`). Aucun chiffre n'est inventé. Les pourcentages cités sont calculés à partir des quantités de cette fiche.

## En bref

- **On garde la saisie d'aujourd'hui.** Une ligne par ingrédient, une ligne par étape. C'est le plus rapide pour vider un carnet.
- **Seuls le nom, la catégorie, le rendement et les ingrédients sont obligatoires.** Une recette se saisit en une minute, et se complète plus tard.
- **Les repères passent d'une ligne libre à cinq petites cases**, toutes facultatives. L'app en refait une ligne.
- **Trois ajouts dans les étapes**, tous facultatifs : le contrôle (« prêt quand… »), le point critique, et les quantités de toutes les unités dans le texte.
- **La mise en place devient une liste à cocher**, placée avant la préparation, et non plus à la fin.
- **Les pourcentages se calculent seuls.** Rien à taper.
- **Les recettes déjà saisies restent valables telles quelles.**

## 1. La proposition en une page

« Nouvelle » se lit par rapport à l'app d'aujourd'hui.

### Toujours visibles

| Rubrique | Obligatoire | Forme | Exemple (focaccia) | Nouvelle ? |
|---|---|---|---|---|
| Nom | oui | texte | Focaccia ligure | non |
| Catégorie | oui | choix parmi six | Pains et pâtes | non |
| Rendement | oui | nombre et unité libre | 2 pers. | non |
| Repères | non | cinq petites cases (section 3) | 2 sur 5 · 3 h 15 et une nuit · four 230 °C, 20 min | forme nouvelle |
| Ingrédients | oui | liste, une ligne par ingrédient, `#` pour un groupe | `# Poolish, la veille` puis `100 g farine` | non |
| Préparation | non | liste, une ligne par étape | `Cuire : jusqu'à ce que le dessous soit bien doré [20 min]` | non |

### Dans une ligne d'ingrédient ou d'étape, facultatif

| Élément | Forme | Exemple (focaccia) | Nouveau ? |
|---|---|---|---|
| Minuteur | `[20 min]` | Cuire `[20 min]` | non |
| Répétitions | `[30 min x3]` | Trois séries de rabats | non |
| Horaire à rebours | `[avant 225]`, en minutes avant le repas | Monter la pâte | non |
| Moment libre | `[quand Veille]` | Mélanger la poolish | non |
| Quantité dans le texte | `{100 g}`, recalculée avec le rendement | `{100 g}` de farine, `{100 g}` d'eau | étendue à toutes les unités |
| Contrôle | `[prêt : …]` | Cuire `[prêt : dessous bien doré]` | oui |
| Point critique | `[attention : …]` | Étaler `[attention : sans chasser le gaz]` | oui |
| Ingrédient de référence | `*` en fin de ligne | inutile ici : la farine est reconnue seule | oui |
| Poids brut | `[brut]` en fin de ligne | aucun dans la focaccia | oui |

### Cachées si vides

| Rubrique | Forme | Exemple (focaccia) | Nouvelle ? |
|---|---|---|---|
| Procédé en bref | une ou deux phrases | vide. Dans la blanquette : « Braisé, cuisson longue à couvert, jamais d'ébullition forte. » | existe dans les données, absente du formulaire |
| Mise en place | liste à cocher, une ligne par geste | vide | forme nouvelle |
| Matériel | texte | Plaque 20 × 30 cm pour 2 personnes, grille. | non |
| Points critiques | texte, pour ce qui vaut pour toute la recette | Mélanger sans pétrir. Étaler sans chasser le gaz. Trouer bien au fond. | non (s'appelle « Points d'attention » dans la focaccia) |
| Conservation, détail | texte | 2 à 4 jours à température ambiante, 60 à 90 jours au congélateur. Jamais au frigo : le pain rassit. | non |
| Dressage | texte, plus tard une photo | À compléter. | non |
| Ma note | texte | À compléter. | non |
| Origine | texte | vide | oui |
| Rubrique libre | un titre et un texte | « Rendement » et « Allergènes » dans les trois fiches Sanji | existe dans les données, absente du formulaire |

### Calculé par l'app, jamais saisi

| Élément | Exemple (focaccia) | Nouveau ? |
|---|---|---|
| Quantités au rendement choisi | 2 pers. vers 8 pers. | non |
| Heure de chaque étape depuis l'heure du repas | Monter la pâte, 225 minutes avant | non |
| Pourcentages | farine 250 g = 100 %, eau 200 g = 80 %, sel 5 g = 2 %, levure 2 g = 0,8 % | oui |
| Date de dernière modification | | oui |

## 2. Ce qui change par rapport à aujourd'hui

### On garde

- **La saisie en texte, une ligne par ingrédient et par étape.** C'est le principe de Cooklang : une recette lisible sans l'app. C'est aussi ce qui permet de recopier un carnet vite.
- **Les groupes d'ingrédients** (`#`). Ce sont les « éléments du plat » du recueil CFC et des livres pros.
- **Le rendement libre**, avec une unité libre. « 2 pers. », « 8 portions », « 1 plaque », « 3 kg » passent déjà. C'est le rendement de travail des fiches pros.
- **Minuteur, répétitions, horaire depuis l'heure du repas.**
- **Les quantités entre accolades dans une étape.** Elles suivent le rendement.
- **Les rubriques facultatives, cachées si vides.**

### On ajoute

| Ajout | Pourquoi | Source |
|---|---|---|
| Repères en cases séparées | Lisibles d'un coup d'œil, toujours dans le même ordre. Permet plus tard de trier (« moins de 30 minutes ») | Fiche technique française, recette standardisée, Moleskine |
| Contrôle par étape | Dit quand c'est prêt, au moment où on en a besoin | Modèle Sanji (action, contrôle, durée), recette standardisée |
| Point critique par étape | Affiché sur l'étape concernée, pas dans une liste à la fin | Recette standardisée, modèle Sanji |
| Mise en place en liste, avant la préparation | Se fait avant de commencer, dans l'ordre | Recueil CFC suisse, modèle Sanji |
| Pourcentages calculés | Vérifier une pâte, recalculer à partir d'un seul ingrédient | Pourcentage du boulanger, Modernist Cuisine |
| Mention « brut » | Savoir si le poids est celui qu'on achète ou celui qu'on met dans la casserole | Fiche technique française, modèle Sanji |
| Procédé en bref, dans le formulaire | Retrouver un processus en dix secondes, au travail | Fiches types Sanji (§34) : une phrase de méthode par fiche |
| Origine | Savoir d'où vient la recette : page du carnet, maison, collègue | Fiche technique française (date, version) |
| Rubriques libres visibles dans le formulaire | Aujourd'hui elles sont gardées mais on ne peut pas les modifier | Constat dans `index.html` (`editPane` ne montre que les six de `RUB`) |

### On retire

| Retrait | Pourquoi |
|---|---|
| Le sous-titre (« Sur poolish, hydratation 80 % ») | Il n'est affiché nulle part et se perd dès qu'on modifie la recette. L'hydratation devient un pourcentage calculé. « Sur poolish » peut aller dans le nom |
| Les rendements proposés (2, 4, 6, 8) | Remplacés par le rendement libre. Ils se perdent aussi à la modification |
| Le titre « repères » au-dessus des rubriques de fin | Le mot sert déjà pour la ligne du haut. Proposition : « Notes de la fiche » |

### On laisse de côté

- **Coût matière et prix de vente.** C'est le rôle de Sanji (décision de `STANDARDS-FICHE.md`).
- **Accord mets et vins.** Exclu.
- **Critères de qualité et corrections** (modèle Sanji), comme rubrique à part. Le contrôle par étape et « Ma note » couvrent le besoin.
- **Journal d'essais** comme rubrique à part. « Ma note » suffit : une ligne par essai, avec la date.
- **Ordre de production minuté pour plusieurs préparations** (modèle Sanji). C'est de la production, pas du carnet.

## 3. Les repères

### Recommandation

Cinq éléments, dans cet ordre, sur une ligne :

**Difficulté · Rendement · Temps · Cuisson · Conservation**

| Élément | Forme | Exemple (focaccia) |
|---|---|---|
| Difficulté | choix de 1 à 5 | 2 sur 5 |
| Rendement | repris du rendement, rien à retaper | 2 pers. |
| Temps | deux cases de texte court : actif, total | actif : à vérifier · total : 3 h 15 et une nuit |
| Cuisson | une case de texte court : mode, température, durée | four 230 °C, 20 min |
| Conservation | une case de texte court | à écrire par D. à partir du détail (« 2 à 4 jours à température ambiante… ») |

Un élément vide n'apparaît pas. La ligne ne montre jamais de trou.

### Pourquoi des cases plutôt qu'une ligne libre

- L'ordre est toujours le même. L'œil sait où chercher.
- La ligne peut s'abréger seule quand la place manque (téléphone fermé).
- On pourra trier ou filtrer plus tard.

### Pourquoi du texte court, pas des nombres, pour le temps et la cuisson

- « 3 h 15 et une nuit » ne tient pas dans une case de minutes.
- « four 230 °C, 20 min » ou « vapeur, 55 à 60 °C à cœur » se tapent plus vite en une fois qu'en trois cases.
- Rien ne se calcule à partir de ces valeurs. L'app lit la durée quand elle le peut (« 3 h 15 »), pour le tri seulement.

### Conservation : deux niveaux

- Dans les repères : la version courte, celle qu'on veut voir sans chercher.
- Dans les rubriques cachées : le détail et la remise en température.
- Si seule la version longue est remplie, la ligne ne montre rien pour la conservation. Pas de découpage automatique : trop risqué.

### Coût pour la saisie

- Aujourd'hui : une case.
- Proposé : quatre cases courtes et un choix. Environ vingt secondes de plus, et aucune n'est obligatoire.
- **La ligne libre reste acceptée.** On peut continuer à taper « 2 sur 5 · 3 h 15 · four 230 °C » dans une seule case. Elle s'affiche telle quelle tant que les cases sont vides.

### À vérifier dans la focaccia

La ligne dit « 3 h 15 et une nuit ». L'horaire fait commencer « Monter la pâte » 225 minutes avant le repas, soit 3 h 45. L'un des deux est à corriger par D.

## 4. Ingrédients

| Idée | Utile à qui | Coût en saisie | Recommandation |
|---|---|---|---|
| Garder la saisie en texte libre | Tout le monde. C'est ce qui permet de vider le carnet | Aucun | **Oui** |
| Groupes (`#`) | Recettes à plusieurs éléments | Une ligne par groupe | **Oui**, déjà là |
| Ordre d'emploi | Lecture pendant qu'on cuisine | Aucun : c'est une habitude d'écriture | **Oui**, comme règle, sans case |
| Pourcentages | Pâtes, pains, appareils, saumures. Au travail : recalculer depuis un ingrédient | Aucun pour « Pains et pâtes ». Ailleurs : une étoile sur l'ingrédient de référence | **Oui, calculés**, affichés à la demande |
| Poids brut et net | Courses, commandes, travail | Un mot sur les lignes concernées | **Oui, en version légère** : le mot `[brut]`, sans calcul pour l'instant |
| Rendement de parage chiffré | Calcul des achats | Un chiffre par ingrédient, à chercher | **Plus tard**. La base Sanji a les chiffres (§11.1), à recopier avec leur source |
| Lien ingrédient vers étape | Savoir quoi prendre à chaque étape | Zéro si on ne s'en sert pas | **Garder les accolades**, étendues à toutes les unités. Pas de lien obligatoire |
| Sous-recette qui renvoie à une autre fiche | Au travail : un fond, une sauce mère, une pâte de base | Une ligne | **Plus tard**, voir question 4 |
| Allergènes par ingrédient | Service, étiquetage | Lourd : chaque ingrédient à marquer | **Non**. Une rubrique libre suffit, voir question 5 |

### Pourcentages : comment ça marche

- Un ingrédient vaut 100 %. Les autres s'expriment par rapport à lui.
- Dans « Pains et pâtes », la référence est la somme des lignes dont le nom commence par « Farine ». Rien à taper.
- Ailleurs, on met une étoile à la fin de la ligne de l'ingrédient principal.
- Seules les lignes en poids comptent. Une ligne en « c. à s. » ou « à vue » n'a pas de pourcentage.
- Focaccia, calculé sur les quantités de l'app : farine 100 g + 150 g = 250 g, soit 100 %. Eau 100 g + 100 g = 200 g, soit 80 %. Sel 5 g, soit 2 %. Levure 0,5 g + 1,5 g = 2 g, soit 0,8 %. Le 80 % retrouve « hydratation 80 % » du sous-titre actuel.

### Brut et net : la version légère

- Par défaut, une quantité est celle qu'on met dans la recette.
- `[brut]` en fin de ligne dit que c'est le poids à l'achat, avant parage. Il s'affiche en petit à côté de la quantité.
- Les trois fiches Sanji de l'app sont en poids bruts (§34). Leur groupe s'appelle déjà « Poids bruts ».

### Lien ingrédient vers étape

- Il existe déjà : `{100 g}` dans le texte d'une étape s'affiche au rendement choisi.
- Aujourd'hui, seuls les grammes et les cuillères à soupe sont reconnus (`function fill`). À étendre aux autres unités.
- Un lien strict, à la Cooklang, obligerait à écrire chaque ingrédient deux fois ou à saisir toute la recette dans les étapes. Trop lent pour un carnet.

## 5. Étapes

| Élément | Aujourd'hui | Forme propre ? | Proposition |
|---|---|---|---|
| Titre | Avant les deux-points | **Oui**, déjà | Inchangé. C'est ce qu'on lit de loin |
| Détail | Après les deux-points | **Oui**, déjà | Inchangé |
| Minuteur | `[20 min]` | **Oui**, déjà | Accepter aussi `[1 h 30]` |
| Répétitions | `[30 min x3]` | **Oui**, déjà | Inchangé |
| Horaire à rebours | `[avant 225]`, en minutes | **Oui**, déjà | Accepter aussi `[avant 3 h 45]`. Reste facultatif : utile surtout à la maison |
| Moment libre | `[quand Veille]` | **Oui**, déjà | Inchangé |
| Contrôle | Noyé dans le détail | **Oui, à créer** | `[prêt : …]`. Affiché sur sa propre ligne, sous le détail |
| Point critique | Dans une rubrique en fin de fiche | **Oui, à créer** | `[attention : …]`. Affiché sur l'étape, avec une marque. Pas seulement par la couleur |
| Température | Dans le détail | Non | Reste dans le texte, ou dans le contrôle (« 75 °C à cœur ») |
| Photo de l'étape | Absente | Non pour l'instant | Voir « Photos » |

### Pourquoi le contrôle mérite sa place

- C'est ce qu'on cherche quand on a les mains prises : « c'est prêt quand ? ».
- Dans la focaccia, il est déjà écrit, mais dans le détail : « Jusqu'à ce que le dessous soit bien doré ».
- Posé comme un ordinateur, il s'affiche en grand sous l'étape, à côté du minuteur.

### Point critique : par étape, et pour toute la recette

- Par étape : `[attention : …]`. Il apparaît au bon moment.
- Pour toute la recette : la rubrique « Points critiques » reste, pour ce qui ne tient pas à une étape.
- Dans la focaccia, les trois points d'attention correspondent chacun à une étape (monter la pâte, étaler, trouer). D. choisit de les déplacer ou non.

### Coût pour la saisie

Zéro si on ne s'en sert pas. Une étape reste une ligne. Les crochets s'ajoutent quand on repasse sur la recette.

## 6. Affichage par position

Vocabulaire :

- **En tête** : en haut de la fiche, toujours visible à l'ouverture.
- **Volet fixe** : le côté qui ne tourne pas.
- **Volet qui tourne** : le côté de la préparation.
- **Repliée** : un titre à toucher pour ouvrir.
- **Absente** : pas affichée dans cette position.

Téléphone fermé en portrait, il n'y a qu'un volet : tout tourne. « 1er écran » et « dernier écran » remplacent « volet fixe ».

| Rubrique | Fermé, portrait | Fermé, paysage ou tente | Ouvert, portrait, à plat | Ouvert, portrait, posé | Ouvert, paysage |
|---|---|---|---|---|---|
| Nom, catégorie | En tête, 1er écran | En tête, volet fixe | En tête | Absent en haut. Nom en petit en bas | En tête, volet fixe |
| Repères | En tête, 1er écran, abrégés | En tête, volet fixe, abrégés | En tête, entiers | Absents en haut. Une ligne en bas | En tête, volet fixe, entiers |
| Rendement | 1er écran | Volet fixe | En tête | En bas | Volet fixe |
| Ingrédients | 1er écran | Volet fixe | Feuille, sur deux colonnes | En bas, sur deux colonnes | Volet fixe |
| Pourcentages | Absents, sur demande | Absents, sur demande | À côté des quantités | Absents | À côté des quantités |
| Mention « brut » | En petit, sur la ligne | Idem | Idem | Idem | Idem |
| Procédé en bref | 2e écran, avant l'étape 1 | Volet qui tourne, 1re page | Feuille, au-dessus des étapes | En haut, seulement si la recette n'a pas d'étapes | Volet qui tourne, 1re page |
| Mise en place | Un écran à elle, avant l'étape 1 | Volet qui tourne, 1re page | Feuille, entre ingrédients et préparation | En bas, à cocher, avant l'étape 1 | Volet qui tourne, 1re page |
| Étape : titre, détail | Un écran par étape | Volet qui tourne, 2 par page | Feuille, toutes | En haut, en grand | Volet qui tourne, 4 par page |
| Minuteur, répétitions | Sur l'étape en cours | Idem | Idem | Lu en haut, lancé en bas | Idem |
| Heure de l'étape | Sur l'étape | Idem | Idem | En haut, en petit | Idem |
| Contrôle | Sur l'étape | Sur l'étape | Sur l'étape | En haut, sous le détail | Sur l'étape |
| Point critique de l'étape | Sur l'étape | Sur l'étape | Sur l'étape | En haut, marqué | Sur l'étape |
| Points critiques de la recette | Dernier écran, repliés | Dernière page, repliés | Fin de feuille, ouverts | En bas, repliés | Dernière page, ouverts |
| Matériel | Dernier écran, replié | Dernière page, replié | Fin de feuille | En bas, replié | Dernière page |
| Conservation, détail | Dernier écran, repliée | Dernière page, repliée | Fin de feuille | En haut quand la recette est terminée | Dernière page |
| Dressage | Dernier écran, replié | Dernière page, replié | Fin de feuille | En haut quand la recette est terminée | Dernière page |
| Ma note, origine, rubriques libres | Dernier écran, repliées | Dernière page, repliées | Fin de feuille | Absentes | Dernière page |
| Photo du plat (plus tard) | Dans Dressage | Dans Dressage | Vignette en tête, et dans Dressage | Avec le dressage, à la fin | Dans Dressage |

Ce qui diffère de l'app d'aujourd'hui :

- **Mise en place** : aujourd'hui à la fin avec les autres rubriques. Proposée avant la préparation, partout.
- **Posé comme un ordinateur** : aujourd'hui aucune rubrique de fin n'y apparaît. Proposé : dressage et conservation s'affichent en haut quand la dernière étape est cochée. C'est le moment où on en a besoin.
- **Rubriques de fin, téléphone fermé** : aujourd'hui toutes ouvertes. Proposées repliées, pour que la page reste courte.

### Photos : où elles iraient

Trois places, sans les concevoir ici :

1. **Le plat dressé**, dans la rubrique Dressage. C'est l'usage de la fiche technique française : la même présentation d'une fois à l'autre.
2. **La page du carnet d'origine**, dans la rubrique Origine. On photographie d'abord, on recopie ensuite. Très utile pour la reprise.
3. **Un geste**, sur une étape. À voir plus tard.

Jamais de photo sur le volet des ingrédients ni en haut de l'écran posé : la place est pour les quantités et l'étape.

## 7. Reprise des recettes existantes

**Aucune ressaisie.** Tout ce qui est nouveau est facultatif. Une recette d'aujourd'hui est une recette valable du nouveau modèle.

| Ce qui existe | Ce qu'il devient |
|---|---|
| La ligne de repères libre | Gardée et affichée telle quelle, tant que les cases sont vides. L'app ne la découpe pas seule. D. la range dans les cases le jour où il modifie la recette |
| Ingrédients et groupes | Inchangés. Sans mention, une quantité est nette et sans référence |
| Étapes, minuteurs, horaires | Inchangés. Les nouveaux crochets sont en plus |
| « Points d'attention » (focaccia) | Renommés « Points critiques », même texte |
| « Mise en place » en texte | Chaque ligne devient un geste à cocher |
| « Conservation » | Devient « Conservation, détail ». La version courte des repères reste vide jusqu'à ce que D. l'écrive |
| « Rendement », « Allergènes » (fiches Sanji) | Gardés comme rubriques libres, et enfin modifiables dans le formulaire |
| « Méthode » des fiches sans étapes | Devient « Procédé en bref », même texte |
| Sous-titre et rendements proposés | Abandonnés. Ils ne sont déjà plus gardés quand on modifie une recette |
| Fichiers exportés | Un ancien fichier se réimporte sans perte. Le fichier porte déjà un numéro de format (`format:1`) : il passe à 2 |

Deux précautions :

- **Exporter avant la mise à jour.** C'est la seule copie de secours (page « Sauvegarde et réglages »).
- **Un ancien fichier doit toujours pouvoir être relu.** À ajouter aux contrôles automatiques.

## 8. Questions pour D.

1. **Repères en cases séparées (difficulté, temps actif, temps total, cuisson, conservation), avec la ligne libre encore acceptée ?**
   Recommandé : **oui**.
2. **Difficulté notée de 1 à 5, comme sur la focaccia, plutôt que facile, moyenne, difficile ?**
   Recommandé : **oui**, de 1 à 5.
3. **Contrôle et point critique écrits sur la ligne de l'étape, avec `[prêt : …]` et `[attention : …]` ?**
   Recommandé : **oui**. À confirmer sur trois vraies recettes : si les crochets gênent, on passe à une petite case sous chaque étape.
4. **Une recette peut-elle en appeler une autre (un fond, une pâte de base), dès maintenant ?**
   Recommandé : **non, plus tard**. D'abord remplir le carnet. Les groupes `#` suffisent pour commencer.
5. **Allergènes : une rubrique libre en texte, cachée si vide, sans calcul ?**
   Recommandé : **oui**. Les trois fiches Sanji de l'app en ont déjà une. Pas de déduction automatique : ce serait le travail de Sanji.

## 9. Sources

Fichiers lus le 28 décembre 2026 :

- `docs/PLAN.md` : décisions, mises en page par position, points à revoir après la bêta 1.
- `docs/STANDARDS-FICHE.md` : standards de fiche et apps comparées. Ses limites valent ici aussi : le document de Hotel & Gastro formation et le manuel Pauli n'ont pas été lus en entier.
- `index.html` : `var SEED` (focaccia et trois fiches Sanji), `var RUB`, `toDraft`, `fromDraft`, `fill`, `editPane`, `titre`, `ingPane`, `prepPages`, `sheetPane`, `readPane`, `touchPane`, `infoPane`, `bigPane`, `layout`, `exporter`. Le fichier était en cours de modification par une autre session : les noms de fonctions sont cités, pas les numéros de ligne.
- `/home/user/dmeloz/sanji/savoir/modeles/fiche-production-croisee.md` : modèle de fiche de production croisée 1.1.
- `/home/user/dmeloz/sanji/savoir/base-metier/base-officielle-production-stock-hygiene.md`, section « 34. Fiches techniques types ».

Non fait : aucun essai sur le téléphone, aucune vraie recette de D. autre que la focaccia. Le modèle reste à valider sur trois de ses recettes, comme le prévoit `PLAN.md`.
