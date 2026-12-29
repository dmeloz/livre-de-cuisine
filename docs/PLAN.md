# Plan du projet « Livre de cuisine »

Mis à jour le 28 décembre 2026. Remplace le plan à trois directions.

## Ce que c'est

Le carnet de recettes de D., en numérique : une base de recettes qui le suit toute sa carrière, ouverte tous les jours à la maison, et au travail pour retrouver une recette, une quantité ou un processus. App web installable, hors ligne, données sur le téléphone, pensée pour l'iPhone Duo. Projet séparé de Sanji, qui reste une source de savoir en lecture seule.

## Décisions prises

| Sujet | Décision |
|---|---|
| Direction | **Établi** : l'outil. Recherche, « reprendre », tuiles, cases à cocher. Reliure est abandonnée |
| Hiérarchie de la fiche | Ingrédients, quantités et préparation dominent. Les repères tiennent sur une ligne. Les rubriques secondaires sont repliées, et cachées si vides |
| Rubriques pro | Mise en place, contrôle par étape, point critique, conservation, dressage : en option |
| Barres | Aucune barre en bas, dans aucune position. Les actions sont dans la colonne de droite |
| Colonne de boutons | Ancrée au bout opposé à l'île dynamique. Cinq boutons au plus, une seule action en couleur |
| Navigation | Sommaire en carrousel qui sort du bas. Retour dans la colonne |
| Pages | La page suit le doigt et tourne avec une ombre. Un coin relevé en bas à droite pour tourner, en bas à gauche pour revenir. Chaque geste a son bouton |
| Double vue | Un côté reste (les ingrédients), l'autre tourne (la préparation) |
| Détection de la position | La taille de fenêtre donne fermé ou ouvert, portrait ou paysage. « Posé comme un ordinateur » se choisit par un bouton : le capteur ne le sépare pas de « en main » |
| Saisie | Téléphone ouvert en portrait : le formulaire en haut, le clavier sur la moitié du bas |
| Pages techniques | Du même genre que celles du Moleskine, construites sur le savoir de Sanji. Chaque chiffre a sa source. Ce qui manque est marqué |
| Exactitude | Aucune quantité ni température inventée. En cas de doute : « à vérifier » |

## Une mise en page par position

| Position | Rôle | Mise en page |
|---|---|---|
| Fermé, portrait | Retrouver et vérifier, d'une main | Un volet. Recherche en bas. Ingrédients, puis une étape par écran |
| Fermé, paysage, ou en tente | Consulter posé | Accueil sur un volet. Dans une recette : petite double page. L'étape en grand est un réglage |
| Ouvert, portrait, à plat | Lire en entier, écrire | La recette entière sur une feuille |
| Ouvert, portrait, posé comme un ordinateur | Cuisiner | On lit en haut, on touche en bas |
| Ouvert, paysage | Consulter en double page | Ingrédients fixes, préparation qui tourne |

Changer de position garde la recette, l'étape et le minuteur.

## Où on en est : bêta 1, publiée le 28 décembre 2026

- **L'app est à l'adresse installée.** Elle remplace la page de mesure, qui passe dans « Sauvegarde et réglages », avec les essais.
- **Dans la bêta 1 :** les cinq mises en page, recettes enregistrées sur le téléphone, saisie (ajouter, modifier, dupliquer, supprimer), rendement libre, étapes à cocher, minuteur, horaire depuis l'heure du repas, recherche sans accents sur le nom, les ingrédients et les étapes, favoris, « reprendre », export et import d'un fichier, hors ligne, trois pages techniques (saisons, cuissons, découpes).
- **Carnet de départ :** la focaccia de D. et trois fiches d'exemple de la base Sanji, incomplètes exprès.
- **Contrôles automatiques :** parcours complet dans six cas, textes dans leur case, simulation du Duo.

## Ajouts de la bêta 1.2 (28 décembre 2026)

