# Livre de cuisine : plan (version 2, après audit)

App de recettes personnelle, en français, pensée pour l'iPhone Duo. Le téléphone est le livre : fermé, un livre fermé ; ouvert, une double page dont le pli est la reliure.

Statut : plan corrigé après audit, le 27 décembre 2026. Les points marqués « à mesurer » ou « à tester » attendent le passage sur le vrai téléphone.

## 1. Ce qui est possible en app web

| Sujet | App web | App native seulement |
|---|---|---|
| Taille, orientation, zones réservées | Oui | |
| Pli | Placé au milieu de l'écran, avec une marge mesurée sur le téléphone. La détection existe dans Safari 27.1 mais elle est désactivée par défaut | Position exacte du pli, angle de la charnière |
| Écran allumé pendant une recette | Oui depuis iOS 18.4, à tester dans l'app installée | |
| Minuteurs | Justes au retour dans l'app, sonnerie et alarme plein écran si l'app est à l'écran | Alarme fiable téléphone verrouillé, Dynamic Island |
| Vibration, rotation bloquée | Non | Oui |

Tailles mesurées sur le téléphone le 27 décembre 2026 : fermé 461 × 678 points, dont 84 pour la colonne de l'heure ; ouvert 951 × 669 ou 951 × 587 en paysage (selon que l'heure est sur le côté ou en haut) et 669 × 869 en portrait. Le détail et les points encore à confirmer sont dans `skills/iphone-duo-web-structure-by-d/SKILL.md`, qui fait référence pour tout ce qui est propre au Duo.

## 2. Règles de test

- Tout se teste depuis l'icône de l'écran d'accueil, à l'adresse définitive. Une page ouverte dans l'app Claude ou dans Safari ne se comporte pas pareil.
- L'adresse ne change plus : les recettes sont attachées à l'adresse.
- Je simule les quatre positions avant chaque livraison (tailles, zones réservées, marge du pli, chaque bouton). La caméra, le pli réel, le son et les gestes iOS se jugent sur le téléphone.
- Un numéro de version est visible dans les réglages.

## 3. Le modèle du livre

- **Page :** une page ne défile pas, sauf la liste d'ingrédients si elle est très longue. Ce qui ne tient pas passe à la page suivante.
- **Fermé, portrait :** une page à la fois, dans l'ordre fiche, ingrédients, étapes. Contenu dans les 377 points de gauche, actions dans la colonne de 84 points.
- **Fermé, paysage :** l'étape en cours et son minuteur en très grand. Zone utile de 594 × 427 points, la colonne de 84 points passe à gauche ou à droite selon le sens du téléphone.
- **Ouvert, paysage (double page) :** fiche et ingrédients à gauche, fixes ; la page de droite tourne dans les étapes.
- **Ouvert, portrait (pli horizontal) :** schéma ou ingrédients en haut, étapes en bas.
- **À moitié ouvert, posé debout :** mêmes mises en page que l'ouvert. Rien ne dépend de la détection du pli.
- **Pli :** rien dans la marge du pli (texte, bouton, dessin). Valeur de travail : 72 points, largeur réelle à mesurer. La double page se centre sur le milieu de l'écran, pas sur le milieu de la zone libre.
- **Gestes :** glisser tourne la page à l'intérieur de la recette. Les onglets et le sommaire changent de recette. Le glissement part du milieu de la page, pas du bord, pour ne pas croiser le retour iOS. Chaque geste a son bouton.
- **Onglets :** les six catégories sur le bord de la page. La colonne latérale garde les actions (accueil, recherche, ajouter, minuteurs).
- **Barres :** pas de barre du bas, dans aucune position. Les actions vont dans une colonne sur le côté : la colonne de l'heure téléphone fermé, une colonne à droite téléphone ouvert (décision du 27 décembre 2026, qui remplace la barre du bas prévue au départ).
- **Cibles :** 56 points au moins pour les actions de cuisine, 44 ailleurs.
- **Blocages :** pas de zoom au pincement, pas de loupe ni de menu à l'appui long, pas de rebond. La saisie de texte reste normale.
- **Réglage « affichage normal » :** coupe la colonne latérale et l'élargissement à 466 points.
- **Continuité :** ouvrir, fermer ou tourner garde la recette, l'étape, les cases et les minuteurs. La position se retrouve par l'étape en cours, pas par le défilement.

## 4. Écrans

Accueil, catégorie, fiche, étape en grand, éditeur, recherche, six pages de référence, réglages et sauvegarde.

| Position | Accueil | Fiche |
|---|---|---|
| Fermé, portrait | Signet, recettes en cours et leurs minuteurs, catégories | Une page à la fois |
| Fermé, paysage | Reprendre l'étape en cours | Étape et minuteur en très grand |
| Ouvert, paysage | Sommaire à gauche, recettes à droite | Fiche et ingrédients, puis étapes |
| Ouvert, portrait | Signet en haut, catégories en bas | Schéma ou ingrédients en haut, étapes en bas |

## 5. La fiche standard

