# Livre de cuisine

Le carnet de recettes de D., en app web installable, pensé pour l'iPhone Duo. Bêta 1.

- **App :** https://dmeloz.github.io/livre-de-cuisine/ (`index.html`, un seul fichier, hors ligne après la première ouverture).
- **Données :** les recettes restent sur le téléphone. Sauvegarde par export et import d'un fichier, dans « Sauvegarde et réglages ».
- **Outils du Duo :** `outils/mesure.html` (page de mesure) et `outils/essais.html` (essais de faisabilité).
- **Référence :** `skills/iduo-layout-by-d/` décrit la structure des apps web sur le Duo. `python3 skills/build.py <version>` refabrique ses paquets.
- **Documents :** `docs/PLAN.md` (décisions et suite), `docs/MESURES.md` (relevés bruts), `docs/STANDARDS-FICHE.md` (standards de fiche).

## Vérifier avant de publier

```
node tests/app.js <dossier>     # parcours complet dans les six cas : recettes, saisie, favoris, sauvegarde
node tests/texte.js             # aucun texte hors de sa case, cibles de 44 points, sur toutes les vues
sh tests/tout.sh <dossier>      # les deux contrôles longs (textes et cent utilisateurs), en morceaux lancés ensemble
node tests/cent.js              # cent utilisateurs simulés, 45 gestes chacun, contrôles après chaque geste (20 minutes)
node skills/iduo-layout-by-d/scripts/sim_duo.js . "index.html?scr=rec" <dossier>
node tests/sim.js <dossier>     # page de mesure
node tests/essais.js <dossier>  # page d'essais
```

## Publier

Changer le nom du cache dans `sw.js`, puis `git push origin main main:gh-pages`. Rien de sensible dans ce dépôt : il est public.