- Barre d'outils sur la ligne de l'île dynamique, à l'autre bout, dans les quatre positions (constaté par D.).
- Pages techniques : bases (fonds, sauces, liaisons), portions et dressage, conversions avec convertisseur. Chiffres tirés du référentiel culinaire Sanji ; les repères fragiles sont marqués. La composition de l'assiette n'existe pas dans Sanji : laissée à écrire, rien d'inventé.
- Affichage normal, dans « Sauvegarde et réglages ».
- Proposition de modèle de fiche : `docs/MODELE-FICHE.md`, à valider par D.

## Bêta 1.3 (28 décembre 2026)

- Outil de test `tests/cent.js` : cent utilisateurs simulés, sept profils, 45 gestes chacun, contrôles après chaque geste.
- Trois défauts trouvés et corrigés : la page entière glissait sous la barre d'outils au toucher d'un champ ; une feuille restait de travers si le doigt se relevait hors de la page ; la page rejouait son animation après un glissement annulé.
- Dernier passage : 4 500 gestes, aucun défaut.

## Bêta 1.4 (28 décembre 2026)

- Modèle de fiche de `docs/MODELE-FICHE.md`, validé par D. avec ses cinq recommandations : repères en cases, difficulté de 1 à 5, contrôle `[prêt : …]` et point critique `[attention : …]` sur la ligne de l'étape, pas encore de recette qui en appelle une autre, allergènes en rubrique libre.
- Aussi : minuteur en heures, mention `[brut]`, pourcentages calculés, mise en place à cocher avant la préparation, procédé en bref, origine, rubrique libre, date de modification, fichier de sauvegarde au format 2 (le format 1 se relit).
- Photos : le plat dressé et la page du carnet, réduites, gardées sur le téléphone, incluses dans la sauvegarde.
- En attente de D. : l'écart de la focaccia (repères 3 h 15, horaire 3 h 45).

## Bêta 1.5 (29 décembre 2026)

- Accueil, à la demande de D. : outils repliés sur une ligne à dérouler, choix retenu ; bouton « Saisons » retiré, le bandeau « De saison » ouvre déjà le calendrier. Le reste de l'accueil est validé.

## Bêta 1.6 (29 décembre 2026)

- **Effet de livre retiré pour l'instant, décision de D.** : plus d'animation de page, plus de glissement, plus de coins. On change de page par les boutons « précédente » et « suivante » de la barre d'outils. Le code reste dans l'historique (bêta 1.5).
- **Sommaire court** : accueil, catégories, favoris, quatre dernières fiches ouvertes, outils. La liste complète des recettes en est sortie.
- **Bouton de disposition repensé** (D. : « il le fait mal ») : visible seulement dans une fiche et quand la position offre un choix ; il montre les deux choix dessinés et nommés. « Posé, à moitié plié » ne concerne plus que la fiche.

## Bêta 1.7 (29 décembre 2026)

- Bouton de disposition remplacé par « étape par étape » ou « recette entière », en un toucher, retenu par position. Choix laissé à Claude par D. Présent ouvert en portrait et fermé en paysage (ou en tente) seulement. Ouvert en paysage, les ingrédients restent à gauche.

## À revoir après la bêta 1

1. **Avis de D. sur le vrai téléphone**, position par position.
2. **Modèle de fiche définitif**, validé sur trois vraies recettes de D. La saisie en texte libre (une ligne par ingrédient, une ligne par étape) est un premier choix à confirmer.
3. **Pages techniques complètes** : conversions, bases, dressage, découpes à taille réelle (demande le calibrage de l'écran), cuissons par espèce de poisson (à vérifier).
4. **Réglage « affichage normal »**, sans colonne.
5. **Photos**, absentes de la bêta 1.
6. **Icône définitive.**

## Encore à mesurer sur le Duo

- Hauteur à laisser libre en haut de la colonne quand l'île dynamique est agrandie. L'ancrage à l'opposé évite le problème, la mesure le confirmerait.
- Place du pli téléphone ouvert en portrait (393,5 points calculés, non vérifiés).
- Points par millimètre, pour les découpes à taille réelle.

## Remis à plus tard, à la demande de D.

- Sauvegarde durable et synchronisation entre appareils.
- Recherche à grande échelle.