Ordre fixe : titre et catégorie, repères (difficulté, rendement, temps actif, repos, cuisson), matériel, ingrédients, schéma, préparation, ma note. Une rubrique vide ne s'affiche pas.

Repris de la fiche focaccia : les données telles quelles, les quantités recalculées jusque dans les étapes, l'horaire selon l'heure du repas, le choix de levure.

Corrigé :
- Textes lisibles à bout de bras.
- « Tout décocher » demande confirmation et n'arrête pas les minuteurs sans le dire.
- Les étapes répétées (trois séries de rabats) ont un compteur et un minuteur par série.
- Les étapes de la veille ont une heure calculée, avec le jour.
- Police du système, donc disponible hors ligne.

Ajouté :
- Matériel, catégorie, note écrite et journal d'essais daté en plus des étoiles.
- Temps actif séparé du repos (donnée à fournir par l'auteur, jamais inventée).
- Pourcentages du boulanger pour les pâtes, calculés à partir des quantités.
- Un schéma utile : plaque cotée et frise des temps.

Le modèle est figé seulement après essai sur trois recettes différentes : la focaccia, une sauce ou un fond, un dessert.

## 6. Données

- **Recette :** identifiant, catégorie, repères, matériel, groupes d'ingrédients, étapes, variantes, note, journal d'essais, favori.
- **Rendement :** une valeur et une unité (personnes, litres, pièces, grammes de pâte, moule). Le recalcul part du rendement.
- **Ingrédient :** quantité, unité (g, kg, ml, cl, dl, l, c. à s., c. à c., pièce, pincée, à vue), règle de calcul (proportionnelle, fixe, par palier) et arrondi propre à l'unité.
- **Variante :** un choix nommé qui remplace un ingrédient et son coefficient (levure sèche ou fraîche).
- **Étape :** texte lié aux ingrédients, moment avant le repas, minuteur, répétitions.
- **Sessions en cours :** plusieurs recettes à la fois. Chacune garde son rendement, sa variante, la date et l'heure du repas, l'étape, les cases et la fin de ses minuteurs. Enregistrement à chaque geste.
- **Sauvegarde :** export et import de tout dans un fichier, avec un numéro de format. Rappel si la dernière sauvegarde est ancienne. Demande de stockage persistant.
- **Technique :** HTML, CSS et JavaScript sans dépendance. Données sur l'appareil.

Mises en garde à afficher dans les réglages : supprimer l'icône efface les recettes ; Safari et l'app installée ont des données séparées.

## 7. Minuteurs

- L'heure de fin est enregistrée : le temps reste juste après un pliage ou un retour dans l'app.
- Sonnerie et alarme visuelle plein écran. Effet du bouton silencieux : à tester.
- L'écran reste allumé pendant une recette, si le téléphone le permet.
- Limite connue : pas d'alarme si le téléphone est verrouillé ou l'app fermée.

## 8. Pages de référence

Saisons, conversions, cuissons, découpes, bases, dressage. Toutes dessinées en SVG, dans un seul style, avec légendes et cotes sur le dessin.

- Découpes à taille réelle : l'écran est calibré une fois (page de mesure).
- Sources suisses en priorité (OSAV, Proviande, organisations maraîchères et fruitières), avec les liens. Ce qui n'est pas vérifié est marqué « à vérifier ». Si un site est bloqué depuis la session de travail, il faut l'autoriser ou la donnée reste « à vérifier ».
- Dessins et textes originaux.

## 9. Choix pris par défaut

| Sujet | Choix |
|---|---|
| Photo du plat | Non, schémas seulement |
| Journal d'essais daté | Oui |
| Allergènes | Non |
| Partager ou imprimer une recette | Oui, plus tard |
| Planning d'un menu à plusieurs recettes | Plus tard |

## 10. Étapes

- **0a. Mesures.** Fait avec les pages v0.1 à v0.3 : tailles, pli en paysage, écran allumé, stockage, son en mode silencieux, blocages, rebond. Reste : la colonne de droite téléphone ouvert (page v0.4), le pli en portrait, le calibrage pour les découpes.
- **0b. Directions visuelles.** Trois directions (Carnet, Passe, Planche technique) sur l'accueil et la fiche focaccia, dans les quatre positions, aux tailles mesurées. Choix, corrections.
- **0c. Référence écrite.** Règles UI/UX et modèle de fiche, après essai sur trois recettes. Arrêt, approbation.
- **1a. Accueil et fiche focaccia.** Arrêt, test sur le téléphone.
- **1b. Saisons, découpes, cuissons.** Arrêt, test sur le téléphone.
- **2. Ajout et modification de recettes, recherche, sauvegarde.**
- **3. Conversions, bases, dressage.**

Avant de dire qu'une étape est finie : chaque écran et chaque bouton dans les quatre positions, cohérence de l'ensemble, défauts corrigés.

## 11. Encore attendu

- La photo du carnet Moleskine.
- Les règles de l'Atelier-Claude (non lues, aucun ordinateur n'était connecté).
- Deux recettes de plus pour éprouver le modèle : une sauce ou un fond, un dessert.
- Le temps actif de la focaccia.
