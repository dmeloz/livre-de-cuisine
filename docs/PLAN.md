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

## Où on en est

- **Fait :** mesures du Duo, essais de faisabilité, skill de référence (version 0.6.0), maquette Établi dans toutes les positions, contrôles automatiques (parcours, simulation du Duo, textes dans leur case).
- **Maquette en ligne :** `proto/`, ouverte depuis l'app installée (page de mesure).

## Ce qui reste avant l'app complète

1. **Avis de D. sur la maquette**, position par position, sur le vrai téléphone.
2. **Écran de saisie** d'une recette : ajouter, modifier, dupliquer, supprimer.
3. **Modèle de fiche définitif** : la liste exacte des rubriques, validée sur trois vraies recettes de D.
4. **Vraies données** : stockage sur le téléphone, export et import d'un fichier de sauvegarde.
5. **Recherche et favoris.**
6. **Pages techniques complètes** : conversions, bases, dressage, découpes à taille réelle (demande le calibrage de l'écran), cuissons par espèce de poisson (à vérifier).
7. **Passage de la maquette à l'app** : l'app devient la page d'accueil de l'adresse installée, hors ligne, avec son icône. La page de mesure et les essais passent dans un menu « Outils ».
8. **Réglage « affichage normal »**, pour revenir à un affichage sans colonne.

## Encore à mesurer sur le Duo

- Hauteur à laisser libre en haut de la colonne quand l'île dynamique est agrandie. L'ancrage à l'opposé évite le problème, la mesure le confirmerait.
- Place du pli téléphone ouvert en portrait (393,5 points calculés, non vérifiés).
- Points par millimètre, pour les découpes à taille réelle.

## Remis à plus tard, à la demande de D.

- Sauvegarde durable et synchronisation entre appareils.
- Recherche à grande échelle.
